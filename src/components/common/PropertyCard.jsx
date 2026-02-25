import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Rating,
  CardActions,
  Button,
} from '@mui/material';
import {
  Favorite,
  FavoriteBorder,
  LocationOn,
  Bed,
  Bathtub,
  SquareFoot,
} from '@mui/icons-material';

const PropertyCard = ({ property }) => {
  const navigate = useNavigate();
  const [favorite, setFavorite] = React.useState(false);

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <CardMedia
        component="img"
        height="200"
        image={property.image}
        alt={property.title}
        sx={{ cursor: 'pointer' }}
        onClick={() => navigate(`/property/${property.id}`)}
      />
      
      {/* Favorite Button */}
      <IconButton
        sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'white' }}
        onClick={() => setFavorite(!favorite)}
      >
        {favorite ? <Favorite color="error" /> : <FavoriteBorder />}
      </IconButton>

      {/* Property Type Chip */}
      <Chip
        label={property.type}
        size="small"
        sx={{
          position: 'absolute',
          top: 8,
          left: 8,
          bgcolor: 'primary.main',
          color: 'white',
        }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="h3" noWrap>
          {property.title}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <LocationOn sx={{ fontSize: 16, color: 'text.secondary', mr: 0.5 }} />
          <Typography variant="body2" color="text.secondary">
            {property.location}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Rating value={property.rating} precision={0.1} size="small" readOnly />
          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            ({property.reviews || 0})
          </Typography>
        </Box>

        {/* Property Features */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          {property.beds && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Bed sx={{ fontSize: 18, mr: 0.5, color: 'text.secondary' }} />
              <Typography variant="body2">{property.beds} Beds</Typography>
            </Box>
          )}
          {property.baths && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Bathtub sx={{ fontSize: 18, mr: 0.5, color: 'text.secondary' }} />
              <Typography variant="body2">{property.baths} Baths</Typography>
            </Box>
          )}
          {property.sqft && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <SquareFoot sx={{ fontSize: 18, mr: 0.5, color: 'text.secondary' }} />
              <Typography variant="body2">{property.sqft} sqft</Typography>
            </Box>
          )}
        </Box>

        {/* Price */}
        <Typography variant="h6" color="primary.main" fontWeight="bold">
          {property.price}
          {property.type === 'For Sale' ? '' : property.type.includes('night') ? '' : '/night'}
        </Typography>

        {/* Services */}
        <Box sx={{ display: 'flex', gap: 0.5, mt: 1, flexWrap: 'wrap' }}>
          {property.services?.map((service, index) => (
            <Chip key={index} label={service} size="small" variant="outlined" />
          ))}
        </Box>
      </CardContent>

      <CardActions>
        <Button size="small" color="primary" onClick={() => navigate(`/property/${property.id}`)}>
          View Details
        </Button>
        <Button size="small" color="secondary">
          Inquire
        </Button>
      </CardActions>
    </Card>
  );
};

export default PropertyCard;