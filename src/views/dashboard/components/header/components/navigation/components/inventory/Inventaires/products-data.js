
// Base de données des produits
export const productsData = [
  {
    id: 1,
    name: "iPhone 10",
    stock: 15,
    price: "399",
    currency: "€",
    image: "/iphone10.png",
    category: "Smartphone",
    description: "iPhone X avec écran OLED 5.8 pouces",
  },
  {
    id: 2,
    name: "iPhone 13",
    stock: 25,
    price: "699",
    currency: "€",
    image: "/iphone13.png",
    category: "Smartphone",
    description: "iPhone 13 avec puce A15 Bionic",
  },
  {
    id: 3,
    name: "iPhone 15 Pro",
    stock: 12,
    price: "1199",
    currency: "€",
    image: "/iphone15.png",
    category: "Smartphone",
    description: "iPhone 15 Pro en titane avec USB-C",
  },
  {
    id: 4,
    name: "MacBook Air M2",
    stock: 8,
    price: "1299",
    currency: "€",
    image: "/MacBook_Air_M2.png",
    category: "Ordinateur",
    description: "MacBook Air 13 pouces avec puce M2",
  },
  {
    id: 5,
    name: "MacBook Pro 14",
    stock: 5,
    price: "2199",
    currency: "€",
    image: "/MacBook_Pro_14.png",
    category: "Ordinateur",
    description: "MacBook Pro 14 pouces avec puce M3 Pro",
  },
  {
    id: 6,
    name: "MacBook Pro 16",
    stock: 3,
    price: "2799",
    currency: "€",
    image: "/MacBook_Pro_16.png",
    category: "Ordinateur",
    description: "MacBook Pro 16 pouces avec puce M3 Max",
  },
  {
    id: 7,
    name: "iPad Air",
    stock: 20,
    price: "699",
    currency: "€",
    image: "/iPad_Air.png",
    category: "Tablette",
    description: "iPad Air 10.9 pouces avec puce M1",
  },
  {
    id: 8,
    name: "iPad Pro 12.9",
    stock: 10,
    price: "1199",
    currency: "€",
    image: "/iPad_Pro_12.9.png",
    category: "Tablette",
    description: "iPad Pro 12.9 pouces avec puce M2",
  },
]

// Fonction pour obtenir tous les produits
export const getAllProducts = () => {
  return productsData
}

// Fonction pour obtenir un produit par ID
export const getProductById = (id) => {
  return productsData.find((product) => product.id === id)
}

// Fonction pour obtenir les produits en stock
export const getProductsInStock = () => {
  return productsData.filter((product) => product.stock > 0)
}

// Fonction pour obtenir les produits par catégorie
export const getProductsByCategory = (category) => {
  return productsData.filter((product) => product.category === category)
}

// Fonction pour rechercher des produits
export const searchProducts = (query) => {
  const searchTerm = query.toLowerCase()
  return productsData.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm),
  )
}

// Fonction pour obtenir les catégories uniques
export const getCategories = () => {
  return [...new Set(productsData.map((product) => product.category))]
}

// Fonction pour calculer la valeur totale du stock
export const getTotalStockValue = () => {
  return productsData.reduce((total, product) => {
    const price = Number.parseFloat(product.price.replace(",", ""))
    return total + price * product.stock
  }, 0)
}
