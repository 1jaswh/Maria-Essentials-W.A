import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Profile = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Profile
        </Typography>
        <Typography variant="body1">
          Profile page coming soon...
        </Typography>
      </Box>
    </Container>
  );
};

export default Profile;
