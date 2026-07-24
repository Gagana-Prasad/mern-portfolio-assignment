import { useEffect, useState } from "react";
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
} from "../services/api";

const initialForm = {
  title: "",
  description: "",
  technologies: "",
  link: "",
};

function Admin() {
  const [form, setForm] = useState(initialForm);
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await getProjects();
      setProjects(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Backend server is not running.");
    }
  };

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const projectData = {
      title: form.title,
      description: form.description,
      technologies: form.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      link: form.link,
    };

    try {
      if (editingId) {
        await updateProject(editingId, projectData);
        setMessage("Project updated successfully.");
      } else {
        await createProject(projectData);
        setMessage("Project added successfully.");
      }

      resetForm();
      await loadProjects();
    } catch (error) {
      console.error(error);
      setMessage("Unable to save project.");
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);

    setForm({
      title: project.title,
      description: project.description,
      technologies: project.technologies.join(", "),
      link: project.link || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteProject(id);
      setMessage("Project deleted successfully.");
      await loadProjects();
    } catch (error) {
      console.error(error);
      setMessage("Unable to delete project.");
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-header">
        <p className="section-eyebrow">PROJECT MANAGEMENT</p>

        <h1 className="section-heading">
          Admin <span>Dashboard</span>
        </h1>

        <p className="section-description">
          Add, update, and delete portfolio projects from this dashboard.
        </p>
      </div>

      {message && <div className="status-message">{message}</div>}

      <div className="admin-layout">
        <form className="admin-form-card" onSubmit={handleSubmit}>
          <div className="admin-form-heading">
            <div>
              <p>{editingId ? "EDIT PROJECT" : "NEW PROJECT"}</p>

              <h2>
                {editingId ? "Update Project" : "Add Project"}
              </h2>
            </div>

            <span>{editingId ? "✎" : "+"}</span>
          </div>

          <div className="form-group">
            <label htmlFor="title">Project Title</label>

            <input
              id="title"
              className="form-input"
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter project title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Project Description</label>

            <textarea
              id="description"
              className="form-input"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Write a short description"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="technologies">Technologies</label>

            <input
              id="technologies"
              className="form-input"
              type="text"
              name="technologies"
              value={form.technologies}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
              required
            />

            <small>Separate technologies using commas.</small>
          </div>

          <div className="form-group">
            <label htmlFor="link">Project Link</label>

            <input
              id="link"
              className="form-input"
              type="url"
              name="link"
              value={form.link}
              onChange={handleChange}
              placeholder="https://github.com/username/project"
            />
          </div>

          <div className="admin-actions">
            <button className="primary-button" type="submit">
              {editingId ? "Update Project" : "Save Project"}
            </button>

            <button
              className="outline-button"
              type="button"
              onClick={resetForm}
            >
              Reset
            </button>
          </div>
        </form>

        <div className="admin-project-list">
          <div className="project-list-heading">
            <div>
              <p>PORTFOLIO ITEMS</p>
              <h2>Current Projects</h2>
            </div>

            <span>{projects.length}</span>
          </div>

          {projects.length === 0 ? (
            <div className="empty-projects">
              <div className="empty-project-icon">+</div>
              <h3>No projects yet</h3>
              <p>Add your first project using the form.</p>
            </div>
          ) : (
            <div className="admin-project-items">
              {projects.map((project, index) => (
                <article
                  className="admin-project-item"
                  key={project._id}
                >
                  <div className="admin-project-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="admin-project-details">
                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="project-technologies">
                      {project.technologies?.map((technology) => (
                        <span className="skill-chip" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="admin-item-actions">
                    <button
                      className="edit-button"
                      type="button"
                      onClick={() => handleEdit(project)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      type="button"
                      onClick={() => handleDelete(project._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Admin;