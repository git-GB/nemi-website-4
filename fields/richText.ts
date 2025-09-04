import type { Field } from 'payload'

export const richText: Field = {
  name: 'content',
  type: 'richText',
  editor: {
    config: {
      features: ({ defaultFeatures }) => [
        ...defaultFeatures,
        {
          name: 'heading',
          type: 'heading',
          config: {
            levels: [1, 2, 3, 4, 5, 6],
          },
        },
        {
          name: 'list',
          type: 'list',
          config: {
            listTypes: ['bullet', 'number'],
          },
        },
        {
          name: 'link',
          type: 'link',
          config: {
            fields: [
              {
                name: 'newTab',
                type: 'checkbox',
                label: 'Open in new tab',
              },
            ],
          },
        },
        {
          name: 'upload',
          type: 'upload',
          config: {
            collections: {
              media: {
                fields: [
                  {
                    name: 'caption',
                    type: 'text',
                    label: 'Caption',
                  },
                  {
                    name: 'alt',
                    type: 'text',
                    label: 'Alt text',
                  },
                ],
              },
            },
          },
        },
        {
          name: 'relationship',
          type: 'relationship',
          config: {
            collections: ['campaigns', 'events', 'press-releases'],
          },
        },
        {
          name: 'quote',
          type: 'quote',
        },
        {
          name: 'code',
          type: 'code',
        },
        {
          name: 'hr',
          type: 'hr',
        },
        {
          name: 'table',
          type: 'table',
        },
      ],
    },
  },
}

export const richTextWithTitle = (title: string = 'Content'): Field => ({
  ...richText,
  name: 'content',
  label: title,
})
