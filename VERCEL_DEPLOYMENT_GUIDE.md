# Vercel Deployment Guide for NEMI Website with Payload CMS

## Overview

Your NEMI website is now set up to work with Payload CMS and can be deployed to Vercel. The frontend will dynamically fetch content from Payload CMS.

## Pre-Deployment Setup

### 1. Environment Variables

Create a `.env.local` file with your production values:

```env
# Payload CMS Configuration
PAYLOAD_SECRET=your-production-secret-key-here-make-it-very-long-and-secure
DATABASE_URI=your-supabase-production-connection-string

# Next.js Configuration
NEXT_PUBLIC_SERVER_URL=https://your-domain.vercel.app
```

### 2. Supabase Setup

Make sure your Supabase database is:
- ✅ Accessible from Vercel (public IP or connection pooling)
- ✅ Has the necessary tables created by Payload
- ✅ Has proper security rules configured

## Vercel Deployment Steps

### 1. Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect it's a Next.js project

### 2. Configure Environment Variables

In your Vercel project settings, add these environment variables:

```
PAYLOAD_SECRET=your-production-secret-key-here
DATABASE_URI=your-supabase-connection-string
NEXT_PUBLIC_SERVER_URL=https://your-domain.vercel.app
```

### 3. Build Settings

Vercel should auto-detect your build settings, but verify:
- **Framework Preset**: Next.js
- **Build Command**: `pnpm build` (or `npm run build`)
- **Output Directory**: `.next` (default)
- **Install Command**: `pnpm install` (or `npm install`)

### 4. Deploy

Click "Deploy" and wait for the build to complete.

## Post-Deployment Setup

### 1. Access Payload Admin

1. Go to `https://your-domain.vercel.app/admin`
2. Create your first admin user
3. Start adding content

### 2. Configure Site Settings

1. Go to **Globals > Site Settings**
2. Add your site information, contact details, and social media links
3. Upload your logo and other media

### 3. Set up Navigation

1. Go to **Globals > Navigation**
2. Configure your main menu and footer menu

### 4. Add Content

Start by adding:
- **Homepage content** (Globals > Homepage)
- **Team members** (Collections > Team Members)
- **Campaigns** (Collections > Campaigns)
- **Events** (Collections > Events)
- **Press releases** (Collections > Press Releases)

## How It Works

### Server-Side Rendering (SSR)

Your homepage now fetches data from Payload CMS at build time:

```typescript
// The homepage fetches data server-side
const payload = await getPayloadClient()
const homepage = await payload.findGlobal({ slug: 'homepage' })
const campaigns = await payload.find({ collection: 'campaigns', ... })
```

### API Routes

You have API routes for client-side data fetching:

- `/api/content/homepage` - Homepage data
- `/api/content/campaigns` - Campaigns with filters
- `/api/content/events` - Events with filters
- `/api/content/team` - Team members with filters

### Fallback Content

If Payload CMS is unavailable, the site falls back to default content, ensuring your site always works.

## Content Management Workflow

1. **Content Creation**: Use Payload admin to create and edit content
2. **Content Updates**: Changes are immediately reflected on the frontend
3. **Media Management**: Upload images and files through Payload
4. **SEO Management**: Each content type has SEO fields

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Check environment variables are set correctly
   - Verify Supabase connection string
   - Check Payload configuration

2. **Admin Panel Not Loading**
   - Verify PAYLOAD_SECRET is set
   - Check database connection
   - Ensure all collections are properly configured

3. **Content Not Showing**
   - Check if content is published (not draft)
   - Verify featured flags are set correctly
   - Check API routes are working

### Debugging

1. **Check Vercel Function Logs**
   - Go to your Vercel dashboard
   - Click on your project
   - Go to "Functions" tab to see logs

2. **Test API Routes**
   - Visit `/api/content/homepage` to test data fetching
   - Check browser network tab for errors

3. **Database Connection**
   - Verify Supabase connection string
   - Check if database is accessible from Vercel

## Performance Optimization

### 1. Image Optimization

- Use Next.js Image component (already implemented)
- Optimize images before uploading to Payload
- Consider using Vercel's Image Optimization

### 2. Caching

- Payload CMS has built-in caching
- Vercel provides edge caching
- Consider implementing ISR (Incremental Static Regeneration) for better performance

### 3. Database Optimization

- Use Supabase connection pooling
- Optimize database queries
- Consider read replicas for high traffic

## Security Considerations

1. **Environment Variables**
   - Never commit secrets to Git
   - Use Vercel's environment variable system
   - Rotate secrets regularly

2. **Database Security**
   - Use Supabase Row Level Security (RLS)
   - Limit database access to necessary operations
   - Monitor database usage

3. **Admin Access**
   - Use strong passwords for admin users
   - Consider implementing 2FA
   - Limit admin access to trusted users

## Monitoring

1. **Vercel Analytics**
   - Enable Vercel Analytics for performance monitoring
   - Monitor Core Web Vitals

2. **Error Tracking**
   - Consider adding error tracking (Sentry, etc.)
   - Monitor API route errors

3. **Content Monitoring**
   - Set up alerts for content updates
   - Monitor admin panel usage

## Next Steps

1. **Custom Domain**: Set up a custom domain in Vercel
2. **SSL Certificate**: Vercel provides free SSL certificates
3. **CDN**: Vercel's global CDN is automatically enabled
4. **Backup Strategy**: Set up regular database backups
5. **Content Strategy**: Plan your content creation workflow

Your NEMI website is now ready for production deployment with full CMS functionality!
