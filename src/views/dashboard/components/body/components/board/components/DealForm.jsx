"use client"

import { useState } from "react"
import {
  X,
  User,
  Building2,
  Phone,
  Mail,
  MapPin,
  Euro,
  DollarSign,
  Plus,
  Minus,
  Package,
  ShoppingCart,
} from "lucide-react"
import { getProductsInStock } from "../../../../header/components/navigation/components/inventory/Inventaires/products-data"
import AutocompleteInput from "../components/AutocompleteInput"

export default function DealForm({ onClose, onSave, initialData = {} }) {
  const [formData, setFormData] = useState({
    id: initialData.id || null,
    reference: initialData.reference || "",
    amount: initialData.amount || 0,
    currency: initialData.currency || "Euro",
    client: initialData.client || "",
    company: initialData.company || "",
    participant: initialData.participant || null,
    stage: initialData.stage || "Nouveau",
    products: initialData.products || [],
  })

  const [showParticipantForm, setShowParticipantForm] = useState(!!initialData.participant)
  const [participant, setParticipant] = useState(
    initialData.participant || {
      name: "",
      phone: "",
      email: "",
      address: "",
    },
  )

  const [selectedProducts, setSelectedProducts] = useState(initialData.products || [])
  const [showProductSelector, setShowProductSelector] = useState(false)

  const clients = [
    { name: "Ziko", phone: "0600000001", email: "ziko@email.com", status: "client" },
    { name: "Ali", phone: "0600000002", email: "ali@email.com", status: "prospect" },
  ]

  const companies = [
    { name: "TechCorp", phone: "0520123456", email: "contact@techcorp.com", company: "TechCorp" },
    { name: "BuildSoft", phone: "0520456789", email: "info@buildsoft.com", company: "BuildSoft" },
  ]

  const stages = [
    { value: "En attentes de validation", color: "bg-cyan-100 text-cyan-800", icon: "🆕" },
    { value: "Valider", color: "bg-blue-100 text-blue-800", icon: "📋" },
    { value: "En attente de paiement", color: "bg-teal-100 text-teal-800", icon: "💼" },
    { value: "Payer", color: "bg-green-100 text-green-800", icon: "⚡" },
    { value: "En cours de prépaiement", color: "bg-orange-100 text-orange-800", icon: "🧾" },
    { value: "Livrée", color: "bg-red-100 text-red-800", icon: "❌" },
    { value: "Annuler", color: "bg-gray-100 text-gray-800", icon: "🔍" },
    { value: "Clôturée", color: "bg-emerald-100 text-emerald-800", icon: "🎉" },
  ]

  const currencies = [
    { value: "Euro", symbol: "€", icon: Euro },
    { value: "Dollar", symbol: "$", icon: DollarSign },
    { value: "Dirham", symbol: "MAD", icon: Euro },
  ]

  // Récupérer les produits disponibles depuis la base de données
  const availableProducts = getProductsInStock() // Seulement les produits en stock

  function handleAddProduct(productId) {
    const product = availableProducts.find((p) => p.id === productId)
    if (product && !selectedProducts.find((p) => p.id === productId)) {
      const newProduct = { ...product, quantity: 1 }
      const updatedProducts = [...selectedProducts, newProduct]
      setSelectedProducts(updatedProducts)
      updateFormDataWithProducts(updatedProducts)
    }
  }

  function handleRemoveProduct(productId) {
    const updatedProducts = selectedProducts.filter((p) => p.id !== productId)
    setSelectedProducts(updatedProducts)
    updateFormDataWithProducts(updatedProducts)
  }

  function handleQuantityChange(productId, quantity) {
    const updatedProducts = selectedProducts.map((p) =>
      p.id === productId ? { ...p, quantity: Math.max(1, quantity) } : p,
    )
    setSelectedProducts(updatedProducts)
    updateFormDataWithProducts(updatedProducts)
  }

  function updateFormDataWithProducts(products) {
    const totalAmount = products.reduce((sum, product) => {
      const price = Number.parseFloat(product.price.replace(",", ""))
      return sum + price * product.quantity
    }, 0)

    setFormData((prev) => ({
      ...prev,
      products: products,
      amount: totalAmount > 0 ? totalAmount : prev.amount,
    }))
  }

  function handleChange(e) {
    const { name, value } = e.target
    const newValue = name === "amount" ? Number(value) : value
    setFormData({ ...formData, [name]: newValue })
  }

  function handleParticipantChange(e) {
    const { name, value } = e.target
    setParticipant({ ...participant, [name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSave({
      ...formData,
      participant: showParticipantForm ? participant : null,
      products: selectedProducts,
    })
    onClose()
  }

  const selectedStage = stages.find((stage) => stage.value === formData.stage)
  const selectedCurrency = currencies.find((curr) => curr.value === formData.currency)

  // Calculate total from products
  const productsTotal = formData.products.reduce((sum, product) => {
    const price = Number.parseFloat(product.price.replace(",", ""))
    return sum + price * product.quantity
  }, 0)

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[95vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">{formData.id ? "Modifier la Transaction" : "Nouvelle Transaction"}</h2>
              <p className="text-blue-100 text-sm mt-1">
                {formData.id ? "Mettre à jour les informations" : "Créer une nouvelle opportunité"}
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto max-h-[calc(95vh-120px)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Informations principales */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                Informations principales
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Référence *</label>
                  <input
                    name="reference"
                    placeholder="Ex: REF-2024-001"
                    value={formData.reference}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                  <select
                    name="stage"
                    value={formData.stage}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    {stages.map((stage) => (
                      <option key={stage.value} value={stage.value}>
                        {stage.icon} {stage.value}
                      </option>
                    ))}
                  </select>
                  {selectedStage && (
                    <div className="mt-2">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${selectedStage.color}`}
                      >
                        {selectedStage.icon} {selectedStage.value}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Montant *</label>
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <input
                      name="amount"
                      type="number"
                      placeholder="0"
                      value={formData.amount}
                      onChange={handleChange}
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      required
                      min={0}
                      step="0.01"
                    />
                    {selectedCurrency && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                        <selectedCurrency.icon className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <select
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    {currencies.map((currency) => (
                      <option key={currency.value} value={currency.value}>
                        {currency.symbol} {currency.value}
                      </option>
                    ))}
                  </select>
                </div>
                {formData.amount > 0 && (
                  <p className="text-sm text-gray-600 mt-2">
                    Montant: {formData.amount.toLocaleString()} {selectedCurrency?.symbol}
                  </p>
                )}
                {productsTotal > 0 && productsTotal !== formData.amount && (
                  <p className="text-sm text-orange-600 mt-1">
                    ⚠️ Total des produits: {productsTotal.toLocaleString()} {selectedCurrency?.symbol}
                  </p>
                )}
              </div>
            </div>

            {/* Section Produits */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                  Produits ({selectedProducts.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setShowProductSelector(!showProductSelector)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  <Plus className="w-4 h-4" />
                  {showProductSelector ? "Masquer" : "Choisir des produits"}
                </button>
              </div>

              {/* Sélecteur de produits */}
              {showProductSelector && (
                <div className="mb-6 bg-white rounded-lg border border-gray-200 p-4">
                  <h4 className="font-medium text-gray-900 mb-3">Produits disponibles ({availableProducts.length})</h4>
                  <div className="grid gap-3 max-h-60 overflow-y-auto">
                    {availableProducts.map((product) => {
                      const isSelected = selectedProducts.some((p) => p.id === product.id)
                      const isOutOfStock = product.stock === 0

                      return (
                        <div
                          key={product.id}
                          className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                            isSelected
                              ? "border-blue-500 bg-blue-50"
                              : isOutOfStock
                                ? "border-gray-200 bg-gray-50 opacity-60"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Package className="w-5 h-5 text-gray-400" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h5 className="font-medium text-gray-900">{product.name}</h5>
                                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                                  {product.category}
                                </span>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                                <span>
                                  {product.price} {product.currency}
                                </span>
                                <span
                                  className={`${
                                    product.stock === 0
                                      ? "text-red-600"
                                      : product.stock <= 5
                                        ? "text-orange-600"
                                        : "text-green-600"
                                  }`}
                                >
                                  Stock: {product.stock}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {isOutOfStock && <span className="text-xs text-red-600 font-medium">Rupture</span>}
                            <button
                              type="button"
                              onClick={() =>
                                isSelected ? handleRemoveProduct(product.id) : handleAddProduct(product.id)
                              }
                              disabled={isOutOfStock}
                              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                                isSelected
                                  ? "bg-red-100 text-red-700 hover:bg-red-200"
                                  : isOutOfStock
                                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                    : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                              }`}
                            >
                              {isSelected ? "Retirer" : isOutOfStock ? "Indisponible" : "Ajouter"}
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  {availableProducts.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p>Aucun produit disponible en stock</p>
                    </div>
                  )}
                </div>
              )}

              {/* Produits sélectionnés */}
              {selectedProducts.length > 0 ? (
                <div className="space-y-3">
                  {selectedProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-gray-400" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{product.name}</h4>
                            <p className="text-sm text-gray-500">{product.category}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <label className="text-sm text-gray-600">Qté:</label>
                            <input
                              type="number"
                              min="1"
                              max={product.stock || 999}
                              value={product.quantity}
                              onChange={(e) => handleQuantityChange(product.id, Number.parseInt(e.target.value))}
                              className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>

                          <div className="text-right">
                            <p className="font-medium text-gray-900">
                              {product.price} {product.currency}
                            </p>
                            <p className="text-sm text-gray-500">
                              Total:{" "}
                              {(Number.parseFloat(product.price.replace(",", "")) * product.quantity).toLocaleString()}{" "}
                              {product.currency}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemoveProduct(product.id)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Total des produits */}
                  <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-blue-900">Total des produits:</span>
                      <span className="font-bold text-blue-900">
                        {selectedProducts
                          .reduce((sum, product) => {
                            const price = Number.parseFloat(product.price.replace(",", ""))
                            return sum + price * product.quantity
                          }, 0)
                          .toLocaleString()}{" "}
                        €
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p>Aucun produit sélectionné</p>
                  <p className="text-sm">Cliquez sur "Choisir des produits" pour commencer</p>
                </div>
              )}
            </div>

            {/* Contacts */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Contacts
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Client {!formData.id && "*"}</label>
                  {!formData.id ? (
                    <AutocompleteInput
                      placeholder="Rechercher un client..."
                      options={clients}
                      onSelect={(client) => setFormData({ ...formData, client: `${client.name} (${client.phone})` })}
                      maxResults={5}
                      showIcons={true}
                    />
                  ) : (
                    <input
                      name="client"
                      value={formData.client}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="Nom du client"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Entreprise</label>
                  <AutocompleteInput
                    placeholder="Rechercher une entreprise..."
                    options={companies}
                    onSelect={(company) => setFormData({ ...formData, company: `${company.name} (${company.phone})` })}
                    maxResults={5}
                    showIcons={true}
                  />
                </div>
              </div>
            </div>

            {/* Participant */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  Participant additionnel
                </h3>
                <button
                  type="button"
                  onClick={() => setShowParticipantForm(!showParticipantForm)}
                  className="flex items-center gap-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  {showParticipantForm ? (
                    <>
                      <Minus className="w-4 h-4" />
                      Retirer
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Ajouter
                    </>
                  )}
                </button>
              </div>

              {showParticipantForm && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-1" />
                      Nom complet
                    </label>
                    <input
                      name="name"
                      placeholder="Nom et prénom"
                      value={participant.name}
                      onChange={handleParticipantChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="w-4 h-4 inline mr-1" />
                      Téléphone
                    </label>
                    <input
                      name="phone"
                      placeholder="06 00 00 00 00"
                      value={participant.phone}
                      onChange={handleParticipantChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-1" />
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      placeholder="email@exemple.com"
                      value={participant.email}
                      onChange={handleParticipantChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MapPin className="w-4 h-4 inline mr-1" />
                      Adresse
                    </label>
                    <textarea
                      name="address"
                      placeholder="Adresse complète"
                      value={participant.address}
                      onChange={handleParticipantChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 pb-10 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">* Champs obligatoires</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
              >
                {formData.id ? "Mettre à jour" : "Créer la transaction"}
              </button>
            </div>
          </div>
          <div className="h-10" />
        </div>
      </div>
    </div>
  )
}
