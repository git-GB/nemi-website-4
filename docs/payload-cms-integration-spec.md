# Payload CMS Integration Specification

A concise guide for integrating Payload CMS with existing or new projects using GenAI coding tools.

## 🎯 Overview

This specification provides a standardized approach for integrating Payload CMS as a headless CMS with modern web applications, following best practices and common patterns.

## 🏗️ Architecture Patterns

### Option 1: Monorepo Integration
```
project/
├── apps/
│   ├── web/          # Next.js frontend
│   └── cms/          # Payload CMS
├── packages/
│   └── shared/       # Shared types & utilities
└── package.json
```

### Option 2: Separate Repositories
```
frontend-repo/        # Next.js/React app
cms-repo/            # Payload CMS
```

### Option 3: Embedded Integration
```
project/
├── app/             # Next.js app
├── payload/         # Payload CMS embedded
└── package.json
```

## 🚀 Setup Requirements

### Prerequisites
- Node.js 18+
- Package manager (pnpm recommended)
- Database (PostgreSQL, MongoDB, or MySQL)
- Git

### Core Dependencies
```json
{
  "payload": "^3.0.0",
  "@payloadcms/db-postgres": "^1.0.0",
  "@payloadcms/richtext-lexical": "^1.0.0",
  "@payloadcms/bundler-webpack": "^1.0.0"
}
```

### Frontend Dependencies (Next.js)
```json
{
  "next": "^15.0.0",
  "react": "^18.0.0",
  "typescript": "^5.0.0"
}
```

## ⚙️ Configuration Patterns

### Basic Payload Config
```typescript
// payload.config.ts
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Pages, Posts],
  globals: [SiteSettings, Navigation],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI },
  }),
})
```

### Environment Variables
```env
# Required
DATABASE_URI=postgresql://user:pass@host:port/db
PAYLOAD_SECRET=your-secret-key

# Optional
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
PAYLOAD_PUBLIC_SERVER_URL=http://localhost:3000
```

## 📊 Content Schema Patterns

### Standard Collections
```typescript
// Collections to consider
const standardCollections = [
  'Users',           // User management
  'Media',           // File uploads
  'Pages',           // Dynamic pages
  'Posts',           // Blog/content posts
  'Categories',      // Content categorization
  'Tags',            // Content tagging
  'Navigation',      // Menu management
  'Settings',        // Site configuration
]
```

### Collection Template
```typescript
import type { CollectionConfig } from 'payload'

export const CollectionName: CollectionConfig = {
  slug: 'collection-name',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      admin: {
        position: 'sidebar',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            return value || slugify(data?.title || '')
          },
        ],
      },
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      defaultValue: 'draft',
    },
    {
      name: 'content',
      type: 'richText',
    },
  ],
}
```

### Global Template
```typescript
import type { GlobalConfig } from 'payload'

export const GlobalName: GlobalConfig = {
  slug: 'global-name',
  label: 'Global Name',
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

## 🔌 API Integration Patterns

### Frontend Data Fetching
```typescript
// Option 1: Direct API calls
const fetchData = async () => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/pages`)
  return response.json()
}

// Option 2: Payload SDK
import { getPayload } from 'payload'
const payload = await getPayload()
const pages = await payload.find({ collection: 'pages' })

// Option 3: Custom hooks
const usePages = () => {
  const [pages, setPages] = useState([])
  useEffect(() => {
    fetchData().then(setPages)
  }, [])
  return pages
}
```

### API Route Pattern
```typescript
// app/api/content/[collection]/route.ts
import { getPayload } from 'payload'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { collection: string } }
) {
  try {
    const payload = await getPayload()
    const data = await payload.find({
      collection: params.collection,
      where: { status: { equals: 'published' } }
    })
    
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
  }
}
```

## 🎨 Rich Text Rendering

### Lexical Renderer Pattern
```typescript
// components/RichTextRenderer.tsx
import { SerializedEditorState } from 'lexical'

interface RichTextRendererProps {
  content: SerializedEditorState
}

export const RichTextRenderer: React.FC<RichTextRendererProps> = ({ content }) => {
  const renderNode = (node: any): React.ReactNode => {
    switch (node.type) {
      case 'paragraph':
        return <p>{node.children?.map(renderNode)}</p>
      case 'heading':
        const HeadingTag = `h${node.tag}` as keyof JSX.IntrinsicElements
        return <HeadingTag>{node.children?.map(renderNode)}</HeadingTag>
      case 'text':
        return node.format?.bold ? <strong>{node.text}</strong> : node.text
      default:
        return null
    }
  }

  return <div>{content?.root?.children?.map(renderNode)}</div>
}
```

## 🔐 Authentication & Access Control

### User Collection
```typescript
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  access: {
    create: () => true,
    read: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'User', value: 'user' },
      ],
      defaultValue: 'user',
    },
  ],
}
```

### Access Control Patterns
```typescript
// Public read, authenticated write
access: {
  read: () => true,
  create: ({ req: { user } }) => !!user,
  update: ({ req: { user } }) => !!user,
  delete: ({ req: { user } }) => user?.role === 'admin',
}

// Role-based access
access: {
  read: ({ req: { user } }) => user?.role === 'admin' || user?.role === 'editor',
  create: ({ req: { user } }) => user?.role === 'admin',
  update: ({ req: { user } }) => user?.role === 'admin',
  delete: ({ req: { user } }) => user?.role === 'admin',
}

// Field-level access
fields: [
  {
    name: 'sensitiveField',
    type: 'text',
    access: {
      read: ({ req: { user } }) => user?.role === 'admin',
      update: ({ req: { user } }) => user?.role === 'admin',
    },
  },
]
```

