import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Box,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Button,
  Chip,
  Stack,
  Pagination,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  InputAdornment,
  Divider,
  Avatar,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Fade,
  Grow,
  Zoom,
  Badge,
  Alert,
  useTheme,
} from '@mui/material';
import {
  Search,
  LocationOn,
  Home,
  Business,
  Apartment,
  Hotel,
  Weekend,
  TrendingUp,
  ArrowForward,
  ArrowBack,
  ArrowDownward,
  Favorite,
  FavoriteBorder,
  Bed,
  Bathtub,
  SquareFoot,
  Star,
  Shield,
  Speed,
  Pool,
  Wifi,
  LocalParking,
  FitnessCenter,
  Restaurant,
  Spa,
  CheckCircle,
  Instagram,
  Facebook,
  Twitter,
  LinkedIn,
  Phone,
  Email,
  AccessTime,
  Verified,
} from '@mui/icons-material';
import { keyframes } from '@emotion/react';

// Animations from ContactPage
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

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const zoomIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const rotateIn = keyframes`
  from {
    opacity: 0;
    transform: rotate(-10deg) scale(0.9);
  }
  to {
    opacity: 1;
    transform: rotate(0) scale(1);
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

const wave = keyframes`
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(5deg); }
  75% { transform: rotate(-5deg); }
`;

const kenBurns = keyframes`
  0% { transform: scale(1); }
  100% { transform: scale(1.15); }
`;

const floatHorizontal = keyframes`
  0% { transform: translateX(0px); }
  50% { transform: translateX(-15px); }
  100% { transform: translateX(0px); }
