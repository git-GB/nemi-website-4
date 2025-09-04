# Payload CMS Setup Guide for NEMI Website

## Overview

Your Payload CMS has been configured with the following content types and features:

### Collections Created:
1. **Campaigns** - Manage advocacy campaigns (active/past)
2. **Events** - Event management with registration and location details
3. **Team Members** - Team, advisory board, and volunteer profiles
4. **Press Releases** - News and official statements
5. **Research Reports** - Research papers, policy briefs, and submissions
6. **Testimonials** - User testimonials and quotes
7. **Pages** - Dynamic page content with flexible layouts
8. **Users** - Admin users (existing)
9. **Media** - File uploads and media management (existing)

### Globals Created:
1. **Site Settings** - Site-wide configuration (logo, contact info, social media)
2. **Navigation** - Main and footer navigation menus
3. **Homepage** - Homepage content sections

### Content Blocks Created:
1. **Content with Media** - Flexible content sections with images
2. **Statistics** - Key statistics display
3. **Team Grid** - Team member displays
4. **Testimonials** - Testimonial carousels

## Environment Setup

Create a `.env.local` file in your project root with:

```env
# Payload CMS Configuration
PAYLOAD_SECRET=your-secret-key-here-make-it-long-and-random
DATABASE_URI=postgresql://username:password@localhost:5432/database_name

# Next.js Configuration
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

Replace:
- `your-secret-key-here-make-it-long-and-random` with a secure random string
- `postgresql://username:password@localhost:5432/database_name` with your Supabase connection string

## Getting Started

1. **Start the development server:**
   ```bash
   pnpm run dev
   ```

2. **Access Payload Admin:**
   - Navigate to `http://localhost:3000/admin`
   - Create your first admin user

3. **Configure Site Settings:**
   - Go to Globals > Site Settings
   - Add your site information, contact details, and social media links

4. **Set up Navigation:**
   - Go to Globals > Navigation
   - Configure your main menu and footer menu

5. **Add Content:**
   - Start by adding team members, campaigns, and events
   - Upload media files for use across the site
   - Create press releases and research reports

## Content Management Tips

### Campaigns
- Use "Active" status for current campaigns
- Use "Past" status for completed campaigns
- Add petition URLs and info pack links
- Set featured campaigns to highlight on homepage

### Events
- Set event dates and locations
- Add registration URLs for events requiring signup
- Use different event types for better organization

### Team Members
- Upload photos for team members
- Use the "type" field to categorize (team, advisory, volunteer)
- Set display order for consistent presentation

### Press Releases
- Use tags for categorization
- Set published dates for chronological display
- Mark important releases as "featured"

### Research Reports
- Upload PDFs or link to external documents
- Use different types (report, policy-brief, submission)
- Add tags for easy filtering

## Frontend Integration

The collections are designed to match your existing frontend pages:

- **Homepage** - Uses Homepage global and featured content
- **About** - Uses Team Members collection and Pages
- **Campaigns** - Uses Campaigns collection
- **Events** - Uses Events collection
- **Media & Press** - Uses Press Releases collection
- **Research & Policy** - Uses Research Reports collection

## Next Steps

1. **Test the setup** by creating some sample content
2. **Customize fields** if you need additional data fields
3. **Set up frontend integration** to pull content from Payload
4. **Configure permissions** if you need different user roles
5. **Set up webhooks** for content updates if needed

## Troubleshooting

- If you see TypeScript errors, restart your development server
- Make sure your Supabase database is accessible
- Check that all environment variables are set correctly
- Ensure your PAYLOAD_SECRET is long and secure

## Support

For Payload CMS documentation, visit: https://payloadcms.com/docs
For Next.js integration help, check: https://payloadcms.com/docs/integrations/nextjs
