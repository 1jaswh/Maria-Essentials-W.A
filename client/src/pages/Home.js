import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  useTheme
} from '@mui/material';
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const Home = () => {
  const theme = useTheme();

  const featuredProducts = [
    {
      _id: '1',
      name: 'Silk Satin Nightgown',
      price: 89.99,
      image: 'https://via.placeholder.com/400x500/8B5A96/FFFFFF?text=Silk+Nightgown'
    },
    {
      _id: '2',
      name: 'Cotton Blend Pajama Set',
      price: 64.99,
      image: 'https://via.placeholder.com/400x500/F8BBD9/FFFFFF?text=Pajama+Set'
    },
    {
      _id: '3',
      name: 'Lace Trim Underwear Set',
      price: 34.99,
      image: 'https://via.placeholder.com/400x500/B08FB8/FFFFFF?text=Lace+Underwear'
    },
    {
      _id: '4',
      name: 'Velvet Loungewear Robe',
      price: 129.99,
      image: 'https://via.placeholder.com/400x500/F48FB1/FFFFFF?text=Velvet+Robe'
    }
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
          color: 'white',
          py: { xs: 8, md: 12 }
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
                Elegant Comfort for Every Moment
              </Typography>
              <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                Discover our collection of premium bedwear, underwear, and sleepwear.
              </Typography>
              <Button
                variant="contained"
                size="large"
                component={Link}
                to="/shop"
                sx={{ bgcolor: 'white', color: 'primary.main' }}
              >
                Shop Now
                <ArrowForwardIcon sx={{ ml: 1 }} />
              </Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="https://via.placeholder.com/600x700/FFFFFF/8B5A96?text=Hero+Image"
                alt="Maria Essentials Collection"
                sx={{ width: '100%', height: 'auto', borderRadius: 2 }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Featured Products */}
      <Box sx={{ py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" align="center" gutterBottom sx={{ mb: 6 }}>
            Featured Products
          </Typography>
          <Grid container spacing={4}>
            {featuredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product._id}>
                <Card sx={{ height: '100%' }}>
                  <CardMedia
                    component="img"
                    height="300"
                    image={product.image}
                    alt={product.name}
                  />
                  <CardContent>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {product.name}
                    </Typography>
                    <Typography variant="h6" color="primary" sx={{ fontWeight: 600 }}>
                      ${product.price}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
