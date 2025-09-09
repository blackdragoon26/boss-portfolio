import React from 'react';
import { Container, Typography } from '@mui/material';

const About = () => {
  return (
    <Container id="about" sx={{ py: 8 }}>
      <Typography variant="h4" gutterBottom align="center">
        About Me
      </Typography>
      <Typography variant="h6" gutterBottom align="center" color="text.secondary">
        Software Engineer & Technology Enthusiast
      </Typography>
      <Typography variant="body1" sx={{ mb: 3, maxWidth: '800px', mx: 'auto', fontSize: '1.1rem', lineHeight: 1.6 }}>
        I am a passionate software engineer with expertise in full-stack development, specializing in modern web technologies 
        and scalable system design. I enjoy solving complex problems and building applications that make a real difference.
      </Typography>
      <Typography variant="body1" sx={{ maxWidth: '800px', mx: 'auto', fontSize: '1.1rem', lineHeight: 1.6 }}>
        With a strong foundation in both frontend and backend technologies, I'm constantly exploring new tools and 
        frameworks to stay at the forefront of software development. I believe in writing clean, maintainable code 
        and following best practices to deliver exceptional user experiences.
      </Typography>
    </Container>
  );
};

export default About;