export default function Contact() {
  return (
    <section className="contact" id="contato">
      <h2 className="contact-title">CONTATO</h2>
      <div className="contact-container">
        <a href="mailto:cleudsonandre1615@gmail.com" className="contact-item">
          <img src="icons/gmail.png" alt="Email" />
          <span>Email</span>
        </a>
        <a href="https://wa.me/5585991461564" target="_blank" rel="noreferrer" className="contact-item">
          <img src="icons/whatsapp.png" alt="WhatsApp" />
          <span>WhatsApp</span>
        </a>
        <a href="https://www.linkedin.com/in/andrecsandes" target="_blank" rel="noreferrer" className="contact-item">
          <img src="icons/linkedin.png" alt="LinkedIn" />
          <span>LinkedIn</span>
        </a>
      </div>
      <a href="icons/CurriculoAndreSandes.pdf" download className="download-cv">
        Baixar Currículo
      </a>
    </section>
  );
}