


"use client"

import { useState, useEffect } from "react"
import Header from "../../../../../Header"
import { getAllProducts, getTotalStockValue } from "../../inventory/Inventaires/products-data"
import {
  Plus,
  Search,
  Package,
  Edit,
  Trash2,
  X,
  Filter,
  Download,
  AlertTriangle,
  TrendingUp,
  DollarSign,
} from "lucide-react"

const productsData = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Smartphones",
    price: "1199.00",
    currency: "€",
    stock: 25,
    description: "Le dernier iPhone avec puce A17 Pro et appareil photo professionnel",
    image: "/modern-smartphone.png",
  },
  {
    id: 2,
    name: 'MacBook Pro 14"',
    category: "Ordinateurs",
    price: "2499.00",
    currency: "€",
    stock: 15,
    description: "MacBook Pro avec puce M3 Pro, écran Liquid Retina XDR",
    image: "/modern-laptop-workspace.png",
  },
  {
    id: 3,
    name: "iPad Air",
    category: "Tablettes",
    price: "699.00",
    currency: "€",
    stock: 30,
    description: "iPad Air avec puce M2, écran Liquid Retina de 10,9 pouces",
    image: "/modern-smartphone.png",
  },
  {
    id: 4,
    name: "AirPods Pro",
    category: "Audio",
    price: "279.00",
    currency: "€",
    stock: 50,
    description: "Écouteurs sans fil avec réduction de bruit active",
    image: "/modern-smartphone.png",
  },
  {
    id: 5,
    name: "Apple Watch Series 9",
    category: "Montres connectées",
    price: "449.00",
    currency: "€",
    stock: 20,
    description: "Montre connectée avec GPS et écran Always-On Retina",
    image: "/modern-smartphone.png",
  },
]



