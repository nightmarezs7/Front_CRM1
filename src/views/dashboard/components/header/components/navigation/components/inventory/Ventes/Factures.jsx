"use client"

import { useState } from "react"
import Header from "../../../../../Header"
import {
  Plus,
  Search,
  FileText,
  Edit,
  Trash2,
  X,
  Filter,
  Download,
  Calendar,
  User,
  Package,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  Eye,
  Send,
  Printer,
} from "lucide-react"

function Factures() {
  const [invoices, setInvoices] = useState([
    {
      id: 1,
      invoiceNumber: "FACT-2025-001",
      customerName: "TechCorp Solutions",
      customerEmail: "contact@techcorp.com",
      customerAddress: "123 Avenue des Champs-Élysées, 75008 Paris",
      issueDate: "2025-06-22",
      dueDate: "2025-07-22",
      status: "sent", // draft, sent, paid, overdue, cancelled
      items: [
        { description: "Kitchen", quantity: 2, unitPrice: 541, total: 1082 },
        { description: "Table", quantity: 1, unitPrice: 450, total: 450 },
      ],
      subtotal: 1532,
      tax: 306.4,
      total: 1838.4,
      notes: "Merci pour votre confiance",
      paymentTerms: "Paiement à 30 jours",
      paidDate: null,
      paidAmount: 0,
    },
    {
      id: 2,
      invoiceNumber: "FACT-2025-002",
      customerName: "Green Energy Ltd",
      customerEmail: "info@greenenergy.com",
      customerAddress: "456 Rue de la République, 69002 Lyon",
      issueDate: "2025-06-20",
      dueDate: "2025-07-20",
      status: "paid",
      items: [{ description: "Audi", quantity: 1, unitPrice: 120000, total: 120000 }],
      subtotal: 120000,
      tax: 24000,
      total: 144000,
      notes: "Facture pour véhicule de direction",
      paymentTerms: "Paiement à 30 jours",
      paidDate: "2025-06-25",
      paidAmount: 144000,
    },
    {
      id: 3,
      invoiceNumber: "FACT-2025-003",
      customerName: "Design Studio Pro",
      customerEmail: "hello@designstudio.com",
      customerAddress: "789 Boulevard Saint-Germain, 75006 Paris",
      issueDate: "2025-05-15",
      dueDate: "2025-06-15",
      status: "overdue",
      items: [{ description: "Table", quantity: 3, unitPrice: 450, total: 1350 }],
      subtotal: 1350,
      tax: 270,
      total: 1620,
      notes: "",
      paymentTerms: "Paiement à 30 jours",
      paidDate: null,
      paidAmount: 0,
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [editingInvoice, setEditingInvoice] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [newInvoice, setNewInvoice] = useState({
    customerName: "",
    customerEmail: "",
    customerAddress: "",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    status: "draft",
    items: [{ description: "", quantity: 1, unitPrice: 0 }],
    notes: "",
    paymentTerms: "Paiement à 30 jours",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [filters, setFilters] = useState({
    status: "all",
    dateRange: "all",
    showFilters: false,
  })

  const calculateInvoiceTotals = (items) => {
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
    const tax = subtotal * 0.2 // 20% TVA
    const total = subtotal + tax
    return { subtotal, tax, total }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const items = newInvoice.items.map((item) => ({
        ...item,
        total: item.quantity * item.unitPrice,
      }))

      const { subtotal, tax, total } = calculateInvoiceTotals(items)

      const invoice = {
        id: editingInvoice ? editingInvoice.id : Date.now(),
        invoiceNumber: editingInvoice
          ? editingInvoice.invoiceNumber
          : `FACT-2025-${String(invoices.length + 1).padStart(3, "0")}`,
        customerName: newInvoice.customerName,
        customerEmail: newInvoice.customerEmail,
        customerAddress: newInvoice.customerAddress,
        issueDate: newInvoice.issueDate,
        dueDate: newInvoice.dueDate,
        status: newInvoice.status,
        items,
        subtotal,
        tax,
        total,
        notes: newInvoice.notes,
        paymentTerms: newInvoice.paymentTerms,
        paidDate: editingInvoice ? editingInvoice.paidDate : null,
        paidAmount: editingInvoice ? editingInvoice.paidAmount : 0,
      }

      if (editingInvoice) {
        setInvoices((prev) => prev.map((i) => (i.id === editingInvoice.id ? invoice : i)))
      } else {
        setInvoices((prev) => [...prev, invoice])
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
    setEditingInvoice(null)
    setNewInvoice({
      customerName: "",
      customerEmail: "",
      customerAddress: "",
      issueDate: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      status: "draft",
      items: [{ description: "", quantity: 1, unitPrice: 0 }],
      notes: "",
      paymentTerms: "Paiement à 30 jours",
    })
  }

  const handleEdit = (invoice) => {
    setEditingInvoice(invoice)
    setNewInvoice({
      customerName: invoice.customerName,
      customerEmail: invoice.customerEmail,
      customerAddress: invoice.customerAddress,
      issueDate: invoice.issueDate,
      dueDate: invoice.dueDate,
      status: invoice.status,
      items: [...invoice.items],
      notes: invoice.notes,
      paymentTerms: invoice.paymentTerms,
    })
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette facture ?")) {
      setInvoices((prev) => prev.filter((invoice) => invoice.id !== id))
    }
  }

  const handleViewDetails = (invoice) => {
    setSelectedInvoice(invoice)
    setShowDetails(true)
  }

  const handleMarkAsPaid = (id) => {
    setInvoices((prev) =>
      prev.map((invoice) =>
        invoice.id === id
          ? {
              ...invoice,
              status: "paid",
              paidDate: new Date().toISOString().split("T")[0],
              paidAmount: invoice.total,
            }
          : invoice,
      ),
    )
  }

  const handleSendInvoice = (id) => {
    setInvoices((prev) =>
      prev.map((invoice) =>
        invoice.id === id && invoice.status === "draft" ? { ...invoice, status: "sent" } : invoice,
      ),
    )
    alert("Facture envoyée par email !")
  }

  const addItem = () => {
    setNewInvoice({
      ...newInvoice,
      items: [...newInvoice.items, { description: "", quantity: 1, unitPrice: 0 }],
    })
  }

  const removeItem = (index) => {
    const items = newInvoice.items.filter((_, i) => i !== index)
    setNewInvoice({ ...newInvoice, items })
  }

  const updateItem = (index, field, value) => {
    const items = [...newInvoice.items]
    items[index][field] = value
    setNewInvoice({ ...newInvoice, items })
  }

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.customerEmail.toLowerCase().includes(searchQuery.toLowerCase())

    let matchesStatus = true
    if (filters.status !== "all") {
      matchesStatus = invoice.status === filters.status
    }

    let matchesDate = true
    if (filters.dateRange !== "all") {
      const invoiceDate = new Date(invoice.issueDate)
      const today = new Date()

      if (filters.dateRange === "today") {
        matchesDate = invoiceDate.toDateString() === today.toDateString()
      } else if (filters.dateRange === "week") {
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
        matchesDate = invoiceDate >= weekAgo
      } else if (filters.dateRange === "month") {
        const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
        matchesDate = invoiceDate >= monthAgo
      }
    }

    return matchesSearch && matchesStatus && matchesDate
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case "draft":
        return "bg-gray-100 text-gray-800"
      case "sent":
        return "bg-blue-100 text-blue-800"
      case "paid":
        return "bg-green-100 text-green-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case "draft":
        return "Brouillon"
      case "sent":
        return "Envoyée"
      case "paid":
        return "Payée"
      case "overdue":
        return "En retard"
      case "cancelled":
        return "Annulée"
      default:
        return "Inconnu"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "draft":
        return <Edit className="w-4 h-4" />
      case "sent":
        return <Send className="w-4 h-4" />
      case "paid":
        return <CheckCircle className="w-4 h-4" />
      case "overdue":
        return <AlertTriangle className="w-4 h-4" />
      case "cancelled":
        return <X className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const draftInvoices = invoices.filter((i) => i.status === "draft")
  const sentInvoices = invoices.filter((i) => i.status === "sent")
  const paidInvoices = invoices.filter((i) => i.status === "paid")
  const overdueInvoices = invoices.filter((i) => i.status === "overdue")
  const totalRevenue = invoices.filter((i) => i.status === "paid").reduce((sum, i) => sum + i.total, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 bg-blue-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center">
                <FileText className="w-8 h-8 mr-3 text-blue-600" />
                Gestion des Factures
              </h1>
              <p className="text-white mt-2">Créez et gérez toutes vos factures clients</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Factures</p>
                  <p className="text-2xl font-bold text-gray-900">{invoices.length}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Brouillons</p>
                  <p className="text-2xl font-bold text-gray-600">{draftInvoices.length}</p>
                </div>
                <Edit className="w-8 h-8 text-gray-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Envoyées</p>
                  <p className="text-2xl font-bold text-blue-600">{sentInvoices.length}</p>
                </div>
                <Send className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Payées</p>
                  <p className="text-2xl font-bold text-green-600">{paidInvoices.length}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">En retard</p>
                  <p className="text-2xl font-bold text-red-600">{overdueInvoices.length}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">CA Encaissé</p>
                  <p className="text-2xl font-bold text-green-600">{(totalRevenue / 1000).toFixed(0)}K€</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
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
                  placeholder="Rechercher une facture..."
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
                  {showForm ? "Annuler" : "Nouvelle Facture"}
                </button>
              </div>
            </div>

            {/* Filtres avancés */}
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
                      <option value="draft">Brouillons</option>
                      <option value="sent">Envoyées</option>
                      <option value="paid">Payées</option>
                      <option value="overdue">En retard</option>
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

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingInvoice ? "Modifier la Facture" : "Nouvelle Facture"}
                </h2>
                <button
                  onClick={resetForm}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Customer Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <User className="w-5 h-5 mr-2 text-blue-600" />
                    Informations client
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nom du client *</label>
                      <input
                        type="text"
                        value={newInvoice.customerName}
                        onChange={(e) => setNewInvoice({ ...newInvoice, customerName: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email du client *</label>
                      <input
                        type="email"
                        value={newInvoice.customerEmail}
                        onChange={(e) => setNewInvoice({ ...newInvoice, customerEmail: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Adresse du client</label>
                      <textarea
                        value={newInvoice.customerAddress}
                        onChange={(e) => setNewInvoice({ ...newInvoice, customerAddress: e.target.value })}
                        rows={2}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Adresse complète du client"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date d'émission *</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="date"
                          value={newInvoice.issueDate}
                          onChange={(e) => setNewInvoice({ ...newInvoice, issueDate: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date d'échéance *</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="date"
                          value={newInvoice.dueDate}
                          onChange={(e) => setNewInvoice({ ...newInvoice, dueDate: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Statut *</label>
                      <select
                        value={newInvoice.status}
                        onChange={(e) => setNewInvoice({ ...newInvoice, status: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
                      >
                        <option value="draft">Brouillon</option>
                        <option value="sent">Envoyée</option>
                        <option value="paid">Payée</option>
                        <option value="overdue">En retard</option>
                        <option value="cancelled">Annulée</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Conditions de paiement</label>
                      <input
                        type="text"
                        value={newInvoice.paymentTerms}
                        onChange={(e) => setNewInvoice({ ...newInvoice, paymentTerms: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Ex: Paiement à 30 jours"
                      />
                    </div>
                  </div>
                </div>

                {/* Invoice Items */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                      <Package className="w-5 h-5 mr-2 text-blue-600" />
                      Lignes de facturation
                    </h3>
                    <button
                      type="button"
                      onClick={addItem}
                      className="flex items-center px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Ajouter une ligne
                    </button>
                  </div>

                  <div className="space-y-4">
                    {newInvoice.items.map((item, index) => (
                      <div key={index} className="grid grid-cols-12 gap-4 items-end">
                        <div className="col-span-5">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                          <input
                            type="text"
                            value={item.description}
                            onChange={(e) => updateItem(index, "description", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="Description du produit/service"
                            required
                          />
                        </div>

                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Quantité</label>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => updateItem(index, "quantity", Number.parseInt(e.target.value))}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            min="1"
                            required
                          />
                        </div>

                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Prix unitaire</label>
                          <input
                            type="number"
                            value={item.unitPrice}
                            onChange={(e) => updateItem(index, "unitPrice", Number.parseFloat(e.target.value))}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            min="0"
                            step="0.01"
                            required
                          />
                        </div>

                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Total</label>
                          <div className="px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 font-medium">
                            {(item.quantity * item.unitPrice).toFixed(2)}€
                          </div>
                        </div>

                        <div className="col-span-1">
                          {newInvoice.items.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeItem(index)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Invoice Summary */}
                  <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Sous-total:</span>
                        <span>
                          {newInvoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0).toFixed(2)}€
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>TVA (20%):</span>
                        <span>
                          {(
                            newInvoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * 0.2
                          ).toFixed(2)}
                          €
                        </span>
                      </div>
                      <div className="flex justify-between text-lg font-bold border-t border-gray-300 pt-2">
                        <span>Total:</span>
                        <span>
                          {(
                            newInvoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * 1.2
                          ).toFixed(2)}
                          €
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={newInvoice.notes}
                    onChange={(e) => setNewInvoice({ ...newInvoice, notes: e.target.value })}
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Notes sur la facture..."
                  />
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
                      <>{editingInvoice ? "Mettre à jour" : "Créer la Facture"}</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Invoice Details Modal */}
        {showDetails && selectedInvoice && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">Détails de la facture</h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => alert("Impression de la facture...")}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Printer className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setShowDetails(false)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Invoice Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{selectedInvoice.invoiceNumber}</h3>
                    <p className="text-gray-600">Émise le {new Date(selectedInvoice.issueDate).toLocaleDateString()}</p>
                    <p className="text-gray-600">
                      Échéance le {new Date(selectedInvoice.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium flex items-center ${getStatusBadge(selectedInvoice.status)}`}
                  >
                    {getStatusIcon(selectedInvoice.status)}
                    <span className="ml-2">{getStatusLabel(selectedInvoice.status)}</span>
                  </span>
                </div>

                {/* Customer Info */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-4">Facturé à</h4>
                  <div className="space-y-2">
                    <div className="font-medium text-gray-900">{selectedInvoice.customerName}</div>
                    <div className="text-gray-600">{selectedInvoice.customerEmail}</div>
                    {selectedInvoice.customerAddress && (
                      <div className="text-gray-600">{selectedInvoice.customerAddress}</div>
                    )}
                  </div>
                </div>

                {/* Invoice Items */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Détail de la facturation</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Description</th>
                          <th className="text-right py-3 px-4 font-medium text-gray-900">Qté</th>
                          <th className="text-right py-3 px-4 font-medium text-gray-900">Prix unitaire</th>
                          <th className="text-right py-3 px-4 font-medium text-gray-900">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedInvoice.items.map((item, index) => (
                          <tr key={index} className="border-b border-gray-100">
                            <td className="py-3 px-4 text-gray-900">{item.description}</td>
                            <td className="py-3 px-4 text-right text-gray-600">{item.quantity}</td>
                            <td className="py-3 px-4 text-right text-gray-600">{item.unitPrice.toFixed(2)}€</td>
                            <td className="py-3 px-4 text-right font-medium text-gray-900">{item.total.toFixed(2)}€</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Invoice Total */}
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Sous-total:</span>
                      <span>{selectedInvoice.subtotal.toFixed(2)}€</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>TVA (20%):</span>
                      <span>{selectedInvoice.tax.toFixed(2)}€</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold border-t border-gray-300 pt-2">
                      <span>Total:</span>
                      <span>{selectedInvoice.total.toFixed(2)}€</span>
                    </div>
                  </div>
                </div>

                {/* Payment Info */}
                {selectedInvoice.status === "paid" && selectedInvoice.paidDate && (
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-green-800 font-medium">
                        Payée le {new Date(selectedInvoice.paidDate).toLocaleDateString()} - Montant:{" "}
                        {selectedInvoice.paidAmount.toFixed(2)}€
                      </span>
                    </div>
                  </div>
                )}

                {/* Payment Terms & Notes */}
                <div className="grid md:grid-cols-2 gap-6">
                  {selectedInvoice.paymentTerms && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Conditions de paiement</h4>
                      <p className="text-gray-600">{selectedInvoice.paymentTerms}</p>
                    </div>
                  )}
                  {selectedInvoice.notes && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Notes</h4>
                      <p className="text-gray-600">{selectedInvoice.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Invoices List */}
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Liste des Factures</h3>
            <div className="space-y-4">
              {filteredInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(invoice.status)}
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium text-gray-900">{invoice.invoiceNumber}</h4>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(invoice.status)}`}
                            >
                              {getStatusLabel(invoice.status)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{invoice.customerName}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                            <span>Émise: {new Date(invoice.issueDate).toLocaleDateString()}</span>
                            <span>Échéance: {new Date(invoice.dueDate).toLocaleDateString()}</span>
                            {invoice.status === "overdue" && (
                              <span className="text-red-600 font-medium">
                                En retard de{" "}
                                {Math.ceil((Date.now() - new Date(invoice.dueDate)) / (1000 * 60 * 60 * 24))} jours
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Total</div>
                        <div className="font-bold text-lg text-gray-900">{invoice.total.toFixed(2)}€</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {invoice.status === "draft" && (
                          <button
                            onClick={() => handleSendInvoice(invoice.id)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Envoyer la facture"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        )}
                        {(invoice.status === "sent" || invoice.status === "overdue") && (
                          <button
                            onClick={() => handleMarkAsPaid(invoice.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Marquer comme payée"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleViewDetails(invoice)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Voir les détails"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(invoice)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Modifier"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(invoice.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredInvoices.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune facture trouvée</h3>
                <p className="text-gray-500 mb-6">
                  {searchQuery || filters.status !== "all" || filters.dateRange !== "all"
                    ? "Aucune facture ne correspond à vos critères."
                    : "Commencez par créer votre première facture."}
                </p>
                {!searchQuery && filters.status === "all" && filters.dateRange === "all" && (
                  <button
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Créer une Facture
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Factures
