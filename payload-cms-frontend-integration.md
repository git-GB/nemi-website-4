# Complete Guide: Connecting Frontend Pages to Payload CMS Admin

Use this as reference for connecting and payloadcms to the frontend
## Quick Start Checklist

### 1. Create Collections for Your Content Types

**Posts Collection** (`src/collections/Posts/index.ts`)
```typescript
import { CollectionConfig } from 'payload'
import { slugField } from '../../fields/slug'

export const Posts: CollectionConfig = {
  slug: 'posts',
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
      name: 'publishedDate',
      type: 'date',
    },
    {
      name: 'featured',
      type: 'checkbox',
    },
    slugField('title', 'posts'), // Auto-generates from title
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      defaultValue: 'draft',
    },
  ],
}
```

**Pages Collection** (`src/collections/Pages/index.ts`)
```typescript
import { CollectionConfig } from 'payload'
import { slugField } from '../../fields/slug'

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
      name: 'pageType',
      type: 'select',
      options: [
        { label: 'Home', value: 'home' },
        { label: 'About', value: 'about' },
        { label: 'Contact', value: 'contact' },
        { label: 'Generic', value: 'generic' },
      ],
    },
    slugField('title', 'pages'),
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },
  ],
}
```

### 2. Create Slug Field Helper

**Slug Field** (`src/fields/slug.ts`)
```typescript
import { Field } from 'payload'
import { formatSlug } from '../utilities/formatSlug'

export const slugField = (fallback: string, collection: string): Field => ({
  name: 'slug',
  type: 'text',
  admin: {
    position: 'sidebar',
    description: 'Auto-generated from title, but can be customized',
  },
  hooks: {
    beforeValidate: [formatSlug(collection, fallback)],
  },
  index: true,
  unique: true,
})
```

### 3. Frontend Integration

**Dynamic Pages** (`app/(frontend)/[...path]/page.tsx`)
```typescript
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'

interface PageProps {
  params: {
    path?: string[]
  }
}

export default async function DynamicPage({ params }: PageProps) {
  const { path = [] } = params
  const slug = path.join('/') || 'home'

  const payload = await getPayload({ config })
  
  const pages = await payload.find({
    collection: 'pages',
    where: {
      slug: { equals: slug }
    }
  })

  if (!pages.docs.length) {
    return notFound()
  }

  const page = pages.docs[0]

  return (
    <div>
      <h1>{page.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: page.content }} />
    </div>
  )
}

// Generate static paths for better performance
export async function generateStaticParams() {
  const payload = await getPayload({ config })
  
  const pages = await payload.find({
    collection: 'pages',
    limit: 1000,
  })

  return pages.docs.map((page) => ({
    path: page.slug === 'home' ? [] : page.slug.split('/'),
  }))
}
```

**Blog Posts** (`app/(frontend)/blog/[slug]/page.tsx`)
```typescript
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'

interface PostProps {
  params: {
    slug: string
  }
}

export default async function PostPage({ params }: PostProps) {
  const { slug } = params
  
  const payload = await getPayload({ config })
  
  const posts = await payload.find({
    collection: 'posts',
    where: {
      slug: { equals: slug },
      status: { equals: 'published' }
    }
  })

  if (!posts.docs.length) {
    return notFound()
  }

  const post = posts.docs[0]

  return (
    <article>
      <h1>{post.title}</h1>
      <time>{new Date(post.publishedDate).toLocaleDateString()}</time>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  )
}

export async function generateStaticParams() {
  const payload = await getPayload({ config })
  
  const posts = await payload.find({
    collection: 'posts',
    where: {
      status: { equals: 'published' }
    },
    limit: 1000,
  })

  return posts.docs.map((post) => ({
    slug: post.slug,
  }))
}
```

### 4. Advanced Features

**Block-Based Layouts** (`src/blocks/ContentWithMedia.ts`)
```typescript
import { Block } from 'payload'

export const ContentWithMedia: Block = {
  slug: 'contentWithMedia',
  labels: {
    singular: 'Content with Media',
    plural: 'Content with Media Blocks',
  },
  fields: [
    {
      name: 'content',
      type: 'richText',
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'layout',
      type: 'radio',
      options: [
        { label: 'Media Left', value: 'mediaLeft' },
        { label: 'Media Right', value: 'mediaRight' },
      ],
      defaultValue: 'mediaLeft',
    },
  ],
}
```

**Render Blocks Component** (`components/RenderBlocks.tsx`)
```typescript
import React from 'react'

interface Block {
  blockType: string
  [key: string]: any
}

export function RenderBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks?.map((block, index) => {
        switch (block.blockType) {
          case 'contentWithMedia':
            return (
              <div key={index} className={`content-media ${block.layout}`}>
                <div className="content">
                  <div dangerouslySetInnerHTML={{ __html: block.content }} />
                </div>
                {block.media && (
                  <div className="media">
                    <img src={block.media.url} alt={block.media.alt} />
                  </div>
                )}
              </div>
            )
          default:
            return null
        }
      })}
    </>
  )
}
```

### 5. Navigation and Menu System

**Navigation Global** (`src/globals/Navigation.ts`)
```typescript
import { GlobalConfig } from 'payload'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  fields: [
    {
      name: 'mainMenu',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
        },
        {
          name: 'url',
          type: 'text',
        },
      ],
    },
  ],
}
```

## Key Benefits

1. **Content Editor Friendly**: Non-technical users can easily manage content
2. **SEO Optimized**: Built-in slug generation and meta fields
3. **Type Safety**: Full TypeScript support throughout
4. **Performance**: Static generation with ISR support
5. **Flexible**: Block-based layouts for complex pages
6. **Preview Mode**: Built-in draft preview functionality

## Next Steps

1. Set up collections in `payload.config.ts`
2. Connect frontend pages using dynamic routing
3. Implement block-based layouts for flexibility
4. Add preview mode for content editors
5. Deploy to Vercel with proper environment variables

Your content team can now manage all website content through the Payload admin panel!