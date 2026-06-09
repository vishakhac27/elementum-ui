import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">Elementum</div>

     <ul className={`menu ${isOpen ? "active" : ""}`}>
  <li><a href="#home">Home</a></li>
  <li><a href="#studio">Studio</a></li>
  <li><a href="#services">Services</a></li>
  <li><a href="#contact">Contact</a></li>
  <li><a href="#faqs">FAQs</a></li>
</ul>

      <div
        className="hamburger"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "✕" : "☰"}
      </div>
    </nav>
  );
}