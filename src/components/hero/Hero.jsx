import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroImgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroImgRef.current) return;
      
      if (window.innerWidth <= 768) {
        heroImgRef.current.style.opacity = "1";
        heroImgRef.current.style.transform = "translateY(0)";
        return;
      }
      
      if (window.scrollY > 32) {
        heroImgRef.current.style.opacity = "0";
        heroImgRef.current.style.transform = "translateY(40px)";
      } else {
        heroImgRef.current.style.opacity = "1";
        heroImgRef.current.style.transform = "translateY(0)";
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="container">
      <section className="hero" id="inicio">
        <div className="hero-text">
          <div className="bg-word">DESENVOLVEDOR</div>
          <div className="intro">
            <div className="intro-accent"></div>
            <div className="intro-content">
              <h1 className="intro-title">ANDRÉ SANDES</h1>
              <p className="intro-description">
                Desenvolvedor FullStack focado em criar soluções simples,
                rápidas e eficientes, construindo interfaces modernas
                e aplicações performáticas.
              </p>
              <span className="intro-story">PORTFÓLIO</span>
            </div>
          </div>
          <div className="links">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
              <img src="icons/githublogo.svg" alt="GitHub" />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
              <img src="icons/linkedin.png" alt="LinkedIn" />
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img 
            ref={heroImgRef}
            src="icons/Adobe Express - file.png" 
            alt="Foto de André Sandes" 
            loading="lazy" 
          />
        </div>
      </section>
    </main>
  );
}