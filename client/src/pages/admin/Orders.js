import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const AdminOrders = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Admin Orders
        </Typography>
        <Typography variant="body1">
          Admin orders management coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminOrders;
