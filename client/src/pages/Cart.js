import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Cart = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Shopping Cart
        </Typography>
        <Typography variant="body1">
          Cart page coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default Cart;
