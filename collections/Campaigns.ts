import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'

export const Campaigns: CollectionConfig = {
  slug: 'campaigns',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'featured', 'createdAt'],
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
      label: 'Campaign Content',
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Published', value: 'published' },
        { label: 'Active', value: 'active' },
        { label: 'Past', value: 'past' },
        { label: 'Draft', value: 'draft' },
      ],
      defaultValue: 'draft',
      required: true,
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'startDate',
      type: 'date',
    },
    {
      name: 'endDate',
      type: 'date',
    },
    {
      name: 'petitionUrl',
      type: 'text',
      admin: {
        description: 'URL to petition or action page',
      },
    },
    {
      name: 'infoPackUrl',
      type: 'text',
      admin: {
        description: 'URL to downloadable info pack',
      },
    },
    {
      name: 'policyBriefUrl',
      type: 'text',
      admin: {
        description: 'URL to policy brief document',
      },
    },
    slugField('title', 'campaigns'),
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
