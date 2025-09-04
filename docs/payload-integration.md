# Complete Payload CMS Integration Guide

This comprehensive guide walks you through integrating Payload CMS with an existing Next.js website, based on the NEMI website implementation.

## 🎯 Integration Overview

This guide covers:
- Setting up Payload CMS with existing Next.js projects
- Creating content collections and globals
- Building dynamic frontend components
- Implementing custom branding
- Setting up API routes and data fetching

## 📋 Prerequisites

- Existing Next.js project (App Router recommended)
- Node.js 18+ and pnpm
- Supabase PostgreSQL database
- Basic understanding of React and TypeScript

## 🚀 Step 1: Install Dependencies

### 1.1 Core Payload CMS Packages

```bash
pnpm add payload @payloadcms/db-postgres @payloadcms/richtext-lexical @payloadcms/next sharp
```

### 1.2 Additional Utilities

```bash
pnpm add @payloadcms/payload-cloud slugify
```

### 1.3 Development Dependencies

```bash
pnpm add -D @types/sharp
```

## ⚙️ Step 2: Environment Configuration

### 2.1 Environment Variables

Add to your `.env.local`:

```env
# Database
DATABASE_URI=postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres

# Payload CMS
PAYLOAD_SECRET=your-super-secret-key-here

# Next.js
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

### 2.2 Generate Secure Secret

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 🏗️ Step 3: Create Payload Configuration

### 3.1 Main Configuration File

Create `payload.config.ts`:

```typescript
import { postgresAdapter } from '@payloadcms/db-postgres'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

// Import collections
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Events } from './collections/Events'
import { Campaigns } from './collections/Campaigns'

// Import globals
import { SiteSettings } from './globals/SiteSettings'
import { Navigation } from './globals/Navigation'
import { Homepage } from './globals/Homepage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '- Your Site Admin',
    },
  },
  collections: [
    Users,
    Media,
    Pages,
    Events,
    Campaigns,
  ],
  globals: [
    SiteSettings,
    Navigation,
    Homepage,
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
})
```

## 👥 Step 4: Create Core Collections

### 4.1 Users Collection

Create `collections/Users.ts`:

```typescript
import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    cookies: {
      sameSite: 'Lax',
      secure: false,
    },
    lockTime: 600000, // 10 minutes
    maxLoginAttempts: 5,
    tokenExpiration: 7200, // 2 hours
  },
  admin: {
    useAsTitle: 'email',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Author', value: 'author' },
      ],
      defaultValue: 'author',
    },
  ],
}
```

### 4.2 Media Collection

Create `collections/Media.ts`:

```typescript
import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  upload: {
    staticDir: 'media',
    cacheTags: true,
    bulkUpload: true,
  },
  admin: {
    useAsTitle: 'filename',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Alt Text',
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Caption',
    },
  ],
}
```

### 4.3 Pages Collection

Create `collections/Pages.ts`:

```typescript
import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'status', 'updatedAt'],
  },
  access: {
    read: () => true,
    update: () => true,
    create: () => true,
    delete: () => true,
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
      label: 'Page Content',
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Featured Image',
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Published', value: 'published' },
        { label: 'Draft', value: 'draft' },
      ],
      defaultValue: 'draft',
      required: true,
    },
    slugField('title', 'pages'),
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        { name: 'title', type: 'text', label: 'SEO Title' },
        { name: 'description', type: 'textarea', label: 'SEO Description' },
        { name: 'image', type: 'upload', relationTo: 'media', label: 'SEO Image' },
      ],
    },
  ],
}
```

### 4.4 Events Collection

Create `collections/Events.ts`:

```typescript
import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'

