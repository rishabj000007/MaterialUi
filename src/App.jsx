import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  Fab,
  Box,
  CircularProgress
} from '@mui/material';
import {
  Home,
  Search,
  Settings,
  Favorite,
  Add,
  Download,
  Send,
  Delete,
  Share
} from '@mui/icons-material';
// import { LoadingButton, ToggleButton } from '@mui/lab';

function App() {
 

  const buttonVariants = [
    {
      title: "Contained Button",
      description: "The most prominent button variant with solid background",
      component: (
        <Button variant="contained" color="primary">
          Contained Button
        </Button>
      )
    },
    {
      title: "Outlined Button", 
      description: "Medium emphasis button with border and transparent background",
      component: (
        <Button variant="outlined" color="secondary">
          Outlined Button
        </Button>
      )
    },
    {
      title: "Text Button",
      description: "Low emphasis button for less important actions",
      component: (
        <Button variant="text" color="success">
          Text Button
        </Button>
      )
    },
    {
      title: "Icon Button",
      description: "Compact button displaying only an icon",
      component: (
        <IconButton color="primary" aria-label="favorite">
          <Favorite />
        </IconButton>
      )
    },
    {
      title: "Floating Action Button",
      description: "Circular button for primary actions",
      component: (
        <Fab color="secondary" aria-label="add">
          <Add />
        </Fab>
      )
    },
    {
      title: "Button with Start Icon",
      description: "Button with icon positioned at the start",
      component: (
        <Button variant="contained" startIcon={<Download />} color="info">
          Download
        </Button>
      )
    },
    {
      title: "Button with End Icon",
      description: "Button with icon positioned at the end",
      component: (
        <Button variant="outlined" endIcon={<Send />} color="warning">
          Send Message
        </Button>
      )
    },
   

    {
      title: "Disabled Button",
      description: "Button in disabled state for unavailable actions",
      component: (
        <Button variant="contained" disabled startIcon={<Delete />}>
          Disabled Button
        </Button>
      )
    },
    {
      title: "Small Size Button",
      description: "Compact button with small size",
      component: (
        <Button variant="contained" size="small" color="error">
          Small Button
        </Button>
      )
    },
    {
      title: "Large Size Button",
      description: "Prominent button with large size",
      component: (
        <Button variant="contained" size="large" color="success">
          Large Button
        </Button>
      )
    }
  ];

  return (
    <div>
      {/* Navigation Bar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Material UI Button Showcase
          </Typography>
          <Button color="inherit" startIcon={<Home />}>
            Home
          </Button>
          <Button color="inherit" startIcon={<Search />}>
            Search
          </Button>
          <Button color="inherit" startIcon={<Settings />}>
            Settings
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Heading and Body */}
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h2" component="h1" gutterBottom color="primary">
            Button Variants Gallery
          </Typography>
          <Typography variant="h5" color="text.secondary" paragraph>
            Explore Different Material UI Button Types
          </Typography>
          <Typography variant="body1" paragraph sx={{ maxWidth: 800, mx: 'auto' }}>
            Material UI provides various button components to suit different use cases and design requirements. 
            Each button variant serves a specific purpose in the user interface hierarchy, from primary actions 
            to subtle interactions. Below you'll find examples of all available button variants, each 
            demonstrated in its own card with descriptions of when to use them.
          </Typography>
        </Box>

        {/* Button Variant Cards */}
        <Grid container spacing={3}>
          {buttonVariants.map((variant, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 3
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Typography variant="h6" component="h3" gutterBottom>
                    {variant.title}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {variant.description}
                  </Typography>
                  
                  <Box sx={{ mt: 3, mb: 2 }}>
                    {variant.component}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Additional Information */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            Usage Guidelines
          </Typography>
          <Typography variant="body1" paragraph>
            Choose button variants based on the importance of the action and the visual hierarchy 
            of your interface. Contained buttons draw the most attention, outlined buttons provide 
            medium emphasis, and text buttons are used for low-priority actions.
          </Typography>
        </Box>
      </Container>
    </div>
  );
}

export default App;


