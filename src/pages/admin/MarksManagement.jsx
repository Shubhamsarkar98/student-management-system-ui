import {
  Box,
  Typography,
  Grid,
  MenuItem,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material'
import { useEffect, useState } from 'react'

import DashboardLayout from '../../components/layout/DashboardLayout'
import {
  getAllStudents,
  uploadMarks,
  getMarksReport,
  deleteMarks,
  updateMarks,
  getStudentProfileById
} from '../../api/admin.api'
import { getStudentSubjects } from '../../api/student.api'

 function MarksManagement() {

  const [state, setState] = useState({
    students: [],
    subjects: [],
    marksList: [],

    loadingSubjects: false,
    loadingUpload: false,

    editOpen: false,
    editData: null,

    form: {
      studentId: '',
      subjectId: '',
      theory: '',
      practical: '',
      assignment: '',
      examType: 'Final',
      academicYear: '2024-2025'
    }
  })

  const {
    students,
    subjects,
    marksList,
    loadingSubjects,
    loadingUpload,
    editOpen,
    editData,
    form
  } = state

  
  useEffect(() => {
    fetchStudents()
    fetchMarks()
  }, [])

  const fetchStudents = async () => {
    const res = await getAllStudents()
    setState(prev => ({ ...prev, students: res.data }))
  }

  const fetchMarks = async () => {
    const res = await getMarksReport()
    setState(prev => ({ ...prev, marksList: res.data }))
  }


  const fetchSubjectsByStudent = async (studentId) => {
    setState(prev => ({ ...prev, loadingSubjects: true, subjects: [] }))

    try {
      const profileRes = await getStudentProfileById(studentId)
      const { department, semester } = profileRes.data

      const subjectsRes = await getStudentSubjects({ department, semester })

      setState(prev => ({
        ...prev,
        subjects: subjectsRes.data,
        loadingSubjects: false
      }))
    } catch {
      setState(prev => ({ ...prev, loadingSubjects: false }))
    }
  }

 
  const handleChange = async (e) => {
    const { name, value } = e.target

    setState(prev => ({
      ...prev,
      form: { ...prev.form, [name]: value }
    }))

    if (name === 'studentId') {
      setState(prev => ({
        ...prev,
        form: { ...prev.form, studentId: value, subjectId: '' }
      }))
      await fetchSubjectsByStudent(value)
    }
  }

  
  const handleSubmit = async (e) => {
    e.preventDefault()

    setState(prev => ({ ...prev, loadingUpload: true }))

    try {
      await uploadMarks({
        student: form.studentId,
        subject: form.subjectId,
        marks: {
          theory: Number(form.theory),
          practical: Number(form.practical),
          assignment: Number(form.assignment)
        },
        examType: form.examType,
        academicYear: form.academicYear
      })

      setState(prev => ({
        ...prev,
        loadingUpload: false,
        form: {
          studentId: '',
          subjectId: '',
          theory: '',
          practical: '',
          assignment: '',
          examType: 'Final',
          academicYear: '2024-2025'
        }
      }))

      fetchMarks()
    } catch {
      setState(prev => ({ ...prev, loadingUpload: false }))
    }
  }


  const handleDelete = async (id) => {
    await deleteMarks(id)
    fetchMarks()
  }

 
  const openEdit = (row) => {
    setState(prev => ({ ...prev, editOpen: true, editData: row }))
  }

  const handleEditSave = async () => {
    await updateMarks(editData._id, { marks: editData.marks })
    setState(prev => ({ ...prev, editOpen: false, editData: null }))
    fetchMarks()
  }


  const handleCSVUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const rows = (await file.text()).split('\n').slice(1)

    for (const row of rows) {
      const [student, subject, theory, practical, assignment] = row.split(',')
      if (!student || !subject) continue

      await uploadMarks({
        student,
        subject,
        marks: {
          theory: Number(theory),
          practical: Number(practical),
          assignment: Number(assignment)
        },
        examType: 'Final',
        academicYear: '2024-2025'
      })
    }

    fetchMarks()
  }

  
  return (
    <DashboardLayout>
      <Typography variant="h5">Marks Management</Typography>

      <Paper sx={{ p: 2, my: 3 }}>
        <Typography variant="h6">Upload Marks</Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>

            <Grid item xs={12} md={4}>
              <TextField
                select
                label="Student"
                name="studentId"
                value={form.studentId}
                onChange={handleChange}
                fullWidth
                required
              >
                {students.map(s => (
                  <MenuItem key={s._id} value={s._id}>{s.name}</MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                select
                label="Subject"
                name="subjectId"
                value={form.subjectId}
                onChange={handleChange}
                fullWidth
                disabled={!form.studentId || loadingSubjects}
              >
                {loadingSubjects
                  ? <MenuItem><CircularProgress size={18} /></MenuItem>
                  : subjects.map(sub => (
                    <MenuItem key={sub._id} value={sub._id}>
                      {sub.subjectName}
                    </MenuItem>
                  ))}
              </TextField>
            </Grid>

            {['theory', 'practical', 'assignment'].map(f => (
              <Grid item xs={12} md={4} key={f}>
                <TextField
                  label={`${f} Marks`}
                  name={f}
                  value={form[f]}
                  onChange={handleChange}
                  fullWidth
                  required
                />
              </Grid>
            ))}

            <Grid item xs={12}>
              <Button type="submit" variant="contained" disabled={loadingUpload}>
                {loadingUpload ? <CircularProgress size={22} /> : 'Upload Marks'}
              </Button>

              <Button component="label" sx={{ ml: 2 }}>
                Upload CSV
                <input hidden type="file" accept=".csv" onChange={handleCSVUpload} />
              </Button>
            </Grid>

          </Grid>
        </Box>
      </Paper>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Student</TableCell>
              <TableCell>Subject</TableCell>
              <TableCell>Total</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {marksList.map(m => (
              <TableRow key={m._id}>
                <TableCell>{m.student?.name}</TableCell>
                <TableCell>{m.subject?.subjectName}</TableCell>
                <TableCell>{m.totalMarks}</TableCell>
                <TableCell align="right">
                  <Button onClick={() => openEdit(m)}>Edit</Button>
                  <Button color="error" onClick={() => handleDelete(m._id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Dialog open={editOpen} onClose={() => setState(p => ({ ...p, editOpen: false }))}>
        <DialogTitle>Edit Marks</DialogTitle>
        <DialogContent>
          {editData && ['theory', 'practical', 'assignment'].map(f => (
            <TextField
              key={f}
              label={f}
              fullWidth
              margin="dense"
              value={editData.marks[f]}
              onChange={e =>
                setState(p => ({
                  ...p,
                  editData: {
                    ...p.editData,
                    marks: { ...p.editData.marks, [f]: Number(e.target.value) }
                  }
                }))
              }
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setState(p => ({ ...p, editOpen: false }))}>Cancel</Button>
          <Button variant="contained" onClick={handleEditSave}>Save</Button>
        </DialogActions>
      </Dialog>

    </DashboardLayout>
  )
}
export default MarksManagement