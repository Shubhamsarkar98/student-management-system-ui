import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography
} from '@mui/material'

export default function ForgotPassword({ open, onClose }) {
  return (

    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"   
    >
      <DialogTitle
        sx={{
          textAlign: 'center',
          fontSize: '1.5rem',
          fontWeight: 600,
          pb: 1
        }}
      >
        Forgot Password
      </DialogTitle>

      <DialogContent
        sx={{
          px: 6,
          pb: 4
        }}
      >
        <Typography
          variant="body1"
          color="text.secondary"
          align="center"
          mb={3}
        >
          Enter your registered email address. <br />
          We will send you a password reset link.
        </Typography>

        <TextField
          label="Email Address"
          type="email"
          fullWidth
          size="large"
          margin="normal"
          autoFocus
        />
      </DialogContent>

      <DialogActions
        sx={{
          justifyContent: 'center',
          gap: 2,
          pb: 4
        }}
      >
        <Button
          variant="outlined"
          size="large"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          size="large"
        >
          Send Reset Link
        </Button>
      </DialogActions>
    </Dialog>

  )
}
