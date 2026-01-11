import { TextField } from '@mui/material';

export default function FormInput({ label, ...props }) {
  return (
    <TextField
      label={label}
      fullWidth
      margin="normal"
      {...props}
    />
  );
}
