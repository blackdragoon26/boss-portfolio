import React from 'react';
import { Grid, Card, CardContent, Typography, Button } from '@mui/material';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce application built with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: 'https://github.com/sankalpjha'
  },
  {
    title: 'Task Management System',
    description: 'Collaborative project management tool with real-time updates, team collaboration features, and advanced analytics dashboard.',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Socket.io'],
    link: 'https://github.com/sankalpjha'
  },
  {
    title: 'AI-Powered Chat Application',
    description: 'Modern chat application with AI integration, real-time messaging, and smart conversation insights using machine learning.',
    tags: ['Python', 'React', 'FastAPI', 'OpenAI'],
    link: 'https://github.com/sankalpjha'
  },
  {
    title: 'Portfolio Website',
    description: 'Responsive portfolio website built with React and Material-UI, showcasing projects and professional experience.',
    tags: ['React', 'Material-UI', 'JavaScript', 'CSS'],
    link: 'https://sankalpjha.dev'
  }
];

const Projects = () => {
  return (
    <div id="projects" style={{ padding: '64px 0', backgroundColor: '#f5f5f5' }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 6 }}>
        Featured Projects
      </Typography>
      <Grid container spacing={4} sx={{ maxWidth: '1200px', margin: '0 auto', px: 2 }}>
        {projects.map((project, index) => (
          <Grid item xs={12} sm={6} md={6} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s, box-shadow 0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 } }}>
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
                  {project.title}
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                  {project.description}
                </Typography>
                <div style={{ marginBottom: '16px' }}>
                  {project.tags.map((tag, tagIndex) => (
                    <Button 
                      key={tagIndex} 
                      variant="outlined" 
                      size="small" 
                      sx={{ 
                        margin: '2px 4px 2px 0', 
                        borderRadius: '16px',
                        textTransform: 'none',
                        fontSize: '0.75rem'
                      }}
                    >
                      {tag}
                    </Button>
                  ))}
                </div>
                <Button 
                  variant="contained" 
                  color="primary" 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ mt: 'auto' }}
                >
                  View Project
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Projects;