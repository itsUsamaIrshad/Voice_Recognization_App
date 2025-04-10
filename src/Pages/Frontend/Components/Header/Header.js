import React, { useContext } from 'react';
import { AuthContext } from '../../../../context/AuthContext';
import { BsFillMoonFill, BsFillSunFill } from 'react-icons/bs';
import { motion } from 'framer-motion';
import './Header.css'; // Custom CSS file

export default function Header() {
  const { lightMode, darkMode, white } = useContext(AuthContext);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`navbar navbar-expand-lg ${white ? 'dark-header' : 'light-header'}`}
    >
      <div className="container-fluid">
        {/* Brand Logo */}
        <motion.a 
          whileHover={{ scale: 1.05 }}
          className="navbar-brand fw-bold fs-3" 
          href="#"
        >
          <span className="brand-gradient">MUUFA</span>
        </motion.a>

        {/* Mobile Toggle (hidden on desktop) */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarContent" 
          aria-controls="navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <div className="ms-auto d-flex align-items-center">
            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`theme-toggle-btn ${white ? 'light' : 'dark'}`}
              onClick={white ? () => lightMode(null) : () => darkMode(1)}
              aria-label="Toggle theme"
            >
              {white ? (
                <>
                  <BsFillSunFill className="theme-icon me-2" />
                  Light Mode
                </>
              ) : (
                <>
                  <BsFillMoonFill className="theme-icon me-2" />
                  Dark Mode
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}