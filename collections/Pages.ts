import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'
import { ContentWithMedia } from '../blocks/ContentWithMedia'
import { Statistics } from '../blocks/Statistics'
import { TeamGrid } from '../blocks/TeamGrid'
import { Testimonials } from '../blocks/Testimonials'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'pageType', 'status', 'updatedAt'],
    // Disable creating new pages - only allow editing existing ones
    disableCreate: true,
    // Custom list view to show only predefined pages
    listSearchableFields: ['title', 'pageType'],
  },
  access: {
    // Only allow reading and updating, not creating or deleting
    read: () => true,
    update: () => true,
    create: () => false, // Prevent creating new pages
    delete: () => false, // Prevent deleting predefined pages
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        readOnly: true, // Title is read-only as it's predefined
        description: 'This is a predefined page title that cannot be changed.',
      },
    },
    {
      name: 'content',
      type: 'richText',
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'pageType',
      type: 'select',
      options: [
        { label: 'Home', value: 'home' },
        { label: 'About', value: 'about' },
        { label: 'Contact', value: 'contact' },
        { label: 'Get Involved', value: 'get-involved' },
        { label: 'Research & Policy', value: 'research-policy' },
      ],
      required: true,
      unique: true,
      admin: {
        readOnly: true, // Page type is read-only
        description: 'This is a predefined page type that cannot be changed.',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [
        ContentWithMedia,
        Statistics,
        TeamGrid,
        Testimonials,
      ],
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
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
