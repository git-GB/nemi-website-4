import type { Block } from 'payload'

export const TeamGrid: Block = {
  slug: 'teamGrid',
  labels: {
    singular: 'Team Grid',
    plural: 'Team Grid Blocks',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'teamType',
      type: 'select',
      options: [
        { label: 'All Team Members', value: 'all' },
        { label: 'Team Members Only', value: 'team' },
        { label: 'Advisory Board Only', value: 'advisory' },
        { label: 'Volunteers Only', value: 'volunteer' },
      ],
      defaultValue: 'all',
    },
    {
      name: 'limit',
      type: 'number',
      admin: {
        description: 'Maximum number of team members to display (leave empty for all)',
      },
    },
  ],
}
