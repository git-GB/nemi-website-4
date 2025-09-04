# Getting Started with Payload CMS Integration

This guide will walk you through setting up Payload CMS with Next.js from scratch. Perfect for beginners who want to add a content management system to their website.

## 🎯 What You'll Learn

By the end of this guide, you'll have:
- A working Next.js website with Payload CMS
- Custom admin interface with your branding
- Dynamic content management capabilities
- Understanding of how everything works together

## 📋 Prerequisites

Before we start, make sure you have:

- **Node.js 18+** installed ([Download here](https://nodejs.org/))
- **pnpm** package manager ([Install guide](https://pnpm.io/installation))
- **Git** for version control
- **Supabase account** (free tier works fine) ([Sign up here](https://supabase.com/))
- Basic knowledge of HTML, CSS, and JavaScript

## 🚀 Step 1: Create Your Next.js Project

### 1.1 Initialize the Project

```bash
# Create a new Next.js project
npx create-next-app@latest my-website --typescript --tailwind --eslint --app

# Navigate to your project
cd my-website

# Install pnpm if you haven't already
npm install -g pnpm
```

### 1.2 Install Required Dependencies

```bash
# Install Payload CMS and related packages
pnpm add payload @payloadcms/db-postgres @payloadcms/richtext-lexical @payloadcms/next sharp

# Install additional utilities
pnpm add @payloadcms/payload-cloud slugify
```

## 🗄️ Step 2: Set Up Your Database

### 2.1 Create Supabase Project

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - **Name**: `my-website-cms`
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your users
5. Click "Create new project"

### 2.2 Get Database Connection String

1. In your Supabase project, go to **Settings** → **Database**
2. Scroll down to "Connection string"
3. Copy the **URI** connection string
4. Replace `[YOUR-PASSWORD]` with your database password

Example connection string:
```
postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxxxxxxxxx.supabase.co:5432/postgres
```

## ⚙️ Step 3: Configure Environment Variables

### 3.1 Create Environment File

Create a `.env.local` file in your project root:

```env
# Database
DATABASE_URI=postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxxxxxxxxx.supabase.co:5432/postgres

# Payload CMS
PAYLOAD_SECRET=your-super-secret-key-here-make-it-long-and-random

# Next.js
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

### 3.2 Generate a Secure Secret

For the `PAYLOAD_SECRET`, generate a random string:

```bash
# Option 1: Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Option 2: Using openssl
openssl rand -hex 32
```

## 🏗️ Step 4: Create Payload Configuration

### 4.1 Create Payload Config File

Create `payload.config.ts` in your project root:

```typescript
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

// Import your collections (we'll create these next)
import { Users } from './collections/Users'
import { Media } from './collections/Media'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '- My Website Admin',
    },
  },
  collections: [
    Users,
    Media,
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
  sharp,
})
```

### 4.2 Create Collections Directory

```bash
mkdir collections
```

## 👥 Step 5: Create Basic Collections

### 5.1 Users Collection

Create `collections/Users.ts`:

```typescript
import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
  ],
}
```

### 5.2 Media Collection

Create `collections/Media.ts`:

```typescript
import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    staticDir: 'media',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
}
```

## 🔧 Step 6: Set Up Next.js Integration

### 6.1 Create Payload Client

Create `lib/payload.ts`:

```typescript
import { getPayload as getPayloadClient } from 'payload'
import config from '../payload.config'

let cached = (global as any).payload

if (!cached) {
  cached = (global as any).payload = { client: null, promise: null }
}

export const getPayload = async () => {
  if (cached.client) {
    return cached.client
  }

  if (!cached.promise) {
    cached.promise = getPayloadClient({ config })
  }

  try {
    cached.client = await cached.promise
  } catch (e) {
    cached.promise = null
    throw e
  }

  return cached.client
}
```

### 6.2 Create Admin Route

Create `app/(payload)/admin/[[...segments]]/page.tsx`:

```typescript
import { RootPage } from '@payloadcms/next/views'

export default RootPage
```

### 6.3 Create Admin Layout

Create `app/(payload)/layout.tsx`:

```typescript
import { RootLayout } from '@payloadcms/next/layouts'

export default RootLayout
```

## 🎨 Step 7: Add Your First Content Type

### 7.1 Create Pages Collection

Create `collections/Pages.ts`:

```typescript
import type { CollectionConfig } from 'payload'

export const Pages: CollectionConfig = {
  slug: 'pages',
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
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
  ],
}
```

### 7.2 Update Payload Config

Add the Pages collection to your `payload.config.ts`:

```typescript
import { Pages } from './collections/Pages'

export default buildConfig({
  // ... existing config
  collections: [
    Users,
    Media,
    Pages, // Add this
  ],
  // ... rest of config
})
```

## 🚀 Step 8: Start Your Development Server

### 8.1 Run the Development Server

```bash
pnpm dev
```

### 8.2 Access Your Admin Panel

1. Open your browser to `http://localhost:3000/admin`
2. Create your first admin user
3. Start adding content!

## 🎉 Congratulations!

You now have a working Payload CMS setup! Here's what you've accomplished:

- ✅ Set up Next.js with Payload CMS
- ✅ Connected to Supabase PostgreSQL database
- ✅ Created basic content collections
- ✅ Set up admin interface
- ✅ Ready to add content

## 🔄 Next Steps

Now that you have the basics working, you can:

1. **Add More Content Types**: Create collections for your specific needs
2. **Customize the Admin**: Apply your branding (see [Custom Branding Guide](./custom-branding.md))
3. **Build Your Frontend**: Create pages that display your content
4. **Deploy to Production**: Follow the [Deployment Guide](./deployment.md)

## 🆘 Need Help?

- Check the [Troubleshooting Guide](./troubleshooting.md) for common issues
- Review the [Architecture Overview](./architecture.md) to understand how everything works
- Follow the [Payload Integration Guide](./payload-integration.md) for advanced features

---

**Ready to build something amazing?** Let's move on to the [Architecture Overview](./architecture.md) to understand how everything works together!
