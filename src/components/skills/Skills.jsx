import { useEffect } from 'react';

export default function Skills() {
  useEffect(() => {
    // Lógica do reveal on scroll
    const revealElements = document.querySelectorAll(
      'section, .project-card, .certificate-card, .skill-box, .contact-item'
    );
    revealElements.forEach(el => el.classList.add('reveal'));

    const revealOnScroll = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 80) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);
    
    // Executa uma vez ao carregar
    revealOnScroll();

    return () => {
      window.removeEventListener('scroll', revealOnScroll);
      window.removeEventListener('load', revealOnScroll);
    };
  }, []);

  return (
    <section className="skills" id="skills">
      <div className="skills-wrapper">
        <h2 className="skills-title">MINHAS ESPECIALIDADES</h2>
        <div className="skills-container">
          {/* Box 1 - Front-end */}
          <div className="skill-box">
            <h3 className="skill-title">
              <img src="icons/globe.svg" className="title-icon" alt="icon front-end" />
              Front-end
            </h3>
            <div className="skill-grid">
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/HTML5.svg" alt="HTML" /></div>
                <span>HTML</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/CSS3.svg" alt="CSS" /></div>
                <span>CSS</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/JavaScript.svg" alt="JavaScript" /></div>
                <span>JavaScript</span>
              </div>
            </div>
          </div>

          {/* Box 2 - Back-end */}
          <div className="skill-box">
            <h3 className="skill-title">
              <img src="icons/server.svg" className="title-icon" alt="icon back-end" />
              Back-end
            </h3>
            <div className="skill-grid">
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/Java.svg" alt="Java" /></div>
                <span>Java</span>
              </div>
            </div>
          </div>

          {/* Box 3 - Banco de Dados */}
          <div className="skill-box">
            <h3 className="skill-title">
              <img src="icons/database.svg" className="title-icon" alt="icon banco de dados" />
              Banco de Dados
            </h3>
            <div className="skill-grid">
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/MySQL.svg" alt="MySQL" /></div>
                <span>MySQL</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/PostgresSQL.svg" alt="PostgreSQL" /></div>
                <span>PostgreSQL</span>
              </div>
            </div>
          </div>

          {/* Box 4 - Ferramentas */}
          <div className="skill-box">
            <h3 className="skill-title">
              <img src="icons/wrench.svg" className="title-icon" alt="icon ferramentas" />
              Ferramentas
            </h3>
            <div className="skill-grid">
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/Git.svg" alt="Git" /></div>
                <span>Git</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/githublogo.svg" alt="GitHub" /></div>
                <span>GitHub</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/Eclipse IDE.svg" alt="Eclipse" /></div>
                <span>Eclipse</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/Canva.svg" alt="Canva" /></div>
                <span>Canva</span>
              </div>
              <div className="skill-item">
                <div className="skill-icon"><img src="icons/Visual Studio Code (VS Code).svg" alt="VS Code" /></div>
                <span>VS Code</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}