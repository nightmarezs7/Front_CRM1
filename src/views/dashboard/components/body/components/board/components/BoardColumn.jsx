"use client"

import { Plus, Package, ShoppingCart, User, Calendar, Euro } from "lucide-react"

export default function BoardColumn({ title, color, deals, onAddClick, onEditClick, onDeleteClick }) {
  const handleDragStart = (e, deal) => {
    e.dataTransfer.setData("text/plain", JSON.stringify(deal))
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const dealData = JSON.parse(e.dataTransfer.getData("text/plain"))
    const updatedDeal = { ...dealData, stage: title }
    onEditClick(updatedDeal)
  }

  return (
    <div className="flex flex-col w-80 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
      {/* Column Header */}
      <div className={`${color} text-white p-4 rounded-t-lg`}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm">{title}</h3>
          <div className="flex items-center space-x-2">
            <span className="bg-white/20 px-2 py-1 rounded-full text-xs font-medium">{deals.length}</span>
            <button onClick={onAddClick} className="p-1 hover:bg-white/20 rounded-full transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Column Content */}
      <div
        className="flex-1 p-3 space-y-3 min-h-[200px] max-h-[calc(100vh-200px)] overflow-y-auto"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {deals.map((deal) => (
          <div
            key={deal.id}
            draggable
            onDragStart={(e) => handleDragStart(e, deal)}
            onClick={() => onEditClick(deal)}
            className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all cursor-pointer group"
          >
            {/* Deal Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                {deal.orderData ? (
                  <ShoppingCart className="w-4 h-4 text-blue-600" />
                ) : (
                  <Package className="w-4 h-4 text-green-600" />
                )}
                <span className="text-xs font-medium text-gray-500">{deal.orderData ? "COMMANDE" : "DEAL"}</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteClick(deal.id)
                }}
                className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
              >
                ×
              </button>
            </div>

            {/* Deal Content */}
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-900 text-sm line-clamp-1">
                {deal.reference || `Deal #${deal.id}`}
              </h4>

              <div className="flex items-center space-x-1 text-xs text-gray-600">
                <User className="w-3 h-3" />
                <span className="line-clamp-1">{deal.client}</span>
              </div>

              {deal.company && <div className="text-xs text-gray-500 line-clamp-1">{deal.company}</div>}

              {/* Order specific info */}
              {deal.orderData && (
                <div className="space-y-1">
                  <div className="flex items-center space-x-1 text-xs text-gray-600">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(deal.orderData.date).toLocaleDateString()}</span>
                  </div>

                  {deal.orderData.items && deal.orderData.items.length > 0 && (
                    <div className="text-xs text-gray-500">{deal.orderData.items.length} article(s)</div>
                  )}

                  {deal.orderData.deliveryAddress && (
                    <div className="text-xs text-gray-500 line-clamp-2">📍 {deal.orderData.deliveryAddress}</div>
                  )}
                </div>
              )}

              {/* Products info for deals */}
              {!deal.orderData && deal.products && deal.products.length > 0 && (
                <div className="text-xs text-gray-500">{deal.products.length} produit(s) sélectionné(s)</div>
              )}
            </div>

            {/* Deal Footer */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center space-x-1">
                <Euro className="w-3 h-3 text-gray-400" />
                <span className="text-sm font-bold text-gray-900">{deal.amount?.toLocaleString() || 0}€</span>
              </div>

              {deal.orderData && (
                <div className="flex items-center space-x-1">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      deal.orderData.status === "delivered"
                        ? "bg-green-500"
                        : deal.orderData.status === "shipped"
                          ? "bg-blue-500"
                          : deal.orderData.status === "confirmed"
                            ? "bg-yellow-500"
                            : deal.orderData.status === "cancelled"
                              ? "bg-red-500"
                              : "bg-gray-400"
                    }`}
                  ></div>
                  <span className="text-xs text-gray-500 capitalize">{deal.orderData.status}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {deals.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <div className="text-sm">Aucun élément</div>
            <button onClick={onAddClick} className="mt-2 text-xs text-blue-600 hover:text-blue-800 transition-colors">
              + Ajouter
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
