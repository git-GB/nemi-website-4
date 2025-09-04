# Architecture Overview

This document explains how the Payload CMS integration works with Next.js, helping you understand the system architecture and data flow.

## 🏗️ System Architecture

### High-Level Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Payload CMS   │    │   Database      │
│   (Next.js)     │◄──►│   (Admin API)   │◄──►│   (Supabase)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

The system consists of three main parts:
1. **Frontend**: Next.js application that displays content to users
2. **Payload CMS**: Content management system with admin interface
3. **Database**: Supabase PostgreSQL database that stores all content

## 🔄 Data Flow

### 1. Content Creation Flow

```
Admin User → Payload Admin → Database → API → Frontend
```

1. **Admin User** logs into Payload admin interface
2. **Payload Admin** provides forms to create/edit content
3. **Database** stores the content in structured tables
4. **API** serves content to the frontend
5. **Frontend** displays content to website visitors

### 2. Content Display Flow

```
Website Visitor → Next.js Page → Payload API → Database → Response
```

1. **Website Visitor** visits a page on your site
2. **Next.js Page** requests content from Payload API
3. **Payload API** queries the database
4. **Database** returns the requested content
5. **Response** is sent back and rendered on the page

## 📁 Project Structure Explained

### Directory Organization

```
my-website/
├── app/                          # Next.js App Router
│   ├── (app)/                   # Public website pages
│   │   ├── page.tsx            # Homepage
│   │   ├── about/              # About page
│   │   └── contact/            # Contact page
│   ├── (payload)/              # Payload CMS admin
│   │   └── admin/              # Admin interface
│   └── api/                    # API routes
│       └── content/            # Custom API endpoints
├── collections/                 # Content type definitions
│   ├── Users.ts               # User accounts
│   ├── Media.ts               # Images and files
│   ├── Pages.ts               # Website pages
│   └── Events.ts              # Event listings
├── globals/                    # Site-wide settings
│   ├── SiteSettings.ts        # General site info
│   └── Navigation.ts          # Menu structure
├── components/                 # Reusable React components
│   ├── RichTextRenderer.tsx   # Displays rich text content
│   └── SiteHeader.tsx         # Website header
├── lib/                       # Utility functions
│   └── payload.ts            # Payload client setup
└── styles/                    # Custom styling
    └── admin.css             # Admin interface styling
```

## 🗄️ Database Schema

### How Content is Stored

Payload CMS automatically creates database tables based on your collections:

```sql
-- Users table
users (
  id, email, password_hash, name, created_at, updated_at
)

-- Media table  
media (
  id, filename, mime_type, file_size, url, alt_text, created_at, updated_at
)

-- Pages table
pages (
  id, title, content, slug, status, created_at, updated_at
)

-- Events table
events (
  id, title, description, event_date, location, status, created_at, updated_at
)
```

### Relationships

Content can be connected through relationships:

```typescript
// A page can have a featured image
{
  name: 'featuredImage',
  type: 'upload',
  relationTo: 'media',  // Links to media collection
}

// An event can have multiple team members
{
  name: 'organizers',
  type: 'relationship',
  relationTo: 'team-members',
  hasMany: true,  // Multiple relationships
}
```

## 🎨 Frontend Integration

### Server-Side Rendering (SSR)

Pages fetch content on the server before sending to the browser:

```typescript
// app/about/page.tsx
export default async function AboutPage() {
  // Fetch content from Payload CMS
  const payload = await getPayload()
  const page = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'about' } }
  })

  return (
    <div>
      <h1>{page.docs[0].title}</h1>
      <RichTextRenderer content={page.docs[0].content} />
    </div>
  )
}
```

### Static Generation (SSG)

For better performance, some pages can be pre-built:

```typescript
// Generate static pages at build time
export async function generateStaticParams() {
  const payload = await getPayload()
  const pages = await payload.find({ collection: 'pages' })
  
  return pages.docs.map((page) => ({
    slug: page.slug,
  }))
}
```

## 🔧 API Architecture

### Payload CMS API

Payload automatically creates REST and GraphQL APIs:

```
GET  /api/pages          # List all pages
GET  /api/pages/123      # Get specific page
POST /api/pages          # Create new page
PUT  /api/pages/123      # Update page
DELETE /api/pages/123    # Delete page
```

