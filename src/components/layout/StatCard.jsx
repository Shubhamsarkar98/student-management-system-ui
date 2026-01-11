import { Card, CardContent, Typography, Box } from '@mui/material'

function StatCard({ title, value, icon, color = '#1976d2' }) {
  return (
    <Card
      sx={{
        height: 120,
        borderRadius: 2,
        boxShadow: 2
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>

            <Typography variant="h4" fontWeight="bold">
              {value}
            </Typography>
          </Box>

          <Box
            sx={{
              backgroundColor: color,
              color: '#fff',
              width: 48,
              height: 48,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export default StatCard
