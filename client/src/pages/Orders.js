import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Orders = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          My Orders
        </Typography>
        <Typography variant="body1">
          Orders page coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default Orders;
