import axios from "axios";

const API = "";

export const getStudents = () => axios.get(`${API}/students`);
export const createStudent = (data) => axios.post(`${API}/students`, data);
export const deleteStudent = (id) => axios.delete(`${API}/students/${id}`);

export const getCourses = () => axios.get(`${API}/courses`);
export const createCourse = (data) => axios.post(`${API}/courses`, data);

export const assignCourse = (data) =>
  axios.put(`${API}/students/assign`, data);

// CAREER GUIDE
export const getGuides = () => axios.get(`${API}/guides`);
export const createGuide = (data) => axios.post(`${API}/guides`, data);
export const assignGuide = (data) =>
  axios.put(`${API}/guides/assign`, data);