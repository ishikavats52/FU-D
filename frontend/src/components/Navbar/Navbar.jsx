"use client";

import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import logo from "../../assets/logo.png";
import {
  Search,
  ShoppingCart,
  User,
  X,
  ChevronDown,
  Wallet,
  LogOut,
  History,
} from "lucide-react";
import { useAuth } from "../../AuthContext";

const NavItems = [
  { id: 1, title: "Home", path: "/" },
  { id: 2, title: "Order Now", path: "/order" },
  { id: 3, title: "About Us", path: "/about" },
  { id: 4, title: "Contact Us", path: "/contact-us" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [cartHasItems, setCartHasItems] = useState(false);
  const [isProfileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const { user, isGuest, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const truncateEmail = (email) => {
    if (!email) return "";
    if (window.innerWidth <= 640) {
      return email.length > 12
        ? `${email.substring(0, 6)}...${email.substring(email.lastIndexOf("@"))}`
        : email;
    }
    return email.length > 20
      ? `${email.substring(0, 10)}...${email.substring(email.lastIndexOf("@"))}`
      : email;
  };

  const handleSearch = () => {
    if (searchQuery.trim() !== "") {
      navigate(`/order?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
    toast.success("Logged out successfully!", { duration: 3000 });
  };

  // Handle cart status
  useEffect(() => {
    const updateCartStatus = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartHasItems(cart.length > 0);
    };
    updateCartStatus();
    window.addEventListener("cartUpdated", updateCartStatus);
    return () => window.removeEventListener("cartUpdated", updateCartStatus);
  }, []);

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest(".mobile-menu") && !event.target.closest(".mobile-menu-btn")) {
        setMobileMenuOpen(false);
      }
      if (isProfileDropdownOpen && !event.target.closest(".profile-dropdown")) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen, isProfileDropdownOpen]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
  }, [isMobileMenuOpen]);

  // Reset mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <>
      <Toaster />
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-2xl shadow-lg shadow-orange-100/50 border-b border-orange-100"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                className="mobile-menu-btn md:hidden p-2 rounded-lg hover:bg-orange-50 transition-colors duration-200 group mr-3"
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle mobile menu"
              >
                <div className="relative w-6 h-6">
                  <span
                    className={`absolute block w-6 h-0.5 bg-gray-700 transition-all duration-300 group-hover:bg-orange-500 ${
                      isMobileMenuOpen ? "rotate-45 top-3" : "top-1"
                    }`}
                  />
                  <span
                    className={`absolute block w-6 h-0.5 bg-gray-700 transition-all duration-300 top-3 ${
                      isMobileMenuOpen ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <span
                    className={`absolute block w-6 h-0.5 bg-gray-700 transition-all duration-300 group-hover:bg-orange-500 ${
                      isMobileMenuOpen ? "-rotate-45 top-3" : "top-5"
                    }`}
                  />
                </div>
              </button>

              <Link to="/" className="flex items-center space-x-2 group">
                <img
                  src={logo}
                  alt="Hotspot Logo"
                  className="h-12 w-auto sm:h-14 transition-transform duration-200 group-hover:scale-105"
                />
              </Link>
            </div>

            {/* Desktop nav items */}
            <div className="hidden md:flex items-center space-x-1">
              {NavItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className="flex items-center space-x-1 px-4 py-2 rounded-lg text-gray-700 hover:text-orange-500 hover:bg-orange-50 transition-all duration-200 font-medium"
                >
                  {item.title}
                </Link>
              ))}
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setSearchOpen(!isSearchOpen)}
                className="p-2 rounded-lg hover:bg-orange-50 transition-colors duration-200 group"
                aria-label="Search"
              >
                <Search className="w-5 h-5 text-gray-700 group-hover:text-orange-500 transition-colors duration-200" />
              </button>

              <Link
                to="/cart"
                className="relative p-2 rounded-lg hover:bg-orange-50 transition-colors duration-200 group"
              >
                <ShoppingCart className="w-5 h-5 text-gray-700 group-hover:text-orange-500 transition-colors duration-200" />
                {cartHasItems && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full animate-pulse">
                    <div className="absolute inset-0 w-3 h-3 bg-orange-500 rounded-full animate-ping"></div>
                  </div>
                )}
              </Link>

              {/* Profile dropdown */}
              <div className="relative profile-dropdown">
                <button
                  onClick={() => setProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-orange-50 transition-colors duration-200 group"
                >
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  {user ? (
                    <span className="hidden lg:block text-gray-700 text-sm font-medium truncate">
                      {user.fullname.split(" ")[0]}
                    </span>
                  ) : isGuest ? (
                    <span className="hidden lg:block text-gray-700 text-sm font-medium">
                      Guest
                    </span>
                  ) : (
                    <span className="hidden lg:block text-gray-700 text-sm font-medium">
                      Login / Signup
                    </span>
                  )}
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-orange-100 rounded-xl shadow-xl py-2 animate-in slide-in-from-top-2 duration-200">
                    {user ? (
                      <>
                        <div className="px-4 py-2 border-b border-orange-100">
                          <p className="text-gray-700 font-medium">{user.fullname}</p>
                          <p className="text-gray-500 text-sm truncate" title={user.email}>
                            {truncateEmail(user.email)}
                          </p>
                        </div>
                        <Link
                          to="/order-history"
                          className="flex items-center space-x-3 px-4 py-2 text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-colors duration-200"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          <History className="w-4 h-4" />
                          <span>Order History</span>
                        </Link>
                        <hr className="my-2 border-orange-100" />
                        <button
                          onClick={handleLogout}
                          className="flex items-center space-x-3 w-full px-4 py-2 text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors duration-200"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Logout</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          className="block px-4 py-2 text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-colors duration-200"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          Log In
                        </Link>
                        <Link
                          to="/signup"
                          className="block px-4 py-2 text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-colors duration-200"
                          onClick={() => setProfileDropdownOpen(false)}
                        >
                          Sign Up
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {isSearchOpen && (
          <div className="border-t border-orange-100 bg-white/95 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="relative max-w-md mx-auto">
                <input
                  type="text"
                  placeholder="Search for your favorite dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full pl-10 pr-10 py-3 bg-orange-50 border border-orange-200 rounded-xl text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                  autoFocus
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-orange-100 transition-colors duration-200"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            className={`mobile-menu fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white border-r border-orange-100 z-50 transform transition-transform duration-300 ease-in-out ${
              isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-orange-100">
                <div className="text-2xl font-bold">FU-D PRO</div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-orange-50 transition-colors duration-200"
                >
                  <X className="w-6 h-6 text-gray-700" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto py-6 space-y-2 px-6">
                {NavItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="block p-3 rounded-lg text-gray-700 hover:text-orange-500 hover:bg-orange-50 transition-colors duration-200 font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>

              {user || isGuest ? (
                <div className="border-t border-orange-100 p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-700 font-medium truncate">
                        {user ? user.fullname : "Guest"}
                      </p>
                      {user && (
                        <p className="text-gray-500 text-sm truncate" title={user.email}>
                          {truncateEmail(user.email)}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 w-full p-3 rounded-lg text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors duration-200"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="border-t border-orange-100 p-6 space-y-3">
                  <Link
                    to="/login"
                    className="block w-full p-3 text-center rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition-colors duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Log In
                  </Link>
                  <Link
                    to="/signup"
                    className="block w-full p-3 text-center rounded-lg border border-orange-500 text-orange-500 hover:bg-orange-50 transition-colors duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <div className="h-16" />
    </>
  );
};

export default Navbar;
