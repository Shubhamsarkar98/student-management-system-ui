import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  TextField,
  Paper
} from '@mui/material'
import { useEffect, useState } from 'react'

import DashboardLayout from '../../components/layout/DashboardLayout'
import {
  getPendingStudents,
  approveStudent
} from '../../api/admin.api'

function StudentApproval() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')

  const fetchStudents = async () => {
    const res = await getPendingStudents()
    setStudents(res.data)
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const handleApprove = async (id) => {
    await approveStudent(id)
    fetchStudents()
  }

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <Typography variant="h5" gutterBottom>
        Pending Student Approvals
      </Typography>

      <Box mb={2}>
        <TextField
          label="Search by name or email"
          size="small"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Box>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Email</b></TableCell>
              <TableCell><b>Role</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell align="right"><b>Action</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredStudents.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No pending students
                </TableCell>
              </TableRow>
            ) : (
              filteredStudents.map((student) => (
                <TableRow key={student._id}>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.email}</TableCell>
                  <TableCell>{student.role}</TableCell>
                  <TableCell>Pending</TableCell>
                  <TableCell align="right">
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handleApprove(student._id)}
                    >
                      Approve
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>
    </DashboardLayout>
  )
}

export default StudentApproval
