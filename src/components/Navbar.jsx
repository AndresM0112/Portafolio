import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import "../../styles/Navbar.css";

const links = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#formacion", label: "Formación" },
  { href: "#contacto", label: "Contacto" },
];

function Navbar() {
    const [isOpen, setIsOpen]= useState(false)

    const closeMenu = ()=> setIsOpen(false)

  return (
    <header className="navbar">
      <nav className="navbar__container">
        <a href="#inicio" className="navbar__logo" onClick={closeMenu}>
          <span className="navbar__logo-badge">AM</span>
          Andrés Murillo
        </a>
        <ul id="navbar-links"
          className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>{link.label}</a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
         <button
          className="navbar__toggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="navbar-links"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
