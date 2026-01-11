import { MenuItem, Box, Typography, Link } from '@mui/material'
import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

import AuthLayout from '../../components/common/AuthLayout'
import PageHeader from '../../components/common/PageHeader'
import FormInput from '../../components/common/FormInput'
import PrimaryButton from '../../components/common/PrimaryButton'

import { loginApi } from '../../api/auth.api'

function Login() {
  const [role, setRole] = useState('student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const payload = {
        email,
        password
      }
      const res = await loginApi(payload)
      const { token, role } = res.data

      localStorage.setItem('token', token)

      login({ role })

      navigate(role === 'admin' ? '/admin' : '/student')
    } catch (err) {
      alert(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <AuthLayout>
      <PageHeader
        title="Student Marks Management System"
        subtitle="Login to continue"
      />

      <form onSubmit={handleSubmit}>
        <FormInput
          select
          label="Login As"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <MenuItem value="student">Student</MenuItem>
          <MenuItem value="admin">Admin</MenuItem>
        </FormInput>

        <FormInput
          label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <FormInput
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <PrimaryButton type="submit">
          Login
        </PrimaryButton>
      </form>

      {role === 'student' && (
        <Box textAlign="center" mt={2}>
          <Typography variant="body2">
            New student?{' '}
            <Link
              component="button"
              underline="hover"
              onClick={() => navigate('/register')}
            >
              Register here
            </Link>
          </Typography>
        </Box>
      )}
    </AuthLayout>
  )
}

export default Login
