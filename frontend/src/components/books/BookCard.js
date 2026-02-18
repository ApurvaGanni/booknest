import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardMedia, CardContent, CardActions, Typography, Button, Box, Rating } from '@mui/material';
import { AddShoppingCart, Bookmark, Share } from '@mui/icons-material';

const BookCard = ({ book }) => {
  return (
    <Card sx={{ 
      maxWidth: 300,
      m: 2,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
      },
      transition: 'all 0.3s ease',
    }}>
      <Box sx={{ position: 'relative', pt: '140%' }}>
        <CardMedia
          component="img"
          image={book.coverImage}
          alt={book.title}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <Box sx={{ 
          position: 'absolute', 
          top: 10, 
          right: 10,
          display: 'flex',
          gap: 1,
          '& .MuiButton-root': {
            minWidth: 'auto',
            padding: '6px',
            backgroundColor: 'rgba(255,255,255,0.9)',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,1)',
            }
          }
        }}>
          <Button size="small" color="primary">
            <Bookmark fontSize="small" />
          </Button>
          <Button size="small" color="primary">
            <Share fontSize="small" />
          </Button>
        </Box>
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" noWrap>
          {book.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {book.author}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Rating value={book.rating} precision={0.5} size="small" readOnly />
          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            ({book.reviewCount})
          </Typography>
        </Box>
        <Typography variant="h6" color="primary" fontWeight="bold">
          ${book.price?.toFixed(2) || '0.00'}
        </Typography>
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button 
          size="small" 
          variant="contained" 
          fullWidth
          startIcon={<AddShoppingCart />}
          sx={{
            backgroundColor: 'primary.main',
            '&:hover': {
              backgroundColor: 'primary.dark',
            }
          }}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

BookCard.propTypes = {
  book: PropTypes.shape({
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    coverImage: PropTypes.string,
    rating: PropTypes.number,
    reviewCount: PropTypes.number,
    price: PropTypes.number,
  }).isRequired,
};

export default BookCard;
