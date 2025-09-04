// storage-adapter-import-placeholder
import { postgresAdapter } from '@payloadcms/db-postgres'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Campaigns } from './collections/Campaigns'
import { Events } from './collections/Events'
import { TeamMembers } from './collections/TeamMembers'
import { PressReleases } from './collections/PressReleases'
import { ResearchReports } from './collections/ResearchReports'
import { Testimonials } from './collections/Testimonials'
import { Pages } from './collections/Pages'

import { SiteSettings } from './globals/SiteSettings'
import { Navigation } from './globals/Navigation'
import { Homepage } from './globals/Homepage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '- KozkerTech Admin',
    },

  },
  collections: [
    Users, 
    Media, 
    Campaigns, 
    Events, 
    TeamMembers, 
    PressReleases, 
    ResearchReports, 
    Testimonials, 
    Pages
  ],
  globals: [
    SiteSettings,
    Navigation,
    Homepage,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp: sharp as any,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
})
