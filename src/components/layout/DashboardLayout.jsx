import { Box } from '@mui/material'
import Sidebar from './Sidebar'
import Header from './Header'

function DashboardLayout({ children }) {
  return (
    <Box display="flex" minHeight="100vh">
      <Sidebar />
      <Box flex={1}>
        <Header />
        <Box p={3}>{children}</Box>
      </Box>
    </Box>
  )
}

export default DashboardLayout
