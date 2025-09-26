import { useState, useEffect } from "react";
import BoardColumn from "./components/BoardColumn";
import DealForm from "./components/DealForm";
import { getAllOrders, orderToDeal, dealToOrder } from "../../../header/components/navigation/components/inventory/Ventes/orders-data"

function Board() {
  const columns = [
    { title: "En attentes de validation", color: "bg-sky-500" },
    { title: "Valider", color: "bg-cyan-400" },
    { title: "En attente de paiement", color: "bg-teal-400" },
    { title: "Payer", color: "bg-emerald-400" },
    { title: "En cours de prépaiement", color: "bg-amber-400" },
    { title: "Livrée", color: "bg-red-500" },
    { title: "Annuler", color: "bg-rose-500" },
    { title: "Clôturée", color: "bg-lime-500" },
  ]

  const [deals, setDeals] = useState([])
  const [orders, setOrders] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formX, setFormX] = useState(0)
  const [editingDeal, setEditingDeal] = useState(null)

  // Chargement des commandes et conversion en deals
  useEffect(() => {
    const ordersData = getAllOrders()
    setOrders(ordersData)

    // Convertir les commandes en deals pour le Board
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

  // Sauvegarde des deals dans localStorage
  useEffect(() => {
    // Sauvegarder seulement les deals qui ne proviennent pas des commandes
    const dealsToSave = deals.filter((deal) => !deal.orderData)
    localStorage.setItem("deals", JSON.stringify(dealsToSave))
  }, [deals])

  const handleAddClick = (event, stage) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setFormX(rect.left)
    setEditingDeal({ stage })
    setShowForm(true)
  }

  const handleEditClick = (deal) => {
    setEditingDeal(deal)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setEditingDeal(null)
    setShowForm(false)
  }

  const handleSaveDeal = (deal) => {
    if (deal.id) {
      setDeals((prev) => prev.map((d) => (d.id === deal.id ? deal : d)))

      // Si c'est une commande, mettre à jour aussi les orders
      if (deal.orderData) {
        const updatedOrder = dealToOrder(deal)
        setOrders((prev) => prev.map((o) => (o.id === deal.id ? updatedOrder : o)))
      }
    } else {
      const newDeal = { ...deal, id: Date.now() }
      setDeals((prev) => [...prev, newDeal])
    }
    setShowForm(false)
  }

  const handleDeleteDeal = (id) => {
    setDeals((prev) => prev.filter((d) => d.id !== id))

    // Si c'est une commande, la supprimer aussi des orders
    setOrders((prev) => prev.filter((o) => o.id !== id))
  }

  // Groupement des deals par stage pour la vue Kanban
  const groupedDeals = columns.reduce((acc, column) => {
    acc[column.title] = deals.filter((deal) => deal.stage === column.title)
    return acc
  }, {})

  return (
    <div className="w-full h-screen overflow-x-auto overflow-y-hidden pt-1 relative">
      {/* En-tête avec statistiques */}
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-gray-900">Tableau de Bord - Commandes</h1>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-sky-500 rounded-full"></div>
              <span>Commandes: {deals.filter((d) => d.orderData).length}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Deals: {deals.filter((d) => !d.orderData).length}</span>
            </div>
            <div className="text-gray-600">
              Total: {deals.reduce((sum, deal) => sum + deal.amount, 0).toLocaleString()}€
            </div>
          </div>
        </div>
      </div>

      {/* Vue Kanban */}
      <div className="flex gap-4 min-w-max px-4 h-full pt-4">
        {columns.map((col, index) => (
          <BoardColumn
            key={index}
            title={col.title}
            color={col.color}
            deals={groupedDeals[col.title] || []}
            onAddClick={(e) => handleAddClick(e, col.title)}
            onEditClick={handleEditClick}
            onDeleteClick={handleDeleteDeal}
          />
        ))}
      </div>

      {/* Formulaire pour ajouter ou éditer un deal */}
      {showForm && (
        <div className="absolute top-20 z-50" style={{ left: formX, transition: "left 0.2s ease" }}>
          <DealForm onClose={handleCloseForm} onSave={handleSaveDeal} initialData={editingDeal} />
        </div>
      )}
    </div>
  )
}

export default Board
