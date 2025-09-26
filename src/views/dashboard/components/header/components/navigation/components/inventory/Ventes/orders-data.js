// Base de données centralisée des commandes
export const ordersData = [
  {
    id: 1,
    orderNumber: "CMD-2025-001",
    customerName: "TechCorp Solutions",
    customerEmail: "contact@techcorp.com",
    date: "2025-06-22",
    status: "confirmed", // pending, confirmed, preparing, shipped, delivered, cancelled
    stage: "Valider", // Pour le Board Kanban
    items: [
      { productName: "Kitchen", quantity: 2, unitPrice: 541, total: 1082 },
      { productName: "Table", quantity: 1, unitPrice: 450, total: 450 },
    ],
    subtotal: 1532,
    tax: 306.4,
    total: 1838.4,
    notes: "Livraison urgente demandée",
    deliveryAddress: "123 Avenue des Champs-Élysées, 75008 Paris",
    // Champs additionnels pour compatibilité avec Board
    reference: "CMD-2025-001",
    amount: 1838.4,
    currency: "Euro",
    client: "TechCorp Solutions (contact@techcorp.com)",
    company: "TechCorp Solutions",
  },
  {
    id: 2,
    orderNumber: "CMD-2025-002",
    customerName: "Green Energy Ltd",
    customerEmail: "info@greenenergy.com",
    date: "2025-06-21",
    status: "shipped",
    stage: "En cours de prépaiement",
    items: [{ productName: "Audi", quantity: 1, unitPrice: 120000, total: 120000 }],
    subtotal: 120000,
    tax: 24000,
    total: 144000,
    notes: "Commande spéciale - véhicule de direction",
    deliveryAddress: "456 Rue de la République, 69002 Lyon",
    reference: "CMD-2025-002",
    amount: 144000,
    currency: "Euro",
    client: "Green Energy Ltd (info@greenenergy.com)",
    company: "Green Energy Ltd",
  },
  {
    id: 3,
    orderNumber: "CMD-2025-003",
    customerName: "Design Studio Pro",
    customerEmail: "hello@designstudio.com",
    date: "2025-06-20",
    status: "pending",
    stage: "En attentes de validation",
    items: [{ productName: "Table", quantity: 3, unitPrice: 450, total: 1350 }],
    subtotal: 1350,
    tax: 270,
    total: 1620,
    notes: "",
    deliveryAddress: "789 Boulevard Saint-Germain, 75006 Paris",
    reference: "CMD-2025-003",
    amount: 1620,
    currency: "Euro",
    client: "Design Studio Pro (hello@designstudio.com)",
    company: "Design Studio Pro",
  },
  {
    id: 4,
    orderNumber: "CMD-2025-004",
    customerName: "Innovation Labs",
    customerEmail: "contact@innovationlabs.com",
    date: "2025-06-19",
    status: "delivered",
    stage: "Clôturée",
    items: [
      { productName: "MacBook Pro", quantity: 5, unitPrice: 2499, total: 12495 },
      { productName: "iPhone 15 Pro", quantity: 10, unitPrice: 1199, total: 11990 },
    ],
    subtotal: 24485,
    tax: 4897,
    total: 29382,
    notes: "Commande pour équipement bureau",
    deliveryAddress: "321 Rue de Rivoli, 75001 Paris",
    reference: "CMD-2025-004",
    amount: 29382,
    currency: "Euro",
    client: "Innovation Labs (contact@innovationlabs.com)",
    company: "Innovation Labs",
  },
  {
    id: 5,
    orderNumber: "CMD-2025-005",
    customerName: "StartUp Tech",
    customerEmail: "hello@startuptech.com",
    date: "2025-06-18",
    status: "cancelled",
    stage: "Annuler",
    items: [{ productName: "Bureau ergonomique", quantity: 2, unitPrice: 650, total: 1300 }],
    subtotal: 1300,
    tax: 260,
    total: 1560,
    notes: "Annulation demandée par le client",
    deliveryAddress: "654 Avenue Montaigne, 75008 Paris",
    reference: "CMD-2025-005",
    amount: 1560,
    currency: "Euro",
    client: "StartUp Tech (hello@startuptech.com)",
    company: "StartUp Tech",
  },
]

// Mapping des statuts de commande vers les étapes du Board
export const statusToStageMapping = {
  pending: "En attentes de validation",
  confirmed: "Valider",
  preparing: "En attente de paiement",
  shipped: "En cours de prépaiement",
  delivered: "Clôturée",
  cancelled: "Annuler",
}

// Mapping inverse pour convertir les étapes vers les statuts
export const stageToStatusMapping = {
  "En attentes de validation": "pending",
  "Valider": "confirmed",
  "En attente de paiement": "preparing",
  "Payer": "confirmed",
  "En cours de prépaiement": "shipped",
  "Livrée": "delivered",
  "Annuler": "cancelled",
  "Clôturée": "delivered",
}

// Fonctions utilitaires
export const getAllOrders = () => {
  return ordersData
}

export const getOrderById = (id) => {
  return ordersData.find((order) => order.id === id)
}

export const getOrdersByStatus = (status) => {
  return ordersData.filter((order) => order.status === status)
}

export const getOrdersByStage = (stage) => {
  return ordersData.filter((order) => order.stage === stage)
}

export const getTotalRevenue = () => {
  return ordersData.reduce((sum, order) => sum + order.total, 0)
}

export const getOrdersStats = () => {
  const total = ordersData.length
  const pending = ordersData.filter((o) => o.status === "pending").length
  const confirmed = ordersData.filter((o) => o.status === "confirmed").length
  const shipped = ordersData.filter((o) => o.status === "shipped").length
  const delivered = ordersData.filter((o) => o.status === "delivered").length
  const cancelled = ordersData.filter((o) => o.status === "cancelled").length
  const revenue = ordersData.filter((o) => o.status === "delivered").reduce((sum, o) => sum + o.total, 0)

  return {
    total,
    pending,
    confirmed,
    shipped,
    delivered,
    cancelled,
    revenue,
  }
}

// Fonction pour convertir une commande en deal pour le Board
export const orderToDeal = (order) => {
  return {
    id: order.id,
    reference: order.orderNumber,
    amount: order.total,
    currency: order.currency,
    client: order.client,
    company: order.company,
    stage: order.stage,
    orderData: order, // Données complètes de la commande
    products: order.items.map((item) => ({
      id: item.productName,
      name: item.productName,
      quantity: item.quantity,
      price: item.unitPrice.toString(),
      currency: "€",
      total: item.total,
    })),
  }
}

// Fonction pour convertir un deal en commande
export const dealToOrder = (deal) => {
  return {
    id: deal.id,
    orderNumber: deal.reference,
    customerName: deal.client?.split(" (")[0] || deal.client,
    customerEmail: deal.client?.match(/$$([^)]+)$$/)?.[1] || "",
    date: new Date().toISOString().split("T")[0],
    status: stageToStatusMapping[deal.stage] || "pending",
    stage: deal.stage,
    items: deal.products?.map((product) => ({
      productName: product.name,
      quantity: product.quantity,
      unitPrice: Number.parseFloat(product.price.replace(",", "")),
      total: product.quantity * Number.parseFloat(product.price.replace(",", "")),
    })) || [],
    subtotal: deal.amount / 1.2, // Approximation sans TVA
    tax: deal.amount * 0.2 / 1.2, // TVA approximative
    total: deal.amount,
    notes: deal.notes || "",
    deliveryAddress: deal.deliveryAddress || "",
    reference: deal.reference,
    amount: deal.amount,
    currency: deal.currency,
    client: deal.client,
    company: deal.company,
  }
}