## 🎨 Admin UI Customization

### CSS Customization
```css
/* styles/admin.css */
:root {
  --theme-elevation-0: #ffffff;
  --theme-elevation-50: #f9fafb;
  --theme-elevation-100: #f3f4f6;
  --theme-elevation-200: #e5e7eb;
  --theme-elevation-300: #d1d5db;
  --theme-elevation-400: #9ca3af;
  --theme-elevation-500: #6b7280;
  --theme-elevation-600: #4b5563;
  --theme-elevation-700: #374151;
  --theme-elevation-800: #1f2937;
  --theme-elevation-900: #111827;
  --theme-elevation-1000: #000000;
}

.nav__brand h1 {
  color: var(--brand-primary);
}
```

### Config Integration
```typescript
export default buildConfig({
  admin: {
    css: path.resolve(dirname, './styles/admin.css'),
    meta: {
      titleSuffix: '- Your Brand',
    },
  },
})
```

## 🚀 Deployment Patterns

### Vercel Deployment
```json
// vercel.json
{
  "buildCommand": "pnpm build",
  "outputDirectory": ".next",
  "installCommand": "pnpm install",
  "framework": "nextjs"
}
```

### Environment Variables (Production)
```env
DATABASE_URI=postgresql://user:pass@host:port/db
PAYLOAD_SECRET=production-secret-key
NEXT_PUBLIC_SERVER_URL=https://your-domain.com
PAYLOAD_PUBLIC_SERVER_URL=https://your-domain.com
```

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📱 Frontend Integration Patterns

### Next.js App Router
```typescript
// app/page.tsx
import { getPayload } from 'payload'

export default async function HomePage() {
  const payload = await getPayload()
  const homepage = await payload.findGlobal({ slug: 'homepage' })
  
  return (
    <div>
      <h1>{homepage.title}</h1>
      <RichTextRenderer content={homepage.content} />
    </div>
  )
}
```

### Dynamic Routes
```typescript
// app/[slug]/page.tsx
export async function generateStaticParams() {
  const payload = await getPayload()
  const pages = await payload.find({ collection: 'pages' })
  
  return pages.docs.map((page) => ({
    slug: page.slug,
  }))
}

export default async function Page({ params }: { params: { slug: string } }) {
  const payload = await getPayload()
  const page = await payload.find({
    collection: 'pages',
    where: { slug: { equals: params.slug } }
  })
  
  return <PageContent page={page.docs[0]} />
}
```

## 🔧 Development Workflow

### Database Migrations
```bash
# Generate migration
npx payload migrate:create

# Run migrations
npx payload migrate

# Reset database (development only)
npx payload migrate:reset
```

### Type Generation
```bash
# Generate TypeScript types
npx payload generate:types
```

### Development Commands
```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## 🎯 Best Practices

### Content Modeling
- Use descriptive field names
- Implement proper validation
- Set up relationships between collections
- Use slugs for SEO-friendly URLs
- Implement draft/published workflow

### Performance
- Use field selection in queries
- Implement caching strategies
- Optimize images and media
- Use pagination for large datasets
- Monitor database performance

### Security
- Use environment variables for secrets
- Implement proper access control
- Validate all inputs
- Use HTTPS in production
- Regular security updates

### SEO
- Implement proper meta tags
- Use structured data
- Optimize images with alt text
- Implement sitemaps
- Use semantic HTML

## 🛠️ Common Integrations

### Media Management
```typescript
// Image optimization with Next.js
import Image from 'next/image'

<Image
  src={media.url}
  alt={media.alt}
  width={800}
  height={600}
  priority={isAboveFold}
/>
```

### Search Integration
```typescript
// Basic search implementation
const searchPages = async (query: string) => {
  const payload = await getPayload()
  return payload.find({
    collection: 'pages',
    where: {
      or: [
        { title: { contains: query } },
        { content: { contains: query } },
      ],
    },
  })
}
```

### Form Handling
```typescript
// Contact form with Payload
export async function POST(request: Request) {
  const data = await request.json()
  const payload = await getPayload()
  
  await payload.create({
    collection: 'contact-submissions',
    data: {
      name: data.name,
      email: data.email,
      message: data.message,
    },
  })
  
  return Response.json({ success: true })
}
```

## 📋 Implementation Checklist

### Setup Phase
- [ ] Install dependencies
- [ ] Configure environment variables
- [ ] Set up database connection
- [ ] Create basic collections
- [ ] Set up authentication

### Development Phase
- [ ] Implement content models
- [ ] Set up API routes
- [ ] Create frontend components
- [ ] Implement rich text rendering
- [ ] Set up media management

### Production Phase
- [ ] Configure production database
- [ ] Set up deployment pipeline
- [ ] Implement caching
- [ ] Set up monitoring
- [ ] Configure backups

## 🎉 Conclusion

This specification provides a standardized approach for integrating Payload CMS with modern web applications. Follow these patterns and best practices to ensure a successful integration that's maintainable, scalable, and follows industry standards.

### Key Takeaways
- **Standardized patterns** for consistent implementation
- **Best practices** for performance and security
- **Flexible architecture** options for different needs
- **Comprehensive examples** for common use cases
- **Production-ready** deployment strategies
