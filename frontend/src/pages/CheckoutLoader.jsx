import { FaCheckCircle } from "react-icons/fa"

const CheckoutLoader = ({ status = "processing" }) => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-orange-100 via-orange-50 to-white flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        <div className="flex flex-col items-center">
          {status === "processing" && (
            <>
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full border-4 border-orange-100 border-t-orange-500 animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <img src="/logo.png" alt="FudFood" className="w-12 h-12 object-contain" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Processing Your Order</h2>
              <p className="text-gray-600 text-center mb-4">
                Please wait while we confirm your payment and process your order.
              </p>
              <div className="flex items-center justify-center space-x-2 text-orange-500">
                <div
                  className="w-3 h-3 rounded-full bg-orange-500 animate-bounce"
                  style={{ animationDelay: "0ms" }}
                ></div>
                <div
                  className="w-3 h-3 rounded-full bg-orange-500 animate-bounce"
                  style={{ animationDelay: "150ms" }}
                ></div>
                <div
                  className="w-3 h-3 rounded-full bg-orange-500 animate-bounce"
                  style={{ animationDelay: "300ms" }}
                ></div>
              </div>
            </>
          )}

          {status === "success" && (
            <>
              <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-6">
                <FaCheckCircle className="text-green-500 text-5xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Confirmed!</h2>
              <p className="text-gray-600 text-center mb-4">
                Your payment was successful. Redirecting you to order details...
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div className="bg-green-500 h-2 rounded-full animate-progress"></div>
              </div>
            </>
          )}

          {status === "error" && (
            <>
              <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 text-red-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Payment Issue</h2>
              <p className="text-gray-600 text-center mb-4">
                We encountered a problem with your payment. Redirecting you to try again...
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div className="bg-red-500 h-2 rounded-full animate-progress"></div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default CheckoutLoader
