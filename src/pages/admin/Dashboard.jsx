import { Grid, Typography, Box } from '@mui/material'
import { useEffect, useState } from 'react'

import StatCard from '../../components/layout/StatCard'
import DashboardLayout from '../../components/layout/DashboardLayout'

import PeopleIcon from '@mui/icons-material/People'
import PendingActionsIcon from '@mui/icons-material/PendingActions'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import {
  getAllStudents,
  getPendingStudents
} from '../../api/admin.api'

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    pending: 0
  })

  useEffect(() => {
    const fetchStats = async () => {
      const allRes = await getAllStudents()
      const pendingRes = await getPendingStudents()

      setStats({
        totalStudents: allRes.data.length,
        pending: pendingRes.data.length
      })
    }

    fetchStats()
  }, [])

  return (
    <DashboardLayout>
      <Box mb={3}>
        <Typography variant="h5" fontWeight="bold">
          Admin Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Overview of student management system
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Total Students"
            value={stats.totalStudents}
            icon={<PeopleIcon />}
            color="#1976d2"
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <StatCard
            title="Pending Approvals"
            value={stats.pending}
            icon={<PendingActionsIcon />}
            color="#ed6c02"
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <StatCard
            title="Total Subjects"
            value="—"
            icon={<MenuBookIcon />}
            color="#2e7d32"
          />
        </Grid>
      </Grid>
    </DashboardLayout>
  )
}

export default Dashboard
