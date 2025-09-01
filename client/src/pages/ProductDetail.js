import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const ProductDetail = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Product Detail
        </Typography>
        <Typography variant="body1">
          Product detail page coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default ProductDetail;
