"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import Swal from "sweetalert2"
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowUp,
  FaHeart,
  FaCoffee,
  FaLeaf,
  FaShieldAlt,
  FaTruck,
  FaClock,
} from "react-icons/fa"
import { Link } from "react-router-dom"

const BACKENDURL = import.meta.env.VITE_BACKEND_URL

const Footer = () => {
  const [email, setEmail] = useState("")
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    if (!email) {
      Swal.fire({
        title: "Invalid Email",
        text: "Please enter a valid email address.",
        icon: "warning",
        confirmButtonColor: "#ea580c",
        background: "#fff",
        color: "#1f2937",
      })
      return
    }

    setLoading(true)
    try {
      const res = await axios.post(`${BACKENDURL}/api/newsletter/subscribe`, {
        email: email.trim(),
      })
      Swal.fire({
        title: "Subscribed!",
        text: res.data.message || "You have successfully subscribed to our newsletter.",
        icon: "success",
        confirmButtonColor: "#ea580c",
        background: "#fff",
        color: "#1f2937",
      })
      setEmail("")
    } catch (err) {
      if (err.response?.data?.message === "Email already subscribed.") {
        Swal.fire({
          title: "Already Subscribed",
          text: "This email is already registered for our newsletter.",
          icon: "warning",
          confirmButtonColor: "#ea580c",
          background: "#fff",
          color: "#1f2937",
        })
      } else {
        Swal.fire({
          title: "Oops!",
          text: "Something went wrong. Please try again later.",
          icon: "error",
          confirmButtonColor: "#ea580c",
          background: "#fff",
          color: "#1f2937",
        })
      }
    } finally {
      setLoading(false)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const footerSections = [
    {
      title: "About FU-D",
      links: [
        { name: "Our Story", href: "/about-us" },
        { name: "Our Team", href: "/about-company" },
        { name: "Careers", href: "/careers" },
        { name: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { name: "Food Delivery", href: "/services/delivery" },
        { name: "Catering", href: "/services/catering" },
        { name: "Corporate Orders", href: "/services/corporate" },
        { name: "Party Orders", href: "/services/party" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Track Order", href: "/track" },
        { name: "Refund Policy", href: "/refund" },
        { name: "Terms & Conditions", href: "/terms" },
      ],
    },
  ]

  const socialLinks = [
    {
      icon: <FaFacebookF />,
      href: "https://www.facebook.com/profile.php?id=61576089756168",
      name: "Facebook",
      color: "hover:bg-blue-600",
    },
    {
      icon: <FaInstagram />,
      href: "https://www.instagram.com/startup_coach1000x/",
      name: "Instagram",
      color: "hover:bg-pink-600",
    },
    {
      icon: <FaLinkedinIn />,
      href: "https://www.linkedin.com/company/startup-coach-1000x/",
      name: "LinkedIn",
      color: "hover:bg-blue-700",
    },
  ]

  const features = [
    {
      icon: <FaClock className="w-5 h-5" />,
      title: "30 Min Delivery",
      description: "Fast & reliable",
    },
    {
      icon: <FaShieldAlt className="w-5 h-5" />,
      title: "Quality Guarantee",
      description: "100% satisfaction",
    },
    {
      icon: <FaLeaf className="w-5 h-5" />,
      title: "Fresh Ingredients",
      description: "Always fresh & organic",
    },
  ]

  return (
    <>
      <footer className="relative bg-gradient-to-br from-orange-50 via-white to-orange-100 text-gray-800 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=&quot;60&quot; height=&quot;60&quot; viewBox=&quot;0 0 60 60&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot;%3E%3Cg fill=&quot;none&quot; fillRule=&quot;evenodd&quot;%3E%3Cg fill=&quot;%23ea580c&quot; fillOpacity=&quot;0.1&quot;%3E%3Ccircle cx=&quot;30&quot; cy=&quot;30&quot; r=&quot;2&quot;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>

        {/* Features Bar */}
        <div className="relative border-b border-orange-200">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 text-center md:text-left"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-500">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <FaCoffee className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">FU-D</h2>
                  <p className="text-orange-500 text-sm">Khana Mangao</p>
                </div>
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed max-w-md">
                Experience the finest flavors delivered right to your doorstep. Fresh, delicious, and crafted with love
                for food enthusiasts everywhere.
              </p>

              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <FaEnvelope className="w-4 h-4 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-gray-500">Email us</p>
                    <a href="mailto:support@fu-d.com" className="text-gray-800 hover:text-orange-500 transition-colors">
                      support@fu-d.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <FaPhone className="w-4 h-4 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-gray-500">Call us</p>
                    <a href="tel:9892450260" className="text-gray-800 hover:text-orange-500 transition-colors">
                      +91 9892450260
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <FaMapMarkerAlt className="w-4 h-4 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-gray-500">Visit us</p>
                    <p className="text-gray-800">Office 307, Building G-20, Preet Vihar, Delhi, 110092</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">Follow us:</span>
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 ${social.color} transition-all duration-300 transform hover:scale-110`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            {footerSections.map((section, index) => (
              <div key={index}>
                <h3 className="text-gray-800 font-semibold text-lg mb-6">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link.href}
                        className="text-gray-600 hover:text-orange-500 transition-colors duration-200 text-sm hover:translate-x-1 transform inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Section */}
          <div className="mt-16 pt-12 border-t border-orange-200">
            <div className="max-w-2xl mx-auto text-center">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Stay Updated</h3>
                <p className="text-gray-600">
                  Subscribe to our newsletter for the latest menu updates, special offers, and food news.
                </p>
              </div>

              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <div className="relative flex-1">
                  <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-4 bg-white border border-orange-200 rounded-full text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className={`px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 ${loading ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                >
                  {loading ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="relative border-t border-orange-200 bg-gradient-to-r from-orange-100 to-orange-50">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>© 2025 FU-D. All rights reserved.</span>
                <span className="hidden md:inline">•</span>
                <span className="hidden md:inline">Made with</span>
                <FaHeart className="w-4 h-4 text-red-500 hidden md:inline" />
                <span className="hidden md:inline">for food lovers</span>
              </div>

              <div className="flex items-center space-x-6 text-sm">
                <Link to="/privacy" className="text-gray-600 hover:text-orange-500 transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="text-gray-600 hover:text-orange-500 transition-colors">
                  Terms of Service
                </Link>
                <Link to="/cookies" className="text-gray-600 hover:text-orange-500 transition-colors">
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        {/* {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 left-8 w-14 h-14 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-2xl border-2 border-orange-300 transition-all duration-300 transform hover:scale-110 z-50 backdrop-blur-sm"
            aria-label="Scroll to top"
          >
            <FaArrowUp className="w-5 h-5" />
          </button>
        )} */}
      </footer>
    </>
  )
}

export default Footer
