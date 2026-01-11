import { AppBar, Toolbar, Typography, Button } from '@mui/material'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

function Header() {
    const { user, logout } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    return (
        <AppBar
            position="static"
            sx={{
                backgroundColor: '#1976d2',
                boxShadow: 1
            }}
        >
            <Toolbar>
                <Typography sx={{ flexGrow: 1 }}>
                    Admin Panel
                </Typography>

                <Typography sx={{ mr: 2 }}>
                    {user?.role?.toUpperCase()}
                </Typography>

                <Button color="inherit" onClick={handleLogout}>
                    Logout
                </Button>
            </Toolbar>
        </AppBar>
    )
}

export default Header
