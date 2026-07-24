import axios from "axios";

const API_URL = "http://localhost:5000/api/projects";

export const getProjects = () => {
  return axios.get(API_URL);
};

export const createProject = (project) => {
  return axios.post(API_URL, project);
};

export const updateProject = (id, project) => {
  return axios.put(`${API_URL}/${id}`, project);
};

export const deleteProject = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};