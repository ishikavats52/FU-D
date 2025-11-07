"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import Swal from "sweetalert2";
import {
  FaShoppingCart,
  FaTrash,
  FaArrowLeft,
  FaPlus,
  FaMinus,
  FaTag,
  FaCheckCircle,
  FaSpinner
} from "react-icons/fa";

const Cart = () => {
  const { user, loading: authLoading, continueAsGuest } = useAuth();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (authLoading) return; // Wait for auth to initialize

    const loadCart = () => {
      const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartItems(storedCart);
      setLoading(false);
    };

    loadCart();

    const handleCartUpdate = () => loadCart();
    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, [authLoading]);

  const removeItem = (index) => {
    Swal.fire({
      title: "Remove Item?",
      text: "Are you sure you want to remove this item from your cart?",
      icon: "warning",
      showCancelButton: true,
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
      background: "#1A1A1A",
      color: "#FFFFFF",
      confirmButtonColor: "#ea580c",
    }).then((result) => {
      if (result.isConfirmed) {
        const newCart = [...cartItems];
        newCart.splice(index, 1);
        setCartItems(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
        window.dispatchEvent(new Event("cartUpdated"));
      }
    });
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    
    const newCart = [...cartItems];
    newCart[index].quantity = newQuantity;
    setCartItems(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const applyCoupon = () => {
    if (!couponCode.trim()) return;
    
    setIsProcessing(true);
    setTimeout(() => {
      if (couponCode.toUpperCase() === "FUDFOOD10") {
        setAppliedCoupon({
          code: "FUDFOOD10",
          discount: 10
        });
        Swal.fire({
          icon: "success",
          title: "Coupon Applied!",
          text: "You got 10% discount on your order!",
          background: "#1A1A1A",
          color: "#FFFFFF",
          confirmButtonColor: "#ea580c",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Invalid Coupon",
          text: "The coupon code you entered is not valid",
          background: "#1A1A1A",
          color: "#FFFFFF",
          confirmButtonColor: "#ea580c",
        });
      }
      setIsProcessing(false);
    }, 1000);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
  };

  const calculateTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.18;
    const discount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0;
    const shipping = subtotal > 500 ? 0 : 40;
    const total = subtotal + tax + shipping - discount;
    
    return {
      subtotal,
      tax,
      discount,
      shipping,
      total
    };
  };

  const { subtotal, tax, discount, shipping, total } = calculateTotals();

  const proceedToCheckout = () => {
    if (cartItems.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Empty Cart",
        text: "Please add items to your cart before checkout",
        background: "#1A1A1A",
        color: "#FFFFFF",
        confirmButtonColor: "#ea580c",
      });
      return;
    }

    if (!user) {
      Swal.fire({
        icon: "info",
        title: "Continue as Guest?",
        text: "You can checkout as a guest or login to your account",
        showCancelButton: true,
        confirmButtonText: "Continue as Guest",
        cancelButtonText: "Login",
        background: "#1A1A1A",
        color: "#FFFFFF",
        confirmButtonColor: "#ea580c",
        cancelButtonColor: "#4B5563",
      }).then((result) => {
        if (result.isConfirmed) {
          // Continue as guest
          continueAsGuest();
          localStorage.setItem('checkoutData', JSON.stringify({
            cart: cartItems,
            deliveryDetails: null
          }));
          navigate('/checkout');
        } else {
          // Login
          localStorage.setItem('checkoutData', JSON.stringify({
            cart: cartItems,
            deliveryDetails: null
          }));
          navigate('/login', { state: { from: '/cart' } });
        }
      });
      return;
    }

    navigate("/checkout");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-transparent border-t-orange-500 border-r-orange-500 rounded-full animate-spin"></div>
            <div
              className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-orange-200 border-l-orange-200 rounded-full animate-spin"
              style={{ animationDirection: "reverse" }}
            ></div>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Loading Your Cart</h3>
            <p className="text-gray-600">Getting your delicious items ready...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 bg-gradient-to-br from-orange-50 via-white to-orange-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 max-[400px]:flex-col max-[400px]:items-start max-[400px]:gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
                <FaShoppingCart className="text-orange-500" />
              </div>
              Your Food Cart
            </h1>
            <p className="text-gray-600">Review your delicious items before checkout</p>
          </div>
          <button
            onClick={() => navigate("/order")}
            className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors duration-300 bg-white hover:bg-orange-50 px-4 py-2 rounded-lg border border-orange-200 max-[400px]:w-full max-[400px]:justify-center"
          >
            <FaArrowLeft />
            <span>Continue Ordering</span>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white border border-orange-200 rounded-2xl p-12 text-center">
            <div className="w-24 h-24 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaShoppingCart className="text-3xl text-orange-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any delicious items to your cart yet. Browse our menu to find your favorites!
            </p>
            <button
              onClick={() => navigate("/order")}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-orange-200 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-orange-200">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                    <span>Food Items</span>
                    <span className="bg-orange-500/20 text-orange-600 text-sm px-3 py-1 rounded-full">
                      {cartItems.length} {cartItems.length === 1 ? "Item" : "Items"}
                    </span>
                  </h2>
                </div>

                <div className="divide-y divide-orange-100">
                  {cartItems.map((item, index) => (
                    <div key={index} className="p-6 hover:bg-orange-50/50 transition-colors duration-300">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-orange-200 bg-white">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.src = "/placeholder-food.svg";
                                e.target.className = "w-full h-full object-contain p-2";
                              }}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-orange-100">
                              <span className="text-orange-400 text-2xl">🍔</span>
                            </div>
                          )}
                        </div>

                        <div className="flex-1">
                          <h3
                            className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 cursor-pointer hover:text-orange-600 transition-colors"
                            onClick={() => navigate(`/menu/${item.id}`)}
                          >
                            {item.name}
                          </h3>
                          <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                            <span>{item.category}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-500 text-sm">
                            <span>Quantity: {item.quantity}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600 mb-4">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </p>
                          
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => updateQuantity(index, item.quantity - 1)}
                              className="w-8 h-8 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-all"
                            >
                              <FaMinus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(index, item.quantity + 1)}
                              className="w-8 h-8 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-all"
                            >
                              <FaPlus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <button
                            onClick={() => removeItem(index)}
                            className="text-red-500 hover:text-red-600 flex items-center gap-2 text-sm mt-3 ml-auto bg-red-100 hover:bg-red-200 px-3 py-1 rounded-lg transition-all"
                          >
                            <FaTrash size={12} />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coupon Section */}
              <div className="bg-white border border-orange-200 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-orange-200">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                    <FaTag className="text-orange-500" />
                    <span>Apply Coupon</span>
                  </h2>
                </div>

                <div className="p-6">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <FaCheckCircle className="text-green-500 text-xl" />
                        <div>
                          <p className="font-medium text-green-800">Coupon Applied</p>
                          <p className="text-sm text-green-600">Code: {appliedCoupon.code} ({appliedCoupon.discount}% off)</p>
                        </div>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-sm text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <input
                        type="text"
                        placeholder="Enter coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-1 px-4 py-3 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                      <button
                        onClick={applyCoupon}
                        disabled={isProcessing || !couponCode.trim()}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium disabled:bg-orange-300 disabled:cursor-not-allowed transition-colors"
                      >
                        {isProcessing ? (
                          <FaSpinner className="animate-spin mx-auto" />
                        ) : (
                          "Apply"
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-orange-200 rounded-2xl overflow-hidden sticky top-8">
                <div className="p-6 border-b border-orange-200">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <FaShoppingCart className="text-orange-500" />
                    Order Summary
                  </h2>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex justify-between text-gray-700">
                    <span>
                      Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)
                    </span>
                    <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span className="font-medium">-₹{discount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-700">
                    <span>Tax (18% GST)</span>
                    <span className="font-medium">₹{tax.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-gray-700">
                    <span>Delivery Fee</span>
                    <span className={shipping > 0 ? "font-medium" : "text-green-600 font-medium"}>
                      {shipping > 0 ? `₹${shipping.toLocaleString()}` : "FREE"}
                    </span>
                  </div>

                  <div className="border-t border-orange-200 pt-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-800">Total Amount</span>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                          ₹{total.toLocaleString()}
                        </span>
                        <p className="text-gray-500 text-xs mt-1">Inclusive of all taxes</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={proceedToCheckout}
                    disabled={isProcessing}
                    className={`w-full py-4 rounded-xl font-bold text-lg mt-6 flex items-center justify-center gap-3 transition-all duration-300 ${
                      isProcessing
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
                      <>
                        <FaShoppingCart />
                        Proceed to Checkout
                      </>
                    )}
                  </button>

                  <div className="text-center text-gray-500 text-sm mt-4">
                    <p>Your personal data will be used to process your order and for other purposes described in our privacy policy.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;