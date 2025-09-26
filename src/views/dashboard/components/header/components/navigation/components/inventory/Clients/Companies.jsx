"use client"

import { useState } from "react"
import Header from "../../../../../Header"
import {
  Plus,
  Search,
  Building2,
  Phone,
  Mail,
  Globe,
  MapPin,
  Users,
  DollarSign,
  Edit,
  Trash2,
  X,
  Upload,
  Filter,
  Download,
  Calendar,
  FileText,
  TrendingUp,
  Star,
} from "lucide-react"

function Companies() {
  const [companies, setCompanies] = useState([
    {
      id: 1,
      name: "TechCorp Solutions",
      sector: "Technologie",
      status: "client", // prospect, client, partner
      contactPerson: "Marie Dubois",
      email: "contact@techcorp.com",
      phone: "01 23 45 67 89",
      website: "www.techcorp.com",
      address: "123 Avenue des Champs-Élysées, 75008 Paris",
      siret: "12345678901234",
      vatNumber: "FR12345678901",
      revenue: "2500000",
      employees: 150,
      logo: null,
      notes: "Client stratégique depuis 2020",
      created: "2025-01-15",
      lastContact: "2025-06-20",
    },
    {
      id: 2,
      name: "Green Energy Ltd",
      sector: "Énergie",
      status: "prospect",
      contactPerson: "Jean Martin",
      email: "info@greenenergy.com",
      phone: "01 98 76 54 32",
      website: "www.greenenergy.com",
      address: "456 Rue de la République, 69002 Lyon",
      siret: "98765432109876",
      vatNumber: "FR98765432109",
      revenue: "5000000",
      employees: 75,
      logo: null,
      notes: "Prospect intéressé par nos solutions",
      created: "2025-02-10",
      lastContact: "2025-06-18",
    },
    {
      id: 3,
      name: "Design Studio Pro",
      sector: "Design",
      status: "partner",
      contactPerson: "Sophie Leroy",
      email: "hello@designstudio.com",
      phone: "04 56 78 90 12",
      website: "www.designstudio.com",
      address: "789 Boulevard Saint-Germain, 75006 Paris",
      siret: "11223344556677",
      vatNumber: "FR11223344556",
      revenue: "800000",
      employees: 25,
      logo: null,
      notes: "Partenaire créatif de confiance",
      created: "2025-03-05",
      lastContact: "2025-06-19",
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingCompany, setEditingCompany] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [newCompany, setNewCompany] = useState({
    name: "",
    sector: "",
    status: "prospect",
    contactPerson: "",
    email: "",
    phone: "",
    website: "",
    address: "",
    siret: "",
    vatNumber: "",
    revenue: "",
    employees: "",
    logo: null,
    notes: "",
    created: new Date().toISOString().split("T")[0],
    lastContact: new Date().toISOString().split("T")[0],
  })
  const [logoPreview, setLogoPreview] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [filters, setFilters] = useState({
    status: "all", // 'all', 'prospect', 'client', 'partner'
    sector: "all",
    size: "all", // 'all', 'small', 'medium', 'large'
    showFilters: false,
  })

  const sectors = [
    "Technologie",
    "Finance",
    "Santé",
    "Éducation",
    "Commerce",
    "Industrie",
    "Services",
    "Énergie",
    "Transport",
    "Immobilier",
    "Design",
    "Marketing",
    "Autre",
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const company = {
        id: editingCompany ? editingCompany.id : Date.now(),
        name: newCompany.name,
        sector: newCompany.sector,
        status: newCompany.status,
        contactPerson: newCompany.contactPerson,
        email: newCompany.email,
        phone: newCompany.phone,
        website: newCompany.website,
        address: newCompany.address,
        siret: newCompany.siret,
        vatNumber: newCompany.vatNumber,
        revenue: newCompany.revenue,
        employees: Number.parseInt(newCompany.employees) || 0,
        logo: newCompany.logo,
        notes: newCompany.notes,
        created: editingCompany ? editingCompany.created : newCompany.created,
        lastContact: newCompany.lastContact,
      }

      if (editingCompany) {
        setCompanies((prev) => prev.map((c) => (c.id === editingCompany.id ? company : c)))
      } else {
        setCompanies((prev) => [...prev, company])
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
    setEditingCompany(null)
    setNewCompany({
      name: "",
      sector: "",
      status: "prospect",
      contactPerson: "",
      email: "",
      phone: "",
      website: "",
      address: "",
      siret: "",
      vatNumber: "",
      revenue: "",
      employees: "",
      logo: null,
      notes: "",
      created: new Date().toISOString().split("T")[0],
      lastContact: new Date().toISOString().split("T")[0],
    })
    setLogoPreview(null)
  }

  const handleEdit = (company) => {
    setEditingCompany(company)
    setNewCompany({
      name: company.name,
      sector: company.sector,
      status: company.status,
      contactPerson: company.contactPerson,
      email: company.email,
      phone: company.phone,
      website: company.website,
      address: company.address,
      siret: company.siret,
      vatNumber: company.vatNumber,
      revenue: company.revenue,
      employees: company.employees.toString(),
      logo: company.logo,
      notes: company.notes,
      created: company.created,
      lastContact: company.lastContact,
    })
    setLogoPreview(company.logo)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette entreprise ?")) {
      setCompanies((prev) => prev.filter((company) => company.id !== id))
    }
  }

  const handleLogoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setNewCompany((prev) => ({ ...prev, logo: reader.result }))
        setLogoPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const filteredCompanies = companies.filter((company) => {
    // Filtre par nom, secteur, contact
    const matchesSearch =
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.email.toLowerCase().includes(searchQuery.toLowerCase())

    // Filtre par statut
    let matchesStatus = true
    if (filters.status !== "all") {
      matchesStatus = company.status === filters.status
    }

    // Filtre par secteur
    let matchesSector = true
    if (filters.sector !== "all") {
      matchesSector = company.sector === filters.sector
    }

    // Filtre par taille
    let matchesSize = true
    if (filters.size !== "all") {
      const employees = company.employees
      if (filters.size === "small") {
        matchesSize = employees < 50
      } else if (filters.size === "medium") {
        matchesSize = employees >= 50 && employees < 250
      } else if (filters.size === "large") {
        matchesSize = employees >= 250
      }
    }

    return matchesSearch && matchesStatus && matchesSector && matchesSize
  })

  const prospects = companies.filter((c) => c.status === "prospect")
  const clients = companies.filter((c) => c.status === "client")
  const partners = companies.filter((c) => c.status === "partner")
  const totalRevenue = companies
    .filter((c) => c.status === "client")
    .reduce((sum, c) => sum + Number.parseFloat(c.revenue || 0), 0)

  const getStatusBadge = (status) => {
    switch (status) {
      case "prospect":
        return "bg-yellow-100 text-yellow-800"
      case "client":
        return "bg-green-100 text-green-800"
      case "partner":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case "prospect":
        return "Prospect"
      case "client":
        return "Client"
      case "partner":
        return "Partenaire"
      default:
        return "Inconnu"
    }
  }

  const getCompanySize = (employees) => {
    if (employees < 50) return "Petite"
    if (employees < 250) return "Moyenne"
    return "Grande"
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
                <Building2 className="w-8 h-8 mr-3 text-blue-600" />
                Gestion des Entreprises
              </h1>
              <p className="text-white mt-2">Gérez vos entreprises clientes, prospects et partenaires</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Entreprises</p>
                  <p className="text-2xl font-bold text-gray-900">{companies.length}</p>
                </div>
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Prospects</p>
                  <p className="text-2xl font-bold text-yellow-600">{prospects.length}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-yellow-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Clients</p>
                  <p className="text-2xl font-bold text-green-600">{clients.length}</p>
                </div>
                <Users className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Partenaires</p>
                  <p className="text-2xl font-bold text-blue-600">{partners.length}</p>
                </div>
                <Star className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">CA Total</p>
                  <p className="text-2xl font-bold text-purple-600">{(totalRevenue / 1000000).toFixed(1)}M€</p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-600" />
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
                  placeholder="Rechercher une entreprise..."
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
                  {showForm ? "Annuler" : "Nouvelle Entreprise"}
                </button>
              </div>
            </div>

            {/* Filtres avancés */}
            {filters.showFilters && (
              <div className="border-t border-gray-200 p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                    <select
                      value={filters.status}
                      onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="all">Tous les statuts</option>
                      <option value="prospect">Prospects</option>
                      <option value="client">Clients</option>
                      <option value="partner">Partenaires</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Secteur</label>
                    <select
                      value={filters.sector}
                      onChange={(e) => setFilters({ ...filters, sector: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="all">Tous les secteurs</option>
                      {sectors.map((sector) => (
                        <option key={sector} value={sector}>
                          {sector}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Taille</label>
                    <select
                      value={filters.size}
                      onChange={(e) => setFilters({ ...filters, size: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="all">Toutes les tailles</option>
                      <option value="small">Petite (&lt; 50)</option>
                      <option value="medium">Moyenne (50-249)</option>
                      <option value="large">Grande (≥ 250)</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={() => setFilters({ status: "all", sector: "all", size: "all", showFilters: true })}
                      className="w-full px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors border border-gray-300"
                    >
                      Réinitialiser
                    </button>
                  </div>
                </div>

                {/* Indicateurs de filtres actifs */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {filters.status !== "all" && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {getStatusLabel(filters.status)}
                      <button
                        onClick={() => setFilters({ ...filters, status: "all" })}
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.sector !== "all" && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {filters.sector}
                      <button
                        onClick={() => setFilters({ ...filters, sector: "all" })}
                        className="ml-2 text-green-600 hover:text-green-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.size !== "all" && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {filters.size === "small" ? "Petite" : filters.size === "medium" ? "Moyenne" : "Grande"}
                      <button
                        onClick={() => setFilters({ ...filters, size: "all" })}
                        className="ml-2 text-purple-600 hover:text-purple-800"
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
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingCompany ? "Modifier l'Entreprise" : "Nouvelle Entreprise"}
                </h2>
                <button
                  onClick={resetForm}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-8">
                {/* Logo Upload */}
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    {logoPreview ? (
                      <img
                        src={logoPreview || "/placeholder.svg"}
                        alt="Logo"
                        className="w-20 h-20 object-cover rounded-lg border-4 border-gray-200"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center border-4 border-gray-200">
                        <Building2 className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="flex items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                      <Upload className="w-4 h-4 mr-2" />
                      Choisir un logo
                      <input
                        type="file"
                        accept="image/png, image/jpeg"
                        onChange={handleLogoChange}
                        className="hidden"
                      />
                    </label>
                    <p className="text-xs text-gray-500 mt-1">PNG ou JPEG, max 5MB</p>
                  </div>
                </div>

                {/* Informations générales */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                    Informations générales
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nom de l'entreprise *</label>
                      <input
                        type="text"
                        value={newCompany.name}
                        onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Secteur d'activité</label>
                      <select
                        value={newCompany.sector}
                        onChange={(e) => setNewCompany({ ...newCompany, sector: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      >
                        <option value="">Sélectionner un secteur</option>
                        {sectors.map((sector) => (
                          <option key={sector} value={sector}>
                            {sector}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Statut *</label>
                      <select
                        value={newCompany.status}
                        onChange={(e) => setNewCompany({ ...newCompany, status: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
                      >
                        <option value="prospect">Prospect</option>
                        <option value="client">Client</option>
                        <option value="partner">Partenaire</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Contact principal</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="text"
                          value={newCompany.contactPerson}
                          onChange={(e) => setNewCompany({ ...newCompany, contactPerson: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Nom du contact principal"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nombre d'employés</label>
                      <input
                        type="number"
                        value={newCompany.employees}
                        onChange={(e) => setNewCompany({ ...newCompany, employees: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        min="0"
                        placeholder="Nombre d'employés"
                      />
                    </div>
                  </div>
                </div>

                {/* Coordonnées */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Phone className="w-5 h-5 mr-2 text-blue-600" />
                    Coordonnées
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="email"
                          value={newCompany.email}
                          onChange={(e) => setNewCompany({ ...newCompany, email: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="tel"
                          value={newCompany.phone}
                          onChange={(e) => setNewCompany({ ...newCompany, phone: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Site web</label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="url"
                          value={newCompany.website}
                          onChange={(e) => setNewCompany({ ...newCompany, website: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="https://www.exemple.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Chiffre d'affaires (€)</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="number"
                          value={newCompany.revenue}
                          onChange={(e) => setNewCompany({ ...newCompany, revenue: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          min="0"
                          placeholder="Chiffre d'affaires annuel"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
                        <textarea
                          value={newCompany.address}
                          onChange={(e) => setNewCompany({ ...newCompany, address: e.target.value })}
                          rows={2}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Adresse complète de l'entreprise"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Informations légales */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-blue-600" />
                    Informations légales
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">SIRET</label>
                      <input
                        type="text"
                        value={newCompany.siret}
                        onChange={(e) => setNewCompany({ ...newCompany, siret: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="12345678901234"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Numéro TVA</label>
                      <input
                        type="text"
                        value={newCompany.vatNumber}
                        onChange={(e) => setNewCompany({ ...newCompany, vatNumber: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="FR12345678901"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Dernier contact</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="date"
                          value={newCompany.lastContact}
                          onChange={(e) => setNewCompany({ ...newCompany, lastContact: e.target.value })}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                      <textarea
                        value={newCompany.notes}
                        onChange={(e) => setNewCompany({ ...newCompany, notes: e.target.value })}
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Notes et commentaires sur l'entreprise..."
                      />
                    </div>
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
                      <>{editingCompany ? "Mettre à jour" : "Créer l'Entreprise"}</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Companies Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCompanies.map((company) => (
            <div key={company.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {company.logo ? (
                      <img
                        src={company.logo || "/placeholder.svg"}
                        alt={company.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{company.name}</h3>
                      <p className="text-sm text-gray-500">{company.sector}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(company.status)}`}>
                    {getStatusLabel(company.status)}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-2 text-gray-400" />
                    {company.contactPerson || "Contact non renseigné"}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    {company.email}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                    {company.phone || "Non renseigné"}
                  </div>
                  {company.website && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Globe className="w-4 h-4 mr-2 text-gray-400" />
                      <a
                        href={company.website.startsWith("http") ? company.website : `https://${company.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800"
                      >
                        {company.website}
                      </a>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-gray-500">Employés:</span>
                    <div className="font-medium">
                      {company.employees} ({getCompanySize(company.employees)})
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">CA:</span>
                    <div className="font-medium">
                      {company.revenue ? `${(Number.parseFloat(company.revenue) / 1000000).toFixed(1)}M€` : "N/A"}
                    </div>
                  </div>
                </div>

                {company.notes && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded-lg line-clamp-2">{company.notes}</p>
                  </div>
                )}

                <div className="text-xs text-gray-500 mb-4">
                  <div>Créé le {new Date(company.created).toLocaleDateString()}</div>
                  <div>Dernier contact: {new Date(company.lastContact).toLocaleDateString()}</div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleEdit(company)}
                    className="flex items-center px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(company.id)}
                    className="flex items-center px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune entreprise trouvée</h3>
            <p className="text-gray-500 mb-6">
              {searchQuery || filters.status !== "all" || filters.sector !== "all" || filters.size !== "all"
                ? "Aucune entreprise ne correspond à vos critères."
                : "Commencez par ajouter votre première entreprise."}
            </p>
            {!searchQuery && filters.status === "all" && filters.sector === "all" && filters.size === "all" && (
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5 mr-2" />
                Ajouter une Entreprise
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Companies
