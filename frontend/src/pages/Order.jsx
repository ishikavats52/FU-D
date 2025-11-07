"use client"

import { useSearchParams } from "react-router-dom"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../AuthContext"
import Swal from "sweetalert2"
import {
  FaShoppingCart,
  FaPlus,
  FaMinus,
  FaStar,
  FaCoffee,
  FaHeart,
  FaSearch,
  FaTimes,
  FaFilter,
  FaChevronLeft,
  FaChevronRight,
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
} from "react-icons/fa"

function OrderPage() {
  const { user, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [menuItems, setMenuItems] = useState([])
  const [filteredItems, setFilteredItems] = useState([])
  const [paginatedItems, setPaginatedItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [cart, setCart] = useState([])
  const [favorites, setFavorites] = useState(new Set())
  const [sortOption, setSortOption] = useState("default")
  const [selectedItem, setSelectedItem] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "")

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(12)
  const [totalPages, setTotalPages] = useState(0)

  // Fetch menu items
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/menu", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ restID: "0k1h7zgq" }),
        })
        if (!response.ok) {
          throw new Error("Failed to fetch menu")
        }
        const data = await response.json()
        const items = Array.isArray(data.data) ? data.data : data.items || []
        const normalizedItems = items.map((item) => ({
          id: item.itemid,
          name: item.itemname,
          description: item.itemdescription,
          price: Number.parseFloat(item.price),
          category: item.category || "Unknown",
          image: item.image || "/placeholder-food.svg",
        }))
        setMenuItems(normalizedItems)
        setFilteredItems(normalizedItems)
        setLoading(false)
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }
    fetchMenu()
  }, [])

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || []
    setCart(storedCart)
  }, [])

  // Sync search query with URL params
  useEffect(() => {
    const searchParam = searchParams.get("search")
    if (searchParam) {
      setSearchQuery(searchParam)
    }
  }, [searchParams])

  // Filter and sort items
  useEffect(() => {
    let results = [...menuItems]

    // Apply search filter
    if (searchQuery) {
      results = results.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply sorting
    switch (sortOption) {
      case "price-low":
        results.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        results.sort((a, b) => b.price - a.price)
        break
      case "name-asc":
        results.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "name-desc":
        results.sort((a, b) => b.name.localeCompare(a.name))
        break
      default:
        break
    }

    setFilteredItems(results)
    setTotalPages(Math.ceil(results.length / itemsPerPage))
    setCurrentPage(1) // Reset to first page when filters change
  }, [searchQuery, sortOption, menuItems, itemsPerPage])

  // Paginate filtered items
  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    setPaginatedItems(filteredItems.slice(startIndex, endIndex))
  }, [filteredItems, currentPage, itemsPerPage])

  // Pagination handlers
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const goToFirstPage = () => goToPage(1)
  const goToLastPage = () => goToPage(totalPages)
  const goToPreviousPage = () => goToPage(currentPage - 1)
  const goToNextPage = () => goToPage(currentPage + 1)

  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      const halfVisible = Math.floor(maxVisiblePages / 2)
      let startPage = Math.max(1, currentPage - halfVisible)
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

      if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1)
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }
    }

    return pages
  }

  // Cart functions
  const addToCart = (item) => {

    const currentCart = JSON.parse(localStorage.getItem("cart")) || []
    const existingItemIndex = currentCart.findIndex((cartItem) => cartItem.id === item.id)

    if (existingItemIndex >= 0) {
      currentCart[existingItemIndex].quantity += 1
    } else {
      currentCart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        category: item.category,
        image: item.image,
        quantity: 1,
      })
    }

    localStorage.setItem("cart", JSON.stringify(currentCart))
    setCart(currentCart)
  }

  const removeFromCart = (itemId) => {
    const currentCart = JSON.parse(localStorage.getItem("cart")) || []
    const existingItemIndex = currentCart.findIndex((item) => item.id === itemId)

    if (existingItemIndex >= 0) {
      if (currentCart[existingItemIndex].quantity > 1) {
        currentCart[existingItemIndex].quantity -= 1
      } else {
        currentCart.splice(existingItemIndex, 1)
      }
      localStorage.setItem("cart", JSON.stringify(currentCart))
      setCart(currentCart)
    }
  }

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return
    const currentCart = JSON.parse(localStorage.getItem("cart")) || []
    const updatedCart = currentCart.map((item) => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    )
    localStorage.setItem("cart", JSON.stringify(updatedCart))
    setCart(updatedCart)
  }

  const getItemQuantity = (itemId) => {
    const cartItem = cart.find((item) => item.id === itemId)
    return cartItem ? cartItem.quantity : 0
  }

  const toggleFavorite = (itemId) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(itemId)) {
        newFavorites.delete(itemId)
      } else {
        newFavorites.add(itemId)
      }
      return newFavorites
    })
  }

  const openItemModal = (item) => {
    setSelectedItem(item)
    setIsModalOpen(true)
    document.body.style.overflow = "hidden"
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedItem(null)
    document.body.style.overflow = "unset"
  }

  const getTotalCartItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0)
  }

  if (authLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100">
      {/* Hero Section */}
      <section className="relative py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 border border-orange-200 rounded-full text-orange-600 text-sm font-medium mb-6">
              <FaCoffee className="w-4 h-4 mr-2" />
              Order Online
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-800 to-orange-600 bg-clip-text text-transparent">
              Our Delicious Menu
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Browse our carefully crafted dishes and place your order for delivery or pickup
            </p>
          </div>

          {/* Search and Filter Section */}
          <div className="mb-12">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-orange-200 shadow-xl">
              <div className="flex flex-col lg:flex-row gap-6 items-center">
                <div className="relative flex-1 w-full">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaSearch className="text-orange-400 w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-12 pr-12 py-4 border-2 border-orange-100 rounded-2xl bg-white/50 backdrop-blur-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300 text-gray-700 placeholder-gray-500"
                    placeholder="Search for your favorite dishes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center hover:scale-110 transition-transform"
                    >
                      <FaTimes className="text-gray-400 hover:text-orange-500 w-5 h-5" />
                    </button>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row gap-4 items-center w-full lg:w-auto">
                  <div className="relative w-full sm:w-auto">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaFilter className="text-orange-400 w-4 h-4" />
                    </div>
                    <select
                      className="block w-full sm:w-64 pl-12 pr-8 py-4 text-base border-2 border-orange-100 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 rounded-2xl shadow-sm bg-white/50 backdrop-blur-sm text-gray-700 appearance-none cursor-pointer"
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value)}
                    >
                      <option value="default">Sort by Default</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                    </select>
                  </div>
                  <div className="text-gray-600 font-medium whitespace-nowrap">
                    {!loading && (
                      <span className="bg-orange-100 px-4 py-2 rounded-full text-orange-700">
                        {filteredItems.length} items found
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col justify-center items-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500 mb-4"></div>
              <p className="text-gray-600 font-medium">Loading delicious menu...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-20">
              <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 max-w-md mx-auto">
                <div className="text-red-500 text-4xl mb-4">⚠️</div>
                <p className="text-red-600 font-semibold">Error: {error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Menu Items */}
          {!loading && !error && paginatedItems.length > 0 && (
            <>
              <div className="mb-8 text-center">
                <p className="text-gray-600">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                  {Math.min(currentPage * itemsPerPage, filteredItems.length)} of {filteredItems.length} items
                  {searchQuery && <span className="ml-2 text-orange-600 font-medium">for "{searchQuery}"</span>}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
                {paginatedItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden border-2 border-orange-100 hover:border-orange-300 hover:shadow-2xl transition-all duration-500 group hover:transform hover:scale-105 flex flex-col h-full"
                  >
                    <div className="relative cursor-pointer overflow-hidden" onClick={() => openItemModal(item)}>
                      <div className="aspect-square bg-gradient-to-br from-orange-100 via-orange-50 to-white flex items-center justify-center relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = "/placeholder-food.svg"
                            e.target.className = "w-full h-full object-contain p-2"
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFavorite(item.id)
                        }}
                        className={`absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm ${
                          favorites.has(item.id)
                            ? "bg-red-500 text-white shadow-lg scale-110"
                            : "bg-white/80 text-gray-600 hover:text-red-500 hover:bg-white hover:scale-110"
                        }`}
                      >
                        <FaHeart className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3
                        className="text-xl font-bold mb-3 text-gray-800 group-hover:text-orange-600 transition-colors cursor-pointer min-h-[3.5rem] flex items-start"
                        onClick={() => openItemModal(item)}
                        style={{
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.name}
                      </h3>
                      <p
                        className="text-gray-600 text-sm mb-4 flex-grow"
                        style={{
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          minHeight: "2.5rem",
                          lineHeight: "1.25rem",
                        }}
                      >
                        {item.description}
                      </p>
                      <div className="flex items-center justify-center mb-6">
                        <span className="text-3xl font-bold text-orange-500">₹{item.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between mt-auto">
                        {getItemQuantity(item.id) > 0 ? (
                          <div className="flex items-center space-x-3 w-full justify-center">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                removeFromCart(item.id)
                              }}
                              className="w-12 h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                            >
                              <FaMinus className="w-4 h-4" />
                            </button>
                            <span className="text-xl font-bold min-w-[3rem] text-center text-gray-800 bg-orange-50 px-4 py-2 rounded-full">
                              {getItemQuantity(item.id)}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                updateQuantity(item.id, getItemQuantity(item.id) + 1)
                              }}
                              className="w-12 h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
                            >
                              <FaPlus className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              addToCart(item)
                            }}
                            className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 px-6 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 group shadow-lg hover:shadow-xl transform hover:scale-105"
                          >
                            <FaShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <span>Add to Cart</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex flex-col items-center space-y-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={goToFirstPage}
                      disabled={currentPage === 1}
                      className="p-3 rounded-xl bg-white border-2 border-orange-100 text-orange-500 hover:bg-orange-50 hover:border-orange-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                    >
                      <FaAngleDoubleLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={goToPreviousPage}
                      disabled={currentPage === 1}
                      className="p-3 rounded-xl bg-white border-2 border-orange-100 text-orange-500 hover:bg-orange-50 hover:border-orange-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                    >
                      <FaChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex items-center space-x-1">
                      {getPageNumbers().map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => goToPage(pageNum)}
                          className={`px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                            currentPage === pageNum
                              ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg"
                              : "bg-white border-2 border-orange-100 text-orange-500 hover:bg-orange-50 hover:border-orange-300"
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className="p-3 rounded-xl bg-white border-2 border-orange-100 text-orange-500 hover:bg-orange-50 hover:border-orange-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                    >
                      <FaChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={goToLastPage}
                      disabled={currentPage === totalPages}
                      className="p-3 rounded-xl bg-white border-2 border-orange-100 text-orange-500 hover:bg-orange-50 hover:border-orange-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                    >
                      <FaAngleDoubleRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-sm text-gray-600 bg-white px-4 py-2 rounded-full border border-orange-100">
                    Page {currentPage} of {totalPages}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Empty State */}
          {!loading && !error && filteredItems.length === 0 && (
            <div className="text-center py-20">
              <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-12 max-w-md mx-auto">
                <FaSearch className="w-20 h-20 text-orange-300 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {searchQuery ? "No matches found" : "No menu items available"}
                </h3>
                <p className="text-gray-600 mb-6">
                  {searchQuery
                    ? `We couldn't find any items matching "${searchQuery}". Try a different search term.`
                    : "No menu items available at the moment."}
                </p>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Item Modal */}
      {isModalOpen && selectedItem && (
        <div className="fixed inset-0 z-[9999] overflow-y-auto">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={closeModal}></div>
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row overflow-hidden">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-all duration-300"
              >
                <FaTimes className="w-5 h-5" />
              </button>
              <div className="w-full md:w-1/2 bg-gradient-to-br from-orange-100 via-orange-50 to-white">
                <div className="aspect-square flex items-center justify-center p-8 relative">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = "/placeholder-food.svg"
                      e.target.className = "w-full h-full object-contain p-2"
                    }}
                  />
                  <button
                    onClick={() => toggleFavorite(selectedItem.id)}
                    className={`absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      favorites.has(selectedItem.id)
                        ? "bg-red-500 text-white shadow-lg"
                        : "bg-white/80 text-gray-600 hover:text-red-500"
                    }`}
                  >
                    <FaHeart className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto">
                <div className="flex flex-col h-full">
                  <div className="mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{selectedItem.name}</h3>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="w-4 h-4 text-yellow-400" />
                      ))}
                      <span className="text-gray-500 text-sm ml-2">(4.8)</span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-orange-500 mb-6">₹{selectedItem.price.toFixed(2)}</div>
                  <div className="mb-8 flex-grow overflow-y-auto">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Description</h4>
                    <p className="text-gray-600 leading-relaxed">
                      {selectedItem.description || "No description available."}
                    </p>
                  </div>
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    {getItemQuantity(selectedItem.id) > 0 ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => removeFromCart(selectedItem.id)}
                            className="w-12 h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors shadow-md"
                          >
                            <FaMinus className="w-4 h-4" />
                          </button>
                          <span className="text-xl font-bold min-w-[2rem] text-center text-gray-800 bg-orange-50 px-4 py-2 rounded-full">
                            {getItemQuantity(selectedItem.id)}
                          </span>
                          <button
                            onClick={() => updateQuantity(selectedItem.id, getItemQuantity(selectedItem.id) + 1)}
                            className="w-12 h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors shadow-md"
                          >
                            <FaPlus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500">Total</div>
                          <div className="text-lg font-semibold text-gray-700">
                            ₹{(selectedItem.price * getItemQuantity(selectedItem.id)).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(selectedItem)}
                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 px-6 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transform hover:scale-105"
                      >
                        <FaShoppingCart className="w-5 h-5" />
                        <span>Add to Cart</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Cart Button */}
      {getTotalCartItems() > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => navigate("/cart")}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-2xl shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <FaShoppingCart className="w-5 h-5" />
              <span className="font-bold">{getTotalCartItems()} items in cart</span>
            </div>
          </button>
        </div>
      )}
    </div>
  )
}

export default OrderPage