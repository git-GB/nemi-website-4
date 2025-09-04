# Deployment Guide

This guide walks you through deploying your Payload CMS + Next.js application to production, with a focus on Vercel deployment.

## 🎯 Overview

This guide covers:
- Preparing your application for production
- Setting up environment variables
- Deploying to Vercel
- Configuring your database
- Setting up custom domains
- Monitoring and maintenance

## 📋 Prerequisites

Before deploying, ensure you have:
- Completed development and testing
- Set up a production database (Supabase)
- Prepared your environment variables
- Tested your application locally
- Set up version control (Git)

## 🚀 Step 1: Prepare for Production

### 1.1 Environment Variables

Create a `.env.production` file with production values:

```env
# Production Database
DATABASE_URI=postgresql://postgres:[PRODUCTION-PASSWORD]@db.[PROJECT-ID].supabase.co:5432/postgres

# Payload CMS
PAYLOAD_SECRET=your-production-secret-key-here

# Next.js
NEXT_PUBLIC_SERVER_URL=https://your-domain.com
```

### 1.2 Generate Production Secret

Generate a secure secret for production:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 1.3 Update Database Configuration

Ensure your Supabase project is configured for production:

1. **Create Production Database**: Set up a new Supabase project for production
2. **Configure Security**: Set up proper database security rules
3. **Backup Strategy**: Implement regular database backups
4. **Monitoring**: Set up database monitoring and alerts

## 🗄️ Step 2: Database Setup

### 2.1 Create Production Database

1. **Go to Supabase Dashboard**: [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. **Create New Project**: Click "New Project"
3. **Configure Project**:
   - **Name**: `your-site-production`
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your users
4. **Create Project**: Click "Create new project"

### 2.2 Database Migration

Your Payload CMS will automatically create the necessary tables when first accessed. However, you can also run migrations manually:

```bash
# Install Payload CLI (if not already installed)
pnpm add -D @payloadcms/cli

# Run database migrations
npx payload migrate
```

### 2.3 Database Security

Configure your database for production:

1. **Row Level Security**: Enable RLS on sensitive tables
2. **API Keys**: Use service role keys for server-side operations
3. **Connection Pooling**: Configure connection pooling for performance
4. **Backup Schedule**: Set up automated backups

## 🚀 Step 3: Deploy to Vercel

### 3.1 Install Vercel CLI

```bash
npm install -g vercel
```

### 3.2 Login to Vercel

```bash
vercel login
```

### 3.3 Deploy Your Application

```bash
# Deploy to production
vercel --prod

# Or deploy to preview
vercel
```

### 3.4 Configure Environment Variables

In your Vercel dashboard:

1. **Go to Project Settings**: Navigate to your project
2. **Environment Variables**: Click on "Environment Variables"
3. **Add Variables**: Add all your production environment variables
4. **Save Changes**: Click "Save" to apply changes

### 3.5 Configure Build Settings

Ensure your `vercel.json` is configured correctly:

```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "functions": {
    "app/api/**/*.ts": {
      "maxDuration": 30
    }
  }
}
```

## 🌐 Step 4: Domain Configuration

### 4.1 Custom Domain Setup

1. **Add Domain**: In Vercel dashboard, go to "Domains"
2. **Add Custom Domain**: Enter your domain name
3. **Configure DNS**: Update your DNS records as instructed
4. **SSL Certificate**: Vercel automatically provides SSL certificates

### 4.2 DNS Configuration

Update your DNS records:

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com

Type: A
Name: @
Value: 76.76.19.61
```

### 4.3 Domain Verification

1. **Wait for Propagation**: DNS changes can take up to 24 hours
2. **Verify Domain**: Check domain status in Vercel dashboard
3. **Test Access**: Ensure your domain loads correctly

## ⚙️ Step 5: Production Configuration

### 5.1 Update Payload Config

Ensure your production config is optimized:

```typescript
// payload.config.ts
export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '- Your Site Admin',
    },
  },
  collections: [
    // ... your collections
  ],
  globals: [
    // ... your globals
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp: sharp as any,
  plugins: [
    payloadCloudPlugin(),
  ],
  // Production optimizations
  cors: [
    'https://your-domain.com',
    'https://www.your-domain.com',
  ],
  csrf: [
    'https://your-domain.com',
    'https://www.your-domain.com',
  ],
})
```

### 5.2 Next.js Configuration

Update your `next.config.js` for production:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['sharp'],
  },
  images: {
    domains: ['your-domain.com'],
    formats: ['image/webp', 'image/avif'],
  },
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

## 🔐 Step 6: Security Configuration

### 6.1 Environment Variables Security

- **Never commit secrets**: Use environment variables for all sensitive data
- **Rotate secrets regularly**: Change passwords and API keys periodically
- **Use strong passwords**: Generate secure, random passwords
- **Limit access**: Only give access to necessary team members

### 6.2 Database Security

- **Enable RLS**: Use Row Level Security for sensitive data
- **Use service keys**: Use service role keys for server operations
- **Monitor access**: Set up database access monitoring
- **Regular backups**: Implement automated backup strategies

### 6.3 Application Security

- **HTTPS only**: Ensure all traffic uses HTTPS
- **Security headers**: Implement security headers
- **Input validation**: Validate all user inputs
- **Rate limiting**: Implement rate limiting for API endpoints

## 📊 Step 7: Monitoring and Analytics

### 7.1 Vercel Analytics

Enable Vercel Analytics for performance monitoring:

1. **Go to Analytics**: In Vercel dashboard, click "Analytics"
2. **Enable Analytics**: Click "Enable Analytics"
3. **Configure Settings**: Set up analytics preferences
4. **Monitor Performance**: Track Core Web Vitals and performance metrics

### 7.2 Error Monitoring

Set up error monitoring with Sentry:

```bash
# Install Sentry
pnpm add @sentry/nextjs

# Configure Sentry
npx @sentry/wizard -i nextjs
```

### 7.3 Database Monitoring

Monitor your Supabase database:

1. **Go to Database**: In Supabase dashboard, click "Database"
2. **Monitor Performance**: Check query performance and usage
3. **Set Alerts**: Configure alerts for high usage or errors
4. **Review Logs**: Regularly review database logs

## 🔄 Step 8: Content Migration

### 8.1 Export Development Content

If you have content in development:

```bash
# Export content from development
npx payload export --output ./content-export.json
```

### 8.2 Import to Production

```bash
# Import content to production
npx payload import ./content-export.json
```

### 8.3 Verify Content

1. **Check Admin Panel**: Verify all content is accessible
2. **Test Frontend**: Ensure content displays correctly
3. **Check Media**: Verify all images and files are accessible
4. **Test Functionality**: Ensure all features work correctly

## 🚀 Step 9: Performance Optimization

### 9.1 Image Optimization

Optimize images for production:

```typescript
// Use Next.js Image component
import Image from 'next/image'

<Image
  src={image.url}
  alt={image.alt}
  width={800}
  height={600}
  priority={isPriority}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

### 9.2 Caching Strategy

Implement caching for better performance:

```typescript
// API route with caching
export async function GET() {
  const data = await fetchData()
  
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  })
}
```

### 9.3 Database Optimization

Optimize database queries:

```typescript
// Use specific field selection
const pages = await payload.find({
  collection: 'pages',
  select: {
    title: true,
    slug: true,
    status: true,
  },
  where: {
    status: { equals: 'published' }
  },
  limit: 10,
})
```

## 🔧 Step 10: Maintenance and Updates

### 10.1 Regular Updates

Keep your application updated:

```bash
# Update dependencies
pnpm update

# Check for security vulnerabilities
pnpm audit

# Fix vulnerabilities
pnpm audit --fix
```

### 10.2 Database Maintenance

Regular database maintenance:

1. **Monitor Performance**: Check query performance regularly
2. **Clean Up Data**: Remove unused content and media
3. **Update Indexes**: Optimize database indexes
4. **Backup Verification**: Test backup restoration procedures

### 10.3 Content Backup

Implement content backup strategy:

```bash
# Regular content exports
npx payload export --output ./backups/content-$(date +%Y%m%d).json
```

## 🆘 Troubleshooting

### Common Deployment Issues

**Build Failures:**
- Check environment variables
- Verify all dependencies are installed
- Review build logs for specific errors
- Test build locally first

**Database Connection Issues:**
- Verify DATABASE_URI is correct
- Check database security settings
- Ensure database is accessible from Vercel
- Test connection with database client

**Content Not Loading:**
- Check content status (published vs draft)
- Verify API routes are working
- Check for JavaScript errors
- Test with different browsers

**Performance Issues:**
- Monitor Core Web Vitals
- Check database query performance
- Optimize images and media
- Implement caching strategies

### Getting Help

1. **Check Logs**: Review Vercel function logs
2. **Test Locally**: Reproduce issues locally
3. **Check Documentation**: Review relevant guides
4. **Contact Support**: Reach out to Vercel or Supabase support

## 🎉 Deployment Complete!

Your Payload CMS application is now live in production! You have:

- ✅ Deployed to Vercel
- ✅ Configured production database
- ✅ Set up custom domain
- ✅ Implemented security measures
- ✅ Configured monitoring
- ✅ Optimized for performance

## 🔄 Next Steps

1. **Monitor Performance**: Track Core Web Vitals and user experience
2. **Regular Updates**: Keep dependencies and content updated
3. **User Training**: Train content creators on the admin interface
4. **Content Strategy**: Develop content creation and management workflows
5. **Analytics**: Set up analytics to track user engagement
6. **Backup Strategy**: Implement regular backup procedures

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Payload CMS Documentation](https://payloadcms.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)

---

Congratulations! Your Payload CMS application is now successfully deployed and ready for production use. Regular monitoring and maintenance will ensure optimal performance and user experience.

**Need help with maintenance?** Check out the [Troubleshooting Guide](./troubleshooting.md) for common issues and solutions.
