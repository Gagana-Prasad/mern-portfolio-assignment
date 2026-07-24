import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { getProjects } from "../services/api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [message, setMessage] = useState("Loading projects...");

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await getProjects();

      setProjects(response.data);

      if (response.data.length === 0) {
        setMessage("No projects have been added yet.");
      } else {
        setMessage("");
      }
    } catch (error) {
      console.error(error);
      setMessage(
        "Projects cannot be loaded. Please start the backend server."
      );
    }
  };

  return (
    <section className="projects-page">
      <div className="projects-header">
        <p className="section-eyebrow">MY RECENT WORK</p>

        <h1 className="section-heading">
          Featured <span>Projects</span>
        </h1>

        <p className="section-description">
          Here are some of the projects I have created while developing my
          skills in UI/UX design, frontend development, and full-stack web
          development.
        </p>
      </div>

      {message && <div className="status-message">{message}</div>}

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard project={project} key={project._id} />
        ))}
      </div>
    </section>
  );
}

export default Projects;