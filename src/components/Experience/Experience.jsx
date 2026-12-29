// import { experience, education, certifications } from '../../data/experience'
// import './Experience.css'

// function Experience() {
//   return (
//     <section id="experiencia" className="section">
//       <div className="section__container">
//         <h2 className="section__title">Experiencia y formación</h2>
//         <div className="experience__grid">
//           <div className="experience__column">
//             <h3 className="experience__subtitle">Experiencia laboral</h3>
//             <ol className="timeline">
//               {experience.map((job) => (
//                 <li
//                   key={`${job.role}-${job.company}`}
//                   className="timeline__item"
//                 >
//                   <span className="timeline__period">{job.period}</span>
//                   <h4 className="timeline__title">{job.role}</h4>
//                   <p className="timeline__place">{job.company}</p>
//                   <ul className="timeline__highlights">
//                     {job.highlights.map((highlight) => (
//                       <li key={highlight}>{highlight}</li>
//                     ))}
//                   </ul>
//                   <ul className="timeline__tags">
//                     {job.tags.map((tag) => (
//                       <li key={tag} className="timeline__tag">
//                         {tag}
//                       </li>
//                     ))}
//                   </ul>
//                 </li>
//               ))}
//             </ol>
//           </div>
//           <div className="experience__column">
//             <h3 className="experience__subtitle">Formación</h3>
//             <ol className="timeline">
//               {education.map((study) => (
//                 <li key={study.title} className="timeline__item">
//                   <span className="timeline__period">{study.period}</span>
//                   <h4 className="timeline__title">{study.title}</h4>
//                   <p className="timeline__place">{study.institution}</p>
//                 </li>
//               ))}
//             </ol>
//             <h3 className="experience__subtitle">Certificaciones</h3>
//             <ul className="experience__certs">
//               {certifications.map((certification) => (
//                 <li key={certification.title}>
//                   {certification.title} · {certification.institution} ·{' '}
//                   {certification.period}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Experience
import { experience } from '../../data/experience'
import './Experience.css'

function Experience() {
  return (
    <section id="experiencia" className="section">
      <div className="section__container">
        <h2 className="section__title">Experiencia</h2>

        <ol className="timeline">
          {experience.map((job) => (
            <li key={`${job.role}-${job.company}`} className="timeline__item">
              <span className="timeline__period">{job.period}</span>

              <article className="timeline__card">
                <h3 className="timeline__title">{job.role}</h3>
                <p className="timeline__place">{job.company}</p>

                <ul className="timeline__highlights">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <ul className="timeline__tags">
                  {job.tags.map((tag) => (
                    <li key={tag} className="timeline__tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience