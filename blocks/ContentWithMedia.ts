import type { Block } from 'payload'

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
