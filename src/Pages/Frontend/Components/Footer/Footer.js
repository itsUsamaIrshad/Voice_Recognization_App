import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import './Footer.css'; // Custom CSS file

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com/usamairshad', name: 'GitHub' },
    { icon: <FaLinkedin />, url: 'https://linkedin.com/in/usamairshad', name: 'LinkedIn' },
    { icon: <FaTwitter />, url: 'https://twitter.com/usamairshad', name: 'Twitter' },
    { icon: <FaEnvelope />, url: 'mailto:usama@example.com', name: 'Email' }
  ];

  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="site-footer"
    >
      <div className="container">
        <div className="footer-content">
          {/* Social Links */}
          <div className="social-links">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="social-icon"
                aria-label={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <div className="copyright">
            <p>
              &copy; {currentYear} <span className="highlight">Usama Irshad</span>. All rights reserved.
            </p>
          </div>

          {/* Additional Links */}
          <div className="footer-links">
            <a href="/privacy" className="footer-link">Privacy Policy</a>
            <a href="/terms" className="footer-link">Terms of Service</a>
            <a href="/contact" className="footer-link">Contact</a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;