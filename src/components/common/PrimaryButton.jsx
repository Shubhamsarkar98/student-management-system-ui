import { Button } from '@mui/material';

export default function PrimaryButton({ children, ...props }) {
  return (
    <Button
      fullWidth
      variant="contained"
      size="large"
      sx={{ mt: 3 }}
      {...props}
    >
      {children}
    </Button>
  );
}
