"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  Search,
  Book,
  Video,
  MessageCircle,
  ChevronDown,
  ChevronRight,
  BarChart3,
  Package,
  Users,
  ShoppingCart,
  Settings,
  Phone,
  Mail,
  Clock,
  Star,
  Download,
  ExternalLink,
  HelpCircle,
  FileText,
  PlayCircle,
  Lightbulb,
} from "lucide-react"

function Aide() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [expandedFaq, setExpandedFaq] = useState(null)

  const categories = [
    { id: "all", label: "Tout", icon: Book },
    { id: "dashboard", label: "Tableau de bord", icon: BarChart3 },
    { id: "inventory", label: "Inventaire", icon: Package },
    { id: "clients", label: "Clients", icon: Users },
    { id: "sales", label: "Ventes", icon: ShoppingCart },
    { id: "settings", label: "Paramètres", icon: Settings },
  ]

  const faqData = [
    {
      id: 1,
      category: "dashboard",
      question: "Comment interpréter les graphiques du tableau de bord ?",
      answer:
        "Le tableau de bord affiche vos métriques clés : chiffre d'affaires, nombre de commandes, clients actifs et évolution mensuelle. Les graphiques en barres montrent les tendances sur 12 mois, tandis que les cartes statistiques donnent un aperçu instantané de vos performances.",
    },
    {
      id: 2,
      category: "inventory",
      question: "Comment ajouter un nouveau produit ?",
      answer:
        'Allez dans Inventaire > Produits, cliquez sur "Ajouter un produit", remplissez les informations (nom, prix, stock, catégorie) et sauvegardez. Le produit apparaîtra immédiatement dans votre liste.',
    },
    {
      id: 3,
      category: "inventory",
      question: "Comment gérer les alertes de stock faible ?",
      answer:
        'Les produits avec un stock ≤ 5 unités affichent automatiquement un badge "Stock faible". Vous pouvez filtrer par statut de stock et ajuster les quantités directement depuis la page Produits.',
    },
    {
      id: 4,
      category: "clients",
      question: "Quelle est la différence entre Contacts et Entreprises ?",
      answer:
        "Les Contacts sont des personnes individuelles, tandis que les Entreprises représentent des organisations. Une entreprise peut avoir plusieurs contacts associés. Utilisez Entreprises pour la gestion B2B.",
    },
    {
      id: 5,
      category: "sales",
      question: "Comment créer une facture depuis une commande ?",
      answer:
        'Dans la page Commandes, cliquez sur "Voir détails" d\'une commande confirmée, puis sur "Générer facture". Les informations seront automatiquement transférées vers une nouvelle facture.',
    },
    {
      id: 6,
      category: "sales",
      question: "Comment suivre les paiements en retard ?",
      answer:
        'La page Factures affiche automatiquement les factures "En retard" avec le nombre de jours de dépassement. Utilisez le filtre "En retard" pour voir uniquement ces factures et relancer vos clients.',
    },
    {
      id: 7,
      category: "settings",
      question: "Comment changer la langue de l'interface ?",
      answer:
        "Allez dans le menu Navigation > Paramètres > Langue et sélectionnez votre langue préférée (Français, Anglais, Espagnol). L'interface se mettra à jour immédiatement.",
    },
    {
      id: 8,
      category: "settings",
      question: "Comment modifier mon profil utilisateur ?",
      answer:
        'Cliquez sur votre avatar en haut à droite, puis "Profil". Vous pouvez modifier vos informations personnelles, changer votre photo de profil et mettre à jour vos coordonnées.',
    },
  ]

  const guides = [
    {
      id: 1,
      title: "Guide de démarrage rapide",
      description: "Découvrez les fonctionnalités essentielles en 10 minutes",
      category: "dashboard",
      duration: "10 min",
      difficulty: "Débutant",
      icon: Lightbulb,
    },
    {
      id: 2,
      title: "Gestion complète de l'inventaire",
      description: "Maîtrisez la gestion des produits et du stock",
      category: "inventory",
      duration: "15 min",
      difficulty: "Intermédiaire",
      icon: Package,
    },
    {
      id: 3,
      title: "Optimiser la gestion client",
      description: "Techniques avancées pour gérer contacts et entreprises",
      category: "clients",
      duration: "12 min",
      difficulty: "Intermédiaire",
      icon: Users,
    },
    {
      id: 4,
      title: "Processus de vente complet",
      description: "De la commande à la facturation",
      category: "sales",
      duration: "20 min",
      difficulty: "Avancé",
      icon: ShoppingCart,
    },
  ]

  const videos = [
    {
      id: 1,
      title: "Tour d'horizon du CRM",
      description: "Présentation générale de toutes les fonctionnalités",
      duration: "8:32",
      views: "1.2k",
      category: "dashboard",
    },
    {
      id: 2,
      title: "Créer votre premier produit",
      description: "Tutoriel pas à pas pour ajouter des produits",
      duration: "5:15",
      views: "856",
      category: "inventory",
    },
    {
      id: 3,
      title: "Gérer vos clients efficacement",
      description: "Bonnes pratiques pour la gestion client",
      duration: "12:45",
      views: "634",
      category: "clients",
    },
    {
      id: 4,
      title: "Facturation automatisée",
      description: "Automatiser votre processus de facturation",
      duration: "9:28",
      views: "923",
      category: "sales",
    },
  ]

  const filteredContent = (items) => {
    return items.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory
      const matchesSearch =
        searchTerm === "" ||
        item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.question?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }

  const toggleFaq = (faqId) => {
    setExpandedFaq(expandedFaq === faqId ? null : faqId)
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Débutant":
        return "bg-green-100 text-green-800"
      case "Intermédiaire":
        return "bg-yellow-100 text-yellow-800"
      case "Avancé":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 bg-blue-950">
      {/* Header avec logo Crm Pro */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center space-x-3 hover:opacity-80 transition-opacity group"
        >
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
              Crm Pro
            </h1>
            <p className="text-xs text-gray-500 -mt-1">Centre d'aide</p>
          </div>
        </button>
      </div>

      {/* Header principal */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Centre d'aide</h2>
            <p className="text-lg text-gray-600 mb-8">
              Trouvez rapidement les réponses à vos questions et apprenez à utiliser votre CRM
            </p>

            {/* Barre de recherche */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher dans l'aide..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Catégories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeCategory === category.id
                    ? "bg-blue-100 text-blue-700 border border-blue-200"
                    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.label}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Section principale */}
          <div className="lg:col-span-2 space-y-8">
            {/* FAQ */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <HelpCircle className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900">Questions fréquentes</h3>
              </div>

              <div className="space-y-4">
                {filteredContent(faqData).map((faq) => (
                  <div key={faq.id} className="border border-gray-200 rounded-lg">
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-gray-900">{faq.question}</span>
                      {expandedFaq === faq.id ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                    {expandedFaq === faq.id && (
                      <div className="px-4 pb-4 text-gray-600 border-t border-gray-100">
                        <p className="pt-3">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Guides */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <Book className="w-6 h-6 text-green-600" />
                <h3 className="text-xl font-semibold text-gray-900">Guides d'utilisation</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredContent(guides).map((guide) => {
                  const Icon = guide.icon
                  return (
                    <div
                      key={guide.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-2">{guide.title}</h4>
                          <p className="text-sm text-gray-600 mb-3">{guide.description}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {guide.duration}
                            </div>
                            <span className={`px-2 py-1 rounded-full ${getDifficultyColor(guide.difficulty)}`}>
                              {guide.difficulty}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Vidéos tutoriels */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <Video className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-semibold text-gray-900">Tutoriels vidéo</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredContent(videos).map((video) => (
                  <div
                    key={video.id}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      <PlayCircle className="w-12 h-12 text-gray-400" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">{video.title}</h4>
                      <p className="text-sm text-gray-600 mb-3">{video.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{video.duration}</span>
                        <span>{video.views} vues</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact support */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Besoin d'aide ?</h3>
              </div>
              <p className="text-gray-600 mb-4">Notre équipe support est là pour vous aider</p>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                  <Mail className="w-4 h-4" />
                  Envoyer un email
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                  <Phone className="w-4 h-4" />
                  Appeler le support
                </button>
              </div>
            </div>

            {/* Ressources utiles */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Ressources utiles</h3>
              <div className="space-y-3">
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Guide PDF complet
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Documentation API
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Blog & actualités
                </a>
              </div>
            </div>

            {/* Évaluation */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Cette aide vous a-t-elle été utile ?</h3>
              <p className="text-gray-600 mb-4">Votre avis nous aide à améliorer notre documentation</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} className="p-1 hover:scale-110 transition-transform">
                    <Star className="w-6 h-6 text-yellow-400 fill-current" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Aide
