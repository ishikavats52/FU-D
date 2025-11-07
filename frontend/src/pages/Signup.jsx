"use client";

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-hot-toast";
import {
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaUser,
  FaPhone,
  FaUtensils,
  FaSpinner,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const BACKENDURL = import.meta.env.VITE_BACKEND_URL;

  // Validation helpers
  const isValidEmail = (email) => /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email);
  const isValidFullname = (fullname) => /^[a-zA-Z\s]{2,50}$/.test(fullname);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullname.trim()) {
      newErrors.fullname = "Full name is required";
    } else if (!isValidFullname(formData.fullname)) {
      newErrors.fullname = "Full name must be 2-50 characters, letters and spaces only";
    }

    if (!isValidEmail(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (formData.phone.length !== 10 || !/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    const strongPasswordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (!strongPasswordRegex.test(formData.password)) {
      newErrors.password =
        "Password must be at least 6 characters, including uppercase, lowercase, number, and special character";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.terms) newErrors.terms = "You must accept the terms";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () =>
    setShowConfirmPassword(!showConfirmPassword);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "");
      if (numericValue.length <= 10) {
        setFormData((prev) => ({ ...prev, [name]: numericValue }));
      }
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Step 1: Send OTP
  const sendOtp = async () => {
    try {
      const response = await fetch(`${BACKENDURL}/api/otp/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });
      const data = await response.json();

      if (response.ok) {
        toast.success("OTP sent to your email!", {
          duration: 3000,
          position: "top-center",
        });
        setIsOtpSent(true);
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed to send OTP",
          text: data.error || "Please try again later.",
          confirmButtonColor: "#ea580c",
        });
      }
    } catch (error) {
      console.error("OTP send error:", error);
      Swal.fire({
        icon: "error",
        title: "Network Error",
        text: "Could not send OTP. Try again later.",
        confirmButtonColor: "#ea580c",
      });
    }
  };

  // Step 2: Verify OTP & Register
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (!isOtpSent) {
      await sendOtp();
      return;
    }

    if (!otp.trim()) {
      Swal.fire({
        icon: "warning",
        title: "OTP Required",
        text: "Please enter the OTP sent to your email",
        confirmButtonColor: "#ea580c",
      });
      return;
    }

    setIsSigningUp(true);
    try {
      const payload = {
        fullname: formData.fullname,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        otp,
      };

      const response = await fetch(`${BACKENDURL}/api/otp/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Account created successfully! Welcome to FU-D!", {
          duration: 3000,
          position: "top-center",
        });
        navigate("/login");
      } else {
        Swal.fire({
          icon: "error",
          title: "Signup Failed",
          text: data.error || "Invalid OTP",
          confirmButtonColor: "#ea580c",
        });
      }
    } catch (error) {
      console.error("Signup error:", error);
      Swal.fire({
        icon: "error",
        title: "Something went wrong!",
        text: "Please try again later.",
        confirmButtonColor: "#ea580c",
      });
    } finally {
      setIsSigningUp(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${BACKENDURL}/auth/google`;
  };

  const inputClass = (field) =>
    `w-full pl-12 pr-4 py-4 bg-white border ${
      errors[field] ? "border-red-500" : "border-gray-300"
    } text-gray-900 placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300`;

  return (
    <section className="min-h-screen py-8 px-4 bg-gradient-to-br from-orange-50 via-white to-orange-100">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-6">
            <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto">
              <FaUtensils className="text-white text-2xl" />
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Join FU-D</h1>
          <p className="text-gray-600">
            Create your account and start ordering delicious food
          </p>
        </div>

        {/* Signup Form */}
        <div className="bg-white border border-orange-100 rounded-2xl p-8 shadow-xl">
          {/* Google Login Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 py-4 border-2 border-gray-200 hover:border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-all duration-300 mb-6"
          >
            <FcGoogle className="text-xl" />
            Continue with Google
          </button>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">
                Or continue with email
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Full Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaUser className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  className={inputClass("fullname")}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              {errors.fullname && (
                <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Email Address *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass("email")}
                  placeholder="name@example.com"
                  required
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Mobile Number *
              </label>
              <div className="flex">
                <div className="flex items-center px-4 bg-gray-100 border border-gray-300 border-r-0 rounded-l-xl">
                  <span className="text-gray-700 font-medium">+91</span>
                </div>
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaPhone className="text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`${inputClass("phone")} rounded-l-none pl-12`}
                    placeholder="Enter 10-digit number"
                    required
                  />
                </div>
              </div>
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={inputClass("password")}
                  placeholder="Create a strong password"
                  required
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-300"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Confirm Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={inputClass("confirmPassword")}
                  placeholder="Confirm your password"
                  required
                />
                <button
                  type="button"
                  onClick={toggleConfirmPasswordVisibility}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-300"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            {/* OTP Field */}
            {isOtpSent && (
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Enter OTP *
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className={inputClass("otp")}
                  placeholder="Enter OTP sent to your email"
                  required
                />
              </div>
            )}

            {/* Terms */}
            <div className="flex items-start space-x-3 p-4 bg-orange-50 rounded-xl border border-orange-100">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                checked={formData.terms}
                onChange={handleChange}
                className={`w-5 h-5 mt-0.5 border-2 ${
                  errors.terms ? "border-red-500" : "border-gray-300"
                } rounded bg-white focus:ring-2 focus:ring-orange-500 text-orange-500`}
                required
              />
              <div className="flex-1">
                <label
                  htmlFor="terms"
                  className="text-gray-700 text-sm leading-relaxed cursor-pointer"
                >
                  I agree to the{" "}
                  <Link
                    to="/terms"
                    className="text-orange-500 hover:text-orange-600 underline"
                  >
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="text-orange-500 hover:text-orange-600 underline"
                  >
                    Privacy Policy
                  </Link>
                </label>
                {errors.terms && (
                  <p className="text-red-500 text-sm mt-1">{errors.terms}</p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSigningUp}
              className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 transform hover:scale-105 shadow-lg ${
                isSigningUp
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600"
              }`}
            >
              {isSigningUp ? (
                <span className="flex items-center justify-center gap-2">
                  <FaSpinner className="animate-spin" />
                  {isOtpSent ? "Verifying OTP..." : "Sending OTP..."}
                </span>
              ) : isOtpSent ? (
                "Verify OTP & Create Account"
              ) : (
                "Send OTP"
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-orange-500 hover:text-orange-600 font-medium transition-colors duration-300"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Signup;
