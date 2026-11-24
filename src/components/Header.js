import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "./quixent_updated_logo.png";
import AuthModal from "./AuthModal";
import ProductModal from "./ProductModal";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "about", label: "About" },
  { id: "recruitment", label: "Staffing" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "contact", label: "Contact" },
];

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  // const [authMode, setAuthMode] = useState("login");
  const [isUserAuthenticated, setIsUserAuthenticated] = useState(false);

  // Check authentication status on component mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsUserAuthenticated(true);
    }
  }, []);

  // Handle URL parameters for activation and auth
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const activated = params.get("activated");
      const auth = params.get("auth");
      const email = params.get("email");

      if (activated === "1" || activated === "0") {
        // User came from activation link - show product modal
        setShowProductModal(true);
        // Clean URL params
        const url = new URL(window.location.href);
        url.searchParams.delete("activated");
        url.searchParams.delete("auth");
        window.history.replaceState(
          {},
          document.title,
          url.pathname + url.search
        );
      } else if (auth === "login" || !!email) {
        // Direct auth request
        // setAuthMode("login");
        setIsAuthModalOpen(true);
        // Clean URL params
        const url = new URL(window.location.href);
        url.searchParams.delete("auth");
        window.history.replaceState(
          {},
          document.title,
          url.pathname + url.search
        );
      }
    } catch (_) {}
  }, []);

  // Toggle body scroll when mobile menu is open/closed
  useEffect(() => {
    if (isNavOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [isNavOpen]);

  const scrollToTop = () => {
    if (location.pathname !== "/") navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleNav = (e) => {
    e.preventDefault();
    setIsNavOpen(!isNavOpen);
  };

  const closeNav = () => {
    setIsNavOpen(false);
  };

  // Sections live on the home page. From any other route (e.g. a product
  // page) go home first; ScrollToHash in App.js then scrolls to the section.
  const goToSection = (id) => {
    closeNav();
    if (id === "home") {
      scrollToTop();
      return;
    }
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth" });
  };

  // const openAuthModal = (mode, e) => {
  //   if (e) e.preventDefault();
  //   setAuthMode(mode);
  //   setIsAuthModalOpen(true);
  //   closeNav();
  // };

  const handleAuthSuccess = (user) => {
    setIsAuthModalOpen(false);
    setIsUserAuthenticated(true);
    console.log("Authentication successful", user);

    // Always show product modal after successful authentication
    setTimeout(() => {
      setShowProductModal(true);
    }, 500);
  };

  const handleAuthRequest = (mode) => {
    setShowProductModal(false);
    // setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      const nav = document.querySelector("nav");
      const hamburger = document.querySelector(".hamburger");

      if (
        isNavOpen &&
        nav &&
        !nav.contains(e.target) &&
        hamburger &&
        !hamburger.contains(e.target)
      ) {
        closeNav();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isNavOpen]);

  return (
    <div className="header-container">
      <motion.header
        className="header"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="header-content">
          <img
            src={logo}
            alt="Quixent Logo"
            className="logo"
            onClick={scrollToTop}
            style={{ cursor: "pointer" }}
          />

          <button
            className={`hamburger ${isNavOpen ? "active" : ""}`}
            onClick={toggleNav}
            aria-label="Toggle menu"
          >
            {isNavOpen ? "✕" : "☰"}
          </button>

          <nav className={isNavOpen ? "nav-open" : ""}>
            <ul className="nav-list">
              {NAV_ITEMS.map(({ id, label }) => (
                <li className="nav-item" key={id}>
                  <a
                    href={id === "home" ? "/" : `/#${id}`}
                    className="nav-link"
                    onClick={(e) => {
                      e.preventDefault();
                      goToSection(id);
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            {/* Auth + Products buttons (stacked vertically) */}
            {/* <div className="auth-buttons-container">
             <button
                className="login-signup-btn"
                onClick={(e) => openAuthModal('login', e)}
               >
                Login/Sign Up
             </button>
              <button
                className="our-product-btn"
                onClick={(e) => {
                e.preventDefault();
                setShowProductModal(true);
                closeNav();
               }}
             >
            OUR PRODUCT
            </button>
            </div> */}
          </nav>

          {isNavOpen && (
            <div
              className="mobile-menu-overlay"
              onClick={closeNav}
              role="button"
              tabIndex="0"
              onKeyDown={(e) => e.key === "Escape" && closeNav()}
            />
          )}
        </div>
      </motion.header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      <ProductModal
        isOpen={showProductModal}
        onClose={() => setShowProductModal(false)}
        isUserAuthenticated={isUserAuthenticated}
        onAuthRequest={handleAuthRequest}
      />

      <a
        href="https://api.whatsapp.com/send?phone=919176122210"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-icon"
        aria-label="Chat with us on WhatsApp"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
        />
      </a>
    </div>
  );
}

export default Header;
