"use client"

import { useState } from "react"
import Header from "../../../../../Header"
import {
  Plus,
  Search,
  User,
  Phone,
  Mail,
  Calendar,
  Edit,
  Trash2,
  X,
  Upload,
  Users,
  Filter,
  Download,
  AlertTriangle,
} from "lucide-react"

function Contacts() {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "M. Ahmed Benali",
      phoneNumber: "0661234567",
      email: "ahmed.benali@gmail.com",
      created: "2025-01-15",
      title: "M.",
      firstName: "Ahmed",
      lastName: "Benali",
      image: null,
    },
    {
      id: 2,
      name: "Mme. Fatima El Alaoui",
      phoneNumber: "0662345678",
      email: "fatima.elalaoui@hotmail.com",
      created: "2025-01-14",
      title: "Mme.",
      firstName: "Fatima",
      lastName: "El Alaoui",
      image: null,
    },
    {
      id: 3,
      name: "M. Youssef Tazi",
      phoneNumber: "0663456789",
      email: "youssef.tazi@yahoo.fr",
      created: "2025-01-13",
      title: "M.",
      firstName: "Youssef",
      lastName: "Tazi",
      image: null,
    },
    {
      id: 4,
      name: "Mme. Aicha Idrissi",
      phoneNumber: "0664567890",
      email: "aicha.idrissi@gmail.com",
      created: "2025-01-12",
      title: "Mme.",
      firstName: "Aicha",
      lastName: "Idrissi",
      image: null,
    },
    {
      id: 5,
      name: "M. Omar Benjelloun",
      phoneNumber: "0665678901",
      email: "omar.benjelloun@outlook.com",
      created: "2025-01-11",
      title: "M.",
      firstName: "Omar",
      lastName: "Benjelloun",
      image: null,
    },
    {
      id: 6,
      name: "Mme. Khadija Amrani",
      phoneNumber: "0666789012",
      email: "khadija.amrani@gmail.com",
      created: "2025-01-10",
      title: "Mme.",
      firstName: "Khadija",
      lastName: "Amrani",
      image: null,
    },
    {
      id: 7,
      name: "M. Rachid Ouali",
      phoneNumber: "0667890123",
      email: "rachid.ouali@hotmail.com",
      created: "2025-01-09",
      title: "M.",
      firstName: "Rachid",
      lastName: "Ouali",
      image: null,
    },
    {
      id: 8,
      name: "Mme. Zineb Fassi",
      phoneNumber: "0668901234",
      email: "zineb.fassi@yahoo.fr",
      created: "2025-01-08",
      title: "Mme.",
      firstName: "Zineb",
      lastName: "Fassi",
      image: null,
    },
    {
      id: 9,
      name: "John Doe",
      phoneNumber: "0600000001",
      email: "john@example.com",
      created: "2025-06-20",
      title: "M.",
      firstName: "John",
      lastName: "Doe",
      image: null,
    },
    {
      id: 10,
      name: "Jane Smith",
      phoneNumber: "0600000002",
      email: "jane@example.com",
      created: "2025-06-19",
      title: "Mme.",
      firstName: "Jane",
      lastName: "Smith",
      image: null,
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingContact, setEditingContact] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [newContact, setNewContact] = useState({
    title: "",
    lastName: "",
    firstName: "",
    phoneNumber: "",
    email: "",
    image: null,
    created: new Date().toISOString(),
  })
  const [imagePreview, setImagePreview] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [deleteConfirmation, setDeleteConfirmation] = useState({
    show: false,
    contactId: null,
    contactName: "",
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const contact = {
        id: editingContact ? editingContact.id : Date.now(),
        name: `${newContact.title} ${newContact.firstName} ${newContact.lastName}`.trim(),
        phoneNumber: newContact.phoneNumber,
        email: newContact.email,
        created: editingContact ? editingContact.created : newContact.created,
        title: newContact.title,
        firstName: newContact.firstName,
        lastName: newContact.lastName,
        image: newContact.image,
      }

      if (editingContact) {
        setContacts((prevContacts) => prevContacts.map((c) => (c.id === editingContact.id ? contact : c)))
      } else {
        setContacts((prevContacts) => [...prevContacts, contact])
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
    setEditingContact(null)
    setNewContact({
      title: "",
      lastName: "",
      firstName: "",
      phoneNumber: "",
      email: "",
      image: null,
      created: new Date().toISOString(),
    })
    setImagePreview(null)
  }

  const handleEdit = (contact) => {
    setEditingContact(contact)
    setNewContact({
      title: contact.title || "",
      lastName: contact.lastName || "",
      firstName: contact.firstName || "",
      phoneNumber: contact.phoneNumber,
      email: contact.email,
      image: contact.image,
      created: contact.created,
    })
    setImagePreview(contact.image)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    const contactToDelete = contacts.find((contact) => contact.id === id)
    setDeleteConfirmation({
      show: true,
      contactId: id,
      contactName: contactToDelete?.name || "ce contact",
    })
  }

  const confirmDelete = () => {
    if (deleteConfirmation.contactId) {
      setContacts((prevContacts) => prevContacts.filter((contact) => contact.id !== deleteConfirmation.contactId))
    }
    setDeleteConfirmation({ show: false, contactId: null, contactName: "" })
  }

  const cancelDelete = () => {
    setDeleteConfirmation({ show: false, contactId: null, contactName: "" })
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setNewContact((prevState) => ({ ...prevState, image: reader.result }))
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phoneNumber.includes(searchQuery),
  )

  return (
    <div className="mmin-h-screen bg-gradient-to-br from-gray-500 bg-blue-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center">
                <Users className="w-8 h-8 mr-3 text-blue-600" />
                Gestion des Contacts
              </h1>
              <p className="text-white mt-2">Gérez vos contacts clients et prospects</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border">
                <span className="text-sm text-gray-600">Total: </span>
                <span className="font-semibold text-gray-900">{filteredContacts.length} contacts</span>
              </div>
            </div>
          </div>

          {/* Search and Actions Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-sm border">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher un contact..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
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
                {showForm ? "Annuler" : "Nouveau Contact"}
              </button>
            </div>
          </div>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingContact ? "Modifier le Contact" : "Nouveau Contact"}
                </h2>
                <button
                  onClick={resetForm}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Image Upload */}
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    {imagePreview ? (
                      <img
                        src={imagePreview || "/placeholder.svg"}
                        alt="Preview"
                        className="w-20 h-20 object-cover rounded-full border-4 border-gray-200"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center border-4 border-gray-200">
                        <User className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="flex items-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                      <Upload className="w-4 h-4 mr-2" />
                      Choisir une photo
                      <input
                        type="file"
                        accept="image/png, image/jpeg"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                    <p className="text-xs text-gray-500 mt-1">PNG ou JPEG, max 5MB</p>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Titre</label>
                    <select
                      value={newContact.title}
                      onChange={(e) => setNewContact({ ...newContact, title: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="">Sélectionner un titre</option>
                      <option value="M.">M.</option>
                      <option value="Mme.">Madame</option>
                      <option value="Dr.">Dr.</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
                    <input
                      type="text"
                      value={newContact.firstName}
                      onChange={(e) => setNewContact({ ...newContact, firstName: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom de famille *</label>
                    <input
                      type="text"
                      value={newContact.lastName}
                      onChange={(e) => setNewContact({ ...newContact, lastName: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="tel"
                        value={newContact.phoneNumber}
                        onChange={(e) => setNewContact({ ...newContact, phoneNumber: e.target.value })}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="email"
                        value={newContact.email}
                        onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        required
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
                      <>{editingContact ? "Mettre à jour" : "Créer le Contact"}</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Styled Delete Confirmation Modal */}
        {deleteConfirmation.show && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
              <div className="p-6">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Confirmer la suppression</h3>
                  <p className="text-gray-600">
                    Êtes-vous sûr de vouloir supprimer{" "}
                    <span className="font-semibold text-gray-900">{deleteConfirmation.contactName}</span> ?
                  </p>
                  <p className="text-sm text-gray-500 mt-2">Cette action est irréversible.</p>
                </div>

                <div className="flex items-center justify-center space-x-3">
                  <button
                    onClick={cancelDelete}
                    className="px-6 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors font-medium"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contacts Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredContacts.map((contact) => (
            <div key={contact.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  {contact.image ? (
                    <img
                      src={contact.image || "/placeholder.svg"}
                      alt={contact.name}
                      className="w-12 h-12 object-cover rounded-full"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-gray-400" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{contact.name}</h3>
                    <p className="text-sm text-gray-500">Contact</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                    {contact.phoneNumber || "Non renseigné"}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    {contact.email}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    Créé le {new Date(contact.created).toLocaleDateString()}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleEdit(contact)}
                    className="flex items-center px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(contact.id)}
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

        {filteredContacts.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun contact trouvé</h3>
            <p className="text-gray-500 mb-6">
              {searchQuery
                ? "Aucun contact ne correspond à votre recherche."
                : "Commencez par ajouter votre premier contact."}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5 mr-2" />
                Ajouter un Contact
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Contacts
