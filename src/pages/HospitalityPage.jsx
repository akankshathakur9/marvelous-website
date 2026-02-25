import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Box,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Rating,
  Stack,
  Paper,
  Divider,
  Fade,
  Grow,
  Zoom,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Hotel,
  RoomService,
  Wifi,
  LocalParking,
  Restaurant,
  CleaningServices,
  Villa,
  Apartment,
  CheckCircle,
  BusinessCenter,
  MeetingRoom,
  Kitchen,
  Coffee,
  Spa,
  ArrowForward,
  Star,
  Verified,
  Waves,
  AcUnit,
  Balcony,
  Weekend,
  Pool,
  FitnessCenter,
  Deck,
  Fireplace,
  Grill,
  Microwave,
  Tv,
  KingBed,
  Countertops,
} from '@mui/icons-material';
import { keyframes } from '@emotion/react';

// New Animations
const fadeInScale = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

const slideUpBounce = keyframes`
  0% {
    opacity: 0;
    transform: translateY(100px);
  }
  60% {
    opacity: 1;
    transform: translateY(-10px);
  }
  80% {
    transform: translateY(5px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`;

const rotateIn = keyframes`
  0% {
    opacity: 0;
    transform: rotate(-180deg) scale(0.3);
  }
  100% {
    opacity: 1;
    transform: rotate(0) scale(1);
  }
`;

const flipIn = keyframes`
  0% {
    opacity: 0;
    transform: perspective(400px) rotateY(90deg);
  }
  100% {
    opacity: 1;
    transform: perspective(400px) rotateY(0);
  }
`;

const wobble = keyframes`
  0%, 100% {
    transform: translateX(0%);
    transform-origin: 50% 50%;
  }
  15% {
    transform: translateX(-10px) rotate(-4deg);
  }
  30% {
    transform: translateX(8px) rotate(4deg);
  }
  45% {
    transform: translateX(-6px) rotate(-2.4deg);
  }
  60% {
    transform: translateX(4px) rotate(1.6deg);
  }
  75% {
    transform: translateX(-2px) rotate(-0.8deg);
  }
`;

const heartbeat = keyframes`
  0% {
    transform: scale(1);
  }
  14% {
    transform: scale(1.1);
  }
  28% {
    transform: scale(1);
  }
  42% {
    transform: scale(1.1);
  }
  70% {
    transform: scale(1);
  }
`;

const glitch = keyframes`
  0% {
    transform: translate(0);
  }
  20% {
    transform: translate(-2px, 2px);
  }
  40% {
    transform: translate(-2px, -2px);
  }
  60% {
    transform: translate(2px, 2px);
  }
  80% {
    transform: translate(2px, -2px);
  }
  100% {
    transform: translate(0);
  }
`;

const float = keyframes`
  0% {
    transform: translateY(0px) rotate(0deg);
  }
  25% {
    transform: translateY(-15px) rotate(2deg);
  }
  50% {
    transform: translateY(0px) rotate(0deg);
  }
  75% {
    transform: translateY(15px) rotate(-2deg);
  }
  100% {
    transform: translateY(0px) rotate(0deg);
  }
`;

const pulseGlow = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(155,77,60,0.7);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(155,77,60,0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(155,77,60,0);
  }
`;

const slideInElastic = keyframes`
  0% {
    transform: translateX(-1000px) scaleX(2.5);
  }
  40% {
    transform: translateX(50px) scaleX(1);
  }
  70% {
    transform: translateX(-10px);
  }
  90% {
    transform: translateX(5px);
  }
  100% {
    transform: translateX(0);
  }
`;

const slideInRightElastic = keyframes`
  0% {
    transform: translateX(1000px) scaleX(2.5);
  }
  40% {
    transform: translateX(-50px) scaleX(1);
  }
  70% {
    transform: translateX(10px);
  }
  90% {
    transform: translateX(-5px);
  }
  100% {
    transform: translateX(0);
  }
`;

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
  60% {
    transform: translateY(-10px);
  }
`;

const shake = keyframes`
  0%, 100% {
    transform: translateX(0);
  }
  10%, 30%, 50%, 70%, 90% {
    transform: translateX(-5px);
  }
  20%, 40%, 60%, 80% {
    transform: translateX(5px);
  }
`;

