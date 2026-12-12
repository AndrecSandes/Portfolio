import { useState } from 'react';
import ProjectModal from '../project-modal/ProjectModal.jsx';

const projectsData = [
  {
    title: "SportZone+",
    description: "Plataforma desenvolvida com HTML, CSS e JavaScript para facilitar a busca por assessorias de treino de forma rápida e intuitiva. Interface pensada para conectar usuários a profissionais de treino com poucos cliques.",
    image: "/icons/Cream Minimalist Laptop Mockup Promotion Instagram Post.png",
    github: "https://github.com/luizkks15/Site.git",
    demo: "https://luizkks15.github.io/Site/",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: ["Design responsivo", "Busca por assessorias", "Interface intuitiva", "Navegação rápida"]
  },
  {
    title: "Gerenciador de Funcionários (Java + MySQL)",
    description: "Aplicação em Java com operações de CRUD para gerenciamento de funcionários, integrada a um banco de dados MySQL via JDBC. Interface via console, focada em performance e organização dos dados.",
    image: "/icons/PreviewprojetoJava.png",
    github: "https://github.com/AndrecSandes/SwichcaseJavaeMysql.git",
    demo: "",
    technologies: ["Java", "MySQL", "JDBC"],
    features: ["Cadastro de funcionários", "Listagem completa", "Busca por código", "Atualização de dados", "Exclusão de registros"]
  },
  {
    title: "Gerenciador de Academia (Java + Swing + MySQL)",
    description: "Aplicação desktop em Java 17 para gerenciamento completo de academias, desenvolvida com Swing, seguindo o padrão MVC e integrada a um banco de dados MySQL via JDBC. Possui interface moderna e profissional, com módulos de alunos, planos, matrículas, pagamentos, personais, avaliações físicas e relatórios, além de operações de CRUD e controle financeiro.",
    image: "/icons/dashboardVA.png",
    github: "https://github.com/AndrecSandes/SwichcaseJavaeMysql.git",
    demo: "",
    technologies: ["Java", "Swing", "MySQL", "JDBC", "MVC"],
    features: ["Gestão de alunos", "Planos e matrículas", "Controle de pagamentos", "Avaliações físicas", "Relatórios financeiros", "Interface moderna com Swing"]
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="projects" id="projetos">
      <div className="container">
        <h2 className="projects-title">MEUS PROJETOS</h2>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <img src={project.image} alt={`Preview do ${project.title}`} />
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      <img src="/icons/eye.svg" alt="View Icon" />
                      View
                    </a>
                  )}
                  <button className="btn-details" onClick={() => setSelectedProject(project)}>
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
}