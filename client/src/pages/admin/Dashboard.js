import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const AdminDashboard = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="body1">
          Admin dashboard coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminDashboard;
