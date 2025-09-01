import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Checkout = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Checkout
        </Typography>
        <Typography variant="body1">
          Checkout page coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default Checkout;
