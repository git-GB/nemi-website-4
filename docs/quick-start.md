# Quick Start Guide

Get your Payload CMS + Next.js site up and running in minutes!

## 🎯 Overview

This guide will help you:
- Set up the development environment
- Configure the database
- Start the development server
- Access the admin panel
- Create your first content

## 🚀 Prerequisites

Before you begin, make sure you have:

- **Node.js 18+** installed
- **pnpm** package manager
- **Supabase account** (free tier works)
- **Git** for version control

## 📋 Step-by-Step Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd nemi-website

# Install dependencies
pnpm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Database Configuration
DATABASE_URI=postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres

# Payload Configuration
PAYLOAD_SECRET=your-secret-key-here

# Next.js Configuration
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

**Get your Supabase credentials:**
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string
5. Replace `[PASSWORD]` with your database password

### 3. Generate Secret Key

```bash
# Generate a secure secret key
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and use it as your `PAYLOAD_SECRET`.

### 4. Start Development Server

```bash
# Start the development server
pnpm dev
```

The server will start on `http://localhost:3000`.

### 5. Access Admin Panel

1. Open your browser
2. Go to `http://localhost:3000/admin`
3. Create your first admin user:
   - **Email:** `admin@nemi.ie`
   - **Password:** `admin123`
   - **Role:** `admin`

### 6. Verify Setup

Check that everything is working:

- ✅ Admin panel loads
- ✅ You can log in
- ✅ Database connection works
- ✅ Collections are visible

## 🎨 First Steps

### Create Your First Page

1. **Go to Pages Collection:**
   - Click "Pages" in the admin sidebar
   - Click "Create New"

2. **Fill in Page Details:**
   - **Title:** "Welcome to NEMI"
   - **Page Type:** "Home"
   - **Status:** "Published"
   - **Content:** Add some rich text content

3. **Save the Page:**
   - Click "Save"
   - Your page is now live!

### Add Navigation

1. **Go to Navigation Global:**
   - Click "Navigation" in the admin sidebar

2. **Configure Main Menu:**
   - Add menu items
   - Set up internal/external links
   - Configure dropdown menus

3. **Save Navigation:**
   - Click "Save"
   - Navigation updates immediately

### Upload Media

1. **Go to Media Collection:**
   - Click "Media" in the admin sidebar
   - Click "Upload"

2. **Add Images:**
   - Upload logo, hero images, etc.
   - Add alt text for accessibility
   - Organize with folders

## 🎯 Common Tasks

### Adding New Content

**Events:**
1. Go to Events collection
2. Click "Create New"
3. Fill in event details
4. Set status to "Published"

**Campaigns:**
1. Go to Campaigns collection
2. Click "Create New"
3. Add campaign content
4. Set featured image

**Team Members:**
1. Go to Team Members collection
2. Click "Create New"
3. Add member details
4. Upload profile photo

### Managing Content

**Editing Content:**
- Click on any item in collections
- Make changes
- Click "Save"

**Publishing Content:**
- Set status to "Published"
- Content appears on frontend

**Organizing Content:**
- Use folders for media
- Add tags for campaigns
- Set categories for events

## 🔧 Configuration

### Customizing Admin UI

The admin panel is already customized with KozkerTech branding:

- **Colors:** Orange, Dark Grey, White
- **Logo:** Custom "K" logo
- **Styling:** Modern, professional design

### Adding New Collections

1. **Create Collection File:**
   ```typescript
   // collections/YourCollection.ts
   import type { CollectionConfig } from 'payload'
   
   export const YourCollection: CollectionConfig = {
     slug: 'your-collection',
     admin: {
       useAsTitle: 'title',
     },
     fields: [
       {
         name: 'title',
         type: 'text',
         required: true,
       },
       {
         name: 'content',
         type: 'richText',
       },
     ],
   }
   ```

2. **Register in Config:**
   ```typescript
   // payload.config.ts
   import { YourCollection } from './collections/YourCollection'
   
   export default buildConfig({
     collections: [
       // ... existing collections
       YourCollection,
     ],
     // ... rest of config
   })
   ```

### Adding New Globals

1. **Create Global File:**
   ```typescript
   // globals/YourGlobal.ts
   import type { GlobalConfig } from 'payload'
   
   export const YourGlobal: GlobalConfig = {
     slug: 'your-global',
     fields: [
       {
         name: 'title',
         type: 'text',
         required: true,
       },
     ],
   }
   ```

2. **Register in Config:**
   ```typescript
   // payload.config.ts
   import { YourGlobal } from './globals/YourGlobal'
   
   export default buildConfig({
     globals: [
       // ... existing globals
       YourGlobal,
     ],
     // ... rest of config
   })
   ```

## 🚀 Deployment

### Deploy to Vercel

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial setup"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Import your GitHub repository
   - Set environment variables

3. **Set Environment Variables:**
   ```env
   DATABASE_URI=your-production-database-uri
   PAYLOAD_SECRET=your-production-secret
   NEXT_PUBLIC_SERVER_URL=https://your-domain.com
   ```

4. **Deploy:**
   - Vercel will automatically deploy
   - Your site will be live!

### Production Checklist

- ✅ Environment variables set
- ✅ Database connection working
- ✅ Admin user created
- ✅ Content published
- ✅ Domain configured

## 🎉 Success!

You now have a fully functional Payload CMS + Next.js site!

### What You've Accomplished

- ✅ Set up development environment
- ✅ Configured database connection
- ✅ Started development server
- ✅ Accessed admin panel
- ✅ Created first content
- ✅ Set up navigation
- ✅ Uploaded media

### Next Steps

1. **Explore Collections:**
   - Events
   - Campaigns
   - Team Members
   - Press Releases
   - Research Reports
   - Testimonials

2. **Customize Content:**
   - Add your organization's content
   - Customize pages
   - Set up navigation

3. **Deploy to Production:**
   - Set up Vercel deployment
   - Configure production database
   - Go live!

## 🆘 Need Help?

### Common Issues

**"Cannot find module 'payload'":**
```bash
pnpm install
```

**"Database connection failed":**
- Check your `DATABASE_URI`
- Verify Supabase project is active

**"Admin panel not loading":**
- Check `PAYLOAD_SECRET` is set
- Restart development server

### Getting Support

1. **Check Documentation:**
   - [Architecture Overview](./architecture.md)
   - [Payload Integration Guide](./payload-integration.md)
   - [Troubleshooting Guide](./troubleshooting.md)

2. **Community Resources:**
   - [Payload CMS Discord](https://discord.gg/payload)
   - [Next.js GitHub](https://github.com/vercel/next.js)
   - [Supabase GitHub](https://github.com/supabase/supabase)

3. **Professional Support:**
   - [Payload CMS Support](https://payloadcms.com/support)
   - [Vercel Support](https://vercel.com/support)
   - [Supabase Support](https://supabase.com/support)

## 🎯 Quick Reference

### Essential Commands

```bash
# Development
pnpm dev                    # Start development server
pnpm build                  # Build for production
pnpm start                  # Start production server

# Database
npx payload migrate         # Run database migrations
npx payload migrate:reset   # Reset database (WARNING: deletes data)

# Types
npx payload generate:types  # Generate TypeScript types
```

### Key URLs

- **Frontend:** `http://localhost:3000`
- **Admin Panel:** `http://localhost:3000/admin`
- **API:** `http://localhost:3000/api`

### Important Files

- **Config:** `payload.config.ts`
- **Collections:** `collections/`
- **Globals:** `globals/`
- **Environment:** `.env.local`

---

**Congratulations!** You're now ready to build amazing content with Payload CMS and Next.js. Happy coding! 🚀
