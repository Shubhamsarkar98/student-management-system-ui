import {
  Box,
  Typography,
  Grid,
  MenuItem,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button
} from '@mui/material'
import { useEffect, useState } from 'react'

import DashboardLayout from '../../components/layout/DashboardLayout'
import { getMarksReport } from '../../api/admin.api'

import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

import * as XLSX from 'xlsx'
import { saveAs } from 'file-saver'

 function Reports() {
  const [state, setState] = useState({
    marks: [],
    filtered: [],
    department: '',
    semester: ''
  })

  const { marks, filtered, department, semester } = state

  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = async () => {
    const res = await getMarksReport()
    setState(prev => ({
      ...prev,
      marks: res.data,
      filtered: res.data
    }))
  }

  const applyFilter = (dept, sem) => {
    let data = marks

    if (dept) {
      data = data.filter(m => m.subject?.department === dept)
    }

    if (sem) {
      data = data.filter(m => String(m.subject?.semester) === sem)
    }

    setState(prev => ({
      ...prev,
      filtered: data
    }))
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    const next = {
      ...state,
      [name]: value
    }

    setState(next)

    applyFilter(
      name === 'department' ? value : department,
      name === 'semester' ? value : semester
    )
  }

const exportPDF = () => {
  const doc = new jsPDF()

  doc.text('Student Marks Report', 14, 15)

  const tableData = filtered.map(r => ([
    r.student?.name,
    r.student?.email,
    r.subject?.subjectName,
    r.subject?.department,
    r.subject?.semester,
    r.totalMarks,
    r.grade,
    r.createdAt
      ? new Date(r.createdAt).toLocaleDateString()
      : '-'
  ]))

  autoTable(doc, {
    head: [[
      'Student',
      'Email',
      'Subject',
      'Department',
      'Semester',
      'Total',
      'Grade',
      'Date'
    ]],
    body: tableData,
    startY: 20
  })

  doc.save('marks-report.pdf')
}



  const exportExcel = () => {
    const worksheetData = filtered.map(r => ({
      Student: r.student?.name,
      Email: r.student?.email,
      Subject: r.subject?.subjectName,
      Department: r.subject?.department,
      Semester: r.subject?.semester,
      Total: r.totalMarks,
      Grade: r.grade
    }))

    const worksheet = XLSX.utils.json_to_sheet(worksheetData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report')

    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    })

    const file = new Blob([excelBuffer], {
      type:
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    })

    saveAs(file, 'marks-report.xlsx')
  }

  return (
    <DashboardLayout>
      <Typography variant="h5" gutterBottom>
        Reports
      </Typography>

      {/* FILTERS */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>

          <Grid item xs={12} md={4}>
            <TextField
              select
              label="Department"
              name="department"
              value={department}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Computer Science">Computer Science</MenuItem>
              <MenuItem value="Electronics">Electronics</MenuItem>
              <MenuItem value="Mechanical">Mechanical</MenuItem>
              <MenuItem value="Civil">Civil</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              select
              label="Semester"
              name="semester"
              value={semester}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="">All</MenuItem>
              {[1,2,3,4,5,6,7,8].map(s => (
                <MenuItem key={s} value={String(s)}>
                  Semester {s}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={4} alignSelf="center">
            <Button onClick={exportPDF} sx={{ mr: 1 }} variant="outlined">
              Export PDF
            </Button>
            <Button onClick={exportExcel} variant="outlined">
              Export Excel
            </Button>
          </Grid>

        </Grid>
      </Paper>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Student</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Subject</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Semester</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Grade</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No records found
                </TableCell>
              </TableRow>
            ) : (
              filtered.map(row => (
                <TableRow key={row._id}>
                  <TableCell>{row.student?.name}</TableCell>
                  <TableCell>{row.student?.email}</TableCell>
                  <TableCell>{row.subject?.subjectName}</TableCell>
                  <TableCell>{row.subject?.department}</TableCell>
                  <TableCell>{row.subject?.semester}</TableCell>
                  <TableCell>{row.totalMarks}</TableCell>
                  <TableCell>{row.grade}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>
    </DashboardLayout>
  )
}
export default Reports