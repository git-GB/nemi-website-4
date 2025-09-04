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
    },
    {
      name: 'eventDate',
      type: 'date',
      required: true,
    },
    {
      name: 'endDate',
      type: 'date',
    },
    {
      name: 'location',
      type: 'text',
      required: true,
    },
    {
      name: 'locationDetails',
      type: 'text',
      admin: {
        description: 'Additional location details (room, address, etc.)',
      },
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
      defaultValue: false,
    },
    {
      name: 'registrationUrl',
      type: 'text',
      admin: {
        description: 'URL to registration page',
      },
    },
    {
      name: 'maxAttendees',
      type: 'number',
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
      defaultValue: 'other',
    },
    slugField('title', 'events'),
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
