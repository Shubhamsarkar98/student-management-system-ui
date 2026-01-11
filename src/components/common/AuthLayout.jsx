import { Container, Paper, Box } from '@mui/material';

export default function AuthLayout({ children }) {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Paper elevation={4} sx={{ p: 4, width: '100%' }}>
          {children}
        </Paper>
      </Box>
    </Container>
  );
}
