import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  FaHeart,
  FaLeaf,
  FaCoffee,
  FaUsers,
  FaAward,
  FaClock,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaShoppingCart,
  FaStar,
  FaHandshake,
  FaRocket,
  FaEye,
  FaBullseye
} from "react-icons/fa"

function AboutUs() {
  const navigate = useNavigate()

  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Head Chef",
      image: "/placeholder.svg?height=300&width=300&text=Sarah+Johnson",
      description: "15+ years of culinary expertise"
    },
    {
      name: "Mike Chen",
      role: "Operations Manager",
      image: "/placeholder.svg?height=300&width=300&text=Mike+Chen",
      description: "Ensuring smooth operations daily"
    },
    {
      name: "Emily Rodriguez",
      role: "Quality Assurance",
      image: "/placeholder.svg?height=300&width=300&text=Emily+Rodriguez",
      description: "Maintaining our high standards"
    },
    {
      name: "David Kim",
      role: "Customer Experience",
      image: "/placeholder.svg?height=300&width=300&text=David+Kim",
      description: "Making every customer happy"
    }
  ]

  const values = [
    {
      icon: <FaLeaf className="w-8 h-8" />,
      title: "Fresh & Natural",
      description: "We source only the freshest ingredients from local farms and trusted suppliers"
    },
    {
      icon: <FaHeart className="w-8 h-8" />,
      title: "Made with Love",
      description: "Every dish is prepared with passion and attention to detail by our expert chefs"
    },
    {
      icon: <FaClock className="w-8 h-8" />,
      title: "Always On Time",
      description: "We value your time and ensure prompt delivery without compromising quality"
    },
    {
      icon: <FaUsers className="w-8 h-8" />,
      title: "Community First",
      description: "Supporting local communities and creating connections through great food"
    }
  ]

  const stats = [
    { number: "50K+", label: "Happy Customers" },
    { number: "100+", label: "Menu Items" },
    { number: "5", label: "Years Experience" },
    { number: "4.9", label: "Average Rating" }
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
              About FU-D
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-800 to-orange-600 bg-clip-text text-transparent">
            Our Story
            <span className="block text-orange-500">Our Passion</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Founded with a simple mission: to bring exceptional food experiences to your doorstep. 
            We believe great food brings people together and creates lasting memories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleOrderNow}
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Order Now
            </button>
            <button className="px-8 py-4 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold rounded-full transition-all duration-300">
              Our Menu
            </button>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-white via-orange-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 mr-4">
                    <FaBullseye className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Our Mission</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To revolutionize food delivery by providing fresh, delicious, and affordable meals 
                  while supporting local communities and maintaining the highest standards of quality and service.
                </p>
              </div>
              
              <div className="bg-white rounded-3xl p-8 border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 mr-4">
                    <FaEye className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Our Vision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  To become the most trusted food delivery platform, known for exceptional quality, 
                  innovation, and creating meaningful connections between food lovers and great cuisine.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-6">Why We Started FU-D</h3>
                <p className="text-orange-100 leading-relaxed mb-6">
                  It all began with a simple observation: people deserve access to restaurant-quality food 
                  without leaving their homes. We saw an opportunity to bridge the gap between amazing local 
                  restaurants and busy food lovers.
                </p>
                <p className="text-orange-100 leading-relaxed">
                  Today, we're proud to serve thousands of customers daily, supporting local businesses 
                  and bringing communities together through the universal language of great food.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">Our Impact</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence and customer satisfaction
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white rounded-2xl p-8 border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300 group">
                <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-white via-orange-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-3 bg-orange-500 text-white rounded-full text-sm font-semibold mb-6 shadow-lg">
              Our Values
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              What We <span className="text-orange-500">Stand For</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              These core values guide everything we do, from sourcing ingredients to delivering your order
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-8 bg-white rounded-2xl border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300 group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              Meet Our <span className="text-orange-500">Team</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              The passionate people behind FU-D who work tirelessly to bring you the best food experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-3xl overflow-hidden border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img 
                    src={member.image || "/placeholder.svg"} 
                    alt={member.name}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-orange-500 font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-white via-orange-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">Get In Touch</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Have questions or feedback? We'd love to hear from you!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300 group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaMapMarkerAlt className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Visit Us</h3>
              <p className="text-gray-600 leading-relaxed">
                123 Food Street<br />
                Culinary District<br />
                City, State 12345
              </p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-2xl border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300 group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaPhone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Call Us</h3>
              <p className="text-gray-600 leading-relaxed">
                Customer Service:<br />
                (555) 123-4567<br />
                Mon-Sun: 8AM-10PM
              </p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-2xl border border-orange-100 hover:border-orange-300 hover:shadow-lg transition-all duration-300 group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-300">
                <FaEnvelope className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Email Us</h3>
              <p className="text-gray-600 leading-relaxed">
                hello@fu-d.com<br />
                support@fu-d.com<br />
                We reply within 24hrs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-orange-100 to-orange-50 border border-orange-200 rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">Ready to Experience FU-D?</h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Join our community of food lovers and discover why thousands of customers choose FU-D for their daily meals.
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

export default AboutUs
