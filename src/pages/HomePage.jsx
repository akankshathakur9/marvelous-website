import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Paper,
  Stack,
  Card,
  CardContent,
  CardMedia,
  Avatar,
  IconButton,
  Fade,
  Zoom,
  Grow,
  Badge,
  Chip,
  Divider,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  ArrowForward,
  ArrowDownward,
  Hotel,
  Apartment,
  Build,
  Star,
  People,
  Verified,
  ChevronRight,
  LocationOn,
  Bed,
  Bathtub,
  SquareFoot,
  Favorite,
  FavoriteBorder,
  Instagram,
  Facebook,
  Twitter,
  LinkedIn,
  Phone,
  Email,
  AccessTime,
  Security,
} from '@mui/icons-material';
import { keyframes } from '@emotion/react';

// ALL ANIMATIONS DEFINED HERE
const slideInLeftBounce = keyframes`
  0% { opacity: 0; transform: translateX(-200px); }
  60% { opacity: 1; transform: translateX(20px); }
  80% { transform: translateX(-10px); }
  100% { opacity: 1; transform: translateX(0); }
`;

const slideInRightBounce = keyframes`
  0% { opacity: 0; transform: translateX(200px); }
  60% { opacity: 1; transform: translateX(-20px); }
  80% { transform: translateX(10px); }
  100% { opacity: 1; transform: translateX(0); }
`;

const slideInUpBounce = keyframes`
  0% { opacity: 0; transform: translateY(200px); }
  60% { opacity: 1; transform: translateY(-20px); }
  80% { transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const popIn = keyframes`
  0% { opacity: 0; transform: scale(0.3); }
  50% { opacity: 1; transform: scale(1.1); }
  70% { transform: scale(0.95); }
  100% { opacity: 1; transform: scale(1); }
`;

const spinIn = keyframes`
  0% { opacity: 0; transform: rotate(-180deg) scale(0.3); }
  100% { opacity: 1; transform: rotate(0) scale(1); }
`;

const flipIn = keyframes`
  0% { opacity: 0; transform: perspective(400px) rotateY(90deg); }
  100% { opacity: 1; transform: perspective(400px) rotateY(0); }
`;

const wobble = keyframes`
  0%, 100% { transform: translateX(0); }
  15% { transform: translateX(-15px) rotate(-5deg); }
  30% { transform: translateX(10px) rotate(3deg); }
  45% { transform: translateX(-8px) rotate(-3deg); }
  60% { transform: translateX(6px) rotate(2deg); }
  75% { transform: translateX(-4px) rotate(-1deg); }
`;

const heartbeat = keyframes`
  0% { transform: scale(1); }
  30% { transform: scale(1.2); }
  50% { transform: scale(1.1); }
  70% { transform: scale(1.2); }
  100% { transform: scale(1); }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-8px); }
  20%, 40%, 60%, 80% { transform: translateX(8px); }
`;

const swing = keyframes`
  20% { transform: rotate(12deg); }
  40% { transform: rotate(-8deg); }
  60% { transform: rotate(4deg); }
  80% { transform: rotate(-2deg); }
  100% { transform: rotate(0); }
