import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Box,
  Card,
  CardContent,
  Button,
  Chip,
  Rating,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Tab,
  Tabs,
  Avatar,
  Stack,
  IconButton,  // Added missing import
  TextField,   // Added missing import
} from '@mui/material';
import {
  LocationOn,
  Bed,
  Bathtub,
  SquareFoot,
  Wifi,
  LocalParking,
  Pool,
  FitnessCenter,
  Security,
  AcUnit,
  Microwave,
  Kitchen,
  Check,
  Phone,
  Email,
  Share,
  Favorite,
  FavoriteBorder,
} from '@mui/icons-material';

const PropertyDetailPage = () => {
  const { id } = useParams();
  const [tabValue, setTabValue] = React.useState(0);
  const [favorite, setFavorite] = React.useState(false);

  // Mock property data (in real app, fetch based on id)
  const property = {
    id: 1,
    title: 'Luxury Corporate Suite',
    type: 'Guest House',
    location: 'Downtown, New York',
    price: '$450',
    images: [
      'https://images.unsplash.com/photo-1598928506390-45a8fea8d101?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
    ],
    rating: 4.9,
    reviews: 124,
    beds: 2,
    baths: 2,
    sqft: 1200,
    description: 'Experience luxury living in this stunning corporate suite located in the heart of downtown. Perfect for business travelers and executives, this property offers unparalleled comfort and convenience.',
    amenities: [
      'High-Speed WiFi',
      'Free Parking',
      'Swimming Pool',
      'Fitness Center',
      '24/7 Security',
      'Air Conditioning',
      'Fully Equipped Kitchen',
      'Smart TV',
      'Washer/Dryer',
      'Room Service',
    ],
    services: ['Housekeeping', 'Concierge', 'Airport Transfer'],
    host: {
      name: 'Marvelous Hospitality',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
      rating: 4.9,
      properties: 25,
    },
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Navigation */}
      <Box sx={{ mb: 3 }}>
        <Link to="/hospitality" style={{ textDecoration: 'none', color: 'inherit' }}>
          ← Back to listings
        </Link>
      </Box>

      {/* Image Gallery */}
      <Grid container spacing={1} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <img
            src={property.images[0]}
            alt={property.title}
            style={{ width: '100%', height: '500px', objectFit: 'cover', borderRadius: '12px' }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <Grid container spacing={1}>
            {property.images.slice(1).map((img, index) => (
              <Grid item xs={12} key={index}>
                <img
                  src={img}
                  alt={`${property.title} ${index + 2}`}
                  style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '12px' }}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>

      {/* Main Content */}
      <Grid container spacing={4}>
        {/* Left Column */}
        <Grid item xs={12} md={8}>
          {/* Title and Actions */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
            <Box>
              <Typography variant="h4" component="h1" gutterBottom>
                {property.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                <Chip label={property.type} color="primary" />
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <LocationOn sx={{ fontSize: 18, color: 'text.secondary', mr: 0.5 }} />
                  <Typography variant="body1" color="text.secondary">
                    {property.location}
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box>
              <IconButton onClick={() => setFavorite(!favorite)}>
                {favorite ? <Favorite color="error" /> : <FavoriteBorder />}
              </IconButton>
              <IconButton>
                <Share />
              </IconButton>
            </Box>
          </Box>

          {/* Rating */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Rating value={property.rating} precision={0.1} readOnly />
            <Typography variant="body1" sx={{ ml: 1, fontWeight: 'bold' }}>
              {property.rating}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              ({property.reviews} reviews)
            </Typography>
          </Box>

          {/* Key Features */}
          <Paper sx={{ p: 3, mb: 4 }}>
            <Grid container spacing={3}>
              <Grid item xs={4} sm={2}>
                <Box sx={{ textAlign: 'center' }}>
                  <Bed sx={{ fontSize: 28, color: 'primary.main', mb: 1 }} />
                  <Typography variant="body2">{property.beds} Beds</Typography>
                </Box>
              </Grid>
              <Grid item xs={4} sm={2}>
                <Box sx={{ textAlign: 'center' }}>
                  <Bathtub sx={{ fontSize: 28, color: 'primary.main', mb: 1 }} />
                  <Typography variant="body2">{property.baths} Baths</Typography>
                </Box>
              </Grid>
              <Grid item xs={4} sm={2}>
                <Box sx={{ textAlign: 'center' }}>
                  <SquareFoot sx={{ fontSize: 28, color: 'primary.main', mb: 1 }} />
                  <Typography variant="body2">{property.sqft} sqft</Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>

          {/* Tabs */}
          <Box sx={{ mb: 4 }}>
            <Tabs value={tabValue} onChange={handleTabChange}>
              <Tab label="Description" />
              <Tab label="Amenities" />
              <Tab label="Reviews" />
            </Tabs>
            <Divider />
            <Box sx={{ py: 3 }}>
              {tabValue === 0 && (
                <Typography variant="body1">{property.description}</Typography>
              )}
              {tabValue === 1 && (
                <Grid container spacing={2}>
                  {property.amenities.map((amenity, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Check color="success" fontSize="small" />
                        <Typography variant="body2">{amenity}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              )}
              {tabValue === 2 && (
                <Typography variant="body1">Reviews coming soon...</Typography>
              )}
            </Box>
          </Box>

          {/* Host Info */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Hosted by
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar src={property.host.avatar} sx={{ width: 60, height: 60 }} />
              <Box>
                <Typography variant="subtitle1">{property.host.name}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Rating value={property.host.rating} size="small" readOnly />
                  <Typography variant="body2" color="text.secondary">
                    {property.host.properties} properties
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Right Column - Booking Card */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
            <Typography variant="h4" color="primary.main" gutterBottom>
              {property.price}
              <Typography component="span" variant="body1" color="text.secondary">
                /night
              </Typography>
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Typography variant="subtitle1" gutterBottom>
              Select dates
            </Typography>
            <Grid container spacing={1} sx={{ mb: 3 }}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Check-in"
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Check-out"
                  InputLabelProps={{ shrink: true }}
                  size="small"
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              type="number"
              label="Guests"
              defaultValue={1}
              InputProps={{ inputProps: { min: 1 } }}
              size="small"
              sx={{ mb: 3 }}
            />

            <Button
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              sx={{ mb: 2 }}
            >
              Check Availability
            </Button>

            <Button
              fullWidth
              variant="outlined"
              color="primary"
              startIcon={<Phone />}
            >
              Contact Host
            </Button>

            <Divider sx={{ my: 3 }} />

            <List dense>
              <ListItem>
                <ListItemText primary="Cleaning fee" secondary="$50" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Service fee" secondary="$30" />
              </ListItem>
              <ListItem>
                <ListItemText primary="Total (for 1 night)" secondary="$530" />
              </ListItem>
            </List>

            <Typography variant="caption" color="text.secondary" display="block" align="center">
              You won't be charged yet
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default PropertyDetailPage;