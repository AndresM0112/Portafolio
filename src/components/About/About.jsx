import { profile } from '../../data/profile'
import './About.css'

function About() {
  return (
    <section id="sobre-mi" className="section section--alt">
      <div className="section__container">
        <h2 className="section__title">Sobre mí</h2>

        <div className="about__grid">
          <div className="about__text">
            {profile.about.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <dl className="about__facts">
            {profile.facts.map((fact) => (
              <div key={fact.label} className="about__fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About