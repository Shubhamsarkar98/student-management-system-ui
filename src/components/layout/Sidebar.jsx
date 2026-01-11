import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography
} from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import PendingActionsIcon from '@mui/icons-material/PendingActions'
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks'
import AssessmentIcon from '@mui/icons-material/Assessment'
import { useLocation, useNavigate } from 'react-router-dom'

const drawerWidth = 240

function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    {
      text: 'Dashboard',
      icon: <DashboardIcon />,
      path: '/admin'
    },
    {
      text: 'Pending Approvals',
      icon: <PendingActionsIcon />,
      path: '/admin/approvals'
    },
    {
      text: 'Marks Management',
      icon: <LibraryBooksIcon />,
      path: '/admin/marks'
    },
    {
      text: 'Reports',
      icon: <AssessmentIcon />,
      path: '/admin/reports'
    }
  ]

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#f8f9fa',
          borderRight: '1px solid #e0e0e0'
        }
      }}
    >

      <Box
        sx={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1976d2',
          color: '#fff'
        }}
      >
        <Typography fontWeight="bold">
          Admin Panel
        </Typography>
      </Box>

      <List sx={{ mt: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path

          return (
            <ListItemButton
              key={item.text}
              onClick={() => navigate(item.path)}
              sx={{
                mx: 1,
                mb: 0.5,
                borderRadius: 1,
                backgroundColor: isActive ? '#e3f2fd' : 'transparent',
                '&:hover': {
                  backgroundColor: '#e3f2fd'
                }
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActive ? '#1976d2' : '#555'
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: 14,
                  fontWeight: isActive ? 'bold' : 'normal',
                  color: isActive ? '#1976d2' : '#333'
                }}
              />
            </ListItemButton>
          )
        })}
      </List>
    </Drawer>
  )
}

export default Sidebar
