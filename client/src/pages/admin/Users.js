import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const AdminUsers = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Admin Users
        </Typography>
        <Typography variant="body1">
          Admin users management coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminUsers;
