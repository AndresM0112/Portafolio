import { profile } from "../../data/profile";
import photo from "../../assets/foto-perfil.jpg";
import '../../../styles/Hero.css'

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <span className="hero__badge">
            <span className="hero__badge-dot" />
            {profile.availability}
          </span>

          <p className="hero__name">
            {profile.name} · {profile.role}
          </p>
                    <h1 className="hero__title">
            {profile.headline}{' '}
            <span className="hero__title-accent">{profile.headlineAccent}</span>
          </h1>
          <p className="hero__description">{profile.description}</p>

          <div className="hero__actions">
            <a href="#proyectos" className="btn btn--primary">
              Ver proyectos
            </a>
            <a href={profile.cvUrl} className="btn btn--outline" download>
              Descargar CV
            </a>
            <a
              href={profile.whatsappUrl}
              className="btn btn--outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>

          <div className="hero__socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>Correo</a>
          </div>
        </div>

        <img
          src={photo}
          alt={`Foto de ${profile.name}`}
          className="hero__photo"
        />
      </div>
    </section>
  );
}

export default Hero;
