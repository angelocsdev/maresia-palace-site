import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hideNav, setHideNav] = useState(false);
  let lastScrollY = 0;

  const controlNavbar = () => {
    if (window.scrollY > lastScrollY && window.scrollY > 50) {
      setHideNav(true); // rolando pra baixo -> esconde
    } else {
      setHideNav(false); // rolando pra cima -> mostra
    }
    lastScrollY = window.scrollY;
  };

  useEffect(() => {
    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, []);

  return (
    <nav className={`navbar ${hideNav ? 'hide' : ''}`}>
      <div className="logo">Maresia Palace</div>
      <ul className={`menu ${menuOpen ? 'active' : ''}`}>
        <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href="#rooms" onClick={() => setMenuOpen(false)}>Rooms</a></li>
        <li><a href="#reservations" onClick={() => setMenuOpen(false)}>Faça sua reserva</a></li>
      </ul>
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</div>
    </nav>
  );
};

export default Navbar;