`;

const tada = keyframes`
  0% { transform: scale(1); }
  10%, 20% { transform: scale(0.9) rotate(-3deg); }
  30%, 50%, 70%, 90% { transform: scale(1.2) rotate(3deg); }
  40%, 60%, 80% { transform: scale(1.2) rotate(-3deg); }
  100% { transform: scale(1) rotate(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.15); }
  100% { transform: scale(1); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
`;

const glow = keyframes`
  0% { box-shadow: 0 0 5px #d49b7b; }
  50% { box-shadow: 0 0 40px #d49b7b, 0 0 80px #9b4d3c; }
  100% { box-shadow: 0 0 5px #d49b7b; }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-25px); }
`;

const scaleIn = keyframes`
  0% { opacity: 0; transform: scale(0.8); }
  100% { opacity: 1; transform: scale(1); }
`;

const fadeIn = keyframes`
  0% { opacity: 0; }
  100% { opacity: 1; }
`;

// Data
const featuredProperties = [
  {
    id: 1,
    title: 'Luxury Corporate Suite',
    type: 'Corporate',
    location: 'Mumbai',
    price: '$450',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=600&h=400&q=80',
    rating: 4.9,
    reviews: 124,
    beds: 2,
    baths: 2,
    sqft: 1200,
    featured: true,
  },
  {
    id: 2,
    title: 'Modern 3BR Apartment',
    type: 'Sale',
    location: 'Pune',
    price: '$650,000',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&h=400&q=80',
    rating: 4.8,
    reviews: 89,
    beds: 3,
    baths: 2,
    sqft: 1800,
    featured: true,
  },
  {
    id: 3,
    title: 'Executive Guest House',
    type: 'Rent',
    location: 'Mumbai',
    price: '$320',
    image: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=600&h=400&q=80',
    rating: 4.7,
    reviews: 56,
    beds: 2,
    baths: 1,
    sqft: 900,
    featured: false,
  },
  {
    id: 4,
    title: 'Luxury Villa with Pool',
    type: 'Sale',
    location: 'Pune',
    price: '$1,200,000',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&h=400&q=80',
    rating: 5.0,
    reviews: 34,
    beds: 5,
    baths: 4,
    sqft: 3500,
    featured: true,
  },
];

const services = [
  { 
    icon: <Hotel sx={{ fontSize: 40 }} />, 
    title: 'Hospitality', 
    description: 'Guest houses & corporate stays', 
    path: '/hospitality',
    color: '#9b4d3c',
    delay: 0,
  },
  { 
    icon: <Apartment sx={{ fontSize: 40 }} />, 
    title: 'Real Estate', 
    description: 'Buy, sell & rent properties', 
    path: '/real-estate',
    color: '#d49b7b',
    delay: 200,
  },
  { 
    icon: <Build sx={{ fontSize: 40 }} />, 
    title: 'Services', 
    description: 'Property upkeep & repairs', 
    path: '/services',
    color: '#9b4d3c',
    delay: 400,
  },
];

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Property Owner',
    comment: 'Marvelous transformed my property into a lucrative investment. Their team is professional, responsive, and truly cares about their clients.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108777-296d5a4e83b8?auto=format&fit=crop&w=100&h=100&q=80',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Corporate Guest',
    comment: 'The corporate suite was perfect for my extended stay. Impeccable service, beautiful furnishings, and attention to every detail.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Real Estate Investor',
    comment: 'Found my dream investment property through Marvelous. Their expertise in the market and negotiation skills are unmatched.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80',
  },
];

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredService, setHoveredService] = useState(null);
  const [hoveredStat, setHoveredStat] = useState(null);
  const [pageLoaded, setPageLoaded] = useState(false);

  useEffect(() => {
    setPageLoaded(true);
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleFavorite = (propertyId) => {
    if (favorites.includes(propertyId)) {
      setFavorites(favorites.filter(id => id !== propertyId));
    } else {
      setFavorites([...favorites, propertyId]);
    }
  };

  return (
    <Box sx={{ 
      bgcolor: '#faf7f2',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* SECTION 1: HERO - Dramatic Entrance */}
      <Box
        sx={{
          position: 'relative',
          height: { xs: '100vh', md: '100vh' },
          minHeight: { xs: 600, md: 700 },
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
          overflow: 'hidden',
          clipPath: 'polygon(0 0, 100% 0, 100% 95%, 0 100%)',
          mb: 4,
        }}
      >
        {/* Background Image with Zoom */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.4,
            backgroundImage: 'url("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&h=1080&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            animation: `${scaleIn} 20s ease-in-out infinite alternate`,
          }}
        />

        <Container
          maxWidth="xl"
          sx={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            zIndex: 3,
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Box sx={{ 
                animation: pageLoaded ? `${slideInLeftBounce} 1.2s ease-out` : 'none',
              }}>
                <Chip
                  label="✦ EST. 2011 ✦"
                  sx={{
                    bgcolor: 'rgba(212,155,123,0.15)',
                    color: '#d49b7b',
                    backdropFilter: 'blur(10px)',
                    mb: 3,
                    fontWeight: 600,
                    letterSpacing: 3,
                    fontSize: '0.9rem',
                    border: '1px solid rgba(212,155,123,0.3)',
                    animation: `${pulse} 2s ease-in-out infinite`,
                    '&:hover': {
                      animation: `${wobble} 0.8s ease-in-out`,
                      bgcolor: 'rgba(212,155,123,0.25)',
                    },
                  }}
                />
                
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '3rem', md: '6rem' },
                    fontWeight: 900,
                    color: 'white',
                    mb: 2,
                    lineHeight: 1,
                    textShadow: '3px 3px 6px rgba(0,0,0,0.5)',
                    letterSpacing: '-0.02em',
                    animation: `${popIn} 1s ease-out 0.2s both`,
                    '&:hover': {
                      animation: `${tada} 0.8s ease-in-out`,
                    },
                  }}
                >
                  MARVELLOUS
                </Typography>

                <Typography
                  variant="h3"
                  sx={{
                    fontSize: { xs: '1.8rem', md: '3rem' },
                    fontWeight: 400,
                    color: '#d49b7b',
                    mb: 2,
                    animation: `${slideInUpBounce} 1s ease-out 0.4s both`,
                  }}
                >
                  Luxury Living in Mumbai & Pune
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: '1.2rem',
                    color: 'rgba(255,255,255,0.8)',
                    mb: 4,
                    maxWidth: 600,
                    animation: `${fadeIn} 1s ease-out 0.6s both`,
                  }}
                >
                  Discover an exclusive collection of premium properties curated for those who appreciate the finest things in life.
                </Typography>
                
                <Button
                  component={Link}
                  to="/contact"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{
                    bgcolor: '#d49b7b',
                    color: '#0a0a0a',
                    py: 2,
                    px: 6,
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    borderRadius: 2,
                    animation: `${pulse} 2s ease-in-out infinite`,
                    '&:hover': {
                      bgcolor: '#e5b8a0',
                      animation: `${shake} 0.5s ease-in-out`,
                      transform: 'scale(1.1)',
                    },
                    transition: 'all 0.3s',
                  }}
                >
                  Contact Us
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  animation: pageLoaded ? `${slideInRightBounce} 1.2s ease-out` : 'none',
                  display: { xs: 'none', md: 'block' },
                }}
              >
                <Paper
                  sx={{
                    p: 4,
                    bgcolor: 'rgba(10,10,10,0.7)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: 4,
                    border: '1px solid rgba(212,155,123,0.2)',
                    animation: `${glow} 3s ease-in-out infinite`,
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'scale(1.1) rotate(1deg)',
                      boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
                    },
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, color: '#d49b7b' }}>
                    Why Choose Us
                  </Typography>
                  <Stack spacing={3}>
                    {[
                      { icon: <Verified />, text: '15+ Years Excellence' },
                      { icon: <People />, text: '1000+ Happy Clients' },
                      { icon: <Apartment />, text: '500+ Luxury Properties' },
                      { icon: <Security />, text: '100% Secure Transactions' },
                    ].map((item, i) => (
                      <Box 
                        key={i} 
                        sx={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: 2,
                          animation: `${slideInLeftBounce} 1s ease-out ${i * 0.2}s both`,
                          transition: 'all 0.3s',
                          '&:hover': {
                            transform: 'translateX(20px) scale(1.1)',
                            '& .MuiAvatar-root': {
                              animation: `${spinIn} 0.6s ease-out`,
                            },
                          },
                        }}
                      >
                        <Avatar sx={{ 
                          bgcolor: '#9b4d3c', 
                          width: 45, 
                          height: 45,
                          transition: 'all 0.3s',
                        }}>
                          {item.icon}
                        </Avatar>
                        <Typography variant="body1" sx={{ fontWeight: 500, color: 'white' }}>
                          {item.text}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>

        {/* Animated Scroll Indicator */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 30,
            left: '50%',
            transform: 'translateX(-50%)',
            color: '#d49b7b',
            textAlign: 'center',
            animation: `${bounce} 2s ease-in-out infinite`,
            zIndex: 3,
            cursor: 'pointer',
            '&:hover': {
              '& .MuiSvgIcon-root': {
                animation: `${heartbeat} 1s ease-in-out infinite`,
              },
            },
          }}
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <Typography variant="caption" sx={{ display: 'block', mb: 1, opacity: 0.8, letterSpacing: 2 }}>
            EXPLORE
          </Typography>
          <ArrowDownward sx={{ fontSize: 20 }} />
        </Box>
      </Box>

      {/* SECTION 2: SERVICES - Card Animations */}
      <Box sx={{ py: 8, position: 'relative', bgcolor: '#ffffff' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="overline"
              sx={{ 
                color: '#9b4d3c', 
                fontSize: '1rem', 
                letterSpacing: 8, 
                fontWeight: 700,
                display: 'inline-block',
                borderBottom: '2px solid #9b4d3c',
                pb: 1,
                animation: pageLoaded ? `${slideInUpBounce} 0.8s ease-out` : 'none',
              }}
            >
              WHAT WE DO
            </Typography>
            <Typography 
              variant="h2" 
              sx={{ 
                fontWeight: 700, 
                color: '#333',
                mt: 2,
                animation: pageLoaded ? `${slideInUpBounce} 0.8s ease-out 0.1s both` : 'none',
              }}
            >
              Our Services
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {services.map((service, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Box
                  sx={{
                    animation: pageLoaded ? `${flipIn} 1s ease-out ${index * 0.2}s both` : 'none',
                  }}
                >
                  <Card
                    onMouseEnter={() => setHoveredService(index)}
                    onMouseLeave={() => setHoveredService(null)}
                    sx={{
                      height: '100%',
                      p: 4,
                      textAlign: 'center',
                      borderRadius: 4,
                      border: '1px solid rgba(155,77,60,0.1)',
                      transition: 'all 0.5s',
                      transform: hoveredService === index ? 'scale(1.15) rotate(2deg)' : 'scale(1)',
                      boxShadow: hoveredService === index ? '0 40px 80px rgba(155,77,60,0.3)' : '0 10px 30px rgba(0,0,0,0.05)',
                      cursor: 'pointer',
                      '&:hover': {
                        '& .MuiAvatar-root': {
                          animation: `${swing} 0.8s ease-in-out`,
                        },
                      },
                    }}
                    component={Link}
                    to={service.path}
                  >
                    <Avatar
                      sx={{
                        bgcolor: service.color,
                        width: 100,
                        height: 100,
                        mx: 'auto',
                        mb: 3,
                        transition: 'all 0.3s',
                      }}
                    >
                      {service.icon}
                    </Avatar>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: '#333' }}>
                      {service.title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#666', mb: 3, lineHeight: 1.8 }}>
                      {service.description}
                    </Typography>
                    <Button
                      variant="outlined"
                      endIcon={<ArrowForward />}
                      sx={{
                        borderColor: '#9b4d3c',
                        color: '#9b4d3c',
                        borderRadius: 3,
                        px: 3,
                        transition: 'all 0.3s',
                        '&:hover': {
                          borderColor: '#9b4d3c',
                          background: 'rgba(155,77,60,0.1)',
                          animation: `${wobble} 0.6s ease-in-out`,
                        },
                      }}
                    >
                      Learn More
                    </Button>
                  </Card>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* SECTION 3: FEATURED PROPERTIES - Dynamic Cards */}
      <Box sx={{ py: 8, bgcolor: '#f0eae4', position: 'relative' }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6 }}>
            <Box>
              <Typography 
                variant="overline" 
                sx={{ 
                  color: '#9b4d3c', 
                  fontSize: '1rem', 
                  letterSpacing: 6,
                  fontWeight: 600,
                  display: 'block',
                  animation: pageLoaded ? `${slideInLeftBounce} 0.8s ease-out` : 'none',
                }}
              >
                EXCLUSIVE COLLECTION
              </Typography>
              <Typography 
                variant="h2" 
                sx={{ 
                  fontWeight: 800, 
                  color: '#333',
                  letterSpacing: '-0.02em',
                  animation: pageLoaded ? `${slideInLeftBounce} 0.8s ease-out 0.1s both` : 'none',
                }}
              >
                Featured Properties
              </Typography>
            </Box>
            <Button
              component={Link}
              to="/real-estate"
              endIcon={<ChevronRight />}
              sx={{ 
                color: '#9b4d3c', 
                fontSize: '1.1rem',
                fontWeight: 600,
                animation: `${pulse} 2s ease-in-out infinite`,
                '&:hover': {
                  animation: `${shake} 0.5s ease-in-out`,
                },
              }}
            >
              View All
            </Button>
          </Box>

          <Grid container spacing={4}>
            {featuredProperties.map((property, index) => (
              <Grid item xs={12} sm={6} md={3} key={property.id}>
                <Box
                  sx={{
                    animation: pageLoaded ? `${popIn} 0.8s ease-out ${index * 0.15}s both` : 'none',
                  }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: 4,
                      overflow: 'hidden',
                      transition: 'all 0.5s',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                      position: 'relative',
                      animation: property.featured ? `${glow} 3s ease-in-out infinite` : 'none',
                      '&:hover': {
                        transform: 'scale(1.1) translateY(-15px)',
                        boxShadow: '0 50px 100px rgba(155,77,60,0.4)',
                        '& .property-image': {
                          transform: 'scale(1.2) rotate(2deg)',
                        },
                        '& .MuiChip-root': {
                          animation: `${heartbeat} 1s ease-in-out infinite`,
                        },
                      },
                    }}
                    onMouseEnter={() => setHoveredCard(property.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                      <CardMedia
                        component="img"
                        height="240"
                        image={property.image}
                        alt={property.title}
                        className="property-image"
                        sx={{
                          transition: 'transform 0.8s',
                        }}
                      />
                      {property.featured && (
                        <Chip
                          label="FEATURED"
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 15,
                            left: 15,
                            background: 'linear-gradient(135deg, #9b4d3c, #d49b7b)',
                            color: 'white',
                            fontWeight: 700,
                            zIndex: 2,
                            animation: `${pulse} 2s ease-in-out infinite`,
                          }}
                        />
                      )}
                      <IconButton
                        sx={{
                          position: 'absolute',
                          top: 15,
                          right: 15,
                          bgcolor: 'white',
                          transition: 'all 0.3s',
                          zIndex: 2,
                          '&:hover': {
                            bgcolor: '#f0f0f0',
                            animation: `${heartbeat} 0.8s ease-in-out`,
                            transform: 'scale(1.3)',
                          },
                        }}
                        onClick={() => toggleFavorite(property.id)}
                      >
                        {favorites.includes(property.id) ? (
                          <Favorite sx={{ color: '#9b4d3c' }} />
                        ) : (
                          <FavoriteBorder />
                        )}
                      </IconButton>
                    </Box>

                    <CardContent sx={{ p: 3 }}>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 700, 
                          mb: 1, 
                          color: '#333',
                          transition: 'all 0.3s',
                          '&:hover': {
                            color: '#9b4d3c',
                            transform: 'translateX(10px)',
                            animation: `${wobble} 0.6s ease-in-out`,
                          },
                        }}
                      >
                        {property.title}
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <LocationOn sx={{ fontSize: 16, color: '#9b4d3c', mr: 0.5 }} />
                        <Typography variant="body2" color="text.secondary">
                          {property.location}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Star sx={{ fontSize: 16, color: '#d49b7b', mr: 0.5 }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, mr: 1 }}>
                          {property.rating}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          ({property.reviews})
                        </Typography>
                      </Box>

                      <Grid container spacing={1} sx={{ mb: 2 }}>
                        {[
                          { icon: <Bed sx={{ fontSize: 16 }} />, value: property.beds },
                          { icon: <Bathtub sx={{ fontSize: 16 }} />, value: property.baths },
                          { icon: <SquareFoot sx={{ fontSize: 16 }} />, value: property.sqft },
                        ].map((item, i) => (
                          <Grid item xs={4} key={i}>
                            <Box 
                              sx={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: 0.5,
                                transition: 'all 0.3s',
                                '&:hover': {
                                  transform: 'translateY(-8px)',
                                  color: '#9b4d3c',
                                },
                              }}
                            >
                              <Box sx={{ color: '#9b4d3c' }}>{item.icon}</Box>
                              <Typography variant="body2">{item.value}</Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>

                      <Typography 
                        variant="h6" 
                        sx={{ 
                          color: '#9b4d3c', 
                          fontWeight: 700, 
                          mb: 2,
                          animation: property.featured ? `${pulse} 3s ease-in-out infinite` : 'none',
                        }}
                      >
                        {property.price}
                      </Typography>

                      <Button
                        fullWidth
                        variant="contained"
                        component={Link}
                        to={`/property/${property.id}`}
                        sx={{
                          background: 'linear-gradient(135deg, #9b4d3c, #d49b7b)',
                          color: 'white',
                          py: 1.2,
                          borderRadius: 2,
                          fontWeight: 600,
                          transition: 'all 0.3s',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #7a3b2e, #b37a5c)',
                            animation: `${wobble} 0.6s ease-in-out`,
                            transform: 'scale(1.05)',
                          },
                        }}
                      >
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* SECTION 4: STATS - Animated Numbers */}
      <Box sx={{ py: 8, bgcolor: '#9b4d3c', position: 'relative', overflow: 'hidden' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="overline"
              sx={{ 
                color: 'white', 
                fontSize: '1.2rem', 
                letterSpacing: 8, 
                fontWeight: 700,
                opacity: 0.9,
                animation: pageLoaded ? `${slideInUpBounce} 0.8s ease-out` : 'none',
              }}
            >
              OUR IMPACT
            </Typography>
            <Typography 
              variant="h2" 
              sx={{ 
                fontWeight: 800, 
                color: 'white',
                fontSize: '3rem',
                animation: pageLoaded ? `${slideInUpBounce} 0.8s ease-out 0.1s both` : 'none',
              }}
            >
              By the Numbers
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              { number: '500+', label: 'Luxury Properties', icon: <Apartment sx={{ fontSize: 50 }} /> },
              { number: '1000+', label: 'Happy Clients', icon: <People sx={{ fontSize: 50 }} /> },
              { number: '4.9', label: 'Client Rating', icon: <Star sx={{ fontSize: 50 }} /> },
              { number: '15+', label: 'Years Experience', icon: <AccessTime sx={{ fontSize: 50 }} /> },
            ].map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Box 
                  onMouseEnter={() => setHoveredStat(index)}
                  onMouseLeave={() => setHoveredStat(null)}
                  sx={{ 
                    textAlign: 'center',
                    color: 'white',
                    p: 3,
                    borderRadius: 4,
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    transition: 'all 0.4s',
                    animation: pageLoaded ? `${popIn} 0.8s ease-out ${index * 0.15}s both` : 'none',
                    transform: hoveredStat === index ? 'scale(1.2) rotate(2deg)' : 'scale(1)',
                    '&:hover .MuiSvgIcon-root': {
                      animation: `${spinIn} 0.8s ease-out`,
                    },
                  }}
                >
                  <Box sx={{ color: 'white', mb: 2 }}>{stat.icon}</Box>
                  <Typography variant="h2" sx={{ fontWeight: 800, fontSize: '3rem', lineHeight: 1 }}>
                    {stat.number}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 500, opacity: 0.9 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* SECTION 5: TESTIMONIALS - Rotating Cards */}
      <Box sx={{ bgcolor: '#faf7f2', py: 6, position: 'relative', overflow: 'hidden' }}>
        <Container maxWidth="md">
          <Typography 
            variant="h3" 
            align="center" 
            sx={{ 
              fontWeight: 700, 
              color: '#9b4d3c', 
              mb: 4,
              fontSize: { xs: '2rem', md: '2.5rem' },
              position: 'relative',
              display: 'inline-block',
              width: '100%',
              animation: pageLoaded ? `${slideInUpBounce} 0.8s ease-out` : 'none',
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: -10,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 80,
                height: 3,
                background: 'linear-gradient(90deg, #9b4d3c, #d49b7b)',
                borderRadius: 2,
              }
            }}
          >
            What Our Clients Say
          </Typography>

          <Fade key={currentTestimonial} in={true} timeout={800}>
            <Paper 
              sx={{ 
                p: 4, 
                textAlign: 'center', 
                borderRadius: 4,
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.5s',
                boxShadow: '0 10px 30px rgba(155,77,60,0.1)',
                border: '1px solid rgba(155,77,60,0.1)',
                animation: `${popIn} 0.8s ease-out`,
                '&:hover': {
                  transform: 'scale(1.05) translateY(-10px)',
                  boxShadow: '0 40px 80px rgba(155,77,60,0.2)',
                },
              }}
            >
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={4}>
                  <Avatar
                    src={testimonials[currentTestimonial].image}
                    sx={{ 
                      width: 120, 
                      height: 120, 
                      mx: 'auto',
                      border: '4px solid',
                      borderColor: '#9b4d3c',
                      transition: 'all 0.3s',
                      animation: `${pulse} 3s ease-in-out infinite`,
                      '&:hover': {
                        transform: 'scale(1.2) rotate(360deg)',
                        borderColor: '#d49b7b',
                        transition: 'all 0.8s',
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={8}>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      mb: 2, 
                      fontStyle: 'italic', 
                      color: '#555',
                      lineHeight: 1.8,
                      fontSize: '1.1rem',
                      animation: `${fadeIn} 0.8s ease-out`,
                    }}
                  >
                    "{testimonials[currentTestimonial].comment}"
                  </Typography>
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      fontWeight: 700, 
                      color: '#9b4d3c',
                      mb: 0.5,
                      animation: `${slideInLeftBounce} 0.8s ease-out`,
                      '&:hover': {
                        animation: `${wobble} 0.6s ease-in-out`,
                      },
                    }}
                  >
                    {testimonials[currentTestimonial].name}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: '#d49b7b', 
                      mb: 1,
                    }}
                  >
                    {testimonials[currentTestimonial].role}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        sx={{ 
                          color: '#d49b7b',
                          fontSize: 20,
                          animation: `${heartbeat} 2s ease-in-out infinite`,
                          animationDelay: `${i * 0.1}s`,
                          '&:hover': {
                            transform: 'scale(1.5)',
                          },
                        }} 
                      />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Fade>

          {/* Navigation Dots */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, gap: 1.5 }}>
            {testimonials.map((_, index) => (
              <Box
                key={index}
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: index === currentTestimonial ? '#9b4d3c' : 'rgba(155,77,60,0.2)',
                  cursor: 'pointer',
                  transition: 'all 0.4s',
                  transform: index === currentTestimonial ? 'scale(1.8)' : 'scale(1)',
                  animation: index === currentTestimonial ? `${heartbeat} 1.5s ease-in-out infinite` : 'none',
                  '&:hover': {
                    transform: 'scale(1.5)',
                    bgcolor: 'rgba(155,77,60,0.4)',
                  },
                }}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;