import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  Card,
  CardContent,
  CardMedia,
  Avatar,
  Paper,
  Divider,
  Stack,
  Chip,
  Rating,
  Button,
} from '@mui/material';
import {
  EmojiEmotions,
  Hotel,
  Apartment,
  Build,
  Handshake,
  Star,
  People,
  Verified,
  Diamond,
  Spa,
  BusinessCenter,
  Security,
  LocationOn,
  AccessTime,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const stats = [
    { number: '500+', label: 'Properties Managed', icon: <Apartment /> },
    { number: '1000+', label: 'Happy Clients', icon: <People /> },
    { number: '4.9', label: 'Average Rating', icon: <Star /> },
    { number: '50+', label: 'Expert Staff', icon: <Verified /> },
  ];

  const values = [
    {
      icon: <Diamond sx={{ fontSize: 40 }} />,
      title: 'Excellence',
      description: 'We strive for excellence in every property we manage and every guest experience we create.',
    },
    {
      icon: <Handshake sx={{ fontSize: 40 }} />,
      title: 'Integrity',
      description: 'Honest, transparent dealings with property owners, guests, and partners.',
    },
    {
      icon: <People sx={{ fontSize: 40 }} />,
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We go above and beyond for our clients.',
    },
    {
      icon: <Verified sx={{ fontSize: 40 }} />,
      title: 'Quality Assurance',
      description: 'Rigorous standards for property maintenance and guest services.',
    },
  ];

  const team = [
    {
      name: 'John Smith',
      position: 'Founder & CEO',
      bio: '15+ years in real estate and hospitality management',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop',
    },
    {
      name: 'Sarah Johnson',
      position: 'Head of Real Estate',
      bio: 'Expert in luxury property sales and acquisitions',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
    },
    {
      name: 'Michael Chen',
      position: 'Hospitality Director',
      bio: 'Ensuring exceptional guest experiences',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    },
    {
      name: 'Emily Rodriguez',
      position: 'Maintenance Manager',
      bio: 'Leading our team of skilled professionals',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop',
    },
  ];

  const testimonials = [
    { name: 'Rajesh Mehta', role: 'Property Owner, Mumbai', quote: 'Marvellous transformed my property into a profitable investment. Their team is professional and responsive.', rating: 5 },
    { name: 'Priya Sharma', role: 'Corporate Guest, Pune', quote: 'The corporate suite was perfect for my extended stay. Impeccable service and attention to detail.', rating: 5 },
    { name: 'Amit Desai', role: 'Real Estate Investor', quote: 'Found my dream investment property through them. Their market expertise is unmatched.', rating: 5 },
  ];

  const whyChooseUs = [
    { icon: <Verified />, title: '15+ Years Expertise', desc: 'Deep market knowledge and proven track record' },
    { icon: <People />, title: 'Personalized Service', desc: 'Dedicated relationship managers for every client' },
    { icon: <Security />, title: 'Secure Transactions', desc: '100% safe and transparent dealings' },
    { icon: <AccessTime />, title: '24/7 Support', desc: 'Round-the-clock assistance for all needs' },
    { icon: <Diamond />, title: 'Premium Portfolio', desc: 'Only the finest properties in prime locations' },
    { icon: <Handshake />, title: 'Client First Approach', desc: 'Your satisfaction is our top priority' },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
          About Marvellous
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', mb: 4 }}>
          Redefining Luxury Living Through Integrated Real Estate & Hospitality Excellence
        </Typography>
        <Divider sx={{ width: 100, mx: 'auto', borderWidth: 2, borderColor: 'primary.main' }} />
      </Box>

      {/* Our Story */}
      <Paper sx={{ p: 6, mb: 6, background: 'linear-gradient(135deg, #fff 0%, #faf7f2 100%)' }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h3" gutterBottom sx={{ color: 'primary.main' }}>
              Our Journey
            </Typography>
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
              Founded in 2011, Marvellous began with a simple yet powerful vision: to create a seamless bridge between premium real estate and exceptional hospitality. What started as a boutique property management firm has evolved into a comprehensive lifestyle brand that redefines how people experience luxury living.
            </Typography>
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8 }}>
              Today, we stand as Mumbai & Pune's most trusted name in luxury properties, corporate hospitality, and professional services. Our integrated approach ensures that whether you're seeking your dream home, arranging executive accommodations, or maintaining your property, you receive the same unwavering commitment to excellence.
            </Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
              <Chip icon={<EmojiEmotions />} label="14+ Years of Excellence" color="primary" />
              <Chip icon={<Star />} label="4.9 Rating" color="secondary" />
              <Chip icon={<Verified />} label="Trusted by Thousands" color="success" />
            </Stack>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop"
              alt="Luxury Property"
              sx={{
                width: '100%',
                height: 'auto',
                borderRadius: 4,
                boxShadow: 8,
              }}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Why Choose Marvellous */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h3" align="center" gutterBottom>
          Why Choose Marvellous?
        </Typography>
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {whyChooseUs.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>{item.icon}</Avatar>
                <Box>
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Our Values */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h3" align="center" gutterBottom>
          Our Core Values
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 4 }}>
          The principles that guide everything we do
        </Typography>
        <Grid container spacing={4}>
          {values.map((value, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {value.icon}
                </Box>
                <Typography variant="h5" gutterBottom>
                  {value.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {value.description}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Client Testimonials */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h3" align="center" gutterBottom>
          What Our Clients Say
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 6 }}>
          Real experiences from property owners and guests
        </Typography>
        <Grid container spacing={4}>
          {testimonials.map((client, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ height: '100%', p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>{client.name[0]}</Avatar>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">{client.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{client.role}</Typography>
                  </Box>
                </Box>
                <Typography variant="body2" paragraph sx={{ fontStyle: 'italic' }}>
                  "{client.quote}"
                </Typography>
                <Rating value={client.rating} readOnly size="small" />
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Our Presence */}
      <Paper sx={{ p: 6, mb: 8, background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)', color: 'white' }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h3" gutterBottom sx={{ color: 'white' }}>
              Serving Mumbai & Pune
            </Typography>
            <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8, opacity: 0.9 }}>
              With a strong presence in Maharashtra's two most dynamic cities, we've established ourselves as the go-to partner for luxury real estate and hospitality. From the bustling streets of Mumbai to the serene landscapes of Pune, our portfolio spans the region's most prestigious addresses.
            </Typography>
            <Stack direction="row" spacing={3} sx={{ mt: 3 }}>
              <Box>
                <Typography variant="h2" sx={{ fontWeight: 700 }}>45+</Typography>
                <Typography variant="body1">Properties in Mumbai</Typography>
              </Box>
              <Box>
                <Typography variant="h2" sx={{ fontWeight: 700 }}>32+</Typography>
                <Typography variant="body1">Properties in Pune</Typography>
              </Box>
            </Stack>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
              <Box sx={{ textAlign: 'center' }}>
                <BusinessCenter sx={{ fontSize: 80, opacity: 0.8 }} />
                <Typography variant="h5">Corporate</Typography>
              </Box>
              <Box sx={{ textAlign: 'center' }}>
                <Spa sx={{ fontSize: 80, opacity: 0.8 }} />
                <Typography variant="h5">Luxury</Typography>
              </Box>
              <Box sx={{ textAlign: 'center' }}>
                <Security sx={{ fontSize: 80, opacity: 0.8 }} />
                <Typography variant="h5">Trusted</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Team Section */}
      <Box sx={{ mb: 8 }}>
        <Typography variant="h3" align="center" gutterBottom>
          Meet Our Leadership
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" sx={{ mb: 4 }}>
          Dedicated professionals committed to your satisfaction
        </Typography>
        <Grid container spacing={4}>
          {team.map((member, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ height: '100%', textAlign: 'center' }}>
                <Avatar
                  src={member.avatar}
                  sx={{
                    width: 120,
                    height: 120,
                    mx: 'auto',
                    mt: 3,
                    border: 3,
                    borderColor: 'primary.main',
                  }}
                />
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    {member.name}
                  </Typography>
                  <Typography variant="subtitle1" color="primary.main" gutterBottom>
                    {member.position}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {member.bio}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Mission Statement */}
      <Paper sx={{ p: 6, mb: 8, bgcolor: '#faf7f2', textAlign: 'center', borderRadius: 4 }}>
        <Typography variant="h4" gutterBottom color="primary.main">
          Our Promise
        </Typography>
        <Typography variant="h5" sx={{ maxWidth: 900, mx: 'auto', fontStyle: 'italic', color: '#555', lineHeight: 1.8 }}>
          "To transform the way people experience luxury living by seamlessly integrating world-class real estate, exceptional hospitality, and impeccable service — creating spaces where life's finest moments unfold."
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Chip label="Since 2011" color="primary" sx={{ mx: 1 }} />
          <Chip label="Mumbai • Pune" color="secondary" sx={{ mx: 1 }} />
          <Chip label="1000+ Happy Clients" color="success" sx={{ mx: 1 }} />
        </Box>
      </Paper>

      {/* Call to Action */}
      <Paper sx={{ p: 6, textAlign: 'center', background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)', color: 'white', borderRadius: 4 }}>
        <Typography variant="h3" gutterBottom>
          Ready to Experience Marvellous?
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
          Whether you're looking to buy, sell, rent, or need property services
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button 
            component={Link}
            to="/contact"
            variant="contained" 
            size="large" 
            sx={{ bgcolor: 'white', color: '#9b4d3c', '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}
          >
            Contact Us Today
          </Button>
          <Button 
            component={Link}
            to="/real-estate"
            variant="outlined" 
            size="large" 
            sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
          >
            Explore Properties
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};

export default AboutPage;