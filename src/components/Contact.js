import React, { useState } from 'react';
import { TextField, Button, Typography, Container, Box, Grid, Alert } from '@mui/material';
import { Email, LinkedIn, GitHub } from '@mui/icons-material';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // For now, just show a success message
    // In a real application, you would send the data to your backend
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <Container id="contact" maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 6 }}>
        Get In Touch
      </Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom>
            Let's Connect
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.6 }}>
            I'm always interested in new opportunities and collaborations. 
            Whether you have a project in mind or just want to chat about technology, 
            feel free to reach out!
          </Typography>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<Email />}
              href="mailto:contact@sankalpjha.dev"
              sx={{ justifyContent: 'flex-start' }}
            >
              contact@sankalpjha.dev
            </Button>
            <Button
              variant="outlined"
              startIcon={<LinkedIn />}
              href="https://linkedin.com/in/sankalpjha"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ justifyContent: 'flex-start' }}
            >
              LinkedIn Profile
            </Button>
            <Button
              variant="outlined"
              startIcon={<GitHub />}
              href="https://github.com/sankalpjha"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ justifyContent: 'flex-start' }}
            >
              GitHub Profile
            </Button>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={6}>
          {showSuccess && (
            <Alert severity="success" sx={{ mb: 3 }}>
              Thank you for your message! I'll get back to you soon.
            </Alert>
          )}
          
          <form onSubmit={handleSubmit}>
            <TextField
              name="name"
              label="Your Name"
              variant="outlined"
              fullWidth
              margin="normal"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <TextField
              name="email"
              label="Your Email"
              type="email"
              variant="outlined"
              fullWidth
              margin="normal"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <TextField
              name="subject"
              label="Subject"
              variant="outlined"
              fullWidth
              margin="normal"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <TextField
              name="message"
              label="Your Message"
              variant="outlined"
              fullWidth
              margin="normal"
              multiline
              rows={4}
              value={formData.message}
              onChange={handleChange}
              required
            />
            <Button 
              variant="contained" 
              color="primary" 
              type="submit"
              size="large"
              sx={{ mt: 2 }}
            >
              Send Message
            </Button>
          </form>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Contact;