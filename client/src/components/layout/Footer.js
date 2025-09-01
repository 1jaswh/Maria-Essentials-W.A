import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
  useTheme
} from '@mui/material';
import {
  Facebook as FacebookIcon,
  Instagram as InstagramIcon,
  Twitter as TwitterIcon,
  Pinterest as PinterestIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
  const theme = useTheme();

  const footerSections = [
    {
      title: 'Shop',
      links: [
        { label: 'Bedwear', path: '/shop?subcategory=bedwear' },
        { label: 'Underwear', path: '/shop?subcategory=underwear' },
        { label: 'Sleepwear', path: '/shop?subcategory=sleepwear' },
        { label: 'Loungewear', path: '/shop?subcategory=loungewear' },
        { label: 'New Arrivals', path: '/shop?sortBy=createdAt&sortOrder=desc' },
        { label: 'Sale', path: '/shop?minPrice=0&maxPrice=50' }
      ]
    },
    {
      title: 'Customer Service',
      links: [
        { label: 'Contact Us', path: '/contact' },
        { label: 'Shipping Info', path: '/shipping' },
        { label: 'Returns & Exchanges', path: '/returns' },
        { label: 'Size Guide', path: '/size-guide' },
        { label: 'Care Instructions', path: '/care' },
        { label: 'FAQ', path: '/faq' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', path: '/about' },
        { label: 'Our Story', path: '/story' },
        { label: 'Sustainability', path: '/sustainability' },
        { label: 'Careers', path: '/careers' },
        { label: 'Press', path: '/press' },
        { label: 'Wholesale', path: '/wholesale' }
      ]
    }
  ];

  const socialLinks = [
    { icon: FacebookIcon, url: 'https://facebook.com', label: 'Facebook' },
    { icon: InstagramIcon, url: 'https://instagram.com', label: 'Instagram' },
    { icon: TwitterIcon, url: 'https://twitter.com', label: 'Twitter' },
    { icon: PinterestIcon, url: 'https://pinterest.com', label: 'Pinterest' }
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'grey.900',
        color: 'white',
        py: 6,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
              Maria Essentials
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: 'grey.300' }}>
              Elegant and comfortable clothing for the modern woman. 
              Specializing in premium bedwear, underwear, and sleepwear 
              that combines style with comfort.
            </Typography>
            
            {/* Contact Info */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <EmailIcon sx={{ mr: 1, fontSize: 20, color: 'primary.main' }} />
                <Typography variant="body2" sx={{ color: 'grey.300' }}>
                  hello@mariaessentials.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <PhoneIcon sx={{ mr: 1, fontSize: 20, color: 'primary.main' }} />
                <Typography variant="body2" sx={{ color: 'grey.300' }}>
                  +1 (555) 123-4567
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <LocationIcon sx={{ mr: 1, fontSize: 20, color: 'primary.main' }} />
                <Typography variant="body2" sx={{ color: 'grey.300' }}>
                  New York, NY 10001
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <Grid item xs={12} sm={6} md={2} key={section.title}>
              <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                {section.title}
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {section.links.map((link) => (
                  <Box component="li" key={link.label} sx={{ mb: 1 }}>
                    <Link
                      component={RouterLink}
                      to={link.path}
                      sx={{
                        color: 'grey.300',
                        textDecoration: 'none',
                        '&:hover': {
                          color: 'primary.main',
                          textDecoration: 'underline'
                        }
                      }}
                    >
                      {link.label}
                    </Link>
                  </Box>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'grey.700' }} />

        {/* Bottom Section */}
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6}>
            <Typography variant="body2" sx={{ color: 'grey.400' }}>
              © {new Date().getFullYear()} Maria Essentials. All rights reserved.
            </Typography>
          </Grid>
          
          <Grid item xs={12} sm={6}>
            <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
              {/* Social Media Links */}
              {socialLinks.map((social) => (
                <IconButton
                  key={social.label}
                  component="a"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: 'grey.400',
                    '&:hover': {
                      color: 'primary.main',
                      transform: 'translateY(-2px)',
                      transition: 'all 0.2s ease-in-out'
                    }
                  }}
                  aria-label={social.label}
                >
                  <social.icon />
                </IconButton>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* Additional Links */}
        <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid', borderColor: 'grey.700' }}>
          <Grid container spacing={2} justifyContent="center">
            <Grid item>
              <Link
                component={RouterLink}
                to="/privacy"
                sx={{
                  color: 'grey.400',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': { color: 'primary.main' }
                }}
              >
                Privacy Policy
              </Link>
            </Grid>
            <Grid item>
              <Link
                component={RouterLink}
                to="/terms"
                sx={{
                  color: 'grey.400',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': { color: 'primary.main' }
                }}
              >
                Terms of Service
              </Link>
            </Grid>
            <Grid item>
              <Link
                component={RouterLink}
                to="/accessibility"
                sx={{
                  color: 'grey.400',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': { color: 'primary.main' }
                }}
              >
                Accessibility
              </Link>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
