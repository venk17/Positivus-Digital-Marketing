import { Menu, X, User, LogOut } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import logoImg from "../assets/logoImg.png";

function Header() {
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const userMenuRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        // Check if click is on mobile menu button
        if (!event.target.closest('button.md\\:hidden')) {
          setOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setOpen(false);
    navigate('/');
  };

  const handleLogin = () => {
    setOpen(false);
    navigate('/login');
  };

  const handleNavigation = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <header 
      className={`sticky top-0 bg-white py-3 px-4 sm:px-6 md:px-8 lg:px-12 transition-all duration-300 z-50 ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <nav className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => navigate('/')}
        >
          <img
            src={logoImg}
            alt="Positivus Logo"
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
          />
          <span className="font-bold text-lg sm:text-xl md:text-2xl text-gray-900">
            Positivus
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          <a 
            href="#about" 
            className="text-gray-700 hover:text-lime-600 transition-colors duration-200 text-sm xl:text-base font-medium"
          >
            About us
          </a>
          <a 
            href="#services" 
            className="text-gray-700 hover:text-lime-600 transition-colors duration-200 text-sm xl:text-base font-medium"
          >
            Services
          </a>
          <a 
            href="#cases" 
            className="text-gray-700 hover:text-lime-600 transition-colors duration-200 text-sm xl:text-base font-medium"
          >
            Use Cases
          </a>
          <a 
            href="#pricing" 
            className="text-gray-700 hover:text-lime-600 transition-colors duration-200 text-sm xl:text-base font-medium"
          >
            Pricing
          </a>
          <a 
            href="#blog" 
            className="text-gray-700 hover:text-lime-600 transition-colors duration-200 text-sm xl:text-base font-medium"
          >
            Blog
          </a>
          
          {isAuthenticated ? (
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-lime-500 hover:bg-lime-50 transition-all duration-200"
              >
                <User size={18} className="text-gray-600" />
                <span className="text-sm font-medium text-gray-800 truncate max-w-[100px]">
                  {user?.name}
                </span>
              </button>
              
              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl py-2 w-56 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                    <p className="text-xs text-gray-500 truncate mt-1">{user?.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 hover:bg-red-50 flex items-center gap-3 text-red-600 transition-colors duration-150"
                  >
                    <LogOut size={16} />
                    <span className="text-sm font-medium">Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="px-5 py-2 border-2 border-black rounded-lg hover:bg-black hover:text-white transition-all duration-200 text-sm font-medium"
            >
              Login
            </button>
          )}
        </div>

        {/* Tablet/Mobile Login Button - Hidden on mobile, shown on tablet */}
        {!isAuthenticated && (
          <button
            onClick={handleLogin}
            className="hidden sm:flex lg:hidden px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 text-sm font-medium"
          >
            Login
          </button>
        )}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden z-50 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className={`lg:hidden absolute left-0 w-full bg-white shadow-xl transition-all duration-300 ease-in-out ${
          open 
            ? "top-full opacity-100 visible" 
            : "-top-[500px] opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col p-4 sm:p-6 max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="space-y-1 border-b border-gray-100 pb-4">
            <a 
              onClick={() => handleNavigation('#about')} 
              className="block py-3 px-4 text-gray-700 hover:text-lime-600 hover:bg-gray-50 rounded-lg transition-colors duration-150 text-base font-medium"
            >
              About us
            </a>
            <a 
              onClick={() => handleNavigation('#services')} 
              className="block py-3 px-4 text-gray-700 hover:text-lime-600 hover:bg-gray-50 rounded-lg transition-colors duration-150 text-base font-medium"
            >
              Services
            </a>
            <a 
              onClick={() => handleNavigation('#cases')} 
              className="block py-3 px-4 text-gray-700 hover:text-lime-600 hover:bg-gray-50 rounded-lg transition-colors duration-150 text-base font-medium"
            >
              Use Cases
            </a>
            <a 
              onClick={() => handleNavigation('#pricing')} 
              className="block py-3 px-4 text-gray-700 hover:text-lime-600 hover:bg-gray-50 rounded-lg transition-colors duration-150 text-base font-medium"
            >
              Pricing
            </a>
            <a 
              onClick={() => handleNavigation('#blog')} 
              className="block py-3 px-4 text-gray-700 hover:text-lime-600 hover:bg-gray-50 rounded-lg transition-colors duration-150 text-base font-medium"
            >
              Blog
            </a>
          </div>
          
          {isAuthenticated ? (
            <div className="pt-4 border-t border-gray-100">
              <div className="px-4 mb-3">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors duration-150 text-sm font-medium"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <div className="pt-4">
              <button
                onClick={handleLogin}
                className="w-full px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors duration-150 text-base font-medium"
              >
                Login
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;