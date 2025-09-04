import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  admin: {
    group: 'Content',
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Empowering Non-EU Migrants to Thrive in Ireland.',
          required: true,
        },
        {
          name: 'subtitle',
          type: 'textarea',
          defaultValue: 'A concise tagline prominently communicates NEMI\'s purpose and sets a welcoming, hopeful tone.',
        },
        {
          name: 'backgroundImage',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'primaryButton',
          type: 'group',
          fields: [
            {
              name: 'text',
              type: 'text',
              defaultValue: 'Get Involved',
            },
            {
              name: 'url',
              type: 'text',
              defaultValue: '/get-involved',
            },
          ],
        },
        {
          name: 'secondaryButton',
          type: 'group',
          fields: [
            {
              name: 'text',
              type: 'text',
              defaultValue: 'Learn More',
            },
            {
              name: 'url',
              type: 'text',
              defaultValue: '/about',
            },
          ],
        },
      ],
    },
    {
      name: 'mission',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Our Mission',
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Mission Content',
        },
      ],
    },
    {
      name: 'statistics',
      type: 'array',
      fields: [
        {
          name: 'number',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'callToAction',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Building an inclusive Ireland takes all of us.',
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Call to Action Content',
        },
        {
          name: 'buttonText',
          type: 'text',
          defaultValue: 'Get Involved',
        },
        {
          name: 'buttonUrl',
          type: 'text',
          defaultValue: '/get-involved',
        },
      ],
    },
  ],
}
