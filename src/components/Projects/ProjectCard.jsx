import './ProjectCard.css'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      {project.image && (
        <img
          src={project.image}
          alt={`Imagen de ${project.title}`}
          className="project-card__image"
        />
      )}
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
        <ul className="project-card__highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>
              {highlight}
            </li>
          ))}
        </ul>
        <ul className="project-card__tags">
          {project.tags.map((tag) => (
            <li key={tag} className="project-card__tag">
              {tag}
            </li>
          ))}
        </ul>
        <div className="project-card__actions">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              className="btn btn--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver en vivo
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              className="btn btn--outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver código
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
