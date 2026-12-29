import { education, certifications } from '../../data/experience'
import './Education.css'

function Education() {
  return (
    <section id="formacion" className="section section--alt">
      <div className="section__container">
        <h2 className="section__title">Formación</h2>

        <div className="education__grid">
          {education.map((study) => (
            <article key={study.title} className="education__card">
              <span className="education__period">{study.period}</span>
              <h3 className="education__title">{study.title}</h3>
              <p className="education__place">{study.institution}</p>
            </article>
          ))}
        </div>

        <h3 className="education__subtitle">Certificaciones</h3>

        <div className="education__grid">
          {certifications.map((certification) => (
            <article key={certification.title} className="education__card">
              <span className="education__period">{certification.period}</span>
              <h3 className="education__title">{certification.title}</h3>
              <p className="education__place">{certification.institution}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education