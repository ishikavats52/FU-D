"use client"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../AuthContext"
import Swal from "sweetalert2"
import { FaArrowLeft, FaSpinner, FaCheckCircle } from "react-icons/fa"
import axios from "axios"
import CheckoutLoader from "./CheckoutLoader"

const BACKENDURL = import.meta.env.VITE_BACKEND_URL

const Checkout = () => {
  const { user, token, isGuest, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [isProcessing, setIsProcessing] = useState(false)
  const [razorpayKey, setRazorpayKey] = useState("")
  const [loaderStatus, setLoaderStatus] = useState(null)
  const [selectedAddress, setSelectedAddress] = useState("")
  const [contactDetails, setContactDetails] = useState({
    name: user?.fullname || "",
    phone: user?.phone || ""
  })
  const [officeDetails, setOfficeDetails] = useState({
    officeNo: "",
    floor: "",
    companyName: ""
  })

  // Predefined address
  const predefinedAddress = {
    id: "hq27",
    display: "HQ 27, Sushant Lok Phase I",
    fullAddress: "HQ 27, B, 660, Sushant Lok Phase I, Sector 27, Gurugram, Haryana 122009",
    city: "Gurugram",
    state: "Haryana",
    zipCode: "122009"
  }

  // Load cart items and Razorpay key
  useEffect(() => {
    if (authLoading) return
    const storedCart = JSON.parse(localStorage.getItem("cart")) || []
    const checkoutData = localStorage.getItem("checkoutData")
    if (checkoutData) {
      try {
        const { cart, deliveryDetails: savedDetails } = JSON.parse(checkoutData)
        setCartItems(cart)
        if (savedDetails.address) {
          setSelectedAddress(savedDetails.address)
        }
        if (savedDetails.contactDetails) {
          setContactDetails(savedDetails.contactDetails)
        }
        if (savedDetails.officeDetails) {
          setOfficeDetails(savedDetails.officeDetails)
        }
        localStorage.removeItem("checkoutData")
      } catch (error) {
        console.error("Error parsing checkout data:", error)
      }
    } else {
      setCartItems(storedCart)
      // Set name from user profile if available
      if (user?.fullname) {
        setContactDetails(prev => ({
          ...prev,
          name: user.fullname
        }))
      }
    }
    
    const fetchRazorpayKey = async () => {
      try {
        // Use guest token if in guest mode
        const headers = isGuest 
          ? { 'X-Guest-Token': token }
          : { Authorization: `Bearer ${token}` }

        const response = await axios.get(`${BACKENDURL}/api/razorpay-key`, { headers })
        setRazorpayKey(response.data.key)
      } catch (error) {
        console.error("Failed to fetch Razorpay key:", error)
        Swal.fire({
          icon: "error",
          title: "Payment Error",
          text: "Failed to initialize payment system. Please try again later.",
          background: "#1A1A1A",
          color: "#FFFFFF",
          confirmButtonColor: "#ea580c",
        })
      } finally {
        setLoading(false)
      }
    }
    fetchRazorpayKey()
  }, [authLoading, token, user])

  const handleAddressChange = (e) => {
    setSelectedAddress(e.target.value)
  }

  const handleContactChange = (e) => {
    const { name, value } = e.target
    setContactDetails(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleOfficeDetailsChange = (e) => {
    const { name, value } = e.target
    setOfficeDetails(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    if (!selectedAddress) {
      Swal.fire({
        icon: "error",
        title: "Address Required",
        text: "Please select a delivery address",
        background: "#1A1A1A",
        color: "#FFFFFF",
        confirmButtonColor: "#ea580c",
      })
      return false
    }

    const { name, phone } = contactDetails
    if (!name || !phone) {
      Swal.fire({
        icon: "error",
        title: "Missing Information",
        text: "Please provide your name and phone number",
        background: "#1A1A1A",
        color: "#FFFFFF",
        confirmButtonColor: "#ea580c",
      })
      return false
    }

    if (!/^\d{10}$/.test(phone)) {
      Swal.fire({
        icon: "error",
        title: "Invalid Phone",
        text: "Please enter a valid 10-digit phone number",
        background: "#1A1A1A",
        color: "#FFFFFF",
        confirmButtonColor: "#ea580c",
      })
      return false
    }

    // Validate office details if HQ 27 is selected
    if (selectedAddress === predefinedAddress.id) {
      const { officeNo, floor, companyName } = officeDetails
      if (!officeNo || !floor || !companyName) {
        Swal.fire({
          icon: "error",
          title: "Office Details Required",
          text: "Please provide all office details (Office No, Floor, and Company Name)",
          background: "#1A1A1A",
          color: "#FFFFFF",
          confirmButtonColor: "#ea580c",
        })
        return false
      }
    }

    return true
  }

  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.18
    const shipping = subtotal > 500 ? 0 : 40
    const total = subtotal + tax + shipping
    return { subtotal, tax, shipping, total }
  }

  const { subtotal, tax, shipping, total } = calculateTotals()

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true)
        return
      }
      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  const handlePayment = async () => {
    if (!validateForm()) return
    if (authLoading) {
      Swal.fire({
        icon: "info",
        title: "Please wait",
        text: "We're verifying your session...",
        background: "#1A1A1A",
        color: "#FFFFFF",
        confirmButtonColor: "#ea580c",
      })
      return
    }

    // Skip login check if user is in guest mode
    if (!isGuest && (!user || !token)) {
      localStorage.setItem('checkoutData', JSON.stringify({
        cart: cartItems,
        deliveryDetails: { 
          address: selectedAddress,
          contactDetails,
          officeDetails
        }
      }))
      return navigate('/login', { 
        state: { 
          from: '/checkout',
          message: 'Please login to complete your order'
        } 
      })
    }

    setIsProcessing(true)
    try {
      const isScriptLoaded = await loadRazorpayScript()
      if (!isScriptLoaded) {
        throw new Error("Razorpay SDK failed to load. Please refresh and try again.")
      }

      // Add guest token to headers if in guest mode
      const headers = isGuest 
        ? { 'X-Guest-Token': token }
        : { Authorization: `Bearer ${token}` }

      const orderResponse = await axios.post(
        `${BACKENDURL}/api/create-order`,
        { amount: total, currency: "INR" },
        { headers }
      )

      if (!orderResponse.data.success) {
        throw new Error(orderResponse.data.error || "Failed to create payment order")
      }

      // Construct the full address based on selection
      let deliveryAddress = ""
      if (selectedAddress === predefinedAddress.id) {
        deliveryAddress = `${predefinedAddress.fullAddress}, Office No: ${officeDetails.officeNo}, Floor: ${officeDetails.floor}, Company: ${officeDetails.companyName}`
      } else {
        deliveryAddress = selectedAddress
      }

      const orderData = {
        user: user?.id || null, // Handle guest orders
        isGuest: isGuest,
        items: cartItems.map((item) => ({
          id: item.id?.toString() || "",
          name: item.name || "Unknown Item",
          price: Number(item.price) || 0,
          quantity: Number(item.quantity) || 1,
          category: item.category || "general",
          image: item.image || "",
        })),
        subtotal: Number(subtotal) || 0,
        tax: Number(tax) || 0,
        shipping: Number(shipping) || 0,
        total: Number(total) || 0,
        paymentMethod: "razorpay",
        deliveryAddress: {
          name: contactDetails.name || "",
          phone: contactDetails.phone || "",
          address: deliveryAddress,
          city: predefinedAddress.city,
          state: predefinedAddress.state,
          zipCode: predefinedAddress.zipCode,
          landmark: officeDetails.companyName || ""
        },
      }

      const options = {
        key: razorpayKey,
        amount: orderResponse.data.amount,
        currency: orderResponse.data.currency,
        name: "FudFood",
        description: "Order Payment",
        image: "/logo.png",
        order_id: orderResponse.data.id,
        handler: async (response) => {
          try {
            setLoaderStatus("processing")
            // Use guest token for verification if in guest mode
          const headers = isGuest 
            ? { 'X-Guest-Token': token }
            : { Authorization: `Bearer ${token}` }

          const verification = await axios.post(
              `${BACKENDURL}/api/verify-payment`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderData,
              },
              { headers }
            )

            if (verification.data.success) {
              setLoaderStatus("success")
              localStorage.removeItem("cart")
              setTimeout(() => {
                navigate("/order-success", {
                  state: {
                    orderId: verification.data.orderId,
                    amount: total,
                  },
                })
              }, 1500)
            } else {
              setLoaderStatus("error")
              setTimeout(() => {
                navigate("/order-failed", {
                  state: {
                    error: verification.data.error || "Payment verification failed",
                  },
                })
              }, 1500)
            }
          } catch (error) {
            console.error("Payment verification error:", error)
            setLoaderStatus("error")
            setTimeout(() => {
              navigate("/order-failed", {
                state: {
                  error: error.response?.data?.error || "Payment verification failed",
                },
              })
            }, 1500)
          }
        },
        prefill: {
          name: contactDetails.name,
          email: user?.email || '',
          contact: contactDetails.phone,
        },
        notes: {
          address: deliveryAddress,
        },
        theme: {
          color: "#ea580c",
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.on("payment.failed", (response) => {
        setLoaderStatus("error")
        setTimeout(() => {
          navigate("/order-failed", {
            state: {
              error: response.error.description || "Payment failed",
            },
          })
        }, 1500)
      })
      rzp.open()
    } catch (error) {
      console.error("Payment error:", error)
      setLoaderStatus("error")
      setTimeout(() => {
        navigate("/order-failed", {
          state: {
            error: error.response?.data?.error || "Payment processing failed",
          },
        })
      }, 1500)
    } finally {
      setIsProcessing(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 bg-gradient-to-br from-orange-50 via-white to-orange-100">
      {loaderStatus && <CheckoutLoader status={loaderStatus} />}
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors duration-300 mr-4"
          >
            <FaArrowLeft />
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Checkout</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-orange-200 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-6">Delivery Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Full Name*</label>
                <input
                  type="text"
                  name="name"
                  value={contactDetails.name}
                  onChange={handleContactChange}
                  className="w-full px-4 py-2 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Phone Number*</label>
                <input
                  type="tel"
                  name="phone"
                  value={contactDetails.phone}
                  onChange={handleContactChange}
                  className="w-full px-4 py-2 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Select Delivery Address*</label>
                <select
                  value={selectedAddress}
                  onChange={handleAddressChange}
                  className="w-full px-4 py-2 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                >
                  <option value="">Select an address</option>
                  <option value={predefinedAddress.id}>{predefinedAddress.display}</option>
                </select>
              </div>

              {selectedAddress === predefinedAddress.id && (
                <>
                  <div className="mt-4">
                    <h3 className="text-lg font-medium mb-2">Office Details</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-gray-700 mb-1">Office No*</label>
                        <input
                          type="text"
                          name="officeNo"
                          value={officeDetails.officeNo}
                          onChange={handleOfficeDetailsChange}
                          className="w-full px-4 py-2 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 mb-1">Floor*</label>
                        <input
                          type="text"
                          name="floor"
                          value={officeDetails.floor}
                          onChange={handleOfficeDetailsChange}
                          className="w-full px-4 py-2 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 mb-1">Company Name*</label>
                        <input
                          type="text"
                          name="companyName"
                          value={officeDetails.companyName}
                          onChange={handleOfficeDetailsChange}
                          className="w-full px-4 py-2 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-orange-50 rounded-lg">
                    <h4 className="font-medium">Delivery Address:</h4>
                    <p className="text-sm">
                      {predefinedAddress.fullAddress}, Office No: {officeDetails.officeNo || '___'}, 
                      Floor: {officeDetails.floor || '___'}, Company: {officeDetails.companyName || '___'}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-orange-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              <div className="space-y-2 mb-4">
                {cartItems.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-orange-200 pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (18%)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>{shipping > 0 ? `₹${shipping.toLocaleString()}` : "FREE"}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-orange-200 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Payment Method</h2>
              <div className="p-4 border border-orange-500 bg-orange-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full border-2 border-orange-500 bg-orange-500 flex items-center justify-center mr-3">
                    <FaCheckCircle className="text-white text-xs" />
                  </div>
                  <div>
                    <h3 className="font-medium">Online Payment</h3>
                    <p className="text-sm text-gray-600">Pay with Razorpay (Credit/Debit, UPI, Net Banking)</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={isProcessing || cartItems.length === 0 || !selectedAddress || !contactDetails.name || !contactDetails.phone}
              className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                isProcessing || cartItems.length === 0 || !selectedAddress || !contactDetails.name || !contactDetails.phone
                  ? "bg-gray-400 cursor-not-allowed text-gray-600"
                  : "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white transform hover:scale-105 shadow-lg"
              }`}
            >
              {isProcessing ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay ₹${total.toLocaleString()}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout