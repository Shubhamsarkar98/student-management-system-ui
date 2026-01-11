import { MenuItem, Alert, Box, Button, Typography } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import AuthLayout from '../../components/common/AuthLayout'
import PageHeader from '../../components/common/PageHeader'
import FormInput from '../../components/common/FormInput'
import PrimaryButton from '../../components/common/PrimaryButton'
import ForgotPassword from '../../components/common/ForgotPassword'

import { registerApi } from '../../api/auth.api'

function Register() {
  const [success, setSuccess] = useState(false)
  const [openForgot, setOpenForgot] = useState(false)
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    rollNumber: '',
    department: '',
    semester: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (form.password !== form.confirmPassword) {
      alert('Passwords do not match')
      return
    }

    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        rollNumber: form.rollNumber,
        department: form.department,
        semester: form.semester
      }

      await registerApi(payload)
      setSuccess(true)
      setTimeout(() => {
        navigate('/')
      }, 2000)

    } catch (err) {
      alert(err?.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <>
      <AuthLayout>
        <PageHeader
          title="Student Registration"
          subtitle="Admin approval is required after registration"
        />

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Registration successful. Redirecting to login...
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <FormInput label="Name" name="name" value={form.name} onChange={handleChange} required />
          <FormInput label="Email" type="email" name="email" value={form.email} onChange={handleChange} required />
          <FormInput label="Password" type="password" name="password" value={form.password} onChange={handleChange} required />
          <FormInput label="Confirm Password" type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required />
          <FormInput label="Roll Number" name="rollNumber" value={form.rollNumber} onChange={handleChange} required />

          <FormInput
            select
            label="Department"
            name="department"
            value={form.department}
            onChange={handleChange}
            required
          >
            <MenuItem value="CSE">Computer Science</MenuItem>
            <MenuItem value="ECE">Electronics</MenuItem>
            <MenuItem value="ME">Mechanical</MenuItem>
            <MenuItem value="CE">Civil</MenuItem>
          </FormInput>

          <FormInput label="Semester" name="semester" value={form.semester} onChange={handleChange} required />

          <PrimaryButton type="submit">
            Register
          </PrimaryButton>
        </form>

        <Box textAlign="center" mt={2}>
          <Typography variant="body2">
            Forgot your password?{' '}
            <Button
              size="small"
              variant="text"
              onClick={() => setOpenForgot(true)}
            >
              Reset here
            </Button>
          </Typography>
        </Box>
      </AuthLayout>

      <ForgotPassword
        open={openForgot}
        onClose={() => setOpenForgot(false)}
      />
    </>
  )
}

export default Register
