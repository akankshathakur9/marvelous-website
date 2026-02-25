import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  IconButton,
  Divider,
  Stack,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Phone,
  Email,
  LocationOn,
  Send,
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: '#0a0a0a', color: 'white', py: 6, mt: 'auto', position: 'relative' }}>
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {/* Brand Column */}
          <Grid item xs={12} md={4}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 2, color: '#d49b7b', letterSpacing: 2 }}>
              MARVELLOUS
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.6, mb: 3, lineHeight: 1.8 }}>
              Luxury real estate and hospitality services, combining property excellence with impeccable guest experiences.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              {[Facebook, Twitter, Instagram, LinkedIn].map((Icon, i) => (
                <IconButton 
                  key={i} 
                  sx={{ 
                    color: '#d49b7b', 
                    '&:hover': { 
                      opacity: 1, 
                      transform: 'scale(1.2)',
                      bgcolor: 'rgba(212,155,123,0.1)',
                    },
                    transition: 'all 0.3s',
                  }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={2}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#d49b7b' }}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              {['Home', 'Real Estate', 'Hospitality', 'Services', 'Contact'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                  style={{ textDecoration: 'none' }}
                >
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: 'white', 
                      opacity: 0.6, 
                      '&:hover': { opacity: 1, color: '#d49b7b', transform: 'translateX(5px)' }, 
                      transition: 'all 0.3s',
                      display: 'inline-block',
                    }}
                  >
                    {item}
                  </Typography>
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Our Services */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#d49b7b' }}>
              Our Services
            </Typography>
            <Stack spacing={1}>
              {['Property Management', 'Guest House Services', 'Maintenance', 'Corporate Housing', 'Real Estate Sales'].map((item) => (
                <Typography 
                  key={item} 
                  variant="body2" 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.6,
                    transition: 'all 0.3s',
                    '&:hover': {
                      opacity: 1,
                      color: '#d49b7b',
                      transform: 'translateX(5px)',
                      cursor: 'default',
                    },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#d49b7b' }}>
              Contact Us
            </Typography>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone sx={{ fontSize: 18, color: '#d49b7b', opacity: 0.8 }} />
                <Typography variant="body2" sx={{ opacity: 0.7, transition: 'all 0.3s', '&:hover': { opacity: 1, color: '#d49b7b' } }}>
                  +91 98765 43210
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email sx={{ fontSize: 18, color: '#d49b7b', opacity: 0.8 }} />
                <Typography variant="body2" sx={{ opacity: 0.7, transition: 'all 0.3s', '&:hover': { opacity: 1, color: '#d49b7b' } }}>
                  info@marvellous.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOn sx={{ fontSize: 18, color: '#d49b7b', opacity: 0.8 }} />
                <Typography variant="body2" sx={{ opacity: 0.7, transition: 'all 0.3s', '&:hover': { opacity: 1, color: '#d49b7b' } }}>
                  Mumbai & Pune, India
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />
        
        {/* Copyright */}
        <Typography variant="body2" align="center" sx={{ opacity: 0.4 }}>
          © {new Date().getFullYear()} Marvellous. All rights reserved. Luxury Real Estate & Hospitality.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;