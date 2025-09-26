"use client"

import { FileX2, Trash2, Pencil, ShoppingCart, Package } from "lucide-react"
import { useEffect, useState } from "react"
import DealForm from "../board/components/DealForm"
import { getAllOrders, orderToDeal, dealToOrder } from "../../../header/components/navigation/components/inventory/Ventes/orders-data"

function ListView() {
  const [deals, setDeals] = useState([])
  const [orders, setOrders] = useState([])
  const [editDeal, setEditDeal] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    // Charger les commandes et les convertir en deals
    const ordersData = getAllOrders()
    setOrders(ordersData)

    // Convertir les commandes en deals pour l'affichage unifié
    const dealsFromOrders = ordersData.map(orderToDeal)

    // Charger les deals supplémentaires depuis localStorage
    const storedDeals = localStorage.getItem("deals")
    const additionalDeals = storedDeals ? JSON.parse(storedDeals) : []

    // Fusionner les deals des commandes avec les deals additionnels
    const allDeals = [
      ...dealsFromOrders,
      ...additionalDeals.filter((deal) => !dealsFromOrders.some((orderDeal) => orderDeal.id === deal.id)),
    ]

    setDeals(allDeals)
  }, [])

  const handleDelete = (id) => {
    const updatedDeals = deals.filter((deal) => deal.id !== id)
    setDeals(updatedDeals)

    // Supprimer des deals additionnels (pas des commandes)
    const dealsToSave = updatedDeals.filter((deal) => !deal.orderData)
    localStorage.setItem("deals", JSON.stringify(dealsToSave))

    // Si c'est une commande, la supprimer aussi des orders
    setOrders((prev) => prev.filter((o) => o.id !== id))
  }

  const handleEdit = (deal) => {
    setEditDeal(deal)
    setShowForm(true)
  }

  const handleSave = (updatedDeal) => {
    let newDeals
    if (updatedDeal.id) {
      // Update
      newDeals = deals.map((d) => (d.id === updatedDeal.id ? updatedDeal : d))

      // Si c'est une commande, mettre à jour aussi les orders
      if (updatedDeal.orderData) {
        const updatedOrder = dealToOrder(updatedDeal)
        setOrders((prev) => prev.map((o) => (o.id === updatedDeal.id ? updatedOrder : o)))
      }
    } else {
      // Create
      const newDeal = {
        ...updatedDeal,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      }
      newDeals = [...deals, newDeal]
    }

    setDeals(newDeals)

    // Sauvegarder seulement les deals qui ne proviennent pas des commandes
    const dealsToSave = newDeals.filter((deal) => !deal.orderData)
    localStorage.setItem("deals", JSON.stringify(dealsToSave))

    setShowForm(false)
    setEditDeal(null)
  }

  const getStageColor = (stage) => {
    switch (stage) {
      case "En attentes de validation":
        return "bg-sky-100 text-sky-800"
      case "Valider":
        return "bg-cyan-100 text-cyan-800"
      case "En attente de paiement":
        return "bg-teal-100 text-teal-800"
      case "Payer":
        return "bg-emerald-100 text-emerald-800"
      case "En cours de prépaiement":
        return "bg-amber-100 text-amber-800"
      case "Livrée":
        return "bg-red-100 text-red-800"
      case "Annuler":
        return "bg-rose-100 text-rose-800"
      case "Clôturée":
        return "bg-lime-100 text-lime-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="relative w-full h-[calc(100vh-120px)] bg-white rounded-lg shadow-sm overflow-hidden border">
      {/* En-tête avec statistiques */}
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Liste des Transactions</h2>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-4 h-4 text-blue-600" />
              <span>Commandes: {deals.filter((d) => d.orderData).length}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Package className="w-4 h-4 text-green-600" />
              <span>Deals: {deals.filter((d) => !d.orderData).length}</span>
            </div>
            <div className="text-gray-600">
              Total: {deals.reduce((sum, deal) => sum + (deal.amount || 0), 0).toLocaleString()}€
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-auto h-full">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 border-b text-gray-700 font-medium sticky top-0">
            <tr>
              <th className="p-3">
                <input type="checkbox" />
              </th>
              <th className="p-3">Type</th>
              <th className="p-3">Référence</th>
              <th className="p-3">Étape</th>
              <th className="p-3">Client</th>
              <th className="p-3">Entreprise</th>
              <th className="p-3">Montant</th>
              <th className="p-3">Date</th>
              <th className="p-3">Produits</th>
              <th className="p-3">Responsable</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {deals.length === 0 ? (
              <tr>
                <td colSpan="11" className="py-24 text-center text-gray-400">
                  <div className="flex flex-col items-center justify-center">
                    <FileX2 className="w-12 h-12 text-gray-300 mb-2" />
                    <p className="text-lg">- Pas de données -</p>
                  </div>
                </td>
              </tr>
            ) : (
              deals.map((deal) => (
                <tr key={deal.id} className="hover:bg-gray-50 border-b border-gray-100">
                  <td className="p-3">
                    <input type="checkbox" />
                  </td>
                  <td className="p-3">
                    <div className="flex items-center space-x-2">
                      {deal.orderData ? (
                        <>
                          <ShoppingCart className="w-4 h-4 text-blue-600" />
                          <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                            COMMANDE
                          </span>
                        </>
                      ) : (
                        <>
                          <Package className="w-4 h-4 text-green-600" />
                          <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
                            DEAL
                          </span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="p-3 font-medium">{deal.reference || `Deal #${deal.id}`}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStageColor(deal.stage)}`}>
                      {deal.stage || "Nouveau"}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="max-w-[150px] truncate" title={deal.client}>
                      {deal.client}
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="max-w-[120px] truncate" title={deal.company}>
                      {deal.company || "-"}
                    </div>
                  </td>
                  <td className="p-3 font-medium">{deal.amount?.toLocaleString() || 0}€</td>
                  <td className="p-3">
                    {deal.orderData
                      ? new Date(deal.orderData.date).toLocaleDateString()
                      : deal.createdAt
                        ? new Date(deal.createdAt).toLocaleDateString()
                        : "-"}
                  </td>
                  <td className="p-3">
                    {deal.orderData ? (
                      <div className="text-xs text-gray-600">
                        {deal.orderData.items.length} article(s)
                        <div className="text-gray-500 truncate max-w-[100px]">
                          {deal.orderData.items.map((item) => item.productName).join(", ")}
                        </div>
                      </div>
                    ) : deal.products && deal.products.length > 0 ? (
                      <div className="text-xs text-gray-600">
                        {deal.products.length} produit(s)
                        <div className="text-gray-500 truncate max-w-[100px]">
                          {deal.products.map((product) => product.name).join(", ")}
                        </div>
                      </div>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="p-3">{deal.participant?.name || "-"}</td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(deal)}
                        className="text-blue-500 hover:text-blue-700 p-1 hover:bg-blue-50 rounded transition-colors"
                        title="Modifier"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(deal.id)}
                        className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center">
          <DealForm onClose={() => setShowForm(false)} onSave={handleSave} initialData={editDeal} />
        </div>
      )}
    </div>
  )
}

export default ListView