function Products() {
  const [products, setProducts] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [productToDelete, setProductToDelete] = useState(null)
  const [newProduct, setNewProduct] = useState({
    name: "",
    stock: 0,
    price: "",
    currency: "€",
    image: null,
    category: "",
    description: "",
  })
  const [imagePreview, setImagePreview] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [filters, setFilters] = useState({
    status: "all",
    priceRange: "all",
    showFilters: false,
  })

  useEffect(() => {
    setProducts(getAllProducts())
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const product = {
        id: editingProduct ? editingProduct.id : Date.now(),
        name: newProduct.name,
        stock: Number.parseInt(newProduct.stock),
        price: newProduct.price,
        currency: newProduct.currency,
        image: newProduct.image,
        category: newProduct.category,
        description: newProduct.description,
      }

      if (editingProduct) {
        setProducts((prevProducts) => prevProducts.map((p) => (p.id === editingProduct.id ? product : p)))
      } else {
        setProducts((prevProducts) => [...prevProducts, product])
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
    setEditingProduct(null)
    setNewProduct({
      name: "",
      stock: 0,
      price: "",
      currency: "€",
      image: null,
      category: "",
      description: "",
    })
    setImagePreview(null)
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setNewProduct({
      name: product.name,
      stock: product.stock,
      price: product.price,
      currency: product.currency,
      image: product.image,
      category: product.category || "",
      description: product.description || "",
    })
    setImagePreview(product.image)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    const product = products.find((p) => p.id === id)
    setProductToDelete(product)
    setShowDeleteConfirm(true)
  }

  const confirmDelete = () => {
    if (productToDelete) {
      setProducts((prevProducts) => prevProducts.filter((product) => product.id !== productToDelete.id))
      setShowDeleteConfirm(false)
      setProductToDelete(null)
    }
  }

  const cancelDelete = () => {
    setShowDeleteConfirm(false)
    setProductToDelete(null)
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setNewProduct((prevState) => ({ ...prevState, image: reader.result }))
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(searchQuery.toLowerCase())

    let matchesStatus = true
    if (filters.status === "low-stock") {
      matchesStatus = product.stock > 0 && product.stock <= 5
    } else if (filters.status === "out-of-stock") {
      matchesStatus = product.stock === 0
    }

    let matchesPrice = true
    if (filters.priceRange !== "all") {
      const price = Number.parseFloat(product.price.replace(",", ""))
      if (filters.priceRange === "low") {
        matchesPrice = price < 500
      } else if (filters.priceRange === "medium") {
        matchesPrice = price >= 500 && price < 5000
      } else if (filters.priceRange === "high") {
        matchesPrice = price >= 5000
      }
    }

    return matchesName && matchesStatus && matchesPrice
  })

  const outOfStockProducts = products.filter((product) => product.stock === 0)
  const lowStockProducts = products.filter((product) => product.stock > 0 && product.stock <= 5)
  const totalValue = getTotalStockValue()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 to-blue-900">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center">
                <Package className="w-8 h-8 mr-3 text-blue-600" />
                Catalogue des Produits
              </h1>
              <p className="text-white mt-2">Gérez votre inventaire et vos produits</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Produits</p>
                  <p className="text-2xl font-bold text-gray-900">{products.length}</p>
                </div>
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Stock Faible</p>
                  <p className="text-2xl font-bold text-orange-600">{lowStockProducts.length}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">En Stock</p>
                  <p className="text-2xl font-bold text-green-600">{products.filter((p) => p.stock > 0).length}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Valeur Stock</p>
                  <p className="text-2xl font-bold text-purple-600">{totalValue.toLocaleString()}€</p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Rupture Stock</p>
                  <p className="text-2xl font-bold text-red-600">{outOfStockProducts.length}</p>
                </div>
                <X className="w-8 h-8 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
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
                  {showForm ? "Annuler" : "Nouveau Produit"}
                </button>
              </div>
            </div>

            {filters.showFilters && (
              <div className="border-t border-gray-200 p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Statut du stock</label>
                    <select
                      value={filters.status}
                      onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="all">Tous les statuts</option>
                      <option value="low-stock">Stock faible (1-5)</option>
                      <option value="out-of-stock">Rupture de stock (0)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gamme de prix</label>
                    <select
                      value={filters.priceRange}
                      onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    >
                      <option value="all">Tous les prix</option>
                      <option value="low">Moins de 500</option>
                      <option value="medium">500 - 5,000</option>
                      <option value="high">Plus de 5,000</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={() => setFilters({ status: "all", priceRange: "all", showFilters: true })}
                      className="w-full px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors border border-gray-300"
                    >
                      Réinitialiser les filtres
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingProduct ? "Modifier le Produit" : "Nouveau Produit"}
                </h2>
                <button
                  onClick={resetForm}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="text-center">
                  <label className="block text-sm font-medium text-gray-700 mb-4">Image du produit</label>
                  <div className="flex flex-col items-center space-y-4">
                    <div className="relative">
                      {imagePreview ? (
                        <img
                          src={imagePreview || "/placeholder.svg"}
                          alt="Preview"
                          className="w-32 h-32 object-cover rounded-lg border-4 border-gray-200"
                          onError={(e) => {
                            e.target.style.display = "none"
                            e.target.nextSibling.style.display = "flex"
                          }}
                        />
                      ) : (
                        <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center border-4 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
                          <Package className="w-12 h-12 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="cursor-pointer inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        {imagePreview ? "Changer l'image" : "Ajouter une image"}
                      </label>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom du produit <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Entrez le nom du produit"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
                    <input
                      type="text"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Ex: Mobilier, Électronique, Vêtements..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quantité en stock <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        value={newProduct.stock}
                        onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        min="0"
                        placeholder="0"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Prix <span className="text-red-500">*</span>
                      </label>
                      <div className="flex">
                        <input
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          className="flex-1 border border-gray-300 rounded-l-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          required
                        />
                        <select
                          value={newProduct.currency}
                          onChange={(e) => setNewProduct({ ...newProduct, currency: e.target.value })}
                          className="border border-l-0 border-gray-300 rounded-r-lg px-3 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        >
                          <option value="€">€</option>
                          <option value="$">$</option>
                          <option value="MAD">MAD</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                      placeholder="Décrivez votre produit en détail..."
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors font-medium"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center font-medium shadow-sm"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sauvegarde...
                      </>
                    ) : (
                      <>{editingProduct ? "Mettre à jour" : "Créer le Produit"}</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showDeleteConfirm && productToDelete && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
              <div className="p-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Confirmer la suppression</h3>

                <p className="text-gray-600 text-center mb-6">
                  Êtes-vous sûr de vouloir supprimer ce produit ? Cette action est irréversible.
                </p>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-3">
                    {productToDelete.image ? (
                      <img
                        src={productToDelete.image || "/placeholder.svg"}
                        alt={productToDelete.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <Package className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{productToDelete.name}</h4>
                      <p className="text-sm text-gray-600">
                        {productToDelete.price} {productToDelete.currency} • Stock: {productToDelete.stock}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={cancelDelete}
                    className="flex-1 px-4 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="flex-1 px-4 py-3 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors font-medium flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
              <div className="relative">
                {product.image ? (
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-32 h-32 object-contain rounded-lg mx-auto"
                    onError={(e) => {
                      e.target.style.display = "none"
                      e.target.nextSibling.style.display = "flex"
                    }}
                  />
                ) : null}
                <div
                  className="w-full h-48 bg-gray-100 rounded-t-xl flex items-center justify-center"
                  style={{ display: product.image ? "none" : "flex" }}
                >
                  <Package className="w-12 h-12 text-gray-400" />
                </div>
              </div>

              <div className="p-4">
                <div className="mb-3">
                  <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                  {product.category && (
                    <p className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block">
                      {product.category}
                    </p>
                  )}
                </div>

                {product.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                )}

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Stock:</span>
                    <span
                      className={`font-medium ${
                        product.stock === 0 ? "text-red-600" : product.stock <= 5 ? "text-orange-600" : "text-gray-900"
                      }`}
                    >
                      {product.stock} unités
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Prix:</span>
                    <span className="font-bold text-lg text-gray-900">
                      {product.price} {product.currency}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <button
                    onClick={() => handleEdit(product)}
                    className="flex items-center px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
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
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun produit trouvé</h3>
            <p className="text-gray-500 mb-6">
              {searchQuery
                ? "Aucun produit ne correspond à votre recherche."
                : "Commencez par ajouter votre premier produit."}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5 mr-2" />
                Ajouter un Produit
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Products
