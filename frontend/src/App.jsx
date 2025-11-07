import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/Navbar/ScrollToTop";

import Home from "./pages/Home";
import Order from "./pages/Order";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import OrderFailed from "./pages/OrderFailed";
import OrderHistory from "./pages/OrderHistory";

import { AuthProvider } from "./AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// OTP Components
import SendOtpForm from "./components/sendOtpForm";
import VerifyOtpForm from "./components/verifyOtpForm";

function App() {
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  // When OTP is successfully sent, save email & switch to verification screen
  const handleOtpSent = (userEmail) => {
    setEmail(userEmail);
    setOtpSent(true);
  };

  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Navbar />

        <Routes>
          {/* OTP Routes */}
          <Route
            path="/otp-verification"
            element={
              <div style={{ textAlign: "center", padding: "20px" }}>
                <h1>Email OTP Verification</h1>
                {!otpSent ? (
                  <SendOtpForm onOtpSent={handleOtpSent} />
                ) : (
                  <VerifyOtpForm email={email} />
                )}
              </div>
            }
          />

          {/* Main App Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/order" element={<Order />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact-us" element={<Contact />} />

          {/* Protected routes */}
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order-success"
            element={
              <ProtectedRoute>
                <OrderSuccess />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order-failed"
            element={
              <ProtectedRoute>
                <OrderFailed />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order-history"
            element={
              <ProtectedRoute>
                <OrderHistory />
              </ProtectedRoute>
            }
          />
        </Routes>

        <Footer />
      </AuthProvider>
    </Router>
  );
}

export default App;
