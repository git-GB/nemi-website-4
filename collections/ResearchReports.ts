import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'

export const ResearchReports: CollectionConfig = {
  slug: 'research-reports',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'publishedDate', 'createdAt'],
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
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Research Report', value: 'report' },
        { label: 'Policy Brief', value: 'policy-brief' },
        { label: 'Submission', value: 'submission' },
        { label: 'Survey Results', value: 'survey' },
      ],
      defaultValue: 'report',
      required: true,
    },
    {
      name: 'publishedDate',
      type: 'date',
      required: true,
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
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'downloadUrl',
      type: 'text',
      admin: {
        description: 'URL to downloadable PDF or document',
      },
    },
    {
      name: 'externalUrl',
      type: 'text',
      admin: {
        description: 'External URL if published elsewhere',
      },
    },
    {
      name: 'tags',
      type: 'text',
      hasMany: true,
      admin: {
        description: 'Report tags (comma-separated)',
      },
    },
    slugField('title', 'research-reports'),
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
