import api from './api';

export const getStudentProfile = () => api.get('/student/profile');
export const getStudentMarks = () => api.get('/student/marks');
export const getStudentResult = () => api.get('/student/result');
export const getStudentSubjects = (params) =>
  api.get('/student/subjects', { params });
