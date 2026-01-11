import { Typography, Box } from '@mui/material';

export default function PageHeader({ title, subtitle }) {
  return (
    <Box mb={3} textAlign="center">
      <Typography variant="h5">{title}</Typography>
      {subtitle && (
        <Typography variant="body2" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
