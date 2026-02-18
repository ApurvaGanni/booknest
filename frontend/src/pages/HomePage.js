import React from 'react';
import { Box, Container, Typography, Button, Paper, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';

const HomePage = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          pt: 8,
          pb: 6,
          mb: 6,
          borderRadius: 1,
        }}
      >
        <Container maxWidth="md">
          <Typography
            component="h1"
            variant="h2"
            align="center"
            color="text.primary"
            gutterBottom
            sx={{ color: 'white' }}
          >
            Welcome to BookNest
          </Typography>
          <Typography variant="h5" align="center" color="text.secondary" paragraph sx={{ color: 'white' }}>
            Discover your next favorite book and connect with a community of readers.
          </Typography>
          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button
              component={RouterLink}
              to="/books"
              variant="contained"
              color="secondary"
              size="large"
            >
              Browse Books
            </Button>
            <Button
              component={RouterLink}
              to="/register"
              variant="outlined"
              sx={{ color: 'white', borderColor: 'white' }}
              size="large"
            >
              Join Now
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="md" sx={{ mb: 8 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Why Choose BookNest?
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {[
            {
              icon: <LibraryBooksIcon fontSize="large" color="primary" />,
              title: 'Wide Selection',
              description: 'Access thousands of books across various genres and categories.'
            },
            {
              icon: <LibraryBooksIcon fontSize="large" color="primary" />,
              title: 'Community Reviews',
              description: 'Read and share reviews with a community of book lovers.'
            },
            {
              icon: <LibraryBooksIcon fontSize="large" color="primary" />,
              title: 'Easy Ordering',
              description: 'Simple and secure checkout process for all your book purchases.'
            }
          ].map((feature, index) => (
            <Grid item key={index} xs={12} md={4}>
              <Paper elevation={3} sx={{ p: 4, height: '100%', textAlign: 'center' }}>
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body1">
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Call to Action */}
      <Box sx={{ bgcolor: 'background.paper', py: 6 }}>
        <Container maxWidth="md">
          <Typography variant="h5" align="center" color="text.secondary" paragraph>
            Ready to start your reading journey?
          </Typography>
          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              color="primary"
              size="large"
            >
              Sign Up for Free
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
