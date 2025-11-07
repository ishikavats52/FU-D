"use client";

import { useNavigate, useLocation } from "react-router-dom";
import { FaTimesCircle, FaShoppingBag, FaHome } from "react-icons/fa";

const OrderFailed = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { error } = location.state || {};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100">
      <div className="bg-white border border-orange-200 rounded-2xl p-8 max-w-md w-full text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FaTimesCircle className="text-red-500 text-4xl" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Order Failed</h1>
        <p className="text-gray-600 mb-6">
          {error || "There was an issue processing your order. Please try again."}
        </p>
        <div className="flex flex-col space-y-4">
          <button
            onClick={() => navigate("/checkout")}
            className="bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition-colors"
          >
            Try Again
          </button>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate("/cart")}
              className="flex items-center justify-center gap-2 text-orange-500 hover:text-orange-600 py-3 rounded-lg font-medium transition-colors"
            >
              <FaShoppingBag />
              View Cart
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

export default OrderFailed;