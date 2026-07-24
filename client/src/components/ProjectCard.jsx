function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-number">
        {String(project.projectNumber || 1).padStart(2, "0")}
      </div>

      <div className="project-card-content">
        <h2>{project.title}</h2>

        <p>{project.description}</p>

        <div className="project-technologies">
          {project.technologies?.map((technology) => (
            <span className="skill-chip" key={technology}>
              {technology}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            View Project
            <span>→</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;