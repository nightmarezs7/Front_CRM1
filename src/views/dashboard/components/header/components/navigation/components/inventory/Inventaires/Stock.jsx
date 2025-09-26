"use client"

import { useState } from "react"
import Header from "../../../../../Header"
import {
  Plus,
  Search,
  Package,
  Edit,
  Trash2,
  X,
  Filter,
  Download,
  TrendingUp,
  RotateCcw,
  Calendar,
  ArrowUpCircle,
  ArrowDownCircle,
} from "lucide-react"

function Stock() {
  const [stockMovements, setStockMovements] = useState([
    {
      id: 1,
      productName: "Iphone 9",
      type: "entry", // entry, exit, adjustment, return
      quantity: 50,
      previousStock: 949,
      newStock: 999,
      reason: "Réapprovisionnement",
      date: "2025-06-22",
      user: "Admin",
    },
    {
      id: 2,
      productName: "iPad Air",
      type: "exit",
      quantity: 5,
      previousStock: 5,
      newStock: 0,
      reason: "Vente client",
      date: "2025-06-21",
      user: "Vendeur1",
    },
    {
      id: 3,
      productName: "MacBook Pro 16",
      type: "adjustment",
      quantity: 1,
      previousStock: 1,
      newStock: 0,
      reason: "Correction inventaire",
      date: "2025-06-20",
      user: "Manager",
    },
  ])

  const [products] = useState([
    { id: 1, name: "MacBook Pro 16", currentStock: 999 },
    { id: 2, name: "iPad Air", currentStock: 0 },
    { id: 3, name: "iPhone 15 Pro", currentStock: 0 },
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingMovement, setEditingMovement] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [newMovement, setNewMovement] = useState({
    productName: "",
    type: "entry",
    quantity: 0,
    reason: "",
    date: new Date().toISOString().split("T")[0],
  })
  const [isLoading, setIsLoading] = useState(false)
  const [filters, setFilters] = useState({
    type: "all", // 'all', 'entry', 'exit', 'adjustment', 'return'
    dateRange: "all", // 'all', 'today', 'week', 'month'
    showFilters: false,
  })

  const [deleteConfirmation, setDeleteConfirmation] = useState({
    isOpen: false,
    movement: null,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const product = products.find((p) => p.name === newMovement.productName)
      if (!product) {
        alert("Produit non trouvé")
        return
      }

      let newStock = product.currentStock
      if (newMovement.type === "entry") {
        newStock += Number.parseInt(newMovement.quantity)
      } else if (newMovement.type === "exit") {
        newStock -= Number.parseInt(newMovement.quantity)
      } else if (newMovement.type === "adjustment") {
        newStock = Number.parseInt(newMovement.quantity)
      } else if (newMovement.type === "return") {
        newStock += Number.parseInt(newMovement.quantity)
      }

      const movement = {
        id: editingMovement ? editingMovement.id : Date.now(),
        productName: newMovement.productName,
        type: newMovement.type,
        quantity: Number.parseInt(newMovement.quantity),
        previousStock: product.currentStock,
        newStock: Math.max(0, newStock),
        reason: newMovement.reason,
        date: newMovement.date,
        user: "Utilisateur actuel",
      }

      if (editingMovement) {
        setStockMovements((prev) => prev.map((m) => (m.id === editingMovement.id ? movement : m)))
      } else {
        setStockMovements((prev) => [movement, ...prev])
      }

      resetForm()
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setShowForm(false)
    setEditingMovement(null)
    setNewMovement({
      productName: "",
      type: "entry",
      quantity: 0,
      reason: "",
      date: new Date().toISOString().split("T")[0],
    })
  }

  const handleEdit = (movement) => {
    setEditingMovement(movement)
    setNewMovement({
      productName: movement.productName,
      type: movement.type,
      quantity: movement.quantity,
      reason: movement.reason,
      date: movement.date,
    })
    setShowForm(true)
  }

  const handleDelete = (id) => {
    const movement = stockMovements.find((m) => m.id === id)
    setDeleteConfirmation({
      isOpen: true,
      movement: movement,
    })
  }

  const confirmDelete = () => {
    if (deleteConfirmation.movement) {
      setStockMovements((prev) => prev.filter((movement) => movement.id !== deleteConfirmation.movement.id))
    }
    setDeleteConfirmation({ isOpen: false, movement: null })
  }

  const cancelDelete = () => {
    setDeleteConfirmation({ isOpen: false, movement: null })
  }

  const filteredMovements = stockMovements.filter((movement) => {
    // Filtre par nom de produit
    const matchesName =
      movement.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movement.reason.toLowerCase().includes(searchQuery.toLowerCase())

    // Filtre par type
    let matchesType = true
    if (filters.type !== "all") {
      matchesType = movement.type === filters.type
    }

    // Filtre par date
    let matchesDate = true
    if (filters.dateRange !== "all") {
      const movementDate = new Date(movement.date)
      const today = new Date()

      if (filters.dateRange === "today") {
        matchesDate = movementDate.toDateString() === today.toDateString()
      } else if (filters.dateRange === "week") {
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
        matchesDate = movementDate >= weekAgo
      } else if (filters.dateRange === "month") {
        const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
        matchesDate = movementDate >= monthAgo
      }
    }

    return matchesName && matchesType && matchesDate
  })

  const entryMovements = stockMovements.filter((m) => m.type === "entry")
  const exitMovements = stockMovements.filter((m) => m.type === "exit")
  const adjustmentMovements = stockMovements.filter((m) => m.type === "adjustment")
  const returnMovements = stockMovements.filter((m) => m.type === "return")

  const getMovementTypeIcon = (type) => {
    switch (type) {
      case "entry":
        return <ArrowUpCircle className="w-4 h-4 text-green-600" />
      case "exit":
        return <ArrowDownCircle className="w-4 h-4 text-red-600" />
      case "adjustment":
        return <RotateCcw className="w-4 h-4 text-blue-600" />
      case "return":
        return <TrendingUp className="w-4 h-4 text-purple-600" />
      default:
        return <Package className="w-4 h-4 text-gray-600" />
    }
  }

  const getMovementTypeLabel = (type) => {
    switch (type) {
      case "entry":
        return "Entrée"
      case "exit":
        return "Sortie"
      case "adjustment":
        return "Ajustement"
      case "return":
        return "Retour"
      default:
        return "Inconnu"
    }
  }

  const getMovementTypeBadge = (type) => {
    switch (type) {
      case "entry":
        return "bg-green-100 text-green-800"
      case "exit":
        return "bg-red-100 text-red-800"
      case "adjustment":
        return "bg-blue-100 text-blue-800"
      case "return":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 bg-blue-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-600" />
                Gestion du Stock
              </h1>
              <p className="text-white mt-2">Suivez tous les mouvements de stock de votre inventaire</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Mouvements</p>
                  <p className="text-2xl font-bold text-gray-900">{stockMovements.length}</p>
                </div>
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Entrées</p>
                  <p className="text-2xl font-bold text-green-600">{entryMovements.length}</p>
                </div>
                <ArrowUpCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Sorties</p>
                  <p className="text-2xl font-bold text-red-600">{exitMovements.length}</p>
                </div>
                <ArrowDownCircle className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Ajustements</p>
                  <p className="text-2xl font-bold text-blue-600">{adjustmentMovements.length}</p>
                </div>
                <RotateCcw className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Retours</p>
                  <p className="text-2xl font-bold text-purple-600">{returnMovements.length}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>

          {/* Search and Actions Bar */}
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher un mouvement..."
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
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {showForm ? "Annuler" : "Nouveau Mouvement"}
                </button>
              </div>
            </div>

            {/* Filtres avancés */}
            {filters.showFilters && (
              <div className="border-t border-gray-200 p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type de mouvement</label>
                    <select
                      value={filters.type}
                      onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="all">Tous les types</option>
                      <option value="entry">Entrées</option>
                      <option value="exit">Sorties</option>
                      <option value="adjustment">Ajustements</option>
                      <option value="return">Retours</option>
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
                      onClick={() => setFilters({ type: "all", dateRange: "all", showFilters: true })}
                      className="w-full px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors border border-gray-300"
                    >
                      Réinitialiser les filtres
                    </button>
                  </div>
                </div>

                {/* Indicateurs de filtres actifs */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {filters.type !== "all" && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {getMovementTypeLabel(filters.type)}
                      <button
                        onClick={() => setFilters({ ...filters, type: "all" })}
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.dateRange !== "all" && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {filters.dateRange === "today"
                        ? "Aujourd'hui"
                        : filters.dateRange === "week"
                          ? "7 jours"
                          : "30 jours"}
                      <button
                        onClick={() => setFilters({ ...filters, dateRange: "all" })}
                        className="ml-2 text-green-600 hover:text-green-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingMovement ? "Modifier le Mouvement" : "Nouveau Mouvement de Stock"}
                </h2>
                <button
                  onClick={resetForm}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Produit *</label>
                    <select
                      value={newMovement.productName}
                      onChange={(e) => setNewMovement({ ...newMovement, productName: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    >
                      <option value="">Sélectionner un produit</option>
                      {products.map((product) => (
                        <option key={product.id} value={product.name}>
                          {product.name} (Stock actuel: {product.currentStock})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type de mouvement *</label>
                    <select
                      value={newMovement.type}
                      onChange={(e) => setNewMovement({ ...newMovement, type: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    >
                      <option value="entry">Entrée (+)</option>
                      <option value="exit">Sortie (-)</option>
                      <option value="adjustment">Ajustement (=)</option>
                      <option value="return">Retour (+)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {newMovement.type === "adjustment" ? "Nouveau stock *" : "Quantité *"}
                    </label>
                    <input
                      type="number"
                      value={newMovement.quantity}
                      onChange={(e) => setNewMovement({ ...newMovement, quantity: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      min="0"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="date"
                        value={newMovement.date}
                        onChange={(e) => setNewMovement({ ...newMovement, date: e.target.value })}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Motif *</label>
                    <input
                      type="text"
                      value={newMovement.reason}
                      onChange={(e) => setNewMovement({ ...newMovement, reason: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Ex: Réapprovisionnement, Vente, Correction inventaire..."
                      required
                    />
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sauvegarde...
                      </>
                    ) : (
                      <>{editingMovement ? "Mettre à jour" : "Enregistrer le Mouvement"}</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Stock Movements List */}
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Historique des Mouvements</h3>
            <div className="space-y-4">
              {filteredMovements.map((movement) => (
                <div
                  key={movement.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {getMovementTypeIcon(movement.type)}
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium text-gray-900">{movement.productName}</h4>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getMovementTypeBadge(movement.type)}`}
                          >
                            {getMovementTypeLabel(movement.type)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{movement.reason}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                          <span>Par: {movement.user}</span>
                          <span>Le: {new Date(movement.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Quantité</div>
                        <div
                          className={`font-semibold ${
                            movement.type === "entry" || movement.type === "return"
                              ? "text-green-600"
                              : movement.type === "exit"
                                ? "text-red-600"
                                : "text-blue-600"
                          }`}
                        >
                          {movement.type === "entry" || movement.type === "return"
                            ? "+"
                            : movement.type === "exit"
                              ? "-"
                              : "="}
                          {movement.quantity}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Stock</div>
                        <div className="font-semibold text-gray-900">
                          {movement.previousStock} → {movement.newStock}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEdit(movement)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(movement.id)}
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

            {filteredMovements.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun mouvement trouvé</h3>
                <p className="text-gray-500 mb-6">
                  {searchQuery || filters.type !== "all" || filters.dateRange !== "all"
                    ? "Aucun mouvement ne correspond à vos critères."
                    : "Commencez par enregistrer votre premier mouvement de stock."}
                </p>
                {!searchQuery && filters.type === "all" && filters.dateRange === "all" && (
                  <button
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Ajouter un Mouvement
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {deleteConfirmation.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Supprimer le mouvement</h3>

              <p className="text-gray-600 text-center mb-6">
                Êtes-vous sûr de vouloir supprimer ce mouvement de stock ? Cette action est irréversible.
              </p>

              {deleteConfirmation.movement && (
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-3 mb-2">
                    {getMovementTypeIcon(deleteConfirmation.movement.type)}
                    <div>
                      <p className="font-medium text-gray-900">{deleteConfirmation.movement.productName}</p>
                      <p className="text-sm text-gray-600">{deleteConfirmation.movement.reason}</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Quantité: {deleteConfirmation.movement.quantity}</span>
                    <span>Date: {new Date(deleteConfirmation.movement.date).toLocaleDateString()}</span>
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={cancelDelete}
                  className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium"
                >
                  Annuler
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Stock
