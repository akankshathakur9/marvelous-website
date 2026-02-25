import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Box,
  Paper,
  Stack,
  Alert,
  Divider,
  IconButton,
  Fade,
  Zoom,
  Grow,
} from '@mui/material';
import {
  Phone,
  Email,
  LocationOn,
  AccessTime,
  Send,
  WhatsApp,
  Instagram,
  LinkedIn,
  Facebook,
  Twitter,
  Verified,
  ArrowForward,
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

const ripple = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
`;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    { icon: <Phone />, title: 'Phone', details: '+1 (234) 567-890', subdetails: 'Mon-Fri 9am-6pm', color: '#4a90e2' },
    { icon: <Email />, title: 'Email', details: 'info@marvelous.com', subdetails: '24/7 support', color: '#f5a623' },
    { icon: <LocationOn />, title: 'Office', details: '123 Business Ave, Suite 100', subdetails: 'New York, NY 10001', color: '#7ed321' },
    { icon: <AccessTime />, title: 'Business Hours', details: 'Mon-Fri: 9:00 AM - 6:00 PM', subdetails: 'Sat-Sun: Closed', color: '#bd10e0' },
  ];

  const socialMedia = [
    { icon: <WhatsApp />, name: 'WhatsApp', link: 'https://wa.me/1234567890', color: '#25D366' },
    { icon: <Instagram />, name: 'Instagram', link: 'https://instagram.com/marvelous', color: '#E4405F' },
    { icon: <LinkedIn />, name: 'LinkedIn', link: 'https://linkedin.com/company/marvelous', color: '#0077B5' },
    { icon: <Facebook />, name: 'Facebook', link: 'https://facebook.com/marvelous', color: '#1877F2' },
    { icon: <Twitter />, name: 'Twitter', link: 'https://twitter.com/marvelous', color: '#1DA1F2' },
  ];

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
              ✦ GET IN TOUCH ✦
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
              Contact Us
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary" 
              sx={{ 
                maxWidth: 600, 
                mx: 'auto',
                animation: `${fadeInUp} 1s ease-out 0.4s both`,
                '&:hover': {
                  color: '#9b4d3c',
                  transform: 'scale(1.02)',
                },
                transition: 'all 0.3s',
              }}
            >
              Get in touch with our team for any inquiries about our real estate and hospitality services
            </Typography>
          </Box>
        </Fade>

        <Grid container spacing={4}>
          {/* Contact Information with Enhanced Animations */}
          <Grid item xs={12} md={4}>
            <Stack spacing={3}>
              {contactInfo.map((item, index) => (
                <Grow in={true} timeout={1000 + index * 200} key={index}>
                  <Paper 
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    sx={{ 
                      p: 3, 
                      display: 'flex', 
                      alignItems: 'center',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      position: 'relative',
                      overflow: 'hidden',
                      transform: hoveredCard === index ? 'scale(1.03) translateX(10px)' : 'scale(1)',
                      boxShadow: hoveredCard === index ? '0 20px 40px rgba(155,77,60,0.2)' : '0 10px 20px rgba(0,0,0,0.05)',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '4px',
                        height: '100%',
                        background: `linear-gradient(135deg, ${item.color}, #d49b7b)`,
                        transform: hoveredCard === index ? 'scaleY(1)' : 'scaleY(0)',
                        transition: 'transform 0.4s',
                      },
                      '&:hover': {
                        '& .icon-box': {
                          animation: `${bounce} 1s ease-in-out, ${rotate} 0.8s ease-in-out`,
                        },
                      },
                    }}
                  >
                    <Box
                      className="icon-box"
                      sx={{
                        bgcolor: item.color,
                        color: 'white',
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mr: 2,
                        transition: 'all 0.4s',
                        animation: `${float} 4s ease-in-out infinite`,
                        animationDelay: `${index * 0.3}s`,
                        boxShadow: hoveredCard === index ? `0 10px 20px ${item.color}` : 'none',
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography variant="h6" fontWeight="bold" sx={{ color: '#333' }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body1" sx={{ color: item.color, fontWeight: 600 }}>
                        {item.details}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.subdetails}
                      </Typography>
                    </Box>
                    
                    {/* Ripple effect on hover */}
                    {hoveredCard === index && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          width: 100,
                          height: 100,
                          borderRadius: '50%',
                          background: `radial-gradient(circle, ${item.color}20, transparent)`,
                          transform: 'translate(-50%, -50%)',
                          animation: `${ripple} 1s ease-out infinite`,
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                  </Paper>
                </Grow>
              ))}
              
              {/* Social Media Section with Enhanced Animations */}
              <Grow in={true} timeout={1800}>
                <Paper 
                  sx={{ 
                    p: 3,
                    transition: 'all 0.4s',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      boxShadow: '0 30px 60px rgba(155,77,60,0.2)',
                    },
                  }}
                >
                  <Typography 
                    variant="h5" 
                    gutterBottom 
                    align="center"
                    sx={{ 
                      fontWeight: 600,
                      color: '#9b4d3c',
                      '&:hover': {
                        animation: `${heartbeat} 1s ease-in-out`,
                      },
                    }}
                  >
                    Follow Us
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2, flexWrap: 'wrap' }}>
                    {socialMedia.map((social, index) => (
                      <Zoom in={true} style={{ transitionDelay: `${index * 100}ms` }} key={index}>
                        <IconButton
                          component="a"
                          href={social.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            bgcolor: social.color,
                            color: 'white',
                            width: 55,
                            height: 55,
                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                            animation: `${float} 4s ease-in-out infinite`,
                            animationDelay: `${index * 0.2}s`,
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
                            '&:hover': {
                              transform: 'scale(1.2) rotate(10deg)',
                              boxShadow: `0 15px 30px ${social.color}`,
                              '&::before': {
                                left: '100%',
                              },
                              '& svg': {
                                animation: `${bounce} 1s ease-in-out`,
                              },
                            },
                          }}
                        >
                          {social.icon}
                        </IconButton>
                      </Zoom>
                    ))}
                  </Box>
                </Paper>
              </Grow>
            </Stack>
          </Grid>

          {/* Contact Form with Enhanced Animations */}
          <Grid item xs={12} md={8}>
            <Fade in={true} timeout={1500}>
              <Paper 
                sx={{ 
                  p: 4,
                  transition: 'all 0.4s',
                  '&:hover': {
                    boxShadow: '0 30px 60px rgba(155,77,60,0.15)',
                  },
                }}
              >
                <Typography 
                  variant="h4" 
                  gutterBottom
                  sx={{ 
                    fontWeight: 600,
                    color: '#9b4d3c',
                    animation: `${slideInLeft} 1s ease-out`,
                    '&:hover': {
                      animation: `${swing} 0.8s ease-in-out`,
                    },
                  }}
                >
                  Send us a Message
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    mb: 3,
                    animation: `${slideInRight} 1s ease-out`,
                  }}
                >
                  We'll get back to you within 24 hours
                </Typography>

                {submitted && (
                  <Zoom in={true}>
                    <Alert 
                      severity="success" 
                      sx={{ 
                        mb: 3,
                        animation: `${pulse} 2s ease-in-out infinite`,
                      }}
                    >
                      Thank you for your message! We'll contact you soon.
                    </Alert>
                  </Zoom>
                )}

                <form onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    {[
                      { name: 'name', label: 'Name', sm: 6, type: 'text' },
                      { name: 'email', label: 'Email', sm: 6, type: 'email' },
                      { name: 'phone', label: 'Phone', sm: 6, type: 'text' },
                      { name: 'subject', label: 'Subject', sm: 6, type: 'text' },
                    ].map((field, index) => (
                      <Grid item xs={12} sm={field.sm} key={field.name}>
                        <Fade in={true} timeout={2000 + index * 200}>
                          <TextField
                            fullWidth
                            label={field.label}
                            name={field.name}
                            type={field.type}
                            value={formData[field.name]}
                            onChange={handleChange}
                            onFocus={() => setFocusedField(field.name)}
                            onBlur={() => setFocusedField(null)}
                            required={field.name !== 'phone'}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                transition: 'all 0.3s',
                                transform: focusedField === field.name ? 'scale(1.02)' : 'scale(1)',
                                '& fieldset': {
                                  borderColor: focusedField === field.name ? '#9b4d3c' : 'rgba(0,0,0,0.23)',
                                  borderWidth: focusedField === field.name ? '2px' : '1px',
                                },
                                '&:hover fieldset': {
                                  borderColor: '#9b4d3c',
                                },
                              },
                              '& .MuiInputLabel-root': {
                                color: focusedField === field.name ? '#9b4d3c' : 'inherit',
                                fontWeight: focusedField === field.name ? 600 : 400,
                              },
                            }}
                          />
                        </Fade>
                      </Grid>
                    ))}
                    <Grid item xs={12}>
                      <Fade in={true} timeout={2800}>
                        <TextField
                          fullWidth
                          label="Message"
                          name="message"
                          multiline
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => setFocusedField(null)}
                          required
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              transition: 'all 0.3s',
                              transform: focusedField === 'message' ? 'scale(1.01)' : 'scale(1)',
                              '& fieldset': {
                                borderColor: focusedField === 'message' ? '#9b4d3c' : 'rgba(0,0,0,0.23)',
                                borderWidth: focusedField === 'message' ? '2px' : '1px',
                              },
                              '&:hover fieldset': {
                                borderColor: '#9b4d3c',
                              },
                            },
                            '& .MuiInputLabel-root': {
                              color: focusedField === 'message' ? '#9b4d3c' : 'inherit',
                              fontWeight: focusedField === 'message' ? 600 : 400,
                            },
                          }}
                        />
                      </Fade>
                    </Grid>
                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                        <Zoom in={true} timeout={3000}>
                          <Button
                            type="submit"
                            variant="contained"
                            size="large"
                            endIcon={<Send />}
                            sx={{
                              background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                              px: 6,
                              py: 1.8,
                              fontSize: '1.2rem',
                              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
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
                                transform: 'translateY(-5px) scale(1.05)',
                                boxShadow: '0 20px 40px rgba(155,77,60,0.4)',
                                '&::before': {
                                  left: '100%',
                                },
                                '& .MuiSvgIcon-root': {
                                  animation: `${bounce} 1s ease-in-out`,
                                },
                              },
                              '&:active': {
                                transform: 'translateY(0) scale(0.95)',
                              },
                            }}
                          >
                            Send Message
                          </Button>
                        </Zoom>
                      </Box>
                    </Grid>
                  </Grid>
                </form>
              </Paper>
            </Fade>
          </Grid>

          {/* Map with Enhanced Animation */}
          <Grid item xs={12}>
            <Zoom in={true} timeout={2000}>
              <Paper 
                sx={{ 
                  height: 400, 
                  overflow: 'hidden',
                  borderRadius: 4,
                  transition: 'all 0.5s',
                  '&:hover': {
                    transform: 'scale(1.02)',
                    boxShadow: '0 30px 60px rgba(155,77,60,0.25)',
                  },
                }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1645564628768!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Marvelous Location"
                />
              </Paper>
            </Zoom>
          </Grid>
        </Grid>

        {/* Decorative Footer */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Zoom in={true} timeout={2500}>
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
            We're here to help 24/7
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactPage;