import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  Card,
  CardContent,
  Paper,
  Rating,
  Avatar,
  Fade,
  Grow,
  Zoom,
} from '@mui/material';
import {
  Build,
  Plumbing,
  ElectricalServices,
  AcUnit,
  CleaningServices,
  PestControl,
  FormatPaint,
  Security,
  ThumbUp,
  Schedule,
  Restaurant,
  Verified,
  Speed,
  EmojiEmotions,
} from '@mui/icons-material';
import { keyframes } from '@emotion/react';

// Animations
const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-15px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(155,77,60,0.7);
  }
  70% {
    transform: scale(1.05);
    box-shadow: 0 0 0 15px rgba(155,77,60,0);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(155,77,60,0);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
`;

const rotate = keyframes`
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

const wobble = keyframes`
  0%, 100% {
    transform: translateX(0%);
    transform-origin: 50% 50%;
  }
  15% {
    transform: translateX(-8px) rotate(-4deg);
  }
  30% {
    transform: translateX(6px) rotate(4deg);
  }
  45% {
    transform: translateX(-4px) rotate(-2.4deg);
  }
  60% {
    transform: translateX(2px) rotate(1.6deg);
  }
  75% {
    transform: translateX(-1px) rotate(-0.8deg);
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

const glow = keyframes`
  0% {
    box-shadow: 0 0 5px rgba(155,77,60,0.3);
  }
  50% {
    box-shadow: 0 0 30px rgba(155,77,60,0.6), 0 0 60px rgba(212,155,123,0.4);
  }
  100% {
    box-shadow: 0 0 5px rgba(155,77,60,0.3);
  }
`;

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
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

const swing = keyframes`
  20% {
    transform: rotate(8deg);
  }
  40% {
    transform: rotate(-8deg);
  }
  60% {
    transform: rotate(4deg);
  }
  80% {
    transform: rotate(-4deg);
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

// Updated services list
const services = [
  { icon: <Plumbing />, name: 'Plumbing', description: 'Leaks, pipe repairs, installations', rating: 4.8, color: '#4a90e2' },
  { icon: <ElectricalServices />, name: 'Electrical', description: 'Wiring, fixtures, troubleshooting', rating: 4.9, color: '#f5a623' },
  { icon: <AcUnit />, name: 'HVAC', description: 'Heating, cooling, ventilation', rating: 4.7, color: '#7ed321' },
  { icon: <CleaningServices />, name: 'Deep Cleaning', description: 'Professional cleaning services', rating: 4.8, color: '#bd10e0' },
  { icon: <FormatPaint />, name: 'Interior Work', description: 'Interior design & painting', rating: 4.6, color: '#50e3c2' },
  { icon: <PestControl />, name: 'Pest Control', description: 'Extermination & prevention', rating: 4.7, color: '#9013fe' },
  { icon: <Security />, name: 'Security', description: 'CCTV installation ', rating: 4.9, color: '#417505' },
  { icon: <Build />, name: 'General Repairs', description: 'Handyman services', rating: 4.5, color: '#b8e986' },
  { icon: <Restaurant />, name: 'Cook', description: 'Professional cooking services', rating: 4.8, color: '#f8e71c' },
];

const ServicesPage = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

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
      {/* Floating Particles Background */}
      <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', zIndex: 0 }}>
        {[...Array(20)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: Math.random() * 10 + 5,
              height: Math.random() * 10 + 5,
              borderRadius: '50%',
              background: `rgba(155,77,60,${Math.random() * 0.1})`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `${float} ${Math.random() * 8 + 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </Box>

      <Container maxWidth="xl" sx={{ py: 4, position: 'relative', zIndex: 1 }}>
        {/* Header with Animation */}
        <Fade in={true} timeout={1000}>
          <Box sx={{ mb: 6, textAlign: 'center' }}>
            <Typography 
              variant="overline" 
              sx={{ 
                color: '#9b4d3c', 
                fontSize: '1.1rem', 
                letterSpacing: 6,
                animation: `${fadeInUp} 1s ease-out`,
                display: 'inline-block',
                '&:hover': {
                  animation: `${tada} 1s ease-in-out`,
                },
              }}
            >
              ✦ PROFESSIONAL SERVICES ✦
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
                animation: `${fadeInUp} 1s ease-out 0.2s both`,
                textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                '&:hover': {
                  transform: 'scale(1.02)',
                  filter: 'drop-shadow(0 0 20px rgba(155,77,60,0.3))',
                },
                transition: 'all 0.3s',
              }}
            >
              Room Services
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary" 
              sx={{ 
                maxWidth: 700, 
                mx: 'auto',
                animation: `${fadeInUp} 1s ease-out 0.4s both`,
                '&:hover': {
                  color: '#9b4d3c',
                  transform: 'scale(1.02)',
                },
                transition: 'all 0.3s',
              }}
            >
              Professional services for your rooms - from repairs to daily needs
            </Typography>
          </Box>
        </Fade>

        {/* Stats with Animation */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {[
            { number: '500+', label: 'Completed Jobs', icon: <Verified />, delay: 0 },
            { number: '50+', label: 'Expert Professionals', icon: <EmojiEmotions />, delay: 100 },
            { number: '24/7', label: 'Emergency Service', icon: <Speed />, delay: 200 },
          ].map((stat, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <Zoom in={true} style={{ transitionDelay: `${stat.delay}ms` }}>
                <Paper 
                  sx={{ 
                    p: 3, 
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                    color: 'white',
                    borderRadius: 4,
                    transition: 'all 0.4s',
                    animation: `${float} 4s ease-in-out infinite`,
                    animationDelay: `${index * 0.3}s`,
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: '-50%',
                      left: '-50%',
                      width: '200%',
                      height: '200%',
                      background: 'linear-gradient(135deg, transparent, rgba(255,255,255,0.2), transparent)',
                      transform: 'rotate(45deg)',
                      animation: `${spin} 6s linear infinite`,
                    },
                    '&:hover': {
                      transform: 'scale(1.1)',
                      boxShadow: '0 20px 40px rgba(155,77,60,0.4)',
                      '& .MuiSvgIcon-root': {
                        animation: `${bounce} 1s ease-in-out`,
                      },
                    },
                  }}
                >
                  <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Box sx={{ color: 'white', mb: 1 }}>{stat.icon}</Box>
                    <Typography variant="h3" sx={{ fontWeight: 700 }}>{stat.number}</Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>{stat.label}</Typography>
                  </Box>
                </Paper>
              </Zoom>
            </Grid>
          ))}
        </Grid>

        {/* Services Grid with Enhanced Animations */}
        <Paper 
          sx={{ 
            p: 4,
            background: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(10px)',
            borderRadius: 4,
            boxShadow: '0 30px 60px rgba(155,77,60,0.15)',
            border: '1px solid rgba(155,77,60,0.1)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(155,77,60,0.05) 0%, transparent 70%)',
              animation: `${float} 15s ease-in-out infinite`,
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -50,
              left: -50,
              width: 200,
              height: 200,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212,155,123,0.05) 0%, transparent 70%)',
              animation: `${float} 18s ease-in-out infinite reverse`,
            },
          }}
        >
          <Typography 
            variant="h3" 
            align="center" 
            gutterBottom 
            sx={{ 
              mb: 4,
              fontWeight: 600,
              color: '#9b4d3c',
              position: 'relative',
              display: 'inline-block',
              width: '100%',
              animation: `${slideInLeft} 1s ease-out`,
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
              },
              '&:hover': {
                animation: `${heartbeat} 1s ease-in-out`,
              },
            }}
          >
            Available Services
          </Typography>

          <Grid container spacing={3}>
            {services.map((service, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Fade in={true} timeout={1000 + index * 100}>
                  <Card
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    sx={{
                      height: '100%',
                      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                      borderRadius: 4,
                      position: 'relative',
                      overflow: 'hidden',
                      animation: hoveredCard === index ? `${glow} 2s ease-in-out infinite` : 'none',
                      transform: hoveredCard === index ? 'scale(1.05) translateY(-10px)' : 'scale(1)',
                      '&:hover': {
                        transform: 'scale(1.05) translateY(-10px)',
                        boxShadow: '0 30px 60px rgba(155,77,60,0.3)',
                        '& .service-icon': {
                          animation: `${rotate} 0.8s ease-in-out, ${bounce} 1s ease-in-out`,
                        },
                        '& .MuiTypography-h5': {
                          animation: `${swing} 0.6s ease-in-out`,
                        },
                        '& .MuiRating-root': {
                          animation: `${heartbeat} 0.8s ease-in-out`,
                        },
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        background: `linear-gradient(90deg, ${service.color}, #d49b7b)`,
                        transform: 'translateX(-100%)',
                        transition: 'transform 0.6s',
                      },
                      '&:hover::before': {
                        transform: 'translateX(0)',
                      },
                    }}
                  >
                    <CardContent>
                      <Box 
                        sx={{ 
                          display: 'flex', 
                          justifyContent: 'center', 
                          mb: 2,
                          position: 'relative',
                        }}
                      >
                        <Avatar 
                          className="service-icon"
                          sx={{ 
                            bgcolor: service.color,
                            width: 90,
                            height: 90,
                            transition: 'all 0.3s',
                            animation: `${float} 4s ease-in-out infinite`,
                            animationDelay: `${index * 0.2}s`,
                            boxShadow: hoveredCard === index ? '0 10px 30px rgba(155,77,60,0.3)' : 'none',
                          }}
                        >
                          {service.icon}
                        </Avatar>
                        {hoveredCard === index && (
                          <Box
                            sx={{
                              position: 'absolute',
                              top: -5,
                              right: '30%',
                              width: 20,
                              height: 20,
                              borderRadius: '50%',
                              bgcolor: '#4caf50',
                              border: '2px solid white',
                              animation: `${pulse} 1.5s ease-in-out infinite`,
                            }}
                          />
                        )}
                      </Box>
                      <Typography 
                        variant="h5" 
                        align="center" 
                        gutterBottom 
                        sx={{ 
                          fontWeight: 700,
                          color: '#333',
                          transition: 'color 0.3s',
                          '&:hover': {
                            color: service.color,
                          },
                        }}
                      >
                        {service.name}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        color="text.secondary" 
                        align="center" 
                        sx={{ 
                          mb: 2,
                          minHeight: 40,
                          transition: 'all 0.3s',
                        }}
                      >
                        {service.description}
                      </Typography>
                      <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center',
                        transition: 'all 0.3s',
                      }}>
                        <Rating 
                          value={service.rating} 
                          precision={0.1} 
                          readOnly 
                          sx={{
                            '& .MuiRating-iconFilled': {
                              color: service.color,
                              transition: 'all 0.3s',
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
                              color: service.color,
                              transform: 'scale(1.2)',
                            },
                          }}
                        >
                          ({service.rating})
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* Why Choose Us with Enhanced Animations */}
        <Box sx={{ mt: 8 }}>
          <Typography 
            variant="h3" 
            align="center" 
            gutterBottom
            sx={{ 
              fontWeight: 600,
              color: '#9b4d3c',
              animation: `${slideInRight} 1s ease-out`,
              '&:hover': {
                animation: `${heartbeat} 1s ease-in-out`,
              },
            }}
          >
            Why Choose Our Services?
          </Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {[
              { 
                icon: <ThumbUp />, 
                title: 'Licensed & Insured', 
                desc: 'All our professionals are fully licensed, insured, and background-checked for your peace of mind.',
                color: '#9b4d3c',
                delay: 0,
              },
              { 
                icon: <Schedule />, 
                title: 'Same-Day Service', 
                desc: 'For urgent repairs, we offer same-day service to minimize disruption to your property.',
                color: '#d49b7b',
                delay: 200,
              },
              { 
                icon: <Verified />, 
                title: 'Satisfaction Guaranteed', 
                desc: 'We stand behind our work with a 100% satisfaction guarantee on all services.',
                color: '#9b4d3c',
                delay: 400,
              },
            ].map((item, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Zoom in={true} style={{ transitionDelay: `${item.delay}ms` }}>
                  <Card 
                    sx={{ 
                      height: '100%',
                      transition: 'all 0.4s',
                      borderRadius: 4,
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-15px) scale(1.03)',
                        boxShadow: '0 30px 60px rgba(155,77,60,0.25)',
                        '& .icon-box': {
                          animation: `${bounce} 1s ease-in-out, ${rotate} 0.8s ease-in-out`,
                          bgcolor: item.color,
                        },
                        '& .MuiTypography-h6': {
                          color: item.color,
                        },
                      },
                    }}
                  >
                    <CardContent>
                      <Box 
                        className="icon-box"
                        sx={{ 
                          bgcolor: item.color,
                          width: 70,
                          height: 70,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2,
                          color: 'white',
                          transition: 'all 0.4s',
                          animation: `${float} 4s ease-in-out infinite`,
                          animationDelay: `${index * 0.3}s`,
                        }}
                      >
                        {item.icon}
                      </Box>
                      <Typography 
                        variant="h5" 
                        gutterBottom
                        sx={{ 
                          fontWeight: 600,
                          transition: 'color 0.3s',
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Zoom>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Decorative Footer */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Zoom in={true} timeout={2000}>
            <Box
              sx={{
                display: 'inline-block',
                p: 2,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                color: 'white',
                animation: `${heartbeat} 2s ease-in-out infinite`,
                cursor: 'pointer',
                '&:hover': {
                  animation: `${tada} 1s ease-in-out`,
                },
              }}
            >
              <Verified sx={{ fontSize: 40 }} />
            </Box>
          </Zoom>
          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              mt: 2,
              animation: `${pulse} 2s ease-in-out infinite`,
              '&:hover': {
                color: '#9b4d3c',
                transform: 'scale(1.1)',
              },
              transition: 'all 0.3s',
            }}
          >
            Trusted by thousands of satisfied customers
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default ServicesPage;