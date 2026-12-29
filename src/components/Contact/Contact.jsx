import { profile, contactLinks } from '../../data/profile'
import './Contact.css'

function Contact() {
  return (
    <section id="contacto" className="section">
      <div className="section__container contact">
        <h2 className="section__title">Contacto</h2>
        <p className="contact__text">
          Estoy buscando mi práctica profesional. Si tienes una oportunidad o
          quieres hablar de un proyecto, escríbeme y te respondo pronto.
        </p>
        <div className="contact__grid">
          {contactLinks.map((contactLink) => (
            <a key={contactLink.label}
              href={contactLink.href}
              className="contact__card"
              target={contactLink.external ? '_blank' : undefined}
              rel={contactLink.external ? 'noopener noreferrer' : undefined}
            >
              <span className="contact__label">{contactLink.label}</span>
              <span className="contact__value">{contactLink.value}</span>
            </a>
          ))}
        </div>
          <a href={profile.cvUrl} className="btn btn--primary" download>Descargar CV</a> 
      </div>
    </section>
  )
}

export default Contact
