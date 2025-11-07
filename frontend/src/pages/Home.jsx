import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import bgImage from '../assets/bg.jpg';
import breakfast from '../assets/breakfast.webp';
import sharantha from '../assets/sharantha.webp';
import eggs from '../assets/eggs.webp';
import Sandwich from '../assets/sandwich.webp';
import pasta from '../assets/pasta.webp';
import hotshot from '../assets/hotshot.webp';
import maggi from '../assets/maggi.webp';
import loadedfries from '../assets/loadedfries.webp';
import signaturedrinks from '../assets/signaturedrinks.webp';
import thickmilkshake from '../assets/thickmilkshake.webp';
import smoothie from '../assets/smoothie.webp';
import {
  FaShoppingCart,
  FaLeaf,
  FaCoffee,
  FaUtensils,
  FaTags,
  FaConciergeBell,
  FaEgg,
  FaHamburger,
  FaBreadSlice,
  FaAppleAlt,
  FaWineGlass,
  FaBlender,
  FaUtensilSpoon,
  FaDrumstickBite,
  FaCheese,
  FaShippingFast ,
} from "react-icons/fa"

function Home() {
  const navigate = useNavigate()
  const [isPaused, setIsPaused] = useState(false)
  const scrollRef = useRef(null)
  const scrollPositionRef = useRef(0) // Track scroll position separately
  const animationRef = useRef(null)

  // 14 food categories with icons and images
  const categories = [
    {
      id: 1,
      name: "Breakfast",
      icon: <FaEgg className="w-6 h-6" />,
      image: breakfast,
    },
    {
      id: 2,
      name: "Sharantha",
      icon: <FaDrumstickBite className="w-6 h-6" />, // Assuming a meaty dish
      image: sharantha,
    },
    {
      id: 3,
      name: "Eggs",
      icon: <FaEgg className="w-6 h-6" />,
      image: eggs,
    },
    {
      id: 4,
      name: "Sandwiches",
      icon: <FaBreadSlice className="w-6 h-6" />,
      image: Sandwich,
    },
    {
      id: 5,
      name: "Pasta",
      icon: <FaUtensilSpoon className="w-6 h-6" />,
      image: pasta,
    },
    {
      id: 6,
      name: "Hotshots",
      icon: <FaDrumstickBite className="w-6 h-6" />,
      image: hotshot,
    },
    {
      id: 7,
      name: "Gourmet Sub-Sandwiches",
      icon: <FaHamburger className="w-6 h-6" />,
      image: Sandwich,
    },
    {
      id: 8,
      name: "Maggi",
      icon: <FaUtensilSpoon className="w-6 h-6" />,
      image: maggi,
    },
    {
      id: 9,
      name: "Loaded Fries",
      icon: <FaCheese className="w-6 h-6" />,
      image: loadedfries,
    },
    {
      id: 10,
      name: "Signature Drinks",
      icon: <FaWineGlass className="w-6 h-6" />,
      image: signaturedrinks,
    },
    {
      id: 11,
      name: "Thick Milkshakes",
      icon: <FaBlender className="w-6 h-6" />,
      image: thickmilkshake,
    },
    {
      id: 12,
      name: "Smoothies",
      icon: <FaAppleAlt className="w-6 h-6" />,
      image: smoothie,
    },
    // {
    //   id: 13,
    //   name: "Dips",
    //   icon: <FaUtensilSpoon className="w-6 h-6" />,
    //   image: "/placeholder.svg?height=200&width=300&text=Dips",
    // },

    // {
    //   id: 14,
    //   name: "Fresh Produce",
    //   icon: <FaLeaf className="w-6 h-6" />,
    //   image: "/placeholder.svg?height=200&width=300&text=Fresh+Produce",
    //   color: "from-green-400 to-teal-500",
    // },
  ]

  // Duplicate categories for infinite scroll
  const duplicatedCategories = [...categories, ...categories]

  // Smooth continuous scrolling
  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let lastTimestamp = 0
    const scrollSpeed = 0.5 // Adjust speed as needed

    const animate = (timestamp) => {
      if (!lastTimestamp) lastTimestamp = timestamp
      const deltaTime = timestamp - lastTimestamp
      lastTimestamp = timestamp

      if (!isPaused) {
        scrollPositionRef.current += (scrollSpeed * deltaTime) / 16 // Normalize to 60fps

        // Reset position when we've scrolled through one set of categories
        if (scrollPositionRef.current >= scrollContainer.scrollWidth / 2) {
          scrollPositionRef.current = 0
        }

        scrollContainer.scrollLeft = scrollPositionRef.current
      } else {
        // When paused, just update the position ref with current scroll position
        scrollPositionRef.current = scrollContainer.scrollLeft
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPaused])

  const handleOrderNow = () => {
    navigate("/order")
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-white to-orange-100">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 opacity-20"
          style={{
            backgroundImage: `url(${bgImage})`
          }}
        ></div>

        {/* Orange Overlay */}
        <div className="absolute inset-0 bg-orange-100/70 z-10 mix-blend-multiply"></div>

        {/* Text Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-orange-100 border border-orange-200 rounded-full text-orange-600 text-sm font-medium mb-4">
              Welcome to FU-D
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-800 to-orange-600 bg-clip-text text-transparent">
            Order Food Online
            <span className="block text-orange-500">From FU-D</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience the finest flavors delivered right to your doorstep. Fresh, delicious, and crafted with love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
              Explore Menu
            </button>
            <button
              onClick={handleOrderNow}
              className="px-8 py-4 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold rounded-full transition-all duration-300"
            >
              Order Now
            </button>
          </div>
        </div>
      </section>


      {/* Features Section */}
     <section className="py-20 px-4 bg-gradient-to-r from-white via-orange-50 to-white">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
        Why Choose Hotspot?
      </h2>
      <p className="text-gray-600 text-lg max-w-2xl mx-auto">
        We're committed to delivering exceptional food experiences with every order
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        {
          icon: <FaUtensils className="w-10 h-10" />,
          title: "Tasty Food",
          description:
            "Deliciously prepared meals with rich flavors to satisfy your cravings.",
        },
        {
          icon: <FaTags className="w-10 h-10" />,
          title: "Economical Price",
          description: "Enjoy high-quality food at pocket-friendly prices.",
        },
        {
          icon: <FaConciergeBell className="w-10 h-10" />,
          title: "Quick Preparations",
          description: "Our chefs ensure your food is freshly prepared in minimal time.",
        },
        {
          icon: <FaShippingFast className="w-10 h-10" />,
          title: "Quicker Delivery",
          description: "Super-fast delivery service to bring meals straight to your doorstep.",
        },
      ].map((feature, index) => (
        <div
          key={index}
          className="text-center p-8 bg-gradient-to-br from-orange-50 to-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full mb-6 shadow-lg transition-transform duration-300 group-hover:scale-110">
            {feature.icon}
          </div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800">{feature.title}</h3>
          <p className="text-gray-600 leading-relaxed">{feature.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Modern Categories Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-6 py-3 bg-orange-500 text-white rounded-full text-sm font-semibold mb-6 shadow-lg">
              Our Categories
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800">
              Explore Food <span className="text-orange-500">Categories</span>
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              Discover our wide range of delicious food categories, each crafted to perfection with premium ingredients
            </p>
          </div>

          {/* Smooth Scrolling Categories */}
          <div className="relative">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-hidden py-8"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {duplicatedCategories.map((category, index) => (
                <div key={`${category.id}-${index}`} className="flex-shrink-0 w-80 group cursor-pointer">
                  <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
                    {/* Image Section */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={category.image || "/placeholder.svg"}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80 group-hover:opacity-70 transition-opacity duration-300`}
                      ></div>

                      {/* Icon Overlay */}
                      <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                        {category.icon}
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors duration-300">
                        {category.name}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Discover amazing {category.name.toLowerCase()} options crafted with care
                      </p>

                      {/* Hover Arrow */}
                      {/* <div className="mt-4 flex items-center text-orange-500 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
                        <span className="text-sm font-semibold mr-2">Explore</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div> */}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Gradient Overlays for Smooth Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-orange-50 to-transparent pointer-events-none z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-orange-50 to-transparent pointer-events-none z-10"></div>
          </div>

          {/* Order Now Button */}
          <div className="text-center mt-16">
            <button
              onClick={handleOrderNow}
              className="inline-flex items-center px-12 py-5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-xl rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl group"
            >
              <FaShoppingCart className="w-7 h-7 mr-4 group-hover:scale-110 transition-transform" />
              Order Now
              <div className="ml-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:translate-x-2 transition-transform duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-white via-orange-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-orange-100 to-orange-50 border border-orange-200 rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">Ready to Order?</h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust FU-D for their daily meals. Experience the difference
              today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleOrderNow}
                className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Order Now
              </button>
              <button
                onClick={handleOrderNow}
                className="px-8 py-4 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white font-semibold rounded-full transition-all duration-300"
              >
                View Full Menu
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
