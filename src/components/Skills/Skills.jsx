import { skills } from '../../data/skills'
import './Skills.css'

function Skills() {
  return (
    <section id="habilidades" className="section">
      <div className="section__container">
        <h2 className="section__title">Habilidades</h2>
        <div className="skills__grid">
          {skills.map((group) => (
            <article key={group.title} className="skills__card">
              <h3 className="skills__card-title">{group.title}</h3>
              <ul className="skills__list">
                {group.items.map((item) => (
                  <li key={item} className="skills__tag">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