const swing = keyframes`
  20% {
    transform: rotate(10deg);
  }
  40% {
    transform: rotate(-10deg);
  }
  60% {
    transform: rotate(5deg);
  }
  80% {
    transform: rotate(-5deg);
  }
  100% {
    transform: rotate(0deg);
  }
`;

const tada = keyframes`
  0% {
    transform: scale(1);
  }
  10%, 20% {
    transform: scale(0.9) rotate(-3deg);
  }
  30%, 50%, 70%, 90% {
    transform: scale(1.1) rotate(3deg);
  }
  40%, 60%, 80% {
    transform: scale(1.1) rotate(-3deg);
  }
  100% {
    transform: scale(1) rotate(0);
  }
`;

const jello = keyframes`
  0%, 11.1%, 100% {
    transform: none;
  }
  22.2% {
    transform: skewX(-12.5deg) skewY(-12.5deg);
  }
  33.3% {
    transform: skewX(6.25deg) skewY(6.25deg);
  }
  44.4% {
    transform: skewX(-3.125deg) skewY(-3.125deg);
  }
  55.5% {
    transform: skewX(1.5625deg) skewY(1.5625deg);
  }
  66.6% {
    transform: skewX(-0.78125deg) skewY(-0.78125deg);
  }
  77.7% {
    transform: skewX(0.390625deg) skewY(0.390625deg);
  }
  88.8% {
    transform: skewX(-0.1953125deg) skewY(-0.1953125deg);
  }
`;

// Only 3 types of stays: Villa, Resort, Suite
const hospitalityProperties = [
  {
    id: 1,
    title: 'Luxury Resort Villa',
    location: 'Hillside',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&h=400&fit=crop',
    rating: 5.0,
    amenities: ['WiFi', 'Restaurant', 'Room Service', 'Spa'],
    type: 'Resort',
    description: 'Experience ultimate luxury in our hillside resort villa with panoramic views.',
  },
  {
    id: 2,
    title: 'Executive Business Suite',
    location: 'Business Bay',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop',
    rating: 4.9,
    amenities: ['WiFi', 'Conference Room', 'Business Center', 'Kitchen'],
    type: 'Suite',
    description: 'Perfect for business travelers with all modern amenities and workspace.',
  },
  {
    id: 3,
    title: 'Private Luxury Villa',
    location: 'Hillside',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop',
    rating: 4.8,
    amenities: ['WiFi', 'Garden', 'Kitchen', 'Parking'],
    type: 'Villa',
    description: 'A private sanctuary with lush gardens and premium comfort.',
  },
];

// Updated amenities - removed Swimming and Fitness Center
const amenities = [
  { icon: <Wifi />, label: 'High-Speed WiFi' },
  { icon: <LocalParking />, label: 'Free Parking' },
  { icon: <Restaurant />, label: 'Restaurant' },
  { icon: <CleaningServices />, label: 'Daily Cleaning' },
  { icon: <RoomService />, label: 'Room Service' },
  { icon: <Hotel />, label: 'Conference Room' },
  { icon: <BusinessCenter />, label: 'Business Center' },
  { icon: <Coffee />, label: 'Complimentary Coffee' },
];

const HospitalityPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box sx={{ 
      bgcolor: '#faf7f2',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 20% 30%, rgba(155,77,60,0.03) 0%, transparent 30%), radial-gradient(circle at 80% 70%, rgba(212,155,123,0.03) 0%, transparent 30%)',
        pointerEvents: 'none',
        zIndex: 0,
      }
    }}>
      {/* Floating Animated Background Elements */}
      <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[...Array(15)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(155,77,60,0.03) 0%, transparent 70%)`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `${float} ${Math.random() * 15 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </Box>

      <Container maxWidth="xl" sx={{ py: 4, position: 'relative', zIndex: 1 }}>
        {/* Header with Elastic Animation */}
        <Box 
          sx={{ 
            mb: 6, 
            textAlign: 'center',
            animation: `${slideInElastic} 1.5s ease-out`,
            '&:hover .MuiTypography-overline': {
              animation: `${tada} 1s ease-in-out`,
            },
            '&:hover h1': {
              animation: `${glitch} 0.5s ease-in-out`,
            },
          }}
        >
          <Typography 
            variant="overline" 
            className="hover-glow"
            sx={{ 
              color: '#9b4d3c', 
              fontSize: '1rem', 
              letterSpacing: 6,
              display: 'inline-block',
              animation: `${heartbeat} 2s ease-in-out infinite`,
              transition: 'all 0.3s',
              cursor: 'default',
              '&:hover': {
                animation: `${wobble} 0.8s ease-in-out`,
                textShadow: '0 0 10px rgba(155,77,60,0.5)',
                letterSpacing: '8px',
              },
            }}
          >
            ✦ WELCOME TO LUXURY ✦
          </Typography>
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: 700,
              background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
              animation: `${glitch} 3s infinite`,
              transition: 'all 0.3s',
              cursor: 'default',
              '&:hover': {
                transform: 'scale(1.05)',
                filter: 'drop-shadow(0 0 20px rgba(155,77,60,0.5))',
                animation: `${swing} 1s ease-in-out`,
              },
            }}
          >
            Luxury Hospitality
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ 
              maxWidth: 700, 
              mx: 'auto',
              animation: `${fadeInScale} 1s ease-out`,
              transition: 'all 0.3s',
              '&:hover': {
                color: '#9b4d3c',
                transform: 'scale(1.02)',
                letterSpacing: '1px',
              },
            }}
          >
            Experience unparalleled comfort with our exclusive collection of villas, resorts, and suites
          </Typography>
        </Box>

        {/* Amenities Grid with Rotating Icons */}
        <Box sx={{ mb: 6 }}>
          <Paper 
            sx={{ 
              p: 4,
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(10px)',
              borderRadius: 4,
              boxShadow: '0 20px 40px rgba(155,77,60,0.15)',
              border: '1px solid rgba(155,77,60,0.1)',
              position: 'relative',
              overflow: 'hidden',
              transform: 'perspective(1000px) rotateX(0deg)',
              transition: 'transform 0.5s, box-shadow 0.5s',
              '&:hover': {
                transform: 'perspective(1000px) rotateX(2deg) scale(1.02)',
                boxShadow: '0 30px 60px rgba(155,77,60,0.25)',
                '&::before': {
                  left: '100%',
                },
              },
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                transition: 'left 0.8s',
              },
            }}
          >
            <Typography 
              variant="h4" 
              gutterBottom 
              align="center"
              sx={{ 
                fontWeight: 600,
                color: '#9b4d3c',
                position: 'relative',
                display: 'inline-block',
                width: '100%',
                cursor: 'default',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  left: '30%',
                  bottom: -10,
                  width: '40%',
                  height: 3,
                  background: 'linear-gradient(90deg, transparent, #9b4d3c, #d49b7b, #9b4d3c, transparent)',
                  backgroundSize: '200% 100%',
                  animation: `${spin} 3s linear infinite`,
                },
                '&:hover': {
                  animation: `${tada} 1s ease-in-out`,
                },
              }}
            >
              Premium Amenities
            </Typography>
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {amenities.map((item, index) => (
                <Grid item xs={6} sm={3} key={index}>
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 1,
                      p: 2,
                      borderRadius: 2,
                      background: 'transparent',
                      animation: `${rotateIn} 1s ease-out ${index * 0.1}s both`,
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        width: 0,
                        height: 0,
                        borderRadius: '50%',
                        background: 'rgba(155,77,60,0.1)',
                        transform: 'translate(-50%, -50%)',
                        transition: 'width 0.6s, height 0.6s',
                        zIndex: 0,
                      },
                      '&:hover': {
                        background: 'linear-gradient(135deg, rgba(155,77,60,0.1) 0%, rgba(212,155,123,0.1) 100%)',
                        transform: 'scale(1.1) rotate(2deg)',
                        boxShadow: '0 15px 30px rgba(155,77,60,0.25)',
                        '&::before': {
                          width: '200px',
                          height: '200px',
                        },
                        '& .MuiSvgIcon-root': {
                          animation: `${spin} 1s ease-in-out, ${swing} 0.5s ease-in-out`,
                          color: '#d49b7b',
                        },
                        '& .MuiTypography-root': {
                          color: '#9b4d3c',
                          fontWeight: 700,
                        },
                      },
                    }}
                  >
                    <Box sx={{ 
                      color: 'primary.main',
                      transition: 'all 0.3s',
                      position: 'relative',
                      zIndex: 1,
                    }}>
                      {item.icon}
                    </Box>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        fontWeight: 500,
                        transition: 'all 0.3s',
                        position: 'relative',
                        zIndex: 1,
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Box>

        {/* Properties Grid with Flip Animation */}
        <Box sx={{ mb: 4 }}>
          <Typography 
            variant="h4" 
            gutterBottom 
            sx={{ 
              fontWeight: 600,
              color: '#9b4d3c',
              animation: `${slideInElastic} 1s ease-out`,
              cursor: 'default',
              display: 'inline-block',
              '&:hover': {
                animation: `${jello} 1s ease-in-out`,
                transform: 'scale(1.05)',
                textShadow: '0 0 10px rgba(155,77,60,0.3)',
              },
            }}
          >
            Available Stays
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {hospitalityProperties.map((property, index) => (
            <Grid item xs={12} md={4} key={property.id}>
              <Box
                sx={{
                  animation: `${flipIn} 1s ease-out ${index * 0.2}s both`,
                }}
              >
                <Card 
                  sx={{ 
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    borderRadius: 4,
                    overflow: 'hidden',
                    position: 'relative',
                    animation: property.rating === 5.0 ? `${pulseGlow} 2s ease-in-out infinite` : 'none',
                    transform: 'perspective(1000px) rotateY(0deg)',
                    cursor: 'pointer',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(135deg, rgba(155,77,60,0.1) 0%, rgba(212,155,123,0.1) 100%)',
                      opacity: 0,
                      transition: 'opacity 0.5s',
                      zIndex: 1,
                      pointerEvents: 'none',
                    },
                    '&:hover': {
                      transform: 'perspective(1000px) rotateY(5deg) translateY(-15px) scale(1.02)',
                      boxShadow: '0 40px 80px rgba(155,77,60,0.4)',
                      '&::before': {
                        opacity: 1,
                      },
                      '& .property-image': {
                        transform: 'scale(1.2) rotate(2deg)',
                      },
                      '& .property-title': {
                        animation: `${wobble} 0.8s ease-in-out`,
                        color: '#9b4d3c',
                      },
                      '& .MuiChip-root': {
                        animation: `${swing} 0.5s ease-in-out`,
                      },
                      '& .MuiRating-root': {
                        animation: `${heartbeat} 0.5s ease-in-out`,
                      },
                    },
                  }}
                >
                  <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      height="240"
                      image={property.image}
                      alt={property.title}
                      className="property-image"
                      sx={{
                        transition: 'transform 1s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(135deg, rgba(155,77,60,0.3) 0%, rgba(212,155,123,0.3) 100%)',
                        opacity: 0,
                        transition: 'opacity 0.5s',
                        '&:hover': {
                          opacity: 1,
                        },
                      }}
                    />
                    {property.rating === 5.0 && (
                      <Chip
                        label="PREMIUM"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 15,
                          left: 15,
                          background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                          color: 'white',
                          fontWeight: 700,
                          animation: `${heartbeat} 1.5s ease-in-out infinite`,
                          transition: 'all 0.3s',
                          zIndex: 2,
                          cursor: 'pointer',
                          '&:hover': {
                            transform: 'scale(1.2) rotate(5deg)',
                            boxShadow: '0 0 20px rgba(155,77,60,0.5)',
                            animation: `${tada} 1s ease-in-out`,
                          },
                        }}
                      />
                    )}
                    
                    {/* Hover overlay icons */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 15,
                        right: 15,
                        display: 'flex',
                        gap: 1,
                        opacity: 0,
                        transform: 'translateX(20px)',
                        transition: 'all 0.4s',
                        zIndex: 2,
                        '&:hover': {
                          opacity: 1,
                          transform: 'translateX(0)',
                        },
                      }}
                    >
                      {[<KingBed />, <Tv />, <Wifi />].map((Icon, idx) => (
                        <Box
                          key={idx}
                          sx={{
                            width: 35,
                            height: 35,
                            borderRadius: '50%',
                            background: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#9b4d3c',
                            transition: 'all 0.3s',
                            animation: `${bounce} 1s ease-in-out ${idx * 0.1}s`,
                            '&:hover': {
                              transform: 'scale(1.2) rotate(10deg)',
                              background: '#9b4d3c',
                              color: 'white',
                              boxShadow: '0 0 20px rgba(155,77,60,0.5)',
                            },
                          }}
                        >
                          {Icon}
                        </Box>
                      ))}
                    </Box>
                  </Box>

                  <CardContent sx={{ flex: 1, p: 3, position: 'relative', zIndex: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Typography 
                        variant="h5" 
                        component="h3" 
                        className="property-title"
                        sx={{ 
                          fontWeight: 700,
                          transition: 'all 0.3s',
                          cursor: 'pointer',
                          '&:hover': {
                            color: '#9b4d3c',
                            transform: 'translateX(5px)',
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        {property.title}
                      </Typography>
                      <Chip 
                        label={property.type} 
                        size="small" 
                        sx={{ 
                          background: property.type === 'Villa' ? 'linear-gradient(135deg, #9b4d3c 0%, #b26b5a 100%)' : 
                                   property.type === 'Resort' ? 'linear-gradient(135deg, #d49b7b 0%, #e5b8a0 100%)' : 
                                   'linear-gradient(135deg, #9b4d3c 0%, #b26b5a 100%)',
                          color: 'white',
                          fontWeight: 600,
                          transition: 'all 0.3s',
                          cursor: 'pointer',
                          '&:hover': {
                            transform: 'scale(1.1) rotate(5deg)',
                            boxShadow: '0 0 20px rgba(155,77,60,0.5)',
                          },
                        }} 
                      />
                    </Box>
                    
                    <Typography 
                      variant="body2" 
                      color="text.secondary" 
                      gutterBottom 
                      sx={{ 
                        mb: 2,
                        transition: 'all 0.3s',
                        '&:hover': {
                          color: '#9b4d3c',
                          transform: 'scale(1.02)',
                        },
                      }}
                    >
                      {property.location} • {property.description}
                    </Typography>
                    
                    <Box 
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        mb: 3,
                        transition: 'all 0.3s',
                        '&:hover': {
                          transform: 'scale(1.05)',
                        },
                      }}
                    >
                      <Rating 
                        value={property.rating} 
                        precision={0.1} 
                        readOnly 
                        sx={{
                          '& .MuiRating-iconFilled': {
                            color: '#d49b7b',
                            transition: 'all 0.3s',
                          },
                          '&:hover .MuiRating-iconFilled': {
                            transform: 'scale(1.2) rotate(5deg)',
                            filter: 'drop-shadow(0 0 5px #d49b7b)',
                          },
                        }}
                      />
                      <Typography 
                        variant="body2" 
                        color="text.secondary" 
                        sx={{ 
                          ml: 1, 
                          fontWeight: 600,
                          transition: 'all 0.3s',
                          '&:hover': {
                            color: '#9b4d3c',
                            transform: 'scale(1.2)',
                          },
                        }}
                      >
                        {property.rating}
                      </Typography>
                    </Box>

                    <Typography 
                      variant="subtitle2" 
                      gutterBottom 
                      sx={{ 
                        color: '#9b4d3c', 
                        fontWeight: 600,
                        transition: 'all 0.3s',
                        cursor: 'pointer',
                        '&:hover': {
                          transform: 'translateX(5px)',
                          letterSpacing: '1px',
                        },
                      }}
                    >
                      Premium Amenities:
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                      {property.amenities.map((amenity, idx) => (
                        <Chip 
                          key={idx} 
                          label={amenity} 
                          size="small" 
                          variant="outlined"
                          sx={{ 
                            borderColor: '#9b4d3c', 
                            color: '#555',
                            transition: 'all 0.3s',
                            animation: `${fadeInScale} 0.5s ease-out ${idx * 0.1}s both`,
                            cursor: 'pointer',
                            '&:hover': {
                              background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                              color: 'white',
                              borderColor: 'transparent',
                              transform: 'scale(1.1) translateY(-2px) rotate(2deg)',
                              boxShadow: '0 10px 20px rgba(155,77,60,0.3)',
                              '& .MuiChip-label': {
                                animation: `${swing} 0.5s ease-in-out`,
                              },
                            },
                          }}
                        />
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Corporate Services Section with Elastic Animations */}
        <Box sx={{ mt: 10 }}>
          <Divider sx={{ mb: 6, borderColor: 'rgba(155,77,60,0.2)' }} />
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ animation: `${slideInElastic} 1.2s ease-out` }}>
                <Typography 
                  variant="overline" 
                  sx={{ 
                    color: '#9b4d3c', 
                    fontSize: '1rem', 
                    letterSpacing: 4,
                    mb: 2,
                    display: 'inline-block',
                    animation: `${heartbeat} 2s ease-in-out infinite`,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    '&:hover': {
                      animation: `${wobble} 0.8s ease-in-out`,
                      letterSpacing: '8px',
                      textShadow: '0 0 10px rgba(155,77,60,0.5)',
                    },
                  }}
                >
                  ✦ FOR BUSINESS ✦
                </Typography>
                <Typography 
                  variant="h3" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: `${glitch} 3s infinite`,
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      filter: 'drop-shadow(0 0 20px rgba(155,77,60,0.5))',
                      animation: `${swing} 1s ease-in-out`,
                    },
                  }}
                >
                  Corporate Housing Solutions
                </Typography>
                <Typography 
                  variant="body1" 
                  paragraph 
                  sx={{ 
                    fontSize: '1.1rem', 
                    lineHeight: 1.8,
                    color: '#555',
                    mb: 4,
                    transition: 'all 0.3s',
                    '&:hover': {
                      color: '#9b4d3c',
                      transform: 'translateX(5px)',
                    },
                  }}
                >
                  We provide customized corporate accommodations tailored to your business needs. 
                  From fully-furnished suites to personalized amenities, we ensure your employees 
                  feel at home during their extended stays.
                </Typography>
                
                <Grid container spacing={2} sx={{ mb: 4 }}>
                  {[
                    { icon: <BusinessCenter />, text: 'Customized billing' },
                    { icon: <MeetingRoom />, text: 'Flexible check-in/out' },
                    { icon: <Kitchen />, text: 'Fully equipped kitchens' },
                    { icon: <Wifi />, text: 'High-speed internet' },
                  ].map((item, idx) => (
                    <Grid item xs={6} key={idx}>
                      <Box 
                        sx={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: 1,
                          p: 1,
                          borderRadius: 2,
                          animation: `${slideUpBounce} 0.8s ease-out ${idx * 0.1}s both`,
                          transition: 'all 0.3s',
                          cursor: 'pointer',
                          position: 'relative',
                          overflow: 'hidden',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: '-100%',
                            width: '100%',
                            height: '100%',
                            background: 'linear-gradient(90deg, transparent, rgba(155,77,60,0.1), transparent)',
                            transition: 'left 0.5s',
                          },
                          '&:hover': {
                            background: 'rgba(155,77,60,0.1)',
                            transform: 'translateX(10px) scale(1.05)',
                            '&::before': {
                              left: '100%',
                            },
                            '& .MuiSvgIcon-root': {
                              animation: `${spin} 0.6s ease-in-out, ${swing} 0.5s ease-in-out`,
                              color: '#d49b7b',
                            },
                            '& .MuiTypography-root': {
                              color: '#9b4d3c',
                              fontWeight: 700,
                            },
                          },
                        }}
                      >
                        <Box sx={{ color: '#9b4d3c', transition: 'all 0.3s' }}>{item.icon}</Box>
                        <Typography variant="body2" sx={{ fontWeight: 500, transition: 'all 0.3s' }}>{item.text}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                <Button 
                  component={Link}
                  to="/contact"
                  variant="contained" 
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{ 
                    background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    transition: 'all 0.3s',
                    animation: `${heartbeat} 2s ease-in-out infinite`,
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                      transition: 'left 0.5s',
                    },
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      top: '-50%',
                      left: '-50%',
                      width: '200%',
                      height: '200%',
                      background: 'linear-gradient(135deg, transparent, rgba(255,255,255,0.1), transparent)',
                      transform: 'rotate(45deg)',
                      animation: `${spin} 3s linear infinite`,
                    },
                    '&:hover': { 
                      background: 'linear-gradient(135deg, #7a3b2e 0%, #b37a5c 100%)',
                      transform: 'translateX(10px) scale(1.1)',
                      boxShadow: '0 20px 40px rgba(155,77,60,0.4)',
                      '&::before': {
                        left: '100%',
                      },
                      '& .MuiSvgIcon-root': {
                        animation: `${shake} 0.5s ease-in-out`,
                      },
                    },
                  }}
                >
                  Corporate Inquiry
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ animation: `${slideInRightElastic} 1.2s ease-out` }}>
                <Paper
                  sx={{
                    position: 'relative',
                    borderRadius: 4,
                    overflow: 'hidden',
                    boxShadow: '0 30px 60px rgba(155,77,60,0.2)',
                    animation: `${float} 6s ease-in-out infinite`,
                    transform: 'perspective(1000px) rotateY(0deg)',
                    transition: 'all 0.5s',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'perspective(1000px) rotateY(5deg) scale(1.05)',
                      boxShadow: '0 40px 80px rgba(155,77,60,0.4)',
                      '& img': {
                        transform: 'scale(1.15) rotate(2deg)',
                      },
                      '& .overlay': {
                        opacity: 1,
                        transform: 'translateY(0)',
                      },
                    },
                  }}
                >
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop"
                    alt="Corporate Housing"
                    sx={{ 
                      width: '100%', 
                      height: 'auto',
                      display: 'block',
                      transition: 'transform 0.8s',
                    }}
                  />
                  <Box
                    className="overlay"
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(135deg, rgba(155,77,60,0.8) 0%, rgba(212,155,123,0.8) 100%)',
                      opacity: 0,
                      transition: 'opacity 0.5s, transform 0.5s',
                      transform: 'translateY(100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                    }}
                  >
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>Corporate Ready</Typography>
                      <Typography variant="body1">Fully furnished • WiFi • Kitchen</Typography>
                    </Box>
                  </Box>
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 3,
                      background: 'linear-gradient(135deg, rgba(155,77,60,0.9) 0%, rgba(212,155,123,0.9) 100%)',
                      color: 'white',
                      transform: 'translateY(0)',
                      transition: 'transform 0.3s',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                      },
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      Modern Corporate Suites
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Fully furnished • Ready to move in
                    </Typography>
                  </Box>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Animated Footer */}
        <Box sx={{ mt: 8, textAlign: 'center' }}>
          <Box
            sx={{
              display: 'inline-flex',
              gap: 2,
              p: 2,
              borderRadius: 4,
              background: 'linear-gradient(135deg, rgba(155,77,60,0.1) 0%, rgba(212,155,123,0.1) 100%)',
              animation: `${float} 3s ease-in-out infinite`,
            }}
          >
            {[1, 2, 3].map((item) => (
              <Box
                key={item}
                sx={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)`,
                  animation: `${heartbeat} 2s ease-in-out ${item * 0.3}s infinite`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  '&:hover': {
                    animation: `${wobble} 0.8s ease-in-out`,
                    transform: 'scale(1.2)',
                    boxShadow: '0 0 30px rgba(155,77,60,0.5)',
                  },
                }}
              >
                {item === 1 && <Hotel />}
                {item === 2 && <Villa />}
                {item === 3 && <Apartment />}
              </Box>
            ))}
          </Box>
          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              mt: 2,
              animation: `${heartbeat} 2s ease-in-out infinite`,
              cursor: 'default',
              transition: 'all 0.3s',
              '&:hover': {
                color: '#9b4d3c',
                transform: 'scale(1.1)',
                letterSpacing: '2px',
              },
            }}
          >
            Experience the Marvellous difference
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default HospitalityPage;