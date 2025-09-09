# Deployment Guide for sankalpjha.dev

This guide provides instructions for deploying your portfolio to sankalpjha.dev using various hosting providers.

## Prerequisites

1. Domain registered: `sankalpjha.dev`
2. Built project ready for deployment
3. Hosting provider account (Netlify, Vercel, or GitHub Pages)

## Build the Project

Before deploying, ensure the project builds successfully:

```bash
npm install
npm run build
```

This will create a `build/` directory with optimized production files.

## Deployment Options

### Option 1: Netlify (Recommended)

1. **Connect Repository**
   - Go to [Netlify](https://netlify.com)
   - Connect your GitHub repository
   - Select the `react-mui-portfolio` folder

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `build`
   - The `netlify.toml` file will handle additional configuration

3. **Set Up Custom Domain**
   - In Netlify dashboard, go to Domain settings
   - Add custom domain: `sankalpjha.dev`
   - Configure DNS records as instructed by Netlify

4. **DNS Configuration**
   Add these records to your domain provider:
   ```
   Type: A
   Name: @
   Value: 75.2.60.5

   Type: CNAME
   Name: www
   Value: sankalpjha.netlify.app
   ```

### Option 2: Vercel

1. **Deploy with Vercel CLI**
   ```bash
   npm install -g vercel
   vercel --prod
   ```

2. **Configure Domain**
   ```bash
   vercel domains add sankalpjha.dev
   ```

### Option 3: GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deployment scripts to package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## Environment Variables

For production deployment, consider these environment variables:

- `GENERATE_SOURCEMAP=false` (already configured)
- `REACT_APP_SITE_URL=https://sankalpjha.dev`

## Post-Deployment Checklist

- [ ] SSL certificate is active
- [ ] All pages load correctly
- [ ] Contact form works (if backend is implemented)
- [ ] All external links open correctly
- [ ] Site is responsive on mobile devices
- [ ] SEO meta tags are properly set

## Performance Optimization

The build is already optimized with:
- Minified JavaScript and CSS
- Source maps disabled
- Static asset caching headers (via netlify.toml)

## Monitoring

Consider setting up:
- Google Analytics for traffic monitoring
- Performance monitoring with Lighthouse
- Uptime monitoring

## Troubleshooting

**Common Issues:**

1. **404 on page refresh**
   - Ensure `_redirects` file is in `public/` directory
   - Configure server for SPA routing

2. **Assets not loading**
   - Check `homepage` field in `package.json`
   - Verify build process completed successfully

3. **Domain not resolving**
   - Allow 24-48 hours for DNS propagation
   - Verify DNS records are correct

## Contact

For deployment issues, contact the developer or check the hosting provider's documentation.
