"use client"

import { useState, useRef, useEffect } from "react"
import Header from "../../../../../../Header"
import {
  Search,
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  MoreVertical,
  Filter,
  Star,
  Archive,
  ImageIcon,
  File,
  Download,
  Check,
  CheckCheck,
  Circle,
  Building2,
  User,
  Users,
  Pin,
  Plus,
  UserPlus,
} from "lucide-react"

function Messagerie() {
  const [selectedConversation, setSelectedConversation] = useState(1)
  const [message, setMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const messagesEndRef = useRef(null)

  // Données simulées des conversations
  const conversations = [
    {
      id: 1,
      name: "Fatima El Alaoui",
      type: "client",
      company: "TechCorp Maroc",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Parfait, merci pour votre réactivité !",
      timestamp: "14:32",
      unread: 0,
      online: true,
      pinned: true,
      messages: [
        {
          id: 1,
          sender: "Fatima El Alaoui",
          content: "Salam, j'aurais besoin d'informations sur votre nouveau produit",
          timestamp: "14:20",
          type: "received",
          status: "read",
        },
        {
          id: 2,
          sender: "Vous",
          content:
            "Salam Fatima ! Je serais ravi de vous présenter notre dernière solution. Quand seriez-vous disponible pour un appel ?",
          timestamp: "14:25",
          type: "sent",
          status: "read",
        },
        {
          id: 3,
          sender: "Fatima El Alaoui",
          content: "Parfait, merci pour votre réactivité !",
          timestamp: "14:32",
          type: "received",
          status: "read",
        },
      ],
    },
    {
      id: 2,
      name: "Ahmed Benali",
      type: "prospect",
      company: "StartupCasa",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Intéressant, pouvez-vous m'envoyer un devis ?",
      timestamp: "13:45",
      unread: 2,
      online: false,
      pinned: false,
      messages: [
        {
          id: 1,
          sender: "Ahmed Benali",
          content: "Salam, je découvre vos services via LinkedIn",
          timestamp: "13:30",
          type: "received",
          status: "read",
        },
        {
          id: 2,
          sender: "Vous",
          content: "Salam Ahmed ! Merci pour votre intérêt. Que puis-je faire pour vous ?",
          timestamp: "13:35",
          type: "sent",
          status: "read",
        },
        {
          id: 3,
          sender: "Ahmed Benali",
          content: "Intéressant, pouvez-vous m'envoyer un devis ?",
          timestamp: "13:45",
          type: "received",
          status: "delivered",
        },
      ],
    },
    {
      id: 3,
      name: "Aicha Tazi",
      type: "client",
      company: "InnovRabat",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Choukran, tout fonctionne parfaitement maintenant",
      timestamp: "12:15",
      unread: 0,
      online: true,
      pinned: false,
      messages: [
        {
          id: 1,
          sender: "Aicha Tazi",
          content: "J'ai un problème technique avec la plateforme",
          timestamp: "11:45",
          type: "received",
          status: "read",
        },
        {
          id: 2,
          sender: "Vous",
          content: "Je vais regarder cela immédiatement. Pouvez-vous me décrire le problème ?",
          timestamp: "11:50",
          type: "sent",
          status: "read",
        },
        {
          id: 3,
          sender: "Aicha Tazi",
          content: "Choukran, tout fonctionne parfaitement maintenant",
          timestamp: "12:15",
          type: "received",
          status: "read",
        },
      ],
    },
    {
      id: 4,
      name: "Équipe Commercial Maroc",
      type: "group",
      company: "Interne",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Réunion prévue demain à 14h",
      timestamp: "11:30",
      unread: 1,
      online: false,
      pinned: true,
      messages: [
        {
          id: 1,
          sender: "Youssef",
          content: "Salam l'équipe, point sur les objectifs du mois",
          timestamp: "10:00",
          type: "received",
          status: "read",
        },
        {
          id: 2,
          sender: "Vous",
          content: "Parfait, j'ai préparé le rapport des ventes",
          timestamp: "10:15",
          type: "sent",
          status: "read",
        },
        {
          id: 3,
          sender: "Khadija",
          content: "Réunion prévue demain à 14h",
          timestamp: "11:30",
          type: "received",
          status: "delivered",
        },
      ],
    },
    {
      id: 5,
      name: "Omar Idrissi",
      type: "prospect",
      company: "MegaCorp Maroc",
      avatar: "/placeholder.svg?height=40&width=40",
      lastMessage: "Je vais en discuter avec mon équipe",
      timestamp: "Hier",
      unread: 0,
      online: false,
      pinned: false,
      messages: [
        {
          id: 1,
          sender: "Omar Idrissi",
          content: "Votre proposition m'intéresse beaucoup",
          timestamp: "Hier 16:20",
          type: "received",
          status: "read",
        },
        {
          id: 2,
          sender: "Vous",
          content: "Excellent ! N'hésitez pas si vous avez des questions",
          timestamp: "Hier 16:25",
          type: "sent",
          status: "read",
        },
        {
          id: 3,
          sender: "Omar Idrissi",
          content: "Je vais en discuter avec mon équipe",
          timestamp: "Hier 17:10",
          type: "received",
          status: "read",
        },
      ],
    },
  ]

  // Réponses rapides prédéfinies
  const quickReplies = [
    "Merci pour votre message !",
    "Je reviens vers vous rapidement",
    "Pouvons-nous programmer un appel ?",
    "Je vous envoie les informations par email",
    "Parfait, c'est noté !",
  ]

  // Emojis populaires
  const popularEmojis = ["😊", "👍", "❤️", "😄", "🎉", "👏", "🔥", "💯", "✅", "❓"]

  const currentConversation = conversations.find((conv) => conv.id === selectedConversation)

  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch =
      conv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === "all" || conv.type === filterType
    return matchesSearch && matchesFilter
  })

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [selectedConversation])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (message.trim()) {
      // Ici vous ajouteriez la logique pour envoyer le message
      console.log("Message envoyé:", message)
      setMessage("")
    }
  }

  const handleQuickReply = (reply) => {
    setMessage(reply)
  }

  const handleEmojiClick = (emoji) => {
    setMessage((prev) => prev + emoji)
    setShowEmojiPicker(false)
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case "client":
        return <User className="w-3 h-3 text-green-500" />
      case "prospect":
        return <Circle className="w-3 h-3 text-blue-500" />
      case "group":
        return <Users className="w-3 h-3 text-purple-500" />
      default:
        return <Building2 className="w-3 h-3 text-gray-500" />
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "sent":
        return <Check className="w-3 h-3 text-gray-400" />
      case "delivered":
        return <CheckCheck className="w-3 h-3 text-gray-400" />
      case "read":
        return <CheckCheck className="w-3 h-3 text-blue-500" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 bg-blue-900">
      <Header />

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar - Liste des conversations */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          {/* En-tête de la sidebar */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold text-gray-900">Messages</h1>
              <div className="flex items-center gap-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <UserPlus className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Barre de recherche */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Rechercher une conversation..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filtres */}
            <div className="flex gap-2 mt-3">
              {[
                {
                  key: "all",
                  label: "Tous",
                  count: conversations.length,
                },
                {
                  key: "client",
                  label: "Clients",
                  count: conversations.filter((c) => c.type === "client").length,
                },
                {
                  key: "prospect",
                  label: "Prospects",
                  count: conversations.filter((c) => c.type === "prospect").length,
                },
                {
                  key: "group",
                  label: "Groupes",
                  count: conversations.filter((c) => c.type === "group").length,
                },
              ].map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setFilterType(filter.key)}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    filterType === filter.key
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {filter.label} ({filter.count})
                </button>
              ))}
            </div>
          </div>

          {/* Liste des conversations */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation.id)}
                className={`p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${
                  selectedConversation === conversation.id ? "bg-blue-50 border-blue-200" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <img
                      src={conversation.avatar || "/placeholder.svg"}
                      alt={conversation.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {conversation.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900 truncate">{conversation.name}</h3>
                        {getTypeIcon(conversation.type)}
                        {conversation.pinned && <Pin className="w-3 h-3 text-yellow-500" />}
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                        {conversation.unread > 0 && (
                          <span className="bg-blue-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                            {conversation.unread}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{conversation.company}</p>
                    <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Zone de chat principale */}
        <div className="flex-1 flex flex-col">
          {currentConversation ? (
            <>
              {/* En-tête du chat */}
              <div className="bg-white border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={currentConversation.avatar || "/placeholder.svg"}
                        alt={currentConversation.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      {currentConversation.online && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-semibold text-gray-900">{currentConversation.name}</h2>
                        {getTypeIcon(currentConversation.type)}
                      </div>
                      <p className="text-sm text-gray-500">
                        {currentConversation.company} • {currentConversation.online ? "En ligne" : "Hors ligne"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Phone className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Video className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Star className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {currentConversation.messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.type === "sent" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                        msg.type === "sent" ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <div
                        className={`flex items-center justify-end gap-1 mt-1 ${
                          msg.type === "sent" ? "text-blue-100" : "text-gray-500"
                        }`}
                      >
                        <span className="text-xs">{msg.timestamp}</span>
                        {msg.type === "sent" && getStatusIcon(msg.status)}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Réponses rapides */}
              <div className="bg-white border-t border-gray-200 p-3">
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className="flex-shrink-0 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>

              {/* Zone de saisie */}
              <div className="bg-white border-t border-gray-200 p-4">
                <form onSubmit={handleSendMessage} className="flex items-end gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <button
                        type="button"
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Paperclip className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <ImageIcon className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Smile className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Sélecteur d'emojis */}
                    {showEmojiPicker && (
                      <div className="absolute bottom-20 left-4 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-10">
                        <div className="grid grid-cols-5 gap-2">
                          {popularEmojis.map((emoji, index) => (
                            <button
                              key={index}
                              onClick={() => handleEmojiClick(emoji)}
                              className="p-2 hover:bg-gray-100 rounded text-lg"
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tapez votre message..."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage(e)
                        }
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!message.trim()}
                    className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sélectionnez une conversation</h3>
                <p className="text-gray-500">Choisissez une conversation pour commencer à discuter</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar droite - Informations du contact */}
        {currentConversation && (
          <div className="w-80 bg-white border-l border-gray-200 p-4">
            <div className="text-center mb-6">
              <img
                src={currentConversation.avatar || "/placeholder.svg"}
                alt={currentConversation.name}
                className="w-20 h-20 rounded-full object-cover mx-auto mb-3"
              />
              <h3 className="font-semibold text-gray-900">{currentConversation.name}</h3>
              <p className="text-sm text-gray-500">{currentConversation.company}</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                {getTypeIcon(currentConversation.type)}
                <span className="text-xs text-gray-500 capitalize">{currentConversation.type}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <h4 className="font-medium text-gray-900 mb-2">Informations</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Statut:</span>
                    <span className={`font-medium ${currentConversation.online ? "text-green-600" : "text-gray-600"}`}>
                      {currentConversation.online ? "En ligne" : "Hors ligne"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Type:</span>
                    <span className="font-medium capitalize">{currentConversation.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Messages:</span>
                    <span className="font-medium">{currentConversation.messages.length}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3">
                <h4 className="font-medium text-gray-900 mb-2">Actions rapides</h4>
                <div className="space-y-2">
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                    <Plus className="w-4 h-4" />
                    Ajouter une action
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                    <Phone className="w-4 h-4" />
                    Appeler
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                    <Video className="w-4 h-4" />
                    Visioconférence
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                    <Star className="w-4 h-4" />
                    Marquer comme favori
                  </button>
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                    <Archive className="w-4 h-4" />
                    Archiver
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3">
                <h4 className="font-medium text-gray-900 mb-2">Fichiers partagés</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 bg-white rounded border">
                    <File className="w-4 h-4 text-blue-500" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">Contrat_2024.pdf</p>
                      <p className="text-xs text-gray-500">2.4 MB</p>
                    </div>
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-white rounded border">
                    <ImageIcon className="w-4 h-4 text-green-500" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">Capture_ecran.png</p>
                      <p className="text-xs text-gray-500">1.2 MB</p>
                    </div>
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Messagerie
