import { useState, useEffect, useRef } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef(null);
  const menuBarRef = useRef(null);

  useEffect(() => {
    const moveBarTo = (link) => {
      if (menuRef.current && menuBarRef.current) {
        const rect = link.getBoundingClientRect();
        const parentRect = menuRef.current.getBoundingClientRect();
        menuBarRef.current.style.left = rect.left - parentRect.left + "px";
        menuBarRef.current.style.width = rect.width + "px";
      }
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = document.querySelectorAll("section");
      const links = document.querySelectorAll(".menu a");
      let current = "";

      sections.forEach(section => {
        const sectionTop = section.offsetTop - 250;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute("id");
        }
      });

      if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10) {
        current = "contato";
      }

      links.forEach(link => {
        if (link.getAttribute("href") === "#" + current) {
          moveBarTo(link);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("load", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("load", handleScroll);
    };
  }, []);

  const handleMouseEnter = (e) => {
    if (menuRef.current && menuBarRef.current) {
      const rect = e.target.getBoundingClientRect();
      const parentRect = menuRef.current.getBoundingClientRect();
      menuBarRef.current.style.left = rect.left - parentRect.left + "px";
      menuBarRef.current.style.width = rect.width + "px";
    }
  };

  const handleMouseLeave = () => {
    // Recalcula a barra ao sair do menu (opcional)
  };

  return (
    <>
      <button 
        className={`hamburger ${isMenuOpen ? 'open' : ''}`} 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Abrir menu"
      >
        <span></span><span></span><span></span>
      </button>

      <header 
        className={`floating-header ${isMenuOpen ? 'mobile-open' : ''}`}
        style={{
          background: isScrolled && window.innerWidth > 768 ? "rgba(0, 0, 0, 0.6)" : "rgba(255, 255, 255, 0.05)",
          border: isScrolled && window.innerWidth > 768 ? "1px solid rgba(255, 255, 255, 0.2)" : "1px solid rgba(255, 255, 255, 0.1)",
          backdropFilter: isScrolled && window.innerWidth > 768 ? "blur(16px)" : "blur(12px)"
        }}
      >
        <nav className="menu" ref={menuRef} onMouseLeave={handleMouseLeave}>
          <a href="#inicio" onMouseEnter={handleMouseEnter} onClick={() => setIsMenuOpen(false)}>Início</a>
          <a href="#skills" onMouseEnter={handleMouseEnter} onClick={() => setIsMenuOpen(false)}>Sobre</a>
          <a href="#projetos" onMouseEnter={handleMouseEnter} onClick={() => setIsMenuOpen(false)}>Projetos</a>
          <a href="#contato" onMouseEnter={handleMouseEnter} onClick={() => setIsMenuOpen(false)}>Contato</a>
          <span className="menu-bar" ref={menuBarRef}></span>
        </nav>
      </header>
    </>
  );
}