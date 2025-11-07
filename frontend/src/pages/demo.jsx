"use client"

import { useState } from "react"
import {
  Phone,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Menu,
  X,
  Star,
  Users,
  MapPin,
  Clock,
  Shield,
  Truck,
  Package,
  CheckCircle,
  ArrowRight,
  Award,
  Zap,
} from "lucide-react"
import truckImg from "../assets/truck.jpg"
import logo from "../assets/logo.png"

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeLoadType, setActiveLoadType] = useState("part")

  const services = [
    { name: "6 Tyre", load: "07-10 Ton", image: truckImg },
    { name: "10 Tyre", load: "18 Ton", image: truckImg },
    { name: "12 Tyre", load: "25 Ton", image: truckImg },
    { name: "14 Tyre", load: "30 Ton", image: truckImg },
    { name: "20 FT Container", load: "6.5 Ton", image: truckImg },
    { name: "32 FT Container", load: "7, 9 Ton", image: truckImg },
  ]

  const lightVehicles = [
    { name: "Tata Ace", load: "850 kg", image: truckImg },
    { name: "Ashok Leyland Dost", load: "1 Ton", image: truckImg },
    { name: "Mahindra Bolero Pickup", load: "1.5 Ton", image: truckImg },
    { name: "Maruti Eeco", load: "400 Kg", image: truckImg },
  ]

  const coreValues = [
    { name: "Efficiency", icon: Zap, color: "bg-amber-100 text-amber-600" },
    { name: "Quality of Services", icon: Star, color: "bg-blue-100 text-blue-600" },
    { name: "Reliability", icon: Shield, color: "bg-green-100 text-green-600" },
    { name: "Responsiveness", icon: CheckCircle, color: "bg-purple-100 text-purple-600" },
    { name: "Accountability", icon: Users, color: "bg-red-100 text-red-600" },
    { name: "Punctuality", icon: Clock, color: "bg-indigo-100 text-indigo-600" },
  ]

  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="bg-secondary text-secondary-foreground py-3">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div className="flex items-center space-x-6 mb-2 md:mb-0">
              <a
                href="tel:+918744987441"
                className="flex items-center hover:text-primary transition-colors duration-300 group"
              >
                <Phone className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                +918744987441
              </a>
              <span className="hidden md:inline text-secondary-foreground/60">|</span>
              <a
                href="mailto:order.dot2dotz@gmail.com"
                className="flex items-center hover:text-primary transition-colors duration-300 group"
              >
                <Mail className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                order.dot2dotz@gmail.com
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <button className="hover:text-primary transition-colors duration-300 font-medium">Login</button>
                <div className="absolute right-0 mt-2 w-52 bg-card text-card-foreground rounded-xl shadow-xl border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <a href="#" className="block px-4 py-3 hover:bg-muted rounded-t-xl transition-colors font-medium">
                    Track Your Order
                  </a>
                  <a href="#" className="block px-4 py-3 hover:bg-muted transition-colors">
                    Vendor Login
                  </a>
                  <a href="#" className="block px-4 py-3 hover:bg-muted transition-colors">
                    PTL Client Login
                  </a>
                  <a href="#" className="block px-4 py-3 hover:bg-muted rounded-b-xl transition-colors">
                    FTL Client Login
                  </a>
                </div>
              </div>
              <div className="flex space-x-3">
                <Facebook className="w-4 h-4 hover:text-primary cursor-pointer transition-all duration-300 hover:scale-110" />
                <Twitter className="w-4 h-4 hover:text-primary cursor-pointer transition-all duration-300 hover:scale-110" />
                <Linkedin className="w-4 h-4 hover:text-primary cursor-pointer transition-all duration-300 hover:scale-110" />
                <Instagram className="w-4 h-4 hover:text-primary cursor-pointer transition-all duration-300 hover:scale-110" />
                <Youtube className="w-4 h-4 hover:text-primary cursor-pointer transition-all duration-300 hover:scale-110" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className="bg-card shadow-lg sticky top-0 z-40 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <img
                src={logo}
                alt="Dot2dotz"
                className="h-12 hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              <a
                href="#"
                className="text-primary font-semibold hover:text-primary/80 transition-colors duration-300 relative group"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary scale-x-100 transition-transform duration-300"></span>
              </a>
              <div className="relative group">
                <button className="text-foreground font-semibold hover:text-primary transition-colors duration-300 flex items-center">
                  Services
                  <ArrowRight className="w-4 h-4 ml-1 rotate-90 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute left-0 mt-2 w-72 bg-card rounded-xl shadow-xl border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <a href="#" className="block px-6 py-4 hover:bg-muted rounded-t-xl font-semibold transition-colors">
                    Full Truck Load
                  </a>
                  <a href="#" className="block px-6 py-4 hover:bg-muted font-semibold transition-colors">
                    Part Truck Load/Shared Load
                  </a>
                  <a href="#" className="block px-6 py-4 hover:bg-muted rounded-b-xl font-semibold transition-colors">
                    Truck Rental Service
                  </a>
                </div>
              </div>
              {["Location", "About", "Contact", "FAQ's"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-foreground font-semibold hover:text-primary transition-colors duration-300 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>

            <button
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-border">
              <div className="flex flex-col space-y-4">
                <a href="#" className="text-primary font-semibold py-2">
                  Home
                </a>
                {["Services", "Location", "About", "Contact", "FAQ's"].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-foreground font-semibold py-2 hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      <section className="bg-gradient-to-br from-card via-muted to-background py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=1200')] opacity-5"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="animate-float">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8 font-serif leading-tight">
              Nationwide <span className="text-primary">Logistics</span>
              <br />
              <span className="text-secondary">Delivered with Trust</span>
            </h1>
          </div>

          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Professional logistics solutions across India with 19,100+ pin codes coverage. Experience hassle-free
            shipping with our advanced booking platform.
          </p>

          <div className="max-w-md mx-auto mb-12">
            <div className="flex rounded-2xl bg-card shadow-2xl overflow-hidden border border-border">
              <button
                onClick={() => setActiveLoadType("part")}
                className={`flex-1 py-5 px-6 flex items-center justify-center space-x-3 transition-all duration-300 ${
                  activeLoadType === "part"
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-card text-card-foreground hover:bg-muted"
                }`}
              >
                <Package className="w-5 h-5" />
                <span className="font-semibold">Part Load</span>
              </button>
              <button
                onClick={() => setActiveLoadType("full")}
                className={`flex-1 py-5 px-6 flex items-center justify-center space-x-3 transition-all duration-300 ${
                  activeLoadType === "full"
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-card text-card-foreground hover:bg-muted"
                }`}
              >
                <Truck className="w-5 h-5" />
                <span className="font-semibold">Full Load</span>
              </button>
            </div>
            <p className="text-sm text-muted-foreground mt-3 font-medium">Select Load Type</p>
          </div>

          <div className="bg-card rounded-2xl shadow-2xl p-8 max-w-5xl mx-auto border border-border">
            <iframe
              src="https://booking.dot2dotz.com/Calculatepublic.aspx"
              width="100%"
              height="500"
              frameBorder="0"
              className="rounded-xl"
              title="Professional Booking Platform"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-primary font-semibold text-lg tracking-wide uppercase">Excellence in Logistics</span>
            <h2 className="text-5xl font-bold text-foreground mt-4 mb-6 font-serif">Why Choose Dot2dotz</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
            <p className="text-xl text-muted-foreground mt-6 max-w-2xl mx-auto">
              Trusted by thousands of businesses across India for reliable, efficient, and secure logistics solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Package,
                title: "Hassle-free Shipment",
                description:
                  "Seamless logistics solutions for all your shipping needs, whether big or small, to all parts of India with complete transparency.",
                color: "bg-amber-100 text-amber-600",
              },
              {
                icon: Shield,
                title: "Safety & Reliability",
                description:
                  "Advanced security tools and technologies ensure your cargo reaches safely with our proven track record of excellence.",
                color: "bg-green-100 text-green-600",
              },
              {
                icon: MapPin,
                title: "Extensive Network",
                description:
                  "Pan-India coverage with 19,100+ pin codes and 4,000+ cities, operating 24x7 for timely deliveries.",
                color: "bg-blue-100 text-blue-600",
              },
              {
                icon: Users,
                title: "Trusted Partnership",
                description:
                  "Complete transparency and reliability make us your ideal partner in digital transformation and growth.",
                color: "bg-purple-100 text-purple-600",
              },
            ].map((item, index) => (
              <div key={index} className="group">
                <div className="bg-card p-8 rounded-2xl border border-border hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full">
                  <div
                    className={`w-20 h-20 mx-auto mb-6 ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4 text-foreground font-serif">{item.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-primary font-semibold text-lg tracking-wide uppercase">Comprehensive Solutions</span>
            <h2 className="text-5xl font-bold text-foreground mt-4 mb-6 font-serif">Our Service Portfolio</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Transportation", image: truckImg },
              { title: "Truck Rental Service", image: truckImg },
              { title: "Part Load Transport", image: truckImg },
              { title: "Express Parcel Service", image: truckImg },
              { title: "Door to Door Delivery", image: truckImg },
              { title: "Packers & Movers", image: truckImg },
            ].map((service, index) => (
              <div key={index} className="group">
                <div className="bg-card rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-8 text-center">
                    <h4 className="text-2xl font-bold mb-6 text-foreground font-serif">{service.title}</h4>
                    <button className="bg-primary text-primary-foreground px-8 py-3 rounded-xl hover:bg-primary/90 transition-all duration-300 font-semibold group-hover:scale-105">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg">Know Us Some More</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">About Us</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
<img
  src={truckImg} // for normal <img> tag
  alt="Office"
  className="w-full h-64 object-cover rounded-lg shadow-lg"
/>
<img
  src={truckImg}
  alt="Trucks"
  className="w-full h-64 object-cover rounded-lg shadow-lg"
/>
<img
  src={truckImg}
  alt="Office Interior"
  className="w-full h-64 object-cover rounded-lg shadow-lg"
/>
          </div>

          <div className="max-w-4xl mx-auto text-gray-700 leading-relaxed space-y-6">
            <p>
              Dot2dotz is an <strong>online transport service</strong> that offers a hassle-free way to all your
              transport needs/requirements such as{" "}
              <strong>
                Full/Part Truck Load Services, and Part Load Transport Services, Door Pickup and Door Delivery Service,
                Truck Rental Service, Packers and Movers and Household Shifting Service
              </strong>{" "}
              for your relocation, or any other cargo transportation requirement. We are a Delhi-based{" "}
              <strong>online transport booking</strong> company, and our services are operational in all major cities
              across India.
            </p>
            <p>
              Since our establishment in mid-2016, Dot2dotz has been striving to provide the best possible{" "}
              <strong>online truck booking</strong> experience to our customers. We believe in offering transparent and
              affordable rates, quick and easy booking process, and excellent customer service. We are a young and
              dynamic company that is constantly expanding and evolving with the changing needs of our clients.
            </p>
            <p>
              Our <strong>truck booking online</strong> system is easy to use and can accommodate a wide range of
              transport needs. Whether you need to book a Light or Heavy Commercial Vehicle for a short distance or
              require a full-scale transportation solution, we can help.
            </p>
          </div>
        </div>
      </section>

      {/* Heavy Commercial Vehicles */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg">Our Services</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">What we Specialize in</h2>
            <p className="text-gray-600 mb-8">
              Our Company has a specialization for serving the following categories of commercial transportation.
            </p>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">HEAVY COMMERCIAL TRANSPORT VEHICLES</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 text-center">
                  <h4 className="text-xl font-semibold mb-2">{service.name}</h4>
                  <p className="text-gray-600 mb-4">Maximum Load - {service.load}</p>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900">LIGHT COMMERCIAL TRANSPORT VEHICLES</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {lightVehicles.map((vehicle, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={vehicle.image || "/placeholder.svg"}
                  alt={vehicle.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 text-center">
                  <h4 className="text-lg font-semibold mb-2">{vehicle.name}</h4>
                  <p className="text-gray-600 mb-4">Maximum Load - {vehicle.load}</p>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-24 bg-gradient-to-r from-primary via-secondary to-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=600&width=1200')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { number: "19,100+", label: "Pincodes Covered", icon: MapPin },
              { number: "9+", label: "Years of Excellence", icon: Award },
              { number: "250+", label: "Trusted Partners", icon: Users },
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="mb-6">
                  <stat.icon className="w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-6xl font-bold mb-4 font-serif group-hover:scale-105 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-2xl font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg">Know Our Vision & Mission</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Our Vision and Mission</h2>
          </div>

          <div className="max-w-4xl mx-auto text-gray-700 leading-relaxed mb-12">
            <p>
              OUR VISION AND MISSION are same to provide an online truck booking service for the transport industry,
              making it easy for customers to find and book trucks for moving goods locally and interstate. We offer an
              online transport service that is both affordable and reliable. We want to make it easy and convenient for
              people to get around without worrying about the hassle and high expense of moving{" "}
              <strong>logistics.</strong> We have a wide range of trucks with different capacities. We also have
              different types of truck trailers. You can choose the kind of truck that you need for your transportation.
              We have a team of experienced drivers who will take care of your goods during the transportation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Package className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Hasslefree Shipment</h4>
              <p className="text-gray-600">
                We provide hasslefree shipping and seamless logistics solutions for all your shipping needs, whether big
                or small, to all parts of India.
              </p>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Safety & Reliability</h4>
              <p className="text-gray-600">
                We drive reliability and safety in logistics through effective implementation of security tools and
                technologies to drive efficiency and operational excellence.
              </p>
            </div>

            <div className="text-center p-6 border border-gray-200 rounded-lg">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Large Network</h4>
              <p className="text-gray-600">
                Our pan-India network covers 19100+ pin codes and 2500+ cities, and operates 24x7 to get your product at
                the right time to your consumers/clients/customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-primary font-semibold text-lg tracking-wide uppercase">Our Foundation</span>
            <h2 className="text-5xl font-bold text-foreground mt-4 mb-6 font-serif">Core Values</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {coreValues.map((value, index) => {
              const IconComponent = value.icon
              return (
                <div key={index} className="text-center group">
                  <div
                    className={`w-24 h-24 mx-auto mb-6 ${value.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg`}
                  >
                    <IconComponent className="w-12 h-12" />
                  </div>
                  <p className="font-bold text-foreground text-lg font-serif">{value.name}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">We open unlimited opportunities to develop Your business!</h2>
          <p className="text-xl mb-8">Get moving in minutes, the easiest way to get around at the tap of a button.</p>
        </div>
      </section>

      {/* Clients */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-lg">See our client worldwide</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Our Clients</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="overflow-hidden">
            <div className="flex animate-marquee space-x-8">
              {[1, 2, 3, 4, 5, 6, 7].map((client) => (
                <div
                  key={client}
                  className="flex-shrink-0 w-48 h-24 bg-gray-100 rounded-lg flex items-center justify-center"
                >
                  <img
                    src={logo}
                    alt={`Client ${client}`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <img
                src={logo}
                alt="Dot2dotz"
                className="h-12 mb-8 hover:scale-105 transition-transform duration-300"
              />
              <p className="text-secondary-foreground/80 mb-6 leading-relaxed">
                Leading logistics and transportation company providing nationwide freight, warehousing, and delivery
                solutions across India.
              </p>
              <div className="flex space-x-4 mb-6">
                {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, index) => (
                  <Icon
                    key={index}
                    className="w-6 h-6 hover:text-primary cursor-pointer transition-all duration-300 hover:scale-110"
                  />
                ))}
              </div>
              <p className="text-sm text-secondary-foreground/60">© 2024 Dot2dotz.com - All Rights Reserved</p>
            </div>

            <div>
              <h5 className="text-2xl font-bold mb-8 font-serif">Quick Links</h5>
              <div className="space-y-4">
                {["Track Your Order", "Privacy Policy", "Refund Policy", "Terms of Service"].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="block hover:text-primary transition-colors duration-300 hover:translate-x-2"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-2xl font-bold mb-8 font-serif">Services</h5>
              <div className="space-y-4">
                {["Full Truck Load", "Part Truck Load", "Express Delivery", "Warehousing", "Location Coverage"].map(
                  (service) => (
                    <a
                      key={service}
                      href="#"
                      className="block hover:text-primary transition-colors duration-300 hover:translate-x-2"
                    >
                      {service}
                    </a>
                  ),
                )}
              </div>
            </div>

            <div>
              <h5 className="text-2xl font-bold mb-8 font-serif">Contact Info</h5>
              <div className="space-y-6 text-sm">
                <div className="group">
                  <p className="font-bold mb-2 text-primary">Main Office:</p>
                  <p className="text-secondary-foreground/80 leading-relaxed">
                    CW-541 First-Floor, Sanjay Gandhi Transport Nagar, New Delhi-110042
                  </p>
                  <p className="text-secondary-foreground/80 mt-2">+918744987441, +918744987442</p>
                </div>
                <div className="group">
                  <p className="font-bold mb-2 text-primary">Branch Office:</p>
                  <p className="text-secondary-foreground/80 leading-relaxed">
                    D-130 Sector-2 Bawana New Delhi -110039
                  </p>
                  <p className="text-secondary-foreground/80 mt-2">+919540300619, +919599791698</p>
                </div>
                <div className="group">
                  <p className="font-bold mb-2 text-primary">Email:</p>
                  <p className="text-secondary-foreground/80">info@dot2dotz.com</p>
                  <p className="text-secondary-foreground/80">order.dot2dotz@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