### Custom API Routes

You can create custom endpoints for specific needs:

```typescript
// app/api/content/navigation/route.ts
export async function GET() {
  const payload = await getPayload()
  const navigation = await payload.findGlobal({ slug: 'navigation' })
  
  return NextResponse.json(navigation)
}
```

## 🎭 Content Types Explained

### Collections vs Globals

**Collections** are for content that can have multiple items:
- Pages (multiple pages)
- Events (multiple events)
- Team Members (multiple people)

**Globals** are for site-wide settings:
- Site Settings (one set of settings)
- Navigation (one menu structure)
- Footer (one footer configuration)

### Field Types

Payload CMS supports many field types:

```typescript
{
  name: 'title',
  type: 'text',           // Single line text
}

{
  name: 'description', 
  type: 'textarea',       // Multi-line text
}

{
  name: 'content',
  type: 'richText',       // Rich text editor
}

{
  name: 'featuredImage',
  type: 'upload',         // File upload
}

{
  name: 'status',
  type: 'select',         // Dropdown selection
  options: [
    { label: 'Published', value: 'published' },
    { label: 'Draft', value: 'draft' }
  ]
}

{
  name: 'tags',
  type: 'text',
  hasMany: true,          // Multiple values
}
```

## 🔐 Authentication & Permissions

### User Authentication

```typescript
// collections/Users.ts
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,  // Enables authentication
  admin: {
    useAsTitle: 'email',
  },
  fields: [
    // User fields here
  ],
}
```

### Access Control

You can control who can access what:

```typescript
{
  access: {
    read: () => true,           // Anyone can read
    create: ({ req: { user } }) => !!user,  // Only logged-in users
    update: ({ req: { user } }) => !!user,  // Only logged-in users
    delete: ({ req: { user } }) => user?.role === 'admin',  // Only admins
  },
}
```

## 🎨 Admin Interface Customization

### Branding

The admin interface can be customized with your colors and logo:

```typescript
// payload.config.ts
export default buildConfig({
  admin: {
    meta: {
      titleSuffix: '- My Website Admin',
    },
    components: {
      graphics: {
        Logo: '/images/my-logo.svg',
        Icon: '/images/my-icon.svg',
      },
    },
  },
})
```

### Custom CSS

Add custom styling to match your brand:

```css
/* styles/admin.css */
.nav {
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
}

.btn--style-primary {
  background: #f97316;
  color: white;
}
```

## 🚀 Performance Considerations

### Caching

- **Database queries** are cached by Payload CMS
- **Static pages** are cached by Next.js
- **API responses** can be cached with headers

### Optimization

- Use **server-side rendering** for dynamic content
- Use **static generation** for content that doesn't change often
- **Optimize images** with Next.js Image component
- **Minimize API calls** by fetching related data in one query

## 🔄 Development Workflow

### 1. Content-First Development

1. Define your content types in collections
2. Create sample content in the admin
3. Build frontend components to display the content
4. Test and iterate

### 2. Schema Evolution

As your needs change, you can update collections:

```typescript
// Add new fields to existing collections
{
  name: 'newField',
  type: 'text',
  admin: {
    description: 'This is a new field we added',
  },
}
```

### 3. Migration Strategy

For production sites:
1. Test changes in development
2. Create database migrations if needed
3. Deploy changes during low-traffic periods
4. Monitor for any issues

## 🎯 Key Benefits of This Architecture

### For Content Creators
- **Easy to use** admin interface
- **Rich text editing** with formatting options
- **Media management** with image optimization
- **Preview capabilities** before publishing

### For Developers
- **Type-safe** with TypeScript
- **Flexible** content modeling
- **API-first** approach
- **Customizable** admin interface

### For Website Visitors
- **Fast loading** pages with SSR/SSG
- **Responsive** design
- **SEO optimized** content
- **Accessible** interface

---

This architecture provides a solid foundation for building content-driven websites. The separation of concerns between content management and presentation allows for flexibility and maintainability.

**Next**: Learn how to implement this architecture step-by-step in the [Payload Integration Guide](./payload-integration.md).