export const Events: CollectionConfig = {
  slug: 'events',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'eventDate', 'status', 'createdAt'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Event Content',
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Featured Image',
    },
    {
      name: 'eventDate',
      type: 'date',
      required: true,
      label: 'Event Date',
    },
    {
      name: 'endDate',
      type: 'date',
      label: 'End Date',
    },
    {
      name: 'location',
      type: 'text',
      required: true,
    },
    {
      name: 'locationDetails',
      type: 'text',
      label: 'Location Details',
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Published', value: 'published' },
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Past', value: 'past' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Draft', value: 'draft' },
      ],
      defaultValue: 'draft',
      required: true,
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured Event',
    },
    {
      name: 'registrationUrl',
      type: 'text',
      label: 'Registration URL',
    },
    {
      name: 'maxAttendees',
      type: 'number',
      label: 'Max Attendees',
    },
    {
      name: 'eventType',
      type: 'select',
      options: [
        { label: 'Workshop', value: 'workshop' },
        { label: 'Conference', value: 'conference' },
        { label: 'Festival', value: 'festival' },
        { label: 'Roundtable', value: 'roundtable' },
        { label: 'Community Event', value: 'community' },
        { label: 'Other', value: 'other' },
      ],
    },
    slugField('title', 'events'),
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        { name: 'title', type: 'text', label: 'SEO Title' },
        { name: 'description', type: 'textarea', label: 'SEO Description' },
      ],
    },
  ],
}
```

## 🌐 Step 5: Create Globals

### 5.1 Site Settings Global

Create `globals/SiteSettings.ts`:

```typescript
import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Settings',
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      label: 'Site Name',
    },
    {
      name: 'tagline',
      type: 'text',
      label: 'Tagline',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Site Description',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Site Logo',
    },
    {
      name: 'contact',
      type: 'group',
      label: 'Contact Information',
      fields: [
        { name: 'email', type: 'email', label: 'Email' },
        { name: 'phone', type: 'text', label: 'Phone' },
        { name: 'address', type: 'textarea', label: 'Address' },
        { name: 'hours', type: 'text', label: 'Business Hours' },
      ],
    },
    {
      name: 'socialMedia',
      type: 'group',
      label: 'Social Media',
      fields: [
        { name: 'facebook', type: 'text', label: 'Facebook URL' },
        { name: 'twitter', type: 'text', label: 'Twitter URL' },
        { name: 'instagram', type: 'text', label: 'Instagram URL' },
        { name: 'linkedin', type: 'text', label: 'LinkedIn URL' },
      ],
    },
  ],
}
```

### 5.2 Navigation Global

Create `globals/Navigation.ts`:

```typescript
import type { GlobalConfig } from 'payload'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  admin: {
    group: 'Settings',
  },
  fields: [
    {
      name: 'mainMenu',
      type: 'array',
      label: 'Main Menu',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          label: 'Menu Label',
        },
        {
          name: 'type',
          type: 'select',
          options: [
            { label: 'Internal Link', value: 'internal' },
            { label: 'External Link', value: 'external' },
            { label: 'Page', value: 'page' },
          ],
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
        },
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
          label: 'Page',
        },
        {
          name: 'openInNewTab',
          type: 'checkbox',
          label: 'Open in New Tab',
        },
      ],
    },
    {
      name: 'footerMenu',
      type: 'array',
      label: 'Footer Menu',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          label: 'Menu Label',
        },
        {
          name: 'type',
          type: 'select',
          options: [
            { label: 'Internal Link', value: 'internal' },
            { label: 'External Link', value: 'external' },
            { label: 'Page', value: 'page' },
          ],
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
        },
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
          label: 'Page',
        },
        {
          name: 'openInNewTab',
          type: 'checkbox',
          label: 'Open in New Tab',
        },
      ],
    },
  ],
}
```

## 🔧 Step 6: Create Utility Fields

### 6.1 Slug Field

Create `fields/slug.ts`:

```typescript
import type { Field } from 'payload'

export const slugField = (fallback: string, collection: string): Field => ({
  name: 'slug',
  type: 'text',
  admin: {
    position: 'sidebar',
    description: 'Auto-generated from title, but can be customized',
  },
  index: true,
  unique: true,
  label: 'Slug',
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (!value && data?.title) {
          return data.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        }
        return value
      },
    ],
  },
})
```

## 🎨 Step 7: Create Frontend Components

### 7.1 Payload Client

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

### 7.2 Rich Text Renderer

Create `components/RichTextRenderer.tsx`:

```typescript
import React from 'react'

interface RichTextRendererProps {
  content: any
  className?: string
}

export const RichTextRenderer: React.FC<RichTextRendererProps> = ({ 
  content, 
  className = '' 
}) => {
  if (!content || !content.root) {
    return null
  }

  const renderNode = (node: any, index: number): React.ReactNode => {
    if (!node) return null

    switch (node.type) {
      case 'paragraph':
        return (
          <p key={index} className="mb-4">
            {node.children?.map((child: any, childIndex: number) => 
              renderNode(child, childIndex)
            )}
          </p>
        )

      case 'heading':
        const HeadingTag = `h${node.tag?.replace('h', '') || '2'}` as keyof React.JSX.IntrinsicElements
        return (
          <HeadingTag key={index} className="mb-4 font-bold">
            {node.children?.map((child: any, childIndex: number) => 
              renderNode(child, childIndex)
            )}
          </HeadingTag>
        )

      case 'text':
        let text = node.text || ''
        if (node.format) {
          if (node.format & 1) text = <strong key={index}>{text}</strong>
          if (node.format & 2) text = <em key={index}>{text}</em>
          if (node.format & 8) text = <code key={index}>{text}</code>
        }
        return text

      case 'link':
        return (
          <a 
            key={index} 
            href={node.url} 
            className="text-blue-600 hover:underline"
            target={node.newTab ? '_blank' : '_self'}
            rel={node.newTab ? 'noopener noreferrer' : undefined}
          >
            {node.children?.map((child: any, childIndex: number) => 
              renderNode(child, childIndex)
            )}
          </a>
        )

      case 'list':
        const ListTag = node.listType === 'bullet' ? 'ul' : 'ol'
        return (
          <ListTag key={index} className="mb-4 ml-6">
            {node.children?.map((child: any, childIndex: number) => 
              renderNode(child, childIndex)
            )}
          </ListTag>
        )

      case 'listitem':
        return (
          <li key={index} className="mb-2">
            {node.children?.map((child: any, childIndex: number) => 
              renderNode(child, childIndex)
            )}
          </li>
        )

      default:
        return node.children?.map((child: any, childIndex: number) => 
          renderNode(child, childIndex)
        )
    }
  }

  return (
    <div className={`prose max-w-none ${className}`}>
      {content.root.children?.map((node: any, index: number) => 
        renderNode(node, index)
      )}
    </div>
  )
}
```

## 🛣️ Step 8: Set Up Admin Routes

### 8.1 Admin Page

Create `app/(payload)/admin/[[...segments]]/page.tsx`:

```typescript
import { RootPage } from '@payloadcms/next/views'

export default RootPage
```

### 8.2 Admin Layout

Create `app/(payload)/layout.tsx`:

```typescript
import { RootLayout } from '@payloadcms/next/layouts'

