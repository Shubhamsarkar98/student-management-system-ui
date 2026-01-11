import api from './api'

export const getAllStudents = () => api.get('/admin/all-students')
export const getPendingStudents = () =>
    api.get('/admin/pending-students')
export const approveStudent = (id) =>
    api.post(`/admin/approve-student/${id}`)

export const addSubject = (payload) => api.post('/admin/add-subject', payload)

export const uploadMarks = (payload) => api.post('/admin/upload-marks', payload)
export const updateMarks = (id, payload) =>
    api.put(`/admin/update-marks/${id}`, payload)

export const deleteMarks = (id) =>
    api.delete(`/admin/delete-marks/${id}`)

export const getMarksReport = () => api.get('/admin/marks-report')

export const getSubjects = () =>
  api.get('/admin/subjects')

export const getStudentProfileById = (id) =>
  api.get(`/admin/student-profile/${id}`);

