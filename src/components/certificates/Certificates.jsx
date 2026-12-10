export default function Certificates() {
  return (
    <section className="certificates" id="certificados">
      <h2 className="certificates-title">CERTIFICADOS E CONQUISTAS</h2>
      <div className="certificates-container">
        <div className="certificate-card reveal">
          <div className="cert-logo">
            <img src="icons/fundacaobradescologo.png" alt="Certificado" />
          </div>
          <ul>
            <li>Projetos de Sistemas de TI</li>
          </ul>
          <button className="cert-btn">
            <a href="icons/CertificadoProjetosdeSistemasdeTIAndre.pdf" target="_blank" rel="noreferrer">Ver Certificado</a>
          </button>
        </div>

        <div className="certificate-card oracle reveal">
          <div className="cert-logo">
            <img src="icons/fundacaobradescologo.png" alt="Certificado" />
          </div>
          <ul>
            <li>Desenvolvimento orientado a objetos utilizando a linguagem Python.</li>
          </ul>
          <button className="cert-btn">
            <a href="icons/CertificadoDesenPython.pdf" target="_blank" rel="noreferrer">Ver Certificado</a>
          </button>
        </div>

        <div className="certificate-card oracle reveal">
          <div className="cert-logo">
            <img src="icons/fundacaobradescologo.png" alt="Certificado" />
          </div>
          <ul>
            <li>Introdução à Programação Orientada a Objetos (POO)</li>
          </ul>
          <button className="cert-btn">
            <a href="icons/CertificadoPOO.pdf" target="_blank" rel="noreferrer">Ver Certificado</a>
          </button>
        </div>
      </div>
    </section>
  );
}