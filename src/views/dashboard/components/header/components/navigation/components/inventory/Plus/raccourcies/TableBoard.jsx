"use client"

import { useState } from "react"
import Header from "../../../../../../Header"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart,
  DollarSign,
  Filter,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Clock,
  Package,
  CreditCard,
  AlertTriangle,
  CheckCircle,
  PieChart,
  LineChart,
  Activity,
} from "lucide-react"
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

function AnalyseDonnees() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [selectedMetric, setSelectedMetric] = useState("revenue")
  const [showFilters, setShowFilters] = useState(false)

  // Données simulées pour les analyses
  const kpis = {
    revenue: { value: 125450, change: 12.5, trend: "up" },
    orders: { value: 1247, change: 8.2, trend: "up" },
    customers: { value: 892, change: 15.3, trend: "up" },
    avgOrder: { value: 156.8, change: -2.1, trend: "down" },
    conversion: { value: 3.2, change: 0.5, trend: "up" },
    retention: { value: 68.5, change: 4.2, trend: "up" },
  }

  const revenueData = [
    { month: "Jan", revenue: 85000, orders: 890, customers: 156 },
    { month: "Fév", revenue: 92000, orders: 945, customers: 178 },
    { month: "Mar", revenue: 78000, orders: 820, customers: 145 },
    { month: "Avr", revenue: 105000, orders: 1100, customers: 189 },
    { month: "Mai", revenue: 118000, orders: 1205, customers: 201 },
    { month: "Juin", revenue: 125450, orders: 1247, customers: 215 },
  ]

  const customerSegments = [
    { segment: "Entreprises", count: 245, revenue: 78000, avgOrder: 318.37 },
    { segment: "PME", count: 387, revenue: 32000, avgOrder: 82.69 },
    { segment: "Particuliers", count: 260, revenue: 15450, avgOrder: 59.42 },
  ]

  const paymentStatus = [
    { status: "Payé", count: 1089, amount: 98750, percentage: 87.3 },
    { status: "En attente", count: 98, amount: 15200, percentage: 7.9 },
    { status: "En retard", count: 60, amount: 11500, percentage: 4.8 },
  ]

  const topProducts = [
    { name: "Kitchen Pro", units: 345, sales: 45000, growth: 8.5 },
    { name: "Table Design", units: 289, sales: 38000, growth: -3.2 },
    { name: "Audi A4", units: 210, sales: 32000, growth: 5.1 },
  ]

  const getKpiIcon = (metric) => {
    switch (metric) {
      case "revenue":
        return <DollarSign className="w-6 h-6" />
      case "orders":
        return <ShoppingCart className="w-6 h-6" />
      case "customers":
        return <Users className="w-6 h-6" />
      case "avgOrder":
        return <BarChart3 className="w-6 h-6" />
      case "conversion":
        return <Target className="w-6 h-6" />
      case "retention":
        return <CheckCircle className="w-6 h-6" />
      default:
        return <Activity className="w-6 h-6" />
    }
  }

  const getKpiLabel = (metric) => {
    switch (metric) {
      case "revenue":
        return "Chiffre d'affaires"
      case "orders":
        return "Commandes"
      case "customers":
        return "Clients actifs"
      case "avgOrder":
        return "Panier moyen"
      case "conversion":
        return "Taux conversion"
      case "retention":
        return "Rétention client"
      default:
        return ""
    }
  }

  const formatValue = (metric, value) => {
    switch (metric) {
      case "revenue":
        return `${(value / 1000).toFixed(0)}K€`
      case "avgOrder":
        return `${value.toFixed(2)}€`
      case "conversion":
        return `${value}%`
      case "retention":
        return `${value}%`
      default:
        return value.toLocaleString()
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
                <BarChart3 className="w-8 h-8 mr-3 text-white" />
                Analyse des Données
              </h1>
              <p className="text-white mt-2">Tableau de bord analytique et métriques business</p>
            </div>
            <div className="flex items-center space-x-3">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="week">7 derniers jours</option>
                <option value="month">30 derniers jours</option>
                <option value="quarter">3 derniers mois</option>
                <option value="year">12 derniers mois</option>
              </select>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  showFilters ? "bg-blue-950 text-white " : "text-white hover:bg-blue-800 hover:text-white"
                }`}
              >
                <Filter className="w-4 h-4 mr-2 text-white" />
                Filtres
              </button>
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Exporter
              </button>
            </div>
          </div>

          {/* Filtres avancés */}
          {showFilters && (
            <div className="bg-white p-4 rounded-xl shadow-sm border mb-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Segment client</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Tous les segments</option>
                    <option>Entreprises</option>
                    <option>PME</option>
                    <option>Particuliers</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Produit</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Tous les produits</option>
                    <option>Kitchen Pro</option>
                    <option>Table Design</option>
                    <option>Audi A4</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Région</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Toutes les régions</option>
                    <option>Île-de-France</option>
                    <option>Auvergne-Rhône-Alpes</option>
                    <option>Provence-Alpes-Côte d'Azur</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button className="w-full px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-300">
                    Réinitialiser
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* KPIs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          {Object.entries(kpis).map(([key, data]) => (
            <div key={key} className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">{getKpiIcon(key)}</div>
                <div className={`flex items-center text-sm ${data.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                  {data.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {Math.abs(data.change)}%
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{formatValue(key, data.value)}</p>
                <p className="text-sm text-gray-600">{getKpiLabel(key)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <LineChart className="w-5 h-5 mr-2 text-blue-600" />
                Évolution du Chiffre d'Affaires
              </h3>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="revenue">Chiffre d'affaires</option>
                <option value="orders">Commandes</option>
                <option value="customers">Nouveaux clients</option>
              </select>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsLineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} tickFormatter={(value) => `${(value / 1000).toFixed(0)}K€`} />
                  <Tooltip
                    formatter={(value, name) => [
                      selectedMetric === "revenue" ? `${(value / 1000).toFixed(0)}K€` : value.toLocaleString(),
                      selectedMetric === "revenue"
                        ? "Chiffre d'affaires"
                        : selectedMetric === "orders"
                          ? "Commandes"
                          : "Nouveaux clients",
                    ]}
                    labelStyle={{ color: "#374151" }}
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey={selectedMetric}
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: "#3b82f6", strokeWidth: 2 }}
                  />
                </RechartsLineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Customer Segments */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <PieChart className="w-5 h-5 mr-2 text-blue-600" />
              Segments Clients
            </h3>
            <div className="space-y-4">
              {customerSegments.map((segment, index) => {
                const colors = ["bg-blue-500", "bg-green-500", "bg-purple-500"]
                const bgColors = ["bg-blue-50", "bg-green-50", "bg-purple-50"]
                const textColors = ["text-blue-700", "text-green-700", "text-purple-700"]
                return (
                  <div key={index} className={`p-4 rounded-lg ${bgColors[index]}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full ${colors[index]} mr-3`}></div>
                        <span className="font-medium text-gray-900">{segment.segment}</span>
                      </div>
                      <span className={`text-sm font-semibold ${textColors[index]}`}>{segment.count} clients</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>CA: {(segment.revenue / 1000).toFixed(0)}K€</span>
                      <span>Panier moyen: {segment.avgOrder}€</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Top Products */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <Package className="w-5 h-5 mr-2 text-blue-600" />
              Top Produits
            </h3>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-semibold text-sm mr-3">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">{product.units} unités vendues</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{(product.sales / 1000).toFixed(0)}K€</p>
                    <div
                      className={`flex items-center text-sm ${product.growth > 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {product.growth > 0 ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      {Math.abs(product.growth)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Status */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
              Statut des Paiements
            </h3>
            <div className="space-y-4">
              {paymentStatus.map((status, index) => {
                const colors = {
                  Payé: { bg: "bg-green-50", text: "text-green-700", icon: "text-green-600" },
                  "En attente": { bg: "bg-yellow-50", text: "text-yellow-700", icon: "text-yellow-600" },
                  "En retard": { bg: "bg-red-50", text: "text-red-700", icon: "text-red-600" },
                }
                const statusColors = colors[status.status]
                return (
                  <div key={index} className={`p-4 rounded-lg ${statusColors.bg}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        {status.status === "Payé" && <CheckCircle className={`w-4 h-4 mr-2 ${statusColors.icon}`} />}
                        {status.status === "En attente" && <Clock className={`w-4 h-4 mr-2 ${statusColors.icon}`} />}
                        {status.status === "En retard" && (
                          <AlertTriangle className={`w-4 h-4 mr-2 ${statusColors.icon}`} />
                        )}
                        <span className="font-medium text-gray-900">{status.status}</span>
                      </div>
                      <span className={`text-sm font-semibold ${statusColors.text}`}>{status.percentage}%</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{status.count} factures</span>
                      <span>{(status.amount / 1000).toFixed(0)}K€</span>
                    </div>
                    <div className="mt-2 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          status.status === "Payé"
                            ? "bg-green-500"
                            : status.status === "En attente"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                        style={{ width: `${status.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Insights Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-blue-600" />
            Insights & Recommandations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center mb-2">
                <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
                <span className="font-medium text-green-800">Croissance forte</span>
              </div>
              <p className="text-sm text-green-700">
                Le CA a augmenté de 12.5% ce mois. Les segments Entreprises et PME tirent la croissance.
              </p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center mb-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                <span className="font-medium text-yellow-800">Attention</span>
              </div>
              <p className="text-sm text-yellow-700">
                Le panier moyen diminue (-2.1%). Considérez des stratégies d'upselling.
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center mb-2">
                <Target className="w-5 h-5 text-blue-600 mr-2" />
                <span className="font-medium text-blue-800">Opportunité</span>
              </div>
              <p className="text-sm text-blue-700">
                La rétention client s'améliore (+4.2%). Moment idéal pour lancer un programme fidélité.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default  AnalyseDonnees
