"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaShoppingCart,
  FaUser,
  FaComments,
  FaPaperPlane,
  FaQuestionCircle,
  FaHeadset,
  FaStore,
  FaTruck,
  FaUtensils,
  FaCheckCircle,
} from "react-icons/fa"

function Contact() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus("success")
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null)
      }, 5000)
    }, 2000)
  }

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="w-6 h-6" />,
      title: "Visit Our Location",
      details: ["123 Food Street", "Culinary District", "City, State 12345"],
      color: "from-orange-400 to-red-500",
    },
    {
      icon: <FaPhone className="w-6 h-6" />,
      title: "Call Us",
      details: ["Customer Service: (555) 123-4567", "Orders: (555) 123-FOOD", "Available 8AM - 10PM Daily"],
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: <FaEnvelope className="w-6 h-6" />,
      title: "Email Us",
      details: ["General: hello@fu-d.com", "Support: support@fu-d.com", "We reply within 24 hours"],
      color: "from-green-400 to-emerald-500",
    },
  ]

  const businessHours = [
    { day: "Monday - Friday", hours: "8:00 AM - 10:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 11:00 PM" },
    { day: "Sunday", hours: "9:00 AM - 9:00 PM" },
    { day: "Holidays", hours: "10:00 AM - 8:00 PM" },
  ]

  const faqs = [
    {
      question: "What are your delivery areas?",
      answer:
        "We deliver within a 15-mile radius of our location. You can check if we deliver to your area by entering your zip code during checkout.",
    },
    {
      question: "How long does delivery take?",
      answer:
        "Standard delivery takes 30-45 minutes. During peak hours (lunch and dinner), it may take up to 60 minutes.",
    },
    {
      question: "Do you offer contactless delivery?",
      answer:
        "Yes! We offer contactless delivery options. Just select this option during checkout and we'll leave your order at your door.",
    },
    {
      question: "Can I modify my order after placing it?",
      answer:
        "You can modify your order within 5 minutes of placing it. After that, please call us directly and we'll do our best to accommodate changes.",
    },
    {
      question: "Do you cater for events?",
      answer:
        "Yes, we offer catering services for events of all sizes. Please contact us at least 48 hours in advance to discuss your needs.",
    },
  ]

  const handleOrderNow = () => {
    navigate("/order")
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="absolute inset-0 bg-orange-100/70 z-10"></div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-orange-100 border border-orange-200 rounded-full text-orange-600 text-sm font-medium mb-4">
              Get In Touch
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-800 to-orange-600 bg-clip-text text-transparent">
            Contact
            <span className="block text-orange-500">FU-D</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Have questions, feedback, or need support? We're here to help! Reach out to us and we'll get back to you as
            soon as possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleOrderNow}
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Order Now
            </button>
            <button className="px-8 py-4 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold rounded-full transition-all duration-300">
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20 px-4 bg-gradient-to-r from-white via-orange-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">How to Reach Us</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Multiple ways to connect with our team for all your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${info.color} rounded-full text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {info.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">{info.title}</h3>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 leading-relaxed">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 border border-orange-100 shadow-lg">
              <div className="mb-8">
                <h3 className="text-3xl font-bold text-gray-800 mb-4">Send Us a Message</h3>
                <p className="text-gray-600">Fill out the form below and we'll get back to you within 24 hours.</p>
              </div>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-100 border border-green-200 rounded-lg flex items-center">
                  <FaCheckCircle className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-green-700">Message sent successfully! We'll get back to you soon.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                        placeholder="Your full name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="order">Order Support</option>
                    <option value="delivery">Delivery Issue</option>
                    <option value="feedback">Feedback</option>
                    <option value="catering">Catering Services</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <div className="relative">
                    <FaComments className="absolute left-3 top-4 text-gray-400 w-4 h-4" />
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="w-5 h-5 mr-3" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Map & Business Hours */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="bg-white rounded-3xl p-8 border border-orange-100 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Find Us Here</h3>
                <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl h-64 flex items-center justify-center">
                  <div className="text-center">
                    <FaMapMarkerAlt className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Interactive Map</p>
                    <p className="text-gray-500 text-sm">123 Food Street, Culinary District</p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white rounded-3xl p-8 border border-orange-100 shadow-lg">
                <div className="flex items-center mb-6">
                  <FaClock className="w-6 h-6 text-orange-500 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-800">Business Hours</h3>
                </div>
                <div className="space-y-4">
                  {businessHours.map((schedule, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
                    >
                      <span className="font-medium text-gray-700">{schedule.day}</span>
                      <span className="text-orange-600 font-semibold">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-white via-orange-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-3 bg-orange-500 text-white rounded-full text-sm font-semibold mb-6 shadow-lg">
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Frequently Asked <span className="text-orange-500">Questions</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start">
                  <FaQuestionCircle className="w-6 h-6 text-orange-500 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media & Support */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                Stay <span className="text-orange-500">Connected</span>
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Follow us on social media for the latest updates, special offers, and behind-the-scenes content. Join
                our community of food lovers!
              </p>

              <div className="flex space-x-4 mb-8">
                {[
                  { icon: <FaFacebook className="w-6 h-6" />, color: "from-blue-500 to-blue-600" },
                  { icon: <FaInstagram className="w-6 h-6" />, color: "from-pink-500 to-purple-600" },
                  { icon: <FaTwitter className="w-6 h-6" />, color: "from-blue-400 to-blue-500" },
                  { icon: <FaLinkedin className="w-6 h-6" />, color: "from-blue-600 to-blue-700" },
                ].map((social, index) => (
                  <button
                    key={index}
                    className={`w-12 h-12 bg-gradient-to-r ${social.color} rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    {social.icon}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: <FaHeadset className="w-5 h-5" />, text: "24/7 Support" },
                  { icon: <FaTruck className="w-5 h-5" />, text: "Fast Delivery" },
                  { icon: <FaUtensils className="w-5 h-5" />, text: "Quality Food" },
                ].map((feature, index) => (
                  <div key={index} className="flex items-center bg-white rounded-lg p-4 border border-orange-100">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 mr-3">
                      {feature.icon}
                    </div>
                    <span className="font-medium text-gray-700">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl p-8 text-white">
              <FaStore className="w-12 h-12 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Need Immediate Help?</h3>
              <p className="text-orange-100 mb-6 leading-relaxed">
                Our customer support team is available to assist you with any urgent matters. Don't hesitate to reach
                out!
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <FaPhone className="w-4 h-4 mr-3" />
                  <span>Call: (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <FaEnvelope className="w-4 h-4 mr-3" />
                  <span>Email: support@fu-d.com</span>
                </div>
                <div className="flex items-center">
                  <FaClock className="w-4 h-4 mr-3" />
                  <span>Available: 8AM - 10PM Daily</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-white via-orange-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-orange-100 to-orange-50 border border-orange-200 rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">Ready to Order?</h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Don't wait any longer! Browse our delicious menu and place your order now. Fresh, tasty food delivered
              right to your door.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleOrderNow}
                className="inline-flex items-center px-12 py-5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-xl rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl group"
              >
                <FaShoppingCart className="w-7 h-7 mr-4 group-hover:scale-110 transition-transform" />
                Order Now
                <div className="ml-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:translate-x-2 transition-transform duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
              <button className="px-8 py-4 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold rounded-full transition-all duration-300">
                Browse Menu
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