`;

// Updated property data with Sale/Rent/Buy/Corporate properties for Mumbai and Pune
const allProperties = [
  // Mumbai Properties - Sale
  {
    id: 1,
    title: 'Luxury 3BHK Sea View Apartment',
    type: 'Sale',
    location: 'Mumbai',
    price: '₹2.5 Cr',
    originalPrice: '₹2.8 Cr',
    image: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&h=600&fit=crop',
    rating: 4.8,
    reviews: 89,
    beds: 3,
    baths: 2,
    sqft: 1850,
    featured: true,
    amenities: ['Pool', 'Gym', 'Parking', 'Security'],
    agent: {
      name: 'Priya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108777-296d5a4e83b8?w=100&h=100&fit=crop',
    },
    area: 'Bandra West',
    description: 'Luxurious 3BHK apartment with breathtaking sea views and modern amenities.'
  },
  {
    id: 2,
    title: '4BHK Luxury Villa',
    type: 'Sale',
    location: 'Mumbai',
    price: '₹8.9 Cr',
    originalPrice: '₹9.5 Cr',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
    rating: 4.9,
    reviews: 56,
    beds: 4,
    baths: 4,
    sqft: 3500,
    featured: true,
    amenities: ['Pool', 'Garden', 'Gym', 'Spa', 'Security'],
    agent: {
      name: 'Rajesh Kumar',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    area: 'Juhu',
    description: 'Stunning beachfront villa with private pool and panoramic sea views.'
  },
  {
    id: 3,
    title: '2BHK Modern Apartment',
    type: 'Sale',
    location: 'Mumbai',
    price: '₹1.2 Cr',
    originalPrice: '₹1.35 Cr',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop',
    rating: 4.6,
    reviews: 42,
    beds: 2,
    baths: 2,
    sqft: 1100,
    featured: false,
    amenities: ['Gym', 'Parking', 'Power Backup'],
    agent: {
      name: 'Anita Desai',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    area: 'Andheri East',
    description: 'Well-designed 2BHK apartment in a prime location with excellent connectivity.'
  },

  // Mumbai Properties - Rent
  {
    id: 4,
    title: '3BHK Fully Furnished Apartment',
    type: 'Rent',
    location: 'Mumbai',
    price: '₹65,000/month',
    originalPrice: '₹75,000/month',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
    rating: 4.7,
    reviews: 67,
    beds: 3,
    baths: 3,
    sqft: 1500,
    featured: true,
    amenities: ['Furnished', 'Pool', 'Gym', 'Parking'],
    agent: {
      name: 'Vikram Mehta',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
    area: 'Worli',
    description: 'Luxurious furnished apartment with premium amenities and sea views.'
  },
  {
    id: 5,
    title: '2BHK Semi-Furnished Apartment',
    type: 'Rent',
    location: 'Mumbai',
    price: '₹42,000/month',
    originalPrice: '₹48,000/month',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
    rating: 4.5,
    reviews: 38,
    beds: 2,
    baths: 2,
    sqft: 1050,
    featured: false,
    amenities: ['Semi-Furnished', 'Parking', 'Gym'],
    agent: {
      name: 'Amit Shah',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
    area: 'Powai',
    description: 'Spacious 2BHK in the heart of Powai, close to lakes and business parks.'
  },
  {
    id: 6,
    title: '1BHK Studio Apartment',
    type: 'Rent',
    location: 'Mumbai',
    price: '₹28,000/month',
    originalPrice: '₹32,000/month',
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop',
    rating: 4.4,
    reviews: 51,
    beds: 1,
    baths: 1,
    sqft: 600,
    featured: false,
    amenities: ['Furnished', 'WiFi', 'Gym'],
    agent: {
      name: 'Neha Gupta',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    },
    area: 'Lower Parel',
    description: 'Compact and modern studio perfect for young professionals.'
  },

  // Mumbai Properties - Buy
  {
    id: 7,
    title: 'Commercial Office Space',
    type: 'Buy',
    location: 'Mumbai',
    price: '₹4.5 Cr',
    originalPrice: '₹5 Cr',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    rating: 4.8,
    reviews: 23,
    beds: 0,
    baths: 3,
    sqft: 2200,
    featured: true,
    amenities: ['Conference Room', 'Parking', 'Security'],
    agent: {
      name: 'Sanjay Patel',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
    },
    area: 'BKC',
    description: 'Premium commercial space in India\'s financial hub, ideal for corporate offices.'
  },
  {
    id: 8,
    title: 'Retail Shop',
    type: 'Buy',
    location: 'Mumbai',
    price: '₹2.8 Cr',
    originalPrice: '₹3.2 Cr',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    rating: 4.6,
    reviews: 15,
    beds: 0,
    baths: 1,
    sqft: 500,
    featured: false,
    amenities: ['High Footfall', 'Parking'],
    agent: {
      name: 'Deepa Krishnan',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop',
    },
    area: 'Colaba',
    description: 'High-visibility retail space in Mumbai\'s most popular shopping district.'
  },

  // Mumbai Properties - Corporate
  {
    id: 19,
    title: 'Executive Corporate Suite',
    type: 'Corporate',
    location: 'Mumbai',
    price: '₹15,000/night',
    originalPrice: '₹18,000/night',
    image: 'https://images.unsplash.com/photo-1598928506390-45a8fea8d101?w=800&h=600&fit=crop',
    rating: 4.9,
    reviews: 78,
    beds: 3,
    baths: 3,
    sqft: 2000,
    featured: true,
    amenities: ['Room Service', 'Conference Room', 'WiFi', 'Gym'],
    agent: {
      name: 'Rahul Singh',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    },
    area: 'BKC',
    description: 'Luxurious corporate suite with business center and premium amenities.'
  },
  {
    id: 20,
    title: 'Corporate Guest House',
    type: 'Corporate',
    location: 'Mumbai',
    price: '₹12,000/night',
    originalPrice: '₹14,000/night',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
    rating: 4.8,
    reviews: 62,
    beds: 2,
    baths: 2,
    sqft: 1500,
    featured: false,
    amenities: ['Business Center', 'Gym', 'WiFi', 'Parking'],
    agent: {
      name: 'Pooja Malhotra',
      avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&h=100&fit=crop',
    },
    area: 'Andheri East',
    description: 'Premium corporate guest house for business travelers.'
  },

  // Pune Properties - Sale
  {
    id: 9,
    title: '3BHK Premium Apartment',
    type: 'Sale',
    location: 'Pune',
    price: '₹1.5 Cr',
    originalPrice: '₹1.7 Cr',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
    rating: 4.7,
    reviews: 67,
    beds: 3,
    baths: 3,
    sqft: 1650,
    featured: true,
    amenities: ['Pool', 'Gym', 'Club House', 'Parking'],
    agent: {
      name: 'Sanjay Joshi',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
    },
    area: 'Koregaon Park',
    description: 'Spacious apartment in Pune\'s most elite neighborhood with world-class amenities.'
  },
  {
    id: 10,
    title: '4BHK Independent House',
    type: 'Sale',
    location: 'Pune',
    price: '₹2.8 Cr',
    originalPrice: '₹3.2 Cr',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
    rating: 4.8,
    reviews: 34,
    beds: 4,
    baths: 4,
    sqft: 2800,
    featured: true,
    amenities: ['Garden', 'Parking', 'Security', 'Modular Kitchen'],
    agent: {
      name: 'Rajeshwari Patil',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&h=100&fit=crop',
    },
    area: 'Kalyani Nagar',
    description: 'Beautiful independent house with garden, perfect for large families.'
  },
  {
    id: 11,
    title: '2BHK Affordable Apartment',
    type: 'Sale',
    location: 'Pune',
    price: '₹85 Lakhs',
    originalPrice: '₹95 Lakhs',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop',
    rating: 4.5,
    reviews: 28,
    beds: 2,
    baths: 2,
    sqft: 1050,
    featured: false,
    amenities: ['Parking', 'Security', 'Power Backup'],
    agent: {
      name: 'Amit Shah',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
    area: 'Wakad',
    description: 'Affordable 2BHK in a rapidly developing area with great connectivity.'
  },

  // Pune Properties - Rent
  {
    id: 12,
    title: '3BHK Fully Furnished',
    type: 'Rent',
    location: 'Pune',
    price: '₹38,000/month',
    originalPrice: '₹45,000/month',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
    rating: 4.6,
    reviews: 42,
    beds: 3,
    baths: 3,
    sqft: 1450,
    featured: true,
    amenities: ['Furnished', 'Gym', 'Pool', 'Parking'],
    agent: {
      name: 'Pooja Deshmukh',
      avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&h=100&fit=crop',
    },
    area: 'Hinjewadi',
    description: 'Perfect for IT professionals, close to major tech parks with modern amenities.'
  },
  {
    id: 13,
    title: '2BHK Semi-Furnished',
    type: 'Rent',
    location: 'Pune',
    price: '₹22,000/month',
    originalPrice: '₹25,000/month',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
    rating: 4.4,
    reviews: 45,
    beds: 2,
    baths: 2,
    sqft: 1100,
    featured: false,
    amenities: ['Parking', 'Security', 'Power Backup'],
    agent: {
      name: 'Karan Singh',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
    area: 'Aundh',
    description: 'Well-maintained 2BHK in a prime residential area close to all amenities.'
  },
  {
    id: 14,
    title: '1BHK Furnished Apartment',
    type: 'Rent',
    location: 'Pune',
    price: '₹16,000/month',
    originalPrice: '₹18,000/month',
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop',
    rating: 4.3,
    reviews: 52,
    beds: 1,
    baths: 1,
    sqft: 650,
    featured: false,
    amenities: ['Furnished', 'WiFi', 'Gym'],
    agent: {
      name: 'Neha Gupta',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    },
    area: 'Viman Nagar',
    description: 'Compact and modern apartment ideal for singles or couples.'
  },

  // Pune Properties - Buy
  {
    id: 15,
    title: 'Commercial Shop',
    type: 'Buy',
    location: 'Pune',
    price: '₹1.8 Cr',
    originalPrice: '₹2.1 Cr',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    rating: 4.6,
    reviews: 19,
    beds: 0,
    baths: 1,
    sqft: 600,
    featured: true,
    amenities: ['High Footfall', 'Parking', 'Security'],
    agent: {
      name: 'Vikram Mehta',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
    area: 'Viman Nagar',
    description: 'High-visibility retail space in Pune\'s busiest shopping district.'
  },
  {
    id: 16,
    title: 'Office Space',
    type: 'Buy',
    location: 'Pune',
    price: '₹2.2 Cr',
    originalPrice: '₹2.5 Cr',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    rating: 4.7,
    reviews: 14,
    beds: 0,
    baths: 2,
    sqft: 1200,
    featured: false,
    amenities: ['Conference Room', 'Parking', 'Security'],
    agent: {
      name: 'Sanjay Joshi',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
    },
    area: 'Magarpatta',
    description: 'Modern office space in Pune\'s premier IT park, ready to move in.'
  },
  {
    id: 17,
    title: 'Penthouse with Terrace',
    type: 'Sale',
    location: 'Pune',
    price: '₹2.1 Cr',
    originalPrice: '₹2.4 Cr',
    image: 'https://images.unsplash.com/photo-1598928506390-45a8fea8d101?w=800&h=600&fit=crop',
    rating: 4.9,
    reviews: 28,
    beds: 3,
    baths: 3,
    sqft: 2100,
    featured: true,
    amenities: ['Private Terrace', 'Pool', 'Gym', 'Club House'],
    agent: {
      name: 'Rajesh Kumar',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    area: 'Wakad',
    description: 'Luxurious penthouse with private terrace and panoramic city views.'
  },

  // Pune Properties - Corporate
  {
    id: 21,
    title: 'Business Executive Suite',
    type: 'Corporate',
    location: 'Pune',
    price: '₹10,000/night',
    originalPrice: '₹12,000/night',
    image: 'https://images.unsplash.com/photo-1598928506390-45a8fea8d101?w=800&h=600&fit=crop',
    rating: 4.8,
    reviews: 44,
    beds: 2,
    baths: 2,
    sqft: 1400,
    featured: true,
    amenities: ['Conference Room', 'WiFi', 'Gym', 'Business Center'],
    agent: {
      name: 'Karan Johar',
      avatar: 'https://images.unsplash.com/photo-1531427186111-516fd60ff1bc?w=100&h=100&fit=crop',
    },
    area: 'Hinjewadi',
    description: 'Executive suite designed for business travelers with work-friendly amenities.'
  },
  {
    id: 22,
    title: 'Corporate Apartment',
    type: 'Corporate',
    location: 'Pune',
    price: '₹9,500/night',
    originalPrice: '₹11,000/night',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
    rating: 4.7,
    reviews: 36,
    beds: 2,
    baths: 2,
    sqft: 1300,
    featured: false,
    amenities: ['Kitchen', 'WiFi', 'Parking', 'Gym'],
    agent: {
      name: 'Anjali Mehta',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    },
    area: 'Koregaon Park',
    description: 'Fully furnished corporate apartment for extended business stays.'
  }
];

// Updated property types to include Corporate
const propertyTypes = ['All', 'Sale', 'Rent', 'Buy', 'Corporate'];

// Locations
const locations = ['All', 'Mumbai', 'Pune'];

// Featured cities with images
const featuredCities = [
  {
    name: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600&h=400&fit=crop',
    count: 8,
    color: '#9b4d3c',
  },
  {
    name: 'Pune',
    image: 'https://images.unsplash.com/photo-1560439514-4e9645039924?w=600&h=400&fit=crop',
    count: 9,
    color: '#d49b7b',
  },
];

// Amenities icons
const amenityIcons = {
  Pool: <Pool />,
  Gym: <FitnessCenter />,
  Parking: <LocalParking />,
  WiFi: <Wifi />,
  'Conference Room': <Business />,
  Security: <Shield />,
  Garden: <Spa />,
  'Room Service': <Restaurant />,
  'Beach access': <Pool />,
  Furnished: <Home />,
  'Semi-Furnished': <Home />,
  Backyard: <Weekend />,
  Garage: <LocalParking />,
  Concierge: <Hotel />,
  Elevators: <Business />,
  'Business Center': <Business />,
  Kitchen: <Restaurant />,
  'Club House': <Business />,
  'Power Backup': <Speed />,
  'High Footfall': <TrendingUp />,
  'Private Terrace': <Weekend />,
};

const RealEstatePage = () => {
  const theme = useTheme();
  const [filters, setFilters] = useState({
    type: 'All',
    location: 'All',
    dealType: 'all',
    searchTerm: '',
  });
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [focusedField, setFocusedField] = useState(null);
  const [subscribed, setSubscribed] = useState(false);
  const itemsPerPage = 6;

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setPage(1);
  };

  const handleDealTypeChange = (event, newDealType) => {
    if (newDealType !== null) {
      setFilters({ ...filters, dealType: newDealType });
      setPage(1);
    }
  };

  const handleCityClick = (city) => {
    setSelectedCity(city.name);
    setFilters({ ...filters, location: city.name });
  };

  const toggleFavorite = (propertyId) => {
    if (favorites.includes(propertyId)) {
      setFavorites(favorites.filter(id => id !== propertyId));
    } else {
      setFavorites([...favorites, propertyId]);
    }
  };

  const handleSubscribe = () => {
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
  };

  // Filter properties based on selected criteria
  const filteredProperties = allProperties.filter((property) => {
    // Search term filter
    if (filters.searchTerm && !property.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
        !property.location.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
        !(property.area && property.area.toLowerCase().includes(filters.searchTerm.toLowerCase()))) {
      return false;
    }
    
    // Property type filter (Sale/Rent/Buy/Corporate)
    if (filters.type !== 'All' && property.type !== filters.type) return false;
    
    // Location filter (Mumbai/Pune)
    if (filters.location !== 'All' && property.location !== filters.location) return false;
    
    // Deal type filter (matches with property type)
    if (filters.dealType !== 'all') {
      if (filters.dealType === 'sale' && property.type !== 'Sale') return false;
      if (filters.dealType === 'rent' && property.type !== 'Rent') return false;
      if (filters.dealType === 'buy' && property.type !== 'Buy') return false;
      if (filters.dealType === 'corporate' && property.type !== 'Corporate') return false;
    }
    
    return true;
  });

  const paginatedProperties = filteredProperties.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  // Update city counts based on actual filtered data
  const getCityCount = (cityName) => {
    return allProperties.filter(p => p.location === cityName).length;
  };

  const updatedFeaturedCities = featuredCities.map(city => ({
    ...city,
    count: getCityCount(city.name)
  }));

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
      {/* Floating Particles Background from ContactPage */}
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

      {/* Hero Section with ContactPage animations */}
      <Box
        sx={{
          position: 'relative',
          height: '90vh',
          minHeight: 700,
          overflow: 'hidden',
          mb: 4,
        }}
      >
        {/* Dynamic Video Background with Overlay */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(155,77,60,0.3) 100%)',
              zIndex: 1,
            }
          }}
        >
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&h=1080&fit=crop"
            alt="Luxury Modern Apartment"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              animation: `${kenBurns} 25s ease-in-out infinite alternate`,
            }}
          />
        </Box>

        {/* Animated Floating Geometric Shapes from ContactPage */}
        <Box
          sx={{
            position: 'absolute',
            top: '15%',
            right: '10%',
            width: '200px',
            height: '200px',
            borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
            background: 'linear-gradient(135deg, rgba(212,155,123,0.2) 0%, rgba(155,77,60,0.1) 100%)',
            animation: `${float} 12s ease-in-out infinite, ${rotate} 30s linear infinite`,
            zIndex: 2,
            filter: 'blur(20px)',
          }}
        />
        
        <Box
          sx={{
            position: 'absolute',
            bottom: '10%',
            left: '5%',
            width: '300px',
            height: '300px',
            borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
            background: 'linear-gradient(135deg, rgba(155,77,60,0.15) 0%, rgba(212,155,123,0.1) 100%)',
            animation: `${floatHorizontal} 15s ease-in-out infinite, ${rotate} 40s linear infinite reverse`,
            zIndex: 2,
            filter: 'blur(25px)',
          }}
        />

        {/* Animated Particles from ContactPage */}
        {[...Array(20)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              borderRadius: '50%',
              background: `rgba(212,155,123,${Math.random() * 0.3 + 0.2})`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `${float} ${Math.random() * 8 + 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              zIndex: 2,
            }}
          />
        ))}

        {/* Main Content with ContactPage animations */}
        <Container
          maxWidth="xl"
          sx={{
            position: 'relative',
            zIndex: 3,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            color: 'white',
          }}
        >
          <Fade in={true} timeout={1000}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={8}>
                <Box>
                  {/* Animated Badge with ContactPage animations */}
                  <Box
                    sx={{
                      display: 'inline-block',
                      mb: 3,
                      px: 3,
                      py: 1,
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: 30,
                      border: '1px solid rgba(255,255,255,0.2)',
                      animation: `${slideDown} 0.8s ease-out`,
                      '&:hover': {
                        animation: `${tada} 1s ease-in-out`,
                      },
                    }}
                  >
                    <Typography variant="body2" sx={{ letterSpacing: 2 }}>
                      ✦ PREMIUM REAL ESTATE ✦
                    </Typography>
                  </Box>

                  {/* Main Heading with ContactPage animations */}
                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: '3rem', md: '5.5rem' },
                      fontWeight: 800,
                      mb: 2,
                      lineHeight: 1.1,
                      textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                      animation: `${rotateIn} 1s ease-out`,
                      '&:hover': {
                        transform: 'scale(1.02)',
                        filter: 'drop-shadow(0 0 20px rgba(212,155,123,0.3))',
                      },
                      transition: 'all 0.3s',
                    }}
                  >
                    Find Your
                    <Box 
                      component="span" 
                      sx={{ 
                        color: '#d49b7b', 
                        display: 'block',
                        background: 'linear-gradient(135deg, #d49b7b, #f5e6d3)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      Dream Home
                    </Box>
                  </Typography>
                  
                  {/* Subtitle with ContactPage animations */}
                  <Typography
                    variant="h4"
                    sx={{
                      fontSize: { xs: '1.3rem', md: '2rem' },
                      fontWeight: 300,
                      mb: 4,
                      opacity: 0.9,
                      maxWidth: 600,
                      animation: `${slideUp} 0.8s ease-out 0.2s both`,
                      '&:hover': {
                        color: '#d49b7b',
                        transform: 'scale(1.02)',
                      },
                      transition: 'all 0.3s',
                    }}
                  >
                    Luxury properties in Mumbai & Pune tailored to your lifestyle
                  </Typography>
                  
                  {/* Search Bar with ContactPage shimmer effect */}
                  <Paper
                    sx={{
                      p: 1,
                      maxWidth: 600,
                      borderRadius: 4,
                      bgcolor: 'rgba(255,255,255,0.95)',
                      backdropFilter: 'blur(10px)',
                      mb: 3,
                      boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      animation: `${zoomIn} 0.8s ease-out 0.4s both`,
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: '-100%',
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                        animation: `${shimmer} 3s infinite`,
                      },
                      '&:hover': {
                        transform: 'scale(1.02)',
                        boxShadow: '0 30px 60px rgba(212,155,123,0.4)',
                      },
                      transition: 'all 0.3s',
                    }}
                  >
                    <Grid container spacing={1}>
                      <Grid item xs={12} sm={8}>
                        <TextField
                          fullWidth
                          placeholder="Search by location, area, or property type..."
                          variant="standard"
                          value={filters.searchTerm}
                          onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                          onFocus={() => setFocusedField('search')}
                          onBlur={() => setFocusedField(null)}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Search sx={{ color: '#9b4d3c' }} />
                              </InputAdornment>
                            ),
                            disableUnderline: true,
                            sx: { 
                              px: 2, 
                              py: 1.5, 
                              fontSize: '1.1rem',
                              transition: 'all 0.3s',
                              transform: focusedField === 'search' ? 'scale(1.02)' : 'scale(1)',
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Button
                          fullWidth
                          variant="contained"
                          sx={{
                            height: '100%',
                            background: 'linear-gradient(135deg, #9b4d3c, #d49b7b)',
                            borderRadius: 3,
                            py: 1.5,
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            animation: `${pulse} 2s ease-in-out infinite`,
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
                              background: 'linear-gradient(135deg, #7a3b2e, #b37a5c)',
                              transform: 'scale(1.05)',
                              '&::before': {
                                left: '100%',
                              },
                            },
                            transition: 'all 0.3s',
                          }}
                        >
                          Search
                        </Button>
                      </Grid>
                    </Grid>
                  </Paper>
                  
                  {/* Location Chips with ContactPage animations */}
                  <Stack direction="row" spacing={2} sx={{ animation: `${fadeIn} 1s ease-out 0.6s both` }}>
                    <Chip 
                      label="Mumbai" 
                      icon={<LocationOn />}
                      onClick={() => handleFilterChange('location', 'Mumbai')}
                      sx={{ 
                        bgcolor: 'rgba(255,255,255,0.15)', 
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.3)',
                        animation: `${pulse} 3s ease-in-out infinite`,
                        '&:hover': {
                          bgcolor: '#d49b7b',
                          transform: 'scale(1.1)',
                        },
                        transition: 'all 0.3s',
                      }} 
                    />
                    <Chip 
                      label="Pune" 
                      icon={<LocationOn />}
                      onClick={() => handleFilterChange('location', 'Pune')}
                      sx={{ 
                        bgcolor: 'rgba(255,255,255,0.15)', 
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.3)',
                        animation: `${pulse} 3s ease-in-out infinite 0.2s`,
                        '&:hover': {
                          bgcolor: '#d49b7b',
                          transform: 'scale(1.1)',
                        },
                        transition: 'all 0.3s',
                      }} 
                    />
                  </Stack>
                </Box>
              </Grid>
            </Grid>
          </Fade>
        </Container>

        {/* Modern Weather Card with ContactPage animations */}
        <Box
          sx={{
            position: 'absolute',
            top: 40,
            right: 40,
            zIndex: 3,
            display: { xs: 'none', md: 'block' },
          }}
        >
          <Zoom in={true} timeout={1500}>
            <Paper
              sx={{
                p: 2.5,
                bgcolor: 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: 4,
                minWidth: 160,
                border: '1px solid rgba(255,255,255,0.3)',
                animation: `${float} 4s ease-in-out infinite`,
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                '&:hover': {
                  animation: `${heartbeat} 1s ease-in-out`,
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 700, color: '#9b4d3c', lineHeight: 1 }}>
                    18°C
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Sunny • Perfect for viewing
                  </Typography>
                </Box>
                <Box sx={{ fontSize: '3rem', animation: `${rotate} 10s linear infinite` }}>
                  ☀️
                </Box>
              </Box>
            </Paper>
          </Zoom>
        </Box>

        {/* Floating Stats Card with ContactPage animations */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 100,
            right: 40,
            zIndex: 3,
            display: { xs: 'none', md: 'block' },
          }}
        >
          <Zoom in={true} timeout={1800}>
            <Paper
              sx={{
                p: 2,
                bgcolor: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(10px)',
                borderRadius: 4,
                minWidth: 200,
                border: '1px solid rgba(255,255,255,0.3)',
                animation: `${floatHorizontal} 5s ease-in-out infinite`,
                '&:hover': {
                  transform: 'scale(1.05)',
                  boxShadow: '0 20px 40px rgba(155,77,60,0.3)',
                },
                transition: 'all 0.3s',
              }}
            >
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Properties</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#9b4d3c' }}>500+</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Clients</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#9b4d3c' }}>1000+</Typography>
                </Grid>
              </Grid>
            </Paper>
          </Zoom>
        </Box>

        {/* Animated Scroll Indicator with ContactPage animations */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
            color: 'white',
            textAlign: 'center',
            animation: `${bounce} 2s ease-in-out infinite`,
            cursor: 'pointer',
            '&:hover .MuiSvgIcon-root': {
              animation: `${wave} 0.5s ease-in-out`,
            },
          }}
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <Typography variant="caption" sx={{ display: 'block', mb: 0.5, opacity: 0.8, letterSpacing: 2 }}>
            EXPLORE
          </Typography>
          <ArrowDownward sx={{ fontSize: 20 }} />
        </Box>
      </Box>

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header with ContactPage animations */}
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
              ✦ FIND YOUR DREAM PROPERTY ✦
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
              Explore Properties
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
              Discover luxury properties in Mumbai and Pune tailored to your lifestyle and investment needs
            </Typography>
          </Box>
        </Fade>

        {/* Enhanced Welcome Message with ContactPage animations */}
        <Grow in={true} timeout={1000}>
          <Paper
            sx={{
              p: 5,
              mb: 6,
              background: 'linear-gradient(135deg, #ffffff 0%, #faf7f2 100%)',
              borderRadius: 4,
              boxShadow: '0 20px 60px rgba(155,77,60,0.15)',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid rgba(155,77,60,0.1)',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -100,
                right: -100,
                width: 300,
                height: 300,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(155,77,60,0.1) 0%, transparent 70%)',
                animation: `${float} 8s ease-in-out infinite`,
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: -100,
                left: -100,
                width: 300,
                height: 300,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(212,155,123,0.1) 0%, transparent 70%)',
                animation: `${float} 10s ease-in-out infinite reverse`,
              },
            }}
          >
            <Grid container spacing={3} alignItems="center" sx={{ position: 'relative', zIndex: 1 }}>
              <Grid item xs={12} md={8}>
                <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, color: 'primary.main' }}>
                  Welcome to Marvelous Real Estate
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ lineHeight: 1.8, fontWeight: 400 }}>
                  Your trusted partner in finding the perfect property in Mumbai and Pune. 
                  With over 15 years of experience, we've helped thousands of families and 
                  businesses find their dream spaces.
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Badge 
                    badgeContent={favorites.length} 
                    color="primary"
                    sx={{
                      '& .MuiBadge-badge': {
                        animation: favorites.length > 0 ? `${pulse} 1s ease-in-out infinite` : 'none',
                      }
                    }}
                  >
                    <IconButton 
                      sx={{ 
                        bgcolor: 'rgba(155,77,60,0.1)', 
                        '&:hover': { bgcolor: 'rgba(155,77,60,0.2)', transform: 'scale(1.1)' },
                        transition: 'all 0.3s',
                      }}
                    >
                      <Favorite sx={{ color: 'primary.main' }} />
                    </IconButton>
                  </Badge>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grow>

        {/* Enhanced Featured Cities with ContactPage animations */}
        <Box sx={{ mb: 8 }}>
          <Typography 
            variant="h2" 
            sx={{ 
              fontWeight: 700, 
              mb: 4,
              background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Explore by City
          </Typography>
          <Grid container spacing={4}>
            {updatedFeaturedCities.map((city, index) => (
              <Grid item xs={12} md={6} key={city.name}>
                <Zoom in={true} style={{ transitionDelay: `${index * 300}ms` }}>
                  <Card
                    sx={{
                      position: 'relative',
                      height: 350,
                      cursor: 'pointer',
                      overflow: 'hidden',
                      borderRadius: 4,
                      boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'scale(1.03) translateY(-10px)',
                        boxShadow: '0 30px 60px rgba(155,77,60,0.3)',
                      },
                      '&:hover .city-image': {
                        transform: 'scale(1.15)',
                      },
                      '&:hover .city-overlay': {
                        opacity: 0.85,
                      },
                    }}
                    onClick={() => handleCityClick(city)}
                  >
                    <CardMedia
                      component="img"
                      image={city.image}
                      alt={city.name}
                      className="city-image"
                      sx={{
                        height: '100%',
                        transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />
                    <Box
                      className="city-overlay"
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: `linear-gradient(135deg, ${city.color} 0%, ${city.color}99 100%)`,
                        opacity: 0.7,
                        transition: 'opacity 0.5s ease',
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        p: 5,
                        color: 'white',
                        zIndex: 2,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)',
                      }}
                    >
                      <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
                        {city.name}
                      </Typography>
                      <Typography variant="h5" sx={{ opacity: 0.9, fontWeight: 500 }}>
                        {city.count} Properties Available
                      </Typography>
                    </Box>
                  </Card>
                </Zoom>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Enhanced Search and Filter Section with ContactPage animations */}
        <Paper
          sx={{
            p: 4,
            mb: 4,
            borderRadius: 4,
            background: 'linear-gradient(135deg, #ffffff 0%, #faf7f2 100%)',
            boxShadow: '0 20px 60px rgba(155,77,60,0.15)',
            border: '1px solid rgba(155,77,60,0.1)',
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={5}>
              <Fade in={true} timeout={1500}>
                <TextField
                  fullWidth
                  placeholder="Search by property name, location, or area..."
                  value={filters.searchTerm}
                  onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                  onFocus={() => setFocusedField('searchField')}
                  onBlur={() => setFocusedField(null)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: 'primary.main' }} />
                      </InputAdornment>
                    ),
                  }}
                  variant="outlined"
                  size="medium"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      transition: 'all 0.3s',
                      transform: focusedField === 'searchField' ? 'scale(1.02)' : 'scale(1)',
                      '& fieldset': {
                        borderColor: focusedField === 'searchField' ? '#9b4d3c' : 'rgba(0,0,0,0.23)',
                        borderWidth: focusedField === 'searchField' ? '2px' : '1px',
                      },
                      '&:hover fieldset': {
                        borderColor: '#9b4d3c',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: focusedField === 'searchField' ? '#9b4d3c' : 'inherit',
                      fontWeight: focusedField === 'searchField' ? 600 : 400,
                    },
                  }}
                />
              </Fade>
            </Grid>
            
            <Grid item xs={12} md={2.5}>
              <Fade in={true} timeout={1700}>
                <FormControl fullWidth>
                  <InputLabel>Property Type</InputLabel>
                  <Select
                    value={filters.type}
                    label="Property Type"
                    onChange={(e) => handleFilterChange('type', e.target.value)}
                    sx={{ 
                      borderRadius: 3,
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'scale(1.02)',
                      },
                    }}
                  >
                    {propertyTypes.map((type) => (
                      <MenuItem key={type} value={type}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {type === 'Sale' && <TrendingUp fontSize="small" sx={{ color: '#4caf50' }} />}
                          {type === 'Rent' && <Home fontSize="small" sx={{ color: '#2196f3' }} />}
                          {type === 'Buy' && <Business fontSize="small" sx={{ color: '#9c27b0' }} />}
                          {type === 'Corporate' && <Hotel fontSize="small" sx={{ color: '#ff9800' }} />}
                          {type === 'All' && <Apartment fontSize="small" sx={{ color: '#9b4d3c' }} />}
                          <Typography sx={{ fontWeight: 500 }}>{type}</Typography>
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Fade>
            </Grid>
            
            <Grid item xs={12} md={2.5}>
              <Fade in={true} timeout={1900}>
                <FormControl fullWidth>
                  <InputLabel>Location</InputLabel>
                  <Select
                    value={filters.location}
                    label="Location"
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    sx={{ 
                      borderRadius: 3,
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'scale(1.02)',
                      },
                    }}
                  >
                    {locations.map((loc) => (
                      <MenuItem key={loc} value={loc}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationOn fontSize="small" sx={{ color: 'primary.main' }} />
                          <Typography sx={{ fontWeight: 500 }}>{loc}</Typography>
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Fade>
            </Grid>

            <Grid item xs={12} md={2}>
              <Fade in={true} timeout={2100}>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  size="large"
                  sx={{
                    height: '56px',
                    borderRadius: 3,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                    animation: selectedCity ? `${pulse} 1s ease` : 'none',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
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
                      transform: 'scale(1.05)',
                    },
                    transition: 'all 0.3s',
                  }}
                >
                  Search
                </Button>
              </Fade>
            </Grid>
          </Grid>

          <Divider sx={{ my: 4, borderColor: 'rgba(155,77,60,0.2)' }} />

          {/* Enhanced Quick Filters Toggle with ContactPage animations */}
          <Box>
            <Typography 
              variant="h6" 
              gutterBottom 
              sx={{ 
                fontWeight: 600, 
                color: 'primary.main', 
                mb: 2,
                animation: `${slideInLeft} 1s ease-out`,
                '&:hover': {
                  animation: `${swing} 0.8s ease-in-out`,
                },
              }}
            >
              Quick Filters:
            </Typography>
            <ToggleButtonGroup
              color="primary"
              value={filters.dealType}
              exclusive
              onChange={handleDealTypeChange}
              aria-label="deal type"
              sx={{
                flexWrap: 'wrap',
                gap: 1.5,
                '& .MuiToggleButton-root': {
                  px: 3,
                  py: 1.5,
                  borderRadius: 3,
                  border: '2px solid',
                  borderColor: 'transparent',
                  fontWeight: 600,
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                  },
                  '&.Mui-selected': {
                    background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                    color: 'white',
                    borderColor: 'transparent',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #7a3b2e 0%, #b37a5c 100%)',
                    },
                  },
                },
              }}
            >
              <ToggleButton value="all">All Properties</ToggleButton>
              <ToggleButton value="sale">
                <TrendingUp sx={{ mr: 1 }} />
                For Sale
              </ToggleButton>
              <ToggleButton value="rent">
                <Home sx={{ mr: 1 }} />
                For Rent
              </ToggleButton>
              <ToggleButton value="buy">
                <Business sx={{ mr: 1 }} />
                To Buy
              </ToggleButton>
              <ToggleButton value="corporate">
                <Hotel sx={{ mr: 1 }} />
                Corporate
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* Active Filters with ContactPage animations */}
          {(filters.searchTerm || filters.type !== 'All' || filters.location !== 'All' || filters.dealType !== 'all') && (
            <Fade in={true}>
              <Box sx={{ mt: 3 }}>
                <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary', fontWeight: 500 }}>
                  Active Filters:
                </Typography>
                <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                  {filters.searchTerm && (
                    <Chip
                      label={`Search: ${filters.searchTerm}`}
                      onDelete={() => handleFilterChange('searchTerm', '')}
                      color="primary"
                      size="medium"
                      sx={{ 
                        borderRadius: 2,
                        animation: `${pulse} 2s ease-in-out infinite`,
                        '& .MuiChip-deleteIcon': {
                          color: 'white',
                          '&:hover': { color: 'rgba(255,255,255,0.8)' },
                        },
                      }}
                    />
                  )}
                  {filters.dealType !== 'all' && (
                    <Chip
                      label={filters.dealType === 'sale' ? 'For Sale' : 
                             filters.dealType === 'rent' ? 'For Rent' : 
                             filters.dealType === 'buy' ? 'To Buy' : 'Corporate'}
                      onDelete={() => handleFilterChange('dealType', 'all')}
                      color="secondary"
                      size="medium"
                      sx={{ 
                        borderRadius: 2,
                        animation: `${pulse} 2s ease-in-out infinite 0.1s`,
                      }}
                    />
                  )}
                  {filters.type !== 'All' && (
                    <Chip
                      label={filters.type}
                      onDelete={() => handleFilterChange('type', 'All')}
                      color="primary"
                      size="medium"
                      variant="outlined"
                      sx={{ 
                        borderRadius: 2,
                        animation: `${pulse} 2s ease-in-out infinite 0.2s`,
                      }}
                    />
                  )}
                  {filters.location !== 'All' && (
                    <Chip
                      label={filters.location}
                      onDelete={() => handleFilterChange('location', 'All')}
                      color="primary"
                      size="medium"
                      variant="outlined"
                      sx={{ 
                        borderRadius: 2,
                        animation: `${pulse} 2s ease-in-out infinite 0.3s`,
                      }}
                    />
                  )}
                </Stack>
              </Box>
            </Fade>
          )}
        </Paper>

        {/* Enhanced Results Header with ContactPage animations */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 700, 
                color: 'primary.main',
                animation: `${slideInLeft} 1s ease-out`,
              }}
            >
              Available Properties
            </Typography>
            <Typography 
              variant="h6" 
              color="text.secondary" 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1, 
                mt: 1,
                animation: `${slideInRight} 1s ease-out`,
              }}
            >
              <CheckCircle sx={{ fontSize: 24, color: 'primary.main', animation: `${heartbeat} 2s ease-in-out infinite` }} />
              {filteredProperties.length} properties found
            </Typography>
          </Box>
          <Zoom in={true} timeout={1000}>
            <Paper sx={{ 
              p: 2.5, 
              background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
              color: 'white', 
              borderRadius: 3,
              boxShadow: '0 10px 20px rgba(155,77,60,0.2)',
              animation: `${pulse} 2s ease-in-out infinite`,
              '&:hover': {
                transform: 'scale(1.1)',
              },
              transition: 'all 0.3s',
            }}>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                {paginatedProperties.length} of {filteredProperties.length}
              </Typography>
            </Paper>
          </Zoom>
        </Box>

        {/* Enhanced Property Grid with ContactPage animations */}
        {paginatedProperties.length > 0 ? (
          <Grid container spacing={4}>
            {paginatedProperties.map((property, index) => (
              <Grid item xs={12} sm={6} md={4} key={property.id}>
                <Grow in={true} timeout={500 + index * 100}>
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: 4,
                      overflow: 'hidden',
                      position: 'relative',
                      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                      '&:hover': {
                        transform: 'translateY(-15px) scale(1.02)',
                        boxShadow: '0 30px 60px rgba(155,77,60,0.3)',
                      },
                      ...(property.featured && {
                        animation: `${glow} 2s ease-in-out infinite`,
                        border: '2px solid transparent',
                        background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #9b4d3c, #d49b7b) border-box',
                      }),
                    }}
                    onMouseEnter={() => setHoveredCard(property.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    {property.featured && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 20,
                          left: 20,
                          zIndex: 2,
                          background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                          color: 'white',
                          px: 2,
                          py: 0.5,
                          borderRadius: 2,
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          animation: `${pulse} 2s ease-in-out infinite`,
                        }}
                      >
                        FEATURED
                      </Box>
                    )}
                    
                    <IconButton
                      sx={{
                        position: 'absolute',
                        top: 20,
                        right: 20,
                        zIndex: 2,
                        bgcolor: 'white',
                        '&:hover': {
                          bgcolor: 'grey.100',
                          transform: 'scale(1.2) rotate(10deg)',
                        },
                        transition: 'all 0.3s',
                        boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
                      }}
                      onClick={() => toggleFavorite(property.id)}
                    >
                      {favorites.includes(property.id) ? (
                        <Favorite sx={{ color: 'primary.main' }} />
                      ) : (
                        <FavoriteBorder />
                      )}
                    </IconButton>

                    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                      <CardMedia
                        component="img"
                        height="250"
                        image={property.image}
                        alt={property.title}
                        sx={{
                          transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                          transform: hoveredCard === property.id ? 'scale(1.15)' : 'scale(1)',
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)',
                          opacity: hoveredCard === property.id ? 0.5 : 0,
                          transition: 'opacity 0.3s',
                        }}
                      />
                    </Box>

                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Typography 
                          variant="h6" 
                          sx={{ 
                            fontWeight: 700,
                            '&:hover': {
                              color: 'primary.main',
                            },
                          }}
                        >
                          {property.title}
                        </Typography>
                        <Chip
                          label={property.type}
                          size="small"
                          sx={{
                            background: property.type === 'Sale' ? 'linear-gradient(135deg, #4caf50, #81c784)' :
                                       property.type === 'Rent' ? 'linear-gradient(135deg, #2196f3, #64b5f6)' :
                                       property.type === 'Buy' ? 'linear-gradient(135deg, #9c27b0, #ba68c8)' : 
                                       'linear-gradient(135deg, #ff9800, #ffb74d)',
                            color: 'white',
                            fontWeight: 600,
                          }}
                        />
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <LocationOn sx={{ fontSize: 18, color: 'primary.main', mr: 0.5 }} />
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                          {property.area}, {property.location}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
                          <Star sx={{ fontSize: 18, color: 'secondary.main', mr: 0.5, animation: `${rotate} 10s linear infinite` }} />
                          <Typography variant="body2" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                            {property.rating}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          ({property.reviews} reviews)
                        </Typography>
                      </Box>

                      <Grid container spacing={1} sx={{ mb: 2 }}>
                        {property.beds > 0 && (
                          <Grid item xs={4}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <Bed sx={{ fontSize: 16, color: 'primary.main' }} />
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>{property.beds} Beds</Typography>
                            </Box>
                          </Grid>
                        )}
                        {property.baths > 0 && (
                          <Grid item xs={4}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <Bathtub sx={{ fontSize: 16, color: 'primary.main' }} />
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>{property.baths} Baths</Typography>
                            </Box>
                          </Grid>
                        )}
                        <Grid item xs={4}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <SquareFoot sx={{ fontSize: 16, color: 'primary.main' }} />
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>{property.sqft} sqft</Typography>
                          </Box>
                        </Grid>
                      </Grid>

                      <Box sx={{ display: 'flex', gap: 0.5, mb: 2, flexWrap: 'wrap' }}>
                        {property.amenities.slice(0, 3).map((amenity, idx) => (
                          <Chip
                            key={idx}
                            icon={amenityIcons[amenity] || <Home />}
                            label={amenity}
                            size="small"
                            variant="outlined"
                            sx={{ 
                              borderRadius: 1,
                              '& .MuiChip-icon': { color: 'primary.main' },
                              '&:hover': {
                                transform: 'scale(1.1)',
                                bgcolor: 'rgba(155,77,60,0.1)',
                              },
                              transition: 'all 0.3s',
                            }}
                          />
                        ))}
                        {property.amenities.length > 3 && (
                          <Chip
                            label={`+${property.amenities.length - 3}`}
                            size="small"
                            sx={{ 
                              borderRadius: 1, 
                              bgcolor: 'rgba(155,77,60,0.1)',
                              '&:hover': {
                                transform: 'scale(1.1)',
                              },
                              transition: 'all 0.3s',
                            }}
                          />
                        )}
                      </Box>

                      <Divider sx={{ my: 2, borderColor: 'rgba(155,77,60,0.1)' }} />

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box>
                          <Typography variant="h5" color="primary.main" sx={{ fontWeight: 800 }}>
                            {property.price}
                          </Typography>
                          {property.originalPrice && (
                            <Typography variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through', mr: 1 }}>
                              {property.originalPrice}
                            </Typography>
                          )}
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar 
                            src={property.agent.avatar} 
                            sx={{ 
                              width: 30, 
                              height: 30, 
                              border: '2px solid', 
                              borderColor: 'primary.main',
                              animation: `${pulse} 2s ease-in-out infinite`,
                            }} 
                          />
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                            {property.agent.name}
                          </Typography>
                        </Box>
                      </Box>

                      <Button
                        fullWidth
                        variant="contained"
                        sx={{
                          mt: 1,
                          py: 1.5,
                          borderRadius: 2,
                          fontWeight: 600,
                          background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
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
                            transform: 'translateX(5px)',
                            '&::before': {
                              left: '100%',
                            },
                          },
                          transition: 'all 0.3s',
                        }}
                        endIcon={<ArrowForward />}
                      >
                        View Details
                      </Button>
                    </CardContent>

                    {/* Ripple effect on hover from ContactPage */}
                    {hoveredCard === property.id && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          width: 100,
                          height: 100,
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, rgba(155,77,60,0.2), transparent)',
                          transform: 'translate(-50%, -50%)',
                          animation: `${ripple} 1s ease-out infinite`,
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                  </Card>
                </Grow>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Paper
            sx={{
              p: 8,
              textAlign: 'center',
              borderRadius: 4,
              bgcolor: 'white',
              boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
            }}
          >
            <Zoom in={true}>
              <Box>
                <Apartment sx={{ fontSize: 100, color: 'text.secondary', mb: 3, opacity: 0.5 }} />
                <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, color: 'primary.main' }}>
                  No Properties Found
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
                  We couldn't find any properties matching your criteria.
                  Try adjusting your filters or explore our featured cities.
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={() => setFilters({
                    type: 'All',
                    location: 'All',
                    dealType: 'all',
                    searchTerm: '',
                  })}
                  sx={{ 
                    py: 1.5, 
                    px: 4,
                    background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #7a3b2e 0%, #b37a5c 100%)',
                    },
                  }}
                >
                  Clear All Filters
                </Button>
              </Box>
            </Zoom>
          </Paper>
        )}

        {/* Enhanced Pagination with ContactPage animations */}
        {filteredProperties.length > itemsPerPage && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6, mb: 4 }}>
            <Pagination
              count={Math.ceil(filteredProperties.length / itemsPerPage)}
              page={page}
              onChange={(e, val) => setPage(val)}
              color="primary"
              size="large"
              showFirstButton
              showLastButton
              sx={{
                '& .MuiPaginationItem-root': {
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  margin: '0 5px',
                  transition: 'all 0.3s',
                  '&.Mui-selected': {
                    background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
                    color: 'white',
                    animation: `${pulse} 2s ease-in-out infinite`,
                    '&:hover': {
                      background: 'linear-gradient(135deg, #7a3b2e 0%, #b37a5c 100%)',
                    },
                  },
                  '&:hover': {
                    transform: 'scale(1.1)',
                  },
                },
              }}
            />
          </Box>
        )}

        {/* Enhanced Newsletter Section with ContactPage animations */}
        <Paper
          sx={{
            p: 6,
            mt: 6,
            mb: 4,
            background: 'linear-gradient(135deg, #9b4d3c 0%, #d49b7b 100%)',
            color: 'white',
            borderRadius: 4,
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 30px 60px rgba(155,77,60,0.3)',
          }}
        >
          {/* Animated Circles from ContactPage */}
          {[...Array(5)].map((_, i) => (
            <Box
              key={i}
              sx={{
                position: 'absolute',
                width: Math.random() * 300 + 100,
                height: Math.random() * 300 + 100,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `${float} ${Math.random() * 10 + 10}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
          
          <Grid container spacing={4} alignItems="center" sx={{ position: 'relative', zIndex: 2 }}>
            <Grid item xs={12} md={7}>
              <Typography 
                variant="h2" 
                sx={{ 
                  fontWeight: 800, 
                  mb: 2,
                  animation: `${slideInLeft} 1s ease-out`,
                  '&:hover': {
                    animation: `${tada} 1s ease-in-out`,
                  },
                }}
              >
                Never Miss a Deal
              </Typography>
              <Typography 
                variant="h5" 
                sx={{ 
                  opacity: 0.9, 
                  mb: 3, 
                  fontWeight: 400,
                  animation: `${slideInRight} 1s ease-out`,
                }}
              >
                Subscribe to our newsletter and get updates on new properties and exclusive offers.
              </Typography>
              
              {subscribed && (
                <Zoom in={true}>
                  <Alert 
                    severity="success" 
                    sx={{ 
                      mb: 3,
                      animation: `${pulse} 2s ease-in-out infinite`,
                    }}
                  >
                    Thank you for subscribing! You'll receive our latest updates.
                  </Alert>
                </Zoom>
              )}
              
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField
                  fullWidth
                  placeholder="Enter your email"
                  variant="outlined"
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  sx={{
                    bgcolor: 'white',
                    borderRadius: 3,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      transition: 'all 0.3s',
                      transform: focusedField === 'email' ? 'scale(1.02)' : 'scale(1)',
                      '& fieldset': {
                        borderColor: focusedField === 'email' ? '#9b4d3c' : 'rgba(0,0,0,0.23)',
                        borderWidth: focusedField === 'email' ? '2px' : '1px',
                      },
                      '&:hover fieldset': {
                        borderColor: '#9b4d3c',
                      },
                    },
                  }}
                />
                <Button
                  variant="contained"
                  onClick={handleSubscribe}
                  sx={{
                    bgcolor: 'white',
                    color: 'primary.main',
                    px: 4,
                    borderRadius: 3,
                    fontWeight: 700,
                    fontSize: '1.1rem',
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
                      bgcolor: 'rgba(255,255,255,0.9)',
                      transform: 'scale(1.05)',
                      '&::before': {
                        left: '100%',
                      },
                    },
                    transition: 'all 0.3s',
                  }}
                >
                  Subscribe
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box sx={{ display: 'flex', gap: 3, justifyContent: 'flex-end' }}>
                {[Instagram, Facebook, Twitter, LinkedIn].map((Icon, i) => (
                  <Zoom in={true} style={{ transitionDelay: `${i * 100}ms` }} key={i}>
                    <IconButton 
                      sx={{ 
                        color: 'white', 
                        animation: `${float} 4s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`,
                        '&:hover': { 
                          transform: 'scale(1.3) rotate(10deg)',
                          bgcolor: 'rgba(255,255,255,0.1)',
                        },
                        transition: 'all 0.3s',
                      }}
                    >
                      <Icon sx={{ fontSize: 40 }} />
                    </IconButton>
                  </Zoom>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Decorative Footer from ContactPage */}
        <Box sx={{ mt: 6, mb: 4, textAlign: 'center' }}>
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
            Your dream property awaits
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default RealEstatePage;