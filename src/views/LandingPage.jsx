"use client"

import React from "react"
import { Link } from "react-router-dom"
import {
  Users,
  BarChart3,
  MessageSquare,
  Calendar,
  Target,
  Zap,
  Shield,
  Globe,
  CheckCircle,
  Star,
  ArrowRight,
  Menu,
  X,
} from "lucide-react"

// Composants UI simples pour remplacer shadcn/ui
const Button = ({ children, className = "", variant = "primary", size = "md", ...props }) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2"
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-blue-500",
    ghost: "text-gray-700 hover:bg-gray-100 focus:ring-blue-500",
  }
  const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  }

  return (
    <button className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  )
}

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-lg border border-gray-200 ${className}`}>{children}</div>
)

const Badge = ({ children, className = "" }) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
    {children}
  </span>
)

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">CRM Pro</span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
                Fonctionnalités
              </a>
              <a href="#team" className="text-gray-600 hover:text-gray-900 transition-colors">
                Équipe
              </a>
              <a href="#testimonials" className="text-gray-600 hover:text-gray-900 transition-colors">
                Témoignages
              </a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">
                Contact
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost" className="hidden md:inline-flex">
                  Se connecter
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-blue-600 hover:bg-blue-700">Essai gratuit</Button>
              </Link>

              {/* Mobile menu button */}
              <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-600 hover:text-gray-900">
                  Fonctionnalités
                </a>
                <a href="#team" className="text-gray-600 hover:text-gray-900">
                  Équipe
                </a>
                <a href="#testimonials" className="text-gray-600 hover:text-gray-900">
                  Témoignages
                </a>
                <a href="#contact" className="text-gray-600 hover:text-gray-900">
                  Contact
                </a>
                <Link to="/login" className="text-gray-600 hover:text-gray-900">
                  Se connecter
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-800">🚀 Nouveau : Analyses IA disponibles</Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Transformez vos Relations Clients
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Optimisez votre processus de vente, cultivez vos prospects et développez votre entreprise avec notre
                  plateforme CRM puissante. Approuvé par plus de 10 000+ entreprises dans le monde.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
                    Commencer l'essai gratuit
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="text-lg px-8 py-3 bg-white border-gray-300">
                  Voir la démo
                </Button>
              </div>

              <div className="flex items-center space-x-8 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Essai gratuit 14 jours</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Aucune carte de crédit requise</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Tableau de bord CRM"
                  className="rounded-lg w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tout ce dont vous avez besoin pour gérer vos clients
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Notre solution CRM complète fournit tous les outils nécessaires pour attirer, engager et fidéliser vos
              clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Gestion des Contacts",
                description: "Organisez et suivez toutes vos interactions clients en un seul endroit centralisé.",
              },
              {
                icon: BarChart3,
                title: "Analyses des Ventes",
                description:
                  "Obtenez des insights détaillés sur vos performances de vente avec des outils de reporting avancés.",
              },
              {
                icon: MessageSquare,
                title: "Hub de Communication",
                description: "Gérez emails, appels et messages depuis un centre de communication unifié.",
              },
              {
                icon: Calendar,
                title: "Tâches & Calendrier",
                description:
                  "Planifiez des réunions, définissez des rappels et ne manquez jamais de suivis importants.",
              },
              {
                icon: Target,
                title: "Scoring des Prospects",
                description:
                  "Priorisez automatiquement les prospects selon l'engagement et la probabilité de conversion.",
              },
              {
                icon: Zap,
                title: "Automatisation",
                description:
                  "Automatisez les tâches répétitives et les workflows pour gagner du temps et augmenter l'efficacité.",
              },
            ].map((feature, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Avantages CRM"
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Pourquoi les entreprises choisissent CRM Pro
                </h2>
                <p className="text-lg text-gray-600">
                  Rejoignez des milliers d'entreprises qui ont transformé leurs relations clients et accéléré leur
                  croissance.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Shield,
                    title: "Sécurité Entreprise",
                    description: "Sécurité de niveau bancaire avec conformité SOC 2 et chiffrement des données.",
                  },
                  {
                    icon: Globe,
                    title: "Accessibilité Globale",
                    description: "Accédez à votre CRM de n'importe où avec notre plateforme cloud.",
                  },
                  {
                    icon: Zap,
                    title: "Ultra Rapide",
                    description: "Performances optimisées pour maintenir votre équipe productive.",
                  },
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Approuvé par les leaders de l'industrie
            </h2>
            <p className="text-xl text-gray-600">Découvrez ce que nos clients disent de leur expérience</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Marie Dubois",
                role: "Directrice des Ventes",
                company: "TechCorp",
                content:
                  "CRM Pro a révolutionné notre gestion du pipeline de ventes. Nos taux de conversion ont augmenté de 40% depuis l'implémentation.",
                rating: 5,
              },
              {
                name: "Pierre Martin",
                role: "PDG",
                company: "StartupXYZ",
                content:
                  "Les fonctionnalités d'automatisation nous ont fait économiser d'innombrables heures. Nous pouvons maintenant nous concentrer sur l'essentiel - construire des relations avec nos clients.",
                rating: 5,
              },
              {
                name: "Sophie Leroy",
                role: "Responsable Marketing",
                company: "GrowthCo",
                content:
                  "Les capacités d'analyse et de reporting nous donnent des insights que nous n'avions jamais eus auparavant. C'est comme avoir une boule de cristal pour notre business.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="shadow-lg p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Notre Équipe</h2>
            <p className="text-xl text-gray-600">Rencontrez les experts qui vous accompagnent</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Sarah Martin",
                role: "Administrateur",
                photo:
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
                description:
                  "Experte en gestion de systèmes CRM avec plus de 8 ans d'expérience. Elle supervise l'architecture technique et assure la sécurité de vos données.",
                email: "sarah.martin@crmPro.com",
                badge: "👑 Admin",
                badgeColor: "bg-purple-100 text-purple-800",
              },
              {
                name: "Thomas Dubois",
                role: "Manager",
                photo:
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
                description:
                  "Spécialiste en stratégies commerciales et optimisation des ventes. Il vous aide à maximiser votre ROI et développer votre business.",
                email: "thomas.dubois@crmPro.com",
                badge: "📊 Manager",
                badgeColor: "bg-blue-100 text-blue-800",
                popular: true,
              },
              {
                name: "Emma Leroy",
                role: "Support",
                photo:
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80",
                description:
                  "Responsable du support client 24/7. Elle assure une assistance rapide et personnalisée pour tous vos besoins techniques.",
                email: "emma.leroy@crmPro.com",
                badge: "🎧 Support",
                badgeColor: "bg-green-100 text-green-800",
              },
            ].map((member, index) => (
              <Card
                key={index}
                className={`relative shadow-lg p-6 hover:shadow-xl transition-shadow ${member.popular ? "ring-2 ring-blue-600" : ""}`}
              >
                {member.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-600 text-white px-4 py-1">⭐ Responsable Principal</Badge>
                  </div>
                )}

                <div className="text-center pb-6">
                  <div className="relative mb-4">
                    <img
                      src={member.photo || "/placeholder.svg"}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-gray-100"
                    />
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                      <Badge className={`${member.badgeColor} text-xs px-2 py-1`}>{member.badge}</Badge>
                    </div>
                  </div>

                  <h3 className="text-2xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-lg text-blue-600 font-medium mb-4">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{member.description}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                    <MessageSquare className="w-4 h-4" />
                    <span>Disponible 24/7</span>
                  </div>

                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Réponse sous 2h</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <a
                    href={`mailto:${member.email}`}
                    className="w-full flex items-center justify-center space-x-2 bg-gray-900 text-white px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Contacter</span>
                  </a>
                  <p className="text-xs text-gray-500 text-center mt-2">{member.email}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">Une question ? Notre équipe est là pour vous aider !</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                <MessageSquare className="mr-2 w-5 h-5" />
                Chat en direct
              </Button>
              <Button size="lg" variant="outline" className="border-gray-300">
                <Calendar className="mr-2 w-5 h-5" />
                Planifier un appel
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Prêt à transformer votre entreprise ?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Rejoignez des milliers d'entreprises qui utilisent déjà CRM Pro pour développer leur activité. Commencez
              votre essai gratuit aujourd'hui et voyez la différence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="bg-black text-black hover:bg-white hover:text-blue-600 text-lg px-8 py-3">
                  Commencer l'essai gratuit
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                
                className="border-black text-black hover:bg-white hover:text-blue-600 text-lg px-8 py-3"
              >
                Contacter les ventes
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">CRM Pro</span>
              </div>
              <p className="text-gray-400">Transformez vos relations clients avec notre plateforme CRM puissante.</p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Produit</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Fonctionnalités
                  </a>
                </li>
                <li>
                  <a href="#team" className="hover:text-white transition-colors">
                    Équipe
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Intégrations
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    API
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Entreprise</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    À propos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Carrières
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Centre d'aide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Statut
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Sécurité
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">© {new Date().getFullYear()} CRM Pro. Tous droits réservés.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Confidentialité
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Conditions
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
