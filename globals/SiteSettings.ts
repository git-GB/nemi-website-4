import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Settings',
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      defaultValue: 'NEMI - Non-European Migrant Initiative',
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'Empowering Non-EU Migrants to Thrive in Ireland',
    },
    {
      name: 'description',
      type: 'textarea',
      defaultValue: 'A concise tagline prominently communicates NEMI\'s purpose and sets a welcoming, hopeful tone.',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        {
          name: 'email',
          type: 'email',
          defaultValue: 'info@n-emi.eu',
        },
        {
          name: 'phone',
          type: 'text',
          defaultValue: '+353 (0)1 234 5678',
        },
        {
          name: 'address',
          type: 'textarea',
          defaultValue: 'NEMI, 12 Integration Lane, Dublin 2, Ireland',
        },
        {
          name: 'hours',
          type: 'text',
          defaultValue: 'Mondays–Fridays, 9am–5pm',
        },
      ],
    },
    {
      name: 'socialMedia',
      type: 'group',
      fields: [
        {
          name: 'facebook',
          type: 'text',
        },
        {
          name: 'twitter',
          type: 'text',
        },
        {
          name: 'instagram',
          type: 'text',
        },
        {
          name: 'linkedin',
          type: 'text',
        },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        {
          name: 'defaultTitle',
          type: 'text',
          defaultValue: 'NEMI - Non-European Migrant Initiative',
        },
        {
          name: 'defaultDescription',
          type: 'textarea',
          defaultValue: 'NEMI is a community-driven initiative championing the inclusion, rights, and well-being of non-European migrants in Ireland.',
        },
        {
          name: 'defaultImage',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
