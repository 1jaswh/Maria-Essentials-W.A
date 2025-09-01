import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Shop = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Shop
        </Typography>
        <Typography variant="body1">
          Shop page coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default Shop;
