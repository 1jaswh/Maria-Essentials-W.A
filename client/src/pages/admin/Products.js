import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const AdminProducts = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Admin Products
        </Typography>
        <Typography variant="body1">
          Admin products management coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminProducts;
