"use client"

import { useState, useEffect } from "react"
import Header from "../../../../../Header"
import { getAllOrders, getOrdersStats } from "../../../../navigation/components/inventory/Ventes/orders-data"
import { getAllProducts, getProductById } from "../Inventaires/products-data"
import {
  Search,
  ShoppingCart,
  Trash2,
  Filter,
  Download,
  Clock,
  CheckCircle,
  Truck,
  AlertCircle,
  Package,
  DollarSign,
  Plus,
  X,
  User,
  Mail,
  Calendar,
  Hash,
} from "lucide-react"

function Commandes() {
  const [orders, setOrders] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    status: "all",
    dateRange: "all",
    showFilters: false,
  })
  const [showAddModal, setShowAddModal] = useState(false)
  const [newOrder, setNewOrder] = useState({
    orderNumber: "",
    customerName: "",
    customerEmail: "",
    status: "pending",
    items: [{ productId: "", quantity: 1, price: 0 }],
    date: new Date().toISOString().split("T")[0],
  })
  const [products, setProducts] = useState([])

  useEffect(() => {
    setOrders(getAllOrders())
    setProducts(getAllProducts())
  }, [])

  const handleDelete = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette commande ?")) {
      setOrders((prev) => prev.filter((order) => order.id !== id))
    }
  }

  const handleAddOrder = () => {
    const total = newOrder.items.reduce((sum, item) => sum + item.quantity * item.price, 0)
    const orderToAdd = {
      id: Date.now(),
      ...newOrder,
      total,
      date: new Date(newOrder.date).toISOString(),
    }

    setOrders((prev) => [orderToAdd, ...prev])
    setShowAddModal(false)
    setNewOrder({
      orderNumber: "",
      customerName: "",
      customerEmail: "",
      status: "pending",
      items: [{ productId: "", quantity: 1, price: 0 }],
      date: new Date().toISOString().split("T")[0],
    })
  }

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...newOrder.items]

    if (field === "productId") {
      const selectedProduct = getProductById(Number.parseInt(value))
      updatedItems[index] = {
        ...updatedItems[index],
        productId: value,
        price: selectedProduct ? Number.parseFloat(selectedProduct.price.replace(",", "")) : 0,
      }
    } else {
      updatedItems[index] = { ...updatedItems[index], [field]: value }
    }

    setNewOrder({ ...newOrder, items: updatedItems })
  }

  const addItem = () => {
    setNewOrder({
      ...newOrder,
      items: [...newOrder.items, { productId: "", quantity: 1, price: 0 }],
    })
  }

  const removeItem = (index) => {
    if (newOrder.items.length > 1) {
      const updatedItems = newOrder.items.filter((_, i) => i !== index)
      setNewOrder({ ...newOrder, items: updatedItems })
    }
  }

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase())

    let matchesStatus = true
    if (filters.status !== "all") {
      matchesStatus = order.status === filters.status
    }

    let matchesDate = true
    if (filters.dateRange !== "all") {
      const orderDate = new Date(order.date)
      const today = new Date()

      if (filters.dateRange === "today") {
        matchesDate = orderDate.toDateString() === today.toDateString()
      } else if (filters.dateRange === "week") {
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
        matchesDate = orderDate >= weekAgo
      } else if (filters.dateRange === "month") {
        const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
        matchesDate = orderDate >= monthAgo
      }
    }

    return matchesSearch && matchesStatus && matchesDate
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case "En attentes de validation":
        return "bg-cyan-100 text-cyan-800"
      case "Valider":
        return "bg-blue-100 text-blue-800"
      case "En attente de paiement":
        return "bg-teal-100 text-teal-800"
      case "Payer":
        return "bg-green-100 text-green-800"
      case "delivered":
        return "bg-green-100 text-green-800"
      case "En cours de prépaiement":
        return "bg-orange-100 text-orange-800"
         case "Livrée":
        return "bg-red-100 text-red-800"
         case "Annuler":
        return "bg-gray-100 text-gray-800"
        case "Annuler":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case "pending":
        return "En attente"
      case "confirmed":
        return "Confirmée"
      case "preparing":
        return "En préparation"
      case "shipped":
        return "Expédiée"
      case "delivered":
        return "Livrée"
      case "cancelled":
        return "Annulée"
      default:
        return "Inconnu"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />
      case "confirmed":
        return <CheckCircle className="w-4 h-4" />
      case "preparing":
        return <Package className="w-4 h-4" />
      case "shipped":
        return <Truck className="w-4 h-4" />
      case "delivered":
        return <CheckCircle className="w-4 h-4" />
      case "cancelled":
        return <AlertCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const stats = getOrdersStats()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 to-blue-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3 text-blue-600" />
                Gestion des Commandes
              </h1>
              <p className="text-white mt-2">Suivez et gérez toutes les commandes de vos clients</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nouvelle Commande
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Commandes</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <ShoppingCart className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">En attente</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Confirmées</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.confirmed}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Expédiées</p>
                  <p className="text-2xl font-bold text-indigo-600">{stats.shipped}</p>
                </div>
                <Truck className="w-8 h-8 text-indigo-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">CA Livré</p>
                  <p className="text-2xl font-bold text-green-600">{(stats.revenue / 1000).toFixed(0)}K€</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher une commande..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setFilters({ ...filters, showFilters: !filters.showFilters })}
                  className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                    filters.showFilters
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filtrer
                </button>
                <button className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
                  <Download className="w-4 h-4 mr-2" />
                  Exporter
                </button>
              </div>
            </div>

            {filters.showFilters && (
              <div className="border-t border-gray-200 p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                    <select
                      value={filters.status}
                      onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="all">Tous les statuts</option>
                      <option value="pending">En attente</option>
                      <option value="confirmed">Confirmées</option>
                      <option value="preparing">En préparation</option>
                      <option value="shipped">Expédiées</option>
                      <option value="delivered">Livrées</option>
                      <option value="cancelled">Annulées</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Période</label>
                    <select
                      value={filters.dateRange}
                      onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="all">Toutes les dates</option>
                      <option value="today">Aujourd'hui</option>
                      <option value="week">7 derniers jours</option>
                      <option value="month">30 derniers jours</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={() => setFilters({ status: "all", dateRange: "all", showFilters: true })}
                      className="w-full px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors border border-gray-300"
                    >
                      Réinitialiser
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Liste des Commandes</h3>
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(order.status)}
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium text-gray-900">{order.orderNumber}</h4>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(order.status)}`}
                            >
                              {getStatusLabel(order.status)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{order.customerName}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                            <span>Date: {new Date(order.date).toLocaleDateString()}</span>
                            <span>Articles: {order.items.length}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Total</div>
                        <div className="font-bold text-lg text-gray-900">{order.total.toFixed(2)}€</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleDelete(order.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune commande trouvée</h3>
                <p className="text-gray-500 mb-6">
                  {searchQuery || filters.status !== "all" || filters.dateRange !== "all"
                    ? "Aucune commande ne correspond à vos critères."
                    : "Les commandes sont gérées via le tableau Kanban."}
                </p>
              </div>
            )}
          </div>
        </div>

        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Nouvelle Commande</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Hash className="w-4 h-4 inline mr-1" />
                      Numéro de commande *
                    </label>
                    <input
                      type="text"
                      value={newOrder.orderNumber}
                      onChange={(e) => setNewOrder({ ...newOrder, orderNumber: e.target.value })}
                      placeholder="CMD-2024-001"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Date de commande *
                    </label>
                    <input
                      type="date"
                      value={newOrder.date}
                      onChange={(e) => setNewOrder({ ...newOrder, date: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-1" />
                      Nom du client *
                    </label>
                    <input
                      type="text"
                      value={newOrder.customerName}
                      onChange={(e) => setNewOrder({ ...newOrder, customerName: e.target.value })}
                      placeholder="Jean Dupont"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-1" />
                      Email du client *
                    </label>
                    <input
                      type="email"
                      value={newOrder.customerEmail}
                      onChange={(e) => setNewOrder({ ...newOrder, customerEmail: e.target.value })}
                      placeholder="jean.dupont@email.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Statut de la commande</label>
                  <select
                    value={newOrder.status}
                    onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value="En attentes de validation">En attente</option>
                    <option value="Valider">Confirmée</option>
                    <option value="En attente de paiement">En préparation</option>
                    <option value="Payer">Expédiée</option>
                    <option value="delEn cours de prépaiementivered">Livrée</option>
                     <option value="Livrée">En préparation</option>
                    <option value="Annuler">Expédiée</option>
                    <option value="Clôturée">Livrée</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <label className="block text-sm font-medium text-gray-700">
                      <Package className="w-4 h-4 inline mr-1" />
                      Articles de la commande
                    </label>
                    <button
                      type="button"
                      onClick={addItem}
                      className="flex items-center px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Ajouter un article
                    </button>
                  </div>

                  <div className="space-y-3">
                    {newOrder.items.map((item, index) => {
                      const selectedProduct = item.productId ? getProductById(Number.parseInt(item.productId)) : null

                      return (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="flex-1">
                            <select
                              value={item.productId}
                              onChange={(e) => handleItemChange(index, "productId", e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            >
                              <option value="">Sélectionner un produit</option>
                              {products.map((product) => (
                                <option key={product.id} value={product.id}>
                                  {product.name} - {product.price}
                                  {product.currency} (Stock: {product.stock})
                                </option>
                              ))}
                            </select>
                            {selectedProduct && (
                              <div className="mt-1 text-xs text-gray-500">
                                {selectedProduct.category} • Stock disponible: {selectedProduct.stock}
                              </div>
                            )}
                          </div>
                          <div className="w-24">
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) =>
                                handleItemChange(index, "quantity", Number.parseInt(e.target.value) || 1)
                              }
                              placeholder="Qté"
                              min="1"
                              max={selectedProduct ? selectedProduct.stock : undefined}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                          </div>
                          <div className="w-32">
                            <input
                              type="number"
                              value={item.price}
                              onChange={(e) => handleItemChange(index, "price", Number.parseFloat(e.target.value) || 0)}
                              placeholder="Prix €"
                              step="0.01"
                              min="0"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-gray-100"
                              readOnly
                            />
                          </div>
                          {newOrder.items.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeItem(index)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">Total de la commande:</span>
                      <span className="text-xl font-bold text-blue-600">
                        {newOrder.items.reduce((sum, item) => sum + item.quantity * item.price, 0).toFixed(2)}€
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleAddOrder}
                  disabled={!newOrder.orderNumber || !newOrder.customerName || !newOrder.customerEmail}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Créer la commande
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Commandes