export default RootLayout
```

## 🔌 Step 9: Create API Routes

### 9.1 Content API

Create `app/api/content/[...slug]/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from '@/lib/payload'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string[] } }
) {
  try {
    const payload = await getPayload()
    const [collection, ...rest] = params.slug

    if (collection === 'navigation') {
      const navigation = await payload.findGlobal({
        slug: 'navigation' as any,
      })
      return NextResponse.json(navigation)
    }

    if (collection === 'homepage') {
      const homepage = await payload.findGlobal({
        slug: 'homepage' as any,
      })
      return NextResponse.json(homepage)
    }

    // Handle collection queries
    const query = new URL(request.url).searchParams
    const where = query.get('where') ? JSON.parse(query.get('where')!) : {}
    const limit = query.get('limit') ? parseInt(query.get('limit')!) : 10

    const result = await payload.find({
      collection: collection as any,
      where,
      limit,
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
```

## 🎨 Step 10: Create Dynamic Pages

### 10.1 Dynamic Page Route

Create `app/(app)/[slug]/page.tsx`:

```typescript
import { notFound } from 'next/navigation'
import { getPayload } from '@/lib/payload'
import { RichTextRenderer } from '@/components/RichTextRenderer'

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params
  
  try {
    const payload = await getPayload()
    
    const pages = await payload.find({
      collection: 'pages' as any,
      where: {
        slug: { equals: slug }
      },
      limit: 1,
    })

    if (pages.docs.length === 0) {
      notFound()
    }

    const page = pages.docs[0] as any

    return (
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6">{page.title}</h1>
        {page.featuredImage && (
          <img 
            src={page.featuredImage.url} 
            alt={page.featuredImage.alt}
            className="w-full h-64 object-cover mb-6 rounded-lg"
          />
        )}
        <RichTextRenderer content={page.content} />
      </main>
    )
  } catch (error) {
    console.error('Error fetching page:', error)
    notFound()
  }
}

export async function generateStaticParams() {
  try {
    const payload = await getPayload()
    const pages = await payload.find({
      collection: 'pages' as any,
      where: {
        status: { equals: 'published' }
      },
    })

    return pages.docs.map((page: any) => ({
      slug: page.slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}
```

### 10.2 Events Listing Page

Create `app/(app)/events/page.tsx`:

```typescript
import Link from 'next/link'
import { getPayload } from '@/lib/payload'

export default async function EventsPage() {
  try {
    const payload = await getPayload()
    
    const events = await payload.find({
      collection: 'events' as any,
      where: {
        status: { equals: 'published' }
      },
      sort: '-eventDate',
      limit: 20,
    })

    return (
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Events</h1>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.docs.map((event: any) => (
            <div key={event.id} className="border rounded-lg p-6 shadow-sm">
              {event.featuredImage && (
                <img 
                  src={event.featuredImage.url} 
                  alt={event.featuredImage.alt}
                  className="w-full h-48 object-cover mb-4 rounded"
                />
              )}
              <h2 className="text-xl font-semibold mb-2">
                <Link href={`/events/${event.slug}`} className="hover:underline">
                  {event.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-2">{event.description}</p>
              <p className="text-sm text-gray-500">
                {new Date(event.eventDate).toLocaleDateString()} • {event.location}
              </p>
            </div>
          ))}
        </div>
      </main>
    )
  } catch (error) {
    console.error('Error fetching events:', error)
    return (
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Events</h1>
        <p>Unable to load events at this time.</p>
      </main>
    )
  }
}
```

## 🎨 Step 11: Custom Branding (Optional)

### 11.1 Admin CSS

Create `styles/admin.css`:

```css
/* Custom Admin Styling */
:root {
  --primary-color: #f97316;
  --secondary-color: #ea580c;
  --dark-color: #1f2937;
  --white-color: #ffffff;
}

.nav {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
}

.nav__brand::before {
  content: "K";
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: var(--white-color);
  color: var(--primary-color);
  border-radius: 8px;
  font-weight: 900;
  font-size: 1.25rem;
  margin-right: 0.5rem;
}

.btn--style-primary {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: var(--white-color);
}

.btn--style-primary:hover {
  background: var(--secondary-color);
  border-color: var(--secondary-color);
}
```

## 🚀 Step 12: Test Your Integration

### 12.1 Start Development Server

```bash
pnpm dev
```

### 12.2 Access Admin Panel

1. Go to `http://localhost:3000/admin`
2. Create your first admin user
3. Start adding content

### 12.3 Test Frontend

1. Visit your homepage
2. Check dynamic pages
3. Verify content is displaying correctly

## 🎉 Integration Complete!

You now have a fully functional Payload CMS integration with:

- ✅ Content management system
- ✅ Dynamic page generation
- ✅ Rich text editing
- ✅ Media management
- ✅ Custom admin branding
- ✅ API endpoints
- ✅ SEO optimization

## 🔄 Next Steps

1. **Add More Content Types**: Create collections for your specific needs
2. **Customize Styling**: Apply your brand colors and fonts
3. **Add Features**: Implement search, filtering, and pagination
4. **Deploy**: Follow the deployment guide for production

## 🆘 Troubleshooting

Common issues and solutions:

- **Database Connection**: Verify your DATABASE_URI is correct
- **Build Errors**: Check that all imports are correct
- **Admin Access**: Ensure PAYLOAD_SECRET is set
- **Content Not Showing**: Check your API routes and data fetching

For more help, see the [Troubleshooting Guide](./troubleshooting.md).

---

This integration provides a solid foundation for building content-driven websites with Payload CMS. The modular approach allows you to easily extend and customize the system for your specific needs.
