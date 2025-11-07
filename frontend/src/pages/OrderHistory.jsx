"use client"

import { useEffect, useState } from "react"
import { useAuth } from "../AuthContext"
import axios from "axios"
import {
  FaCheckCircle,
  FaClock,
  FaTruck,
  FaTimesCircle,
  FaHistory,
  FaArrowLeft,
  FaMapMarkerAlt,
  FaCreditCard,
} from "react-icons/fa"
import { format } from "date-fns"
import { Link, useNavigate } from "react-router-dom"

const OrderHistory = () => {
  const { user, token, loading: authLoading } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedFilter, setSelectedFilter] = useState("all")
  const navigate = useNavigate()

  // ⬇️ Move fetchOrders outside
  const fetchOrders = async () => {
    try {
      setLoading(true)
      setError(null)
      if (authLoading) return
      if (!user || !token) {
        navigate("/login", {
          state: {
            from: "/order-history",
            message: "Please login to view your order history",
          },
        })
        return
      }
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      if (response.data.success) {
        const validOrders = Array.isArray(response.data.orders)
          ? response.data.orders.filter((order) => order && order._id)
          : []
        setOrders(validOrders)
      } else {
        throw new Error(response.data.error || "Failed to load orders")
      }
    } catch (err) {
      console.error("Order fetch error:", err)
      if (err.response?.status === 401) {
        setError("Your session has expired. Please login again.")
        localStorage.removeItem("token")
      } else {
        setError(err.response?.data?.error || err.message || "Failed to load orders")
      }
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  // ⬇️ Initial fetch on mount
  useEffect(() => {
    fetchOrders()
  }, [user, token, authLoading, navigate])

  // ⬇️ Poll every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchOrders()
    }, 15000)
    return () => clearInterval(interval)
  }, [user, token, authLoading])

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <FaCheckCircle className="text-green-500 text-lg" />
      case "processing":
        return <FaTruck className="text-blue-500 text-lg" />
      case "cancelled":
        return <FaTimesCircle className="text-red-500 text-lg" />
      default:
        return <FaClock className="text-yellow-500 text-lg" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-yellow-100 text-yellow-800"
    }
  }

  const filterOrders = (orders, filter) => {
    if (filter === "all") return orders
    return orders.filter((order) => order.status === filter)
  }

  const filteredOrders = filterOrders(orders, selectedFilter)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your order history...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center">
        <div className="text-center max-w-md bg-white rounded-lg shadow-md p-6">
          <FaTimesCircle className="text-red-500 text-4xl mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!user && !authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center">
        <div className="text-center max-w-md bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Please login to view your order history</h2>
          <Link
            to="/login"
            state={{ from: "/order-history" }}
            className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors inline-block"
          >
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="flex items-center mb-8">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors duration-300 mr-4"
            >
              <FaArrowLeft />
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Order History</h1>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <FaHistory className="text-4xl text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">No Orders Found</h2>
            <p className="text-gray-600 mb-4">You haven't placed any orders yet</p>
            <Link
              to="/menu"
              className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors inline-block"
            >
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors duration-300 mr-4"
          >
            <FaArrowLeft />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Order History</h1>
            <p className="text-gray-600 mt-1">View all your past orders</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "All", count: orders.length },
              { key: "processing", label: "Processing", count: orders.filter((o) => o.status === "processing").length },
              { key: "completed", label: "Completed", count: orders.filter((o) => o.status === "completed").length },
              { key: "cancelled", label: "Cancelled", count: orders.filter((o) => o.status === "cancelled").length },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setSelectedFilter(filter.key)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedFilter === filter.key
                    ? "bg-orange-500 text-white"
                    : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div key={order._id || Math.random()} className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Order Header */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                      Order #{order._id ? order._id.toString().slice(-6).toUpperCase() : "N/A"}
                    </h2>
                    <p className="text-gray-500 text-sm">
                      {order.createdAt ? format(new Date(order.createdAt), "MMMM d, yyyy h:mm a") : "Date unavailable"}
                    </p>
                  </div>
                  <div
                    className={`flex items-center gap-2 px-3 py-1 rounded-full ${getStatusColor(order.status || "pending")}`}
                  >
                    {getStatusIcon(order.status || "pending")}
                    <span className="capitalize font-medium text-sm">{order.status || "pending"}</span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-4">
                <h3 className="font-medium mb-3">Items Ordered</h3>
                <div className="space-y-3">
                  {(order.items || []).map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                          {item.image ? (
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name || "Item"}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.onerror = null
                                e.target.src = "/placeholder-food.svg"
                              }}
                            />
                          ) : (
                            <img src="/placeholder-food.svg" alt="No image" className="w-6 h-6 opacity-50" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">{item.name || "Unknown Item"}</h4>
                          <p className="text-gray-500 text-xs">{item.category || "N/A"}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-600 text-sm">
                          ₹{(item.price || 0).toFixed(2)} × {item.quantity || 1}
                        </p>
                        <p className="font-medium text-sm">₹{((item.price || 0) * (item.quantity || 1)).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Footer */}
              <div className="p-4 bg-gray-50 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Delivery Address */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FaMapMarkerAlt className="text-orange-500 text-sm" />
                      <h3 className="font-medium text-sm">Delivery Address</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {order.deliveryAddress?.name || "N/A"}
                      <br />
                      {order.deliveryAddress?.address || "N/A"}
                      <br />
                      {order.deliveryAddress?.city || ""}, {order.deliveryAddress?.state || ""} -{" "}
                      {order.deliveryAddress?.zipCode || "N/A"}
                      {order.deliveryAddress?.landmark && (
                        <>
                          <br />
                          <span className="text-gray-500">Landmark: {order.deliveryAddress.landmark}</span>
                        </>
                      )}
                    </p>
                  </div>

                  {/* Payment Details */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FaCreditCard className="text-orange-500 text-sm" />
                      <h3 className="font-medium text-sm">Payment Details</h3>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-600 mb-1">
                        Method: <span className="font-medium capitalize">{order.paymentMethod || "N/A"}</span>
                      </p>
                      <p className="text-lg font-bold text-orange-600">Total: ₹{(order.total || 0).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && selectedFilter !== "all" && (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <FaHistory className="text-4xl text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">No {selectedFilter} orders found</h3>
            <p className="text-gray-600">Try selecting a different filter to view your orders.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderHistory
