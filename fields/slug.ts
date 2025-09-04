import type { Field } from 'payload'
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
