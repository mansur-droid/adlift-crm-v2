# Netlify Deployment Guide

This guide will walk you through deploying AdLift CRM v2 to Netlify.

## Prerequisites

- Netlify account (free tier works)
- GitHub repository with your AdLift CRM v2 code
- Supabase project with schema already set up

## Step 1: Push to GitHub

1. Initialize git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a new repository on GitHub

3. Add remote and push:
```bash
git remote add origin https://github.com/your-username/adlift-crm-v2.git
git branch -M main
git push -u origin main
```

## Step 2: Set Up Environment Variables in Netlify

Before deploying, you need to configure your Supabase credentials in Netlify:

1. Log in to your Netlify dashboard
2. Go to **Site settings** > **Environment variables**
3. Add the following environment variables:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon key

You can find these values in your Supabase dashboard under **Project Settings** > **API**.

## Step 3: Deploy to Netlify

### Option A: Deploy via Netlify Dashboard (Recommended for first deployment)

1. Log in to [Netlify](https://app.netlify.com)
2. Click **"Add new site"** > **"Import an existing project"**
3. Select **GitHub** and authorize Netlify to access your repository
4. Select your `adlift-crm-v2` repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18` (or latest)
6. Click **"Deploy site"**

Netlify will automatically:
- Install dependencies
- Build the project
- Deploy to a global CDN

### Option B: Deploy via Netlify CLI

1. Install Netlify CLI globally:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Initialize the site:
```bash
netlify init
```

4. Deploy:
```bash
netlify deploy --prod
```

## Step 4: Configure Custom Domain (Optional)

1. Go to **Site settings** > **Domain management**
2. Click **"Add custom domain"**
3. Enter your domain name
4. Follow the DNS configuration instructions provided by Netlify

## Step 5: Verify Deployment

1. Visit your Netlify URL (e.g., `https://your-site-name.netlify.app`)
2. Verify the application loads correctly
3. Test the Supabase connection by navigating to different pages
4. Try importing a CSV file to ensure the database connection works

## Continuous Deployment

Netlify automatically sets up continuous deployment when you connect your GitHub repository. Every time you push to the `main` branch, Netlify will:

1. Detect the changes
2. Rebuild the application
3. Deploy the new version

## Environment Variables for Production

Make sure your production environment variables are set correctly in Netlify:

- `VITE_SUPABASE_URL`: Should be your production Supabase URL
- `VITE_SUPABASE_ANON_KEY`: Should be your production Supabase anon key

**Important**: Never commit your `.env.local` file to GitHub. It contains sensitive credentials.

## Troubleshooting

### Build Fails

1. Check the build logs in Netlify dashboard
2. Ensure all dependencies are in `package.json`
3. Verify Node version compatibility

### Supabase Connection Issues

1. Verify environment variables are set correctly in Netlify
2. Check that your Supabase project is active
3. Ensure RLS policies allow access from your Netlify domain

### White Screen After Deployment

1. Check browser console for errors
2. Verify the build completed successfully
3. Check that all routes are configured correctly

## Performance Optimization

Netlify automatically optimizes your deployment:

- Assets are cached on CDN
- Automatic HTTPS
- Gzip compression
- Image optimization

## Security Best Practices

1. **Never commit `.env.local`** to version control
2. Use Supabase Row Level Security (RLS) policies
3. Restrict Supabase anon key permissions
4. Enable HTTPS (Netlify does this automatically)
5. Regularly update dependencies

## Scaling

As your application grows:

1. Consider upgrading to Netlify Pro for advanced features
2. Monitor usage in Netlify dashboard
3. Set up analytics to track performance
4. Consider implementing caching strategies

## Support

- [Netlify Documentation](https://docs.netlify.com/)
- [Supabase Documentation](https://supabase.com/docs)
- [React Router Documentation](https://reactrouter.com/)

## Summary

Deploying AdLift CRM v2 to Netlify is straightforward:

1. Push code to GitHub
2. Connect repository to Netlify
3. Configure environment variables
4. Deploy automatically
5. Test and verify

Your CRM will be live on a global CDN with automatic HTTPS and continuous deployment.
