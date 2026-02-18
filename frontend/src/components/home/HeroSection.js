import React from 'react';
import { Box, Typography, Button, Container, Paper, useTheme, useMediaQuery } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

const HeroSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        background: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(/images/books-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: 'white',
        py: { xs: 8, md: 12 },
        display: 'flex',
        alignItems: 'center',
        minHeight: '80vh',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            maxWidth: { xs: '100%', md: '70%' },
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          <Typography
            variant={isMobile ? 'h3' : 'h2'}
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 700,
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              mb: 3,
              lineHeight: 1.2,
            }}
          >
            Discover Your Next Favorite Book
          </Typography>
          <Typography
            variant={isMobile ? 'body1' : 'h5'}
            component="p"
            sx={{
              mb: 4,
              textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
              opacity: 0.9,
            }}
          >
            Explore thousands of books across various genres. Find your next adventure.
          </Typography>
          
          <Paper
            component="form"
            sx={{
              p: '2px 4px',
              display: 'flex',
              alignItems: 'center',
              maxWidth: 600,
              mx: { xs: 'auto', md: 0 },
              mb: 4,
              backgroundColor: 'rgba(255,255,255,0.9)',
              borderRadius: 2,
              overflow: 'hidden',
            }}
            elevation={3}
          >
            <input
              type="text"
              placeholder="Search by title, author, or genre..."
              style={{
                flex: 1,
                border: 'none',
                padding: '12px 16px',
                fontSize: '1rem',
                outline: 'none',
                backgroundColor: 'transparent',
                minWidth: 0,
              }}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              sx={{
                whiteSpace: 'nowrap',
                px: 3,
                py: '10px',
                borderRadius: '0 8px 8px 0',
                minWidth: 'auto',
              }}
            >
              <SearchIcon sx={{ mr: 1 }} />
              {!isMobile && 'Search'}
            </Button>
          </Paper>

          <Box
            sx={{
              display: 'flex',
              gap: 2,
              justifyContent: { xs: 'center', md: 'flex-start' },
              flexWrap: 'wrap',
            }}
          >
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: 'secondary.main',
                '&:hover': {
                  backgroundColor: 'secondary.dark',
                },
                px: 4,
                py: 1.5,
              }}
            >
              Browse Collection
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                color: 'white',
                borderColor: 'white',
                '&:hover': {
                  borderColor: 'white',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                },
                px: 4,
                py: 1.5,
              }}
            >
              Learn More
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Decorative gradient overlay */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '100px',
          background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default HeroSection;
