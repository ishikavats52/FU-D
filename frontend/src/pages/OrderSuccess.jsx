"use client";

import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaCheckCircle, FaShoppingBag, FaHome } from "react-icons/fa";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId, amount } = location.state || {};

  useEffect(() => {
    // Clear cart on confirmation page load
    localStorage.removeItem("cart");
    window.dispatchEvent(new Event("cartUpdated"));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100">
      <div className="bg-white border border-orange-200 rounded-2xl p-8 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaCheckCircle className="text-green-500 text-4xl" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Order Confirmed!</h1>
        <p className="text-gray-600 mb-6">
          Thank you for your order. We've received it and will start preparing your food soon.
        </p>
        
        {orderId && (
          <div className="mb-6">
            <p className="text-gray-500 text-sm">Order ID: {orderId}</p>
            {amount && <p className="text-gray-700 font-medium mt-1">Amount Paid: ₹{amount.toLocaleString()}</p>}
          </div>
        )}
        
        <div className="flex flex-col space-y-4">
          <button
            onClick={() => navigate("/order-history")}
            className="bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition-colors"
          >
            View Order Details
          </button>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate("/order")}
              className="flex items-center justify-center gap-2 text-orange-500 hover:text-orange-600 py-3 rounded-lg font-medium transition-colors"
            >
              <FaShoppingBag />
              Order Again
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex items-center justify-center gap-2 text-gray-600 hover:text-gray-800 py-3 rounded-lg font-medium transition-colors"
            >
              <FaHome />
              Go Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;