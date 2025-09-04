# Content Management Guide

This guide explains how to work with content in Payload CMS, including creating, editing, and organizing different types of content.

## 🎯 Overview

Payload CMS provides a powerful content management system with:
- Rich text editing with formatting options
- Media management and optimization
- Flexible content modeling
- User roles and permissions
- Content relationships and references
- SEO optimization tools

## 📚 Content Types Explained

### Collections vs Globals

**Collections** are for content that can have multiple items:
- **Pages**: Individual website pages
- **Events**: Event listings and details
- **Campaigns**: Marketing campaigns
- **Team Members**: Staff and team information
- **Press Releases**: News and announcements

**Globals** are for site-wide settings:
- **Site Settings**: General site information
- **Navigation**: Menu structure
- **Homepage**: Homepage content blocks

## 🏗️ Content Structure

### Basic Content Fields

Most content types include these common fields:

```typescript
{
  name: 'title',
  type: 'text',
  required: true,
  label: 'Title',
}

{
  name: 'description',
  type: 'textarea',
  required: true,
  label: 'Description',
}

{
  name: 'content',
  type: 'richText',
  label: 'Content',
}

{
  name: 'featuredImage',
  type: 'upload',
  relationTo: 'media',
  label: 'Featured Image',
}

{
  name: 'status',
  type: 'select',
  options: [
    { label: 'Published', value: 'published' },
    { label: 'Draft', value: 'draft' },
  ],
  defaultValue: 'draft',
  required: true,
}
```

### SEO Fields

Most content types include SEO optimization:

```typescript
{
  name: 'seo',
  type: 'group',
  label: 'SEO',
  fields: [
    { name: 'title', type: 'text', label: 'SEO Title' },
    { name: 'description', type: 'textarea', label: 'SEO Description' },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'SEO Image' },
  ],
}
```

## 📝 Working with Rich Text

### Rich Text Editor Features

The Lexical editor provides:

- **Text Formatting**: Bold, italic, underline, strikethrough
- **Headings**: H1, H2, H3, H4, H5, H6
- **Lists**: Ordered and unordered lists
- **Links**: Internal and external links
- **Images**: Upload and embed images
- **Code Blocks**: Syntax highlighting
- **Quotes**: Blockquotes and citations
- **Tables**: Data tables with formatting
- **Horizontal Rules**: Content separators

### Rich Text Best Practices

1. **Use Headings Properly**: Start with H1, then H2, H3, etc.
2. **Keep Paragraphs Short**: 2-3 sentences maximum
3. **Use Lists for Clarity**: Break up information into lists
4. **Add Alt Text to Images**: Always include descriptive alt text
5. **Use Links Effectively**: Link to relevant content and external resources

### Rich Text Examples

**Good Structure:**
```
# Main Heading

Brief introduction paragraph.

## Subheading

Content with proper formatting:
- Bullet point 1
- Bullet point 2
- Bullet point 3

**Bold text** and *italic text* for emphasis.

[Link to relevant page](https://example.com)
```

**Poor Structure:**
```
LONG PARAGRAPH WITH NO BREAKS AND NO HEADINGS AND NO FORMATTING AND NO STRUCTURE MAKING IT HARD TO READ AND UNDERSTAND THE CONTENT FLOW AND ORGANIZATION OF INFORMATION.
```

## 🖼️ Media Management

### Image Best Practices

1. **File Formats**: Use JPEG for photos, PNG for graphics with transparency
2. **File Sizes**: Optimize images before uploading (under 1MB when possible)
3. **Dimensions**: Use appropriate dimensions for your layout
4. **Alt Text**: Always provide descriptive alt text for accessibility
5. **Captions**: Add captions when they provide additional context

### Image Optimization

Payload CMS automatically:
- Generates multiple image sizes
- Optimizes file compression
- Provides responsive image URLs
- Caches images for performance

### Media Library Organization

- **Use Descriptive Filenames**: `team-member-john-smith.jpg` not `IMG_1234.jpg`
- **Organize by Type**: Create folders for different content types
- **Add Metadata**: Include alt text, captions, and descriptions
- **Regular Cleanup**: Remove unused images to save space

## 📄 Page Management

### Creating Pages

1. **Access Admin Panel**: Go to `/admin` and log in
2. **Navigate to Pages**: Click on "Pages" in the sidebar
3. **Create New Page**: Click "Create New" button
4. **Fill Required Fields**: Title, content, and slug
5. **Add Media**: Upload featured image if needed
6. **Set Status**: Choose "Published" or "Draft"
7. **Save**: Click "Save" to create the page

### Page Structure

```typescript
{
  title: "About Us",
  content: "Rich text content about your organization...",
  featuredImage: "image-reference",
  status: "published",
  slug: "about-us",
  seo: {
    title: "About Us - Your Organization",
    description: "Learn about our mission and team...",
    image: "seo-image-reference"
  }
}
```

### Page Best Practices

1. **Clear Titles**: Use descriptive, SEO-friendly titles
2. **Unique Slugs**: Ensure each page has a unique URL slug
3. **Consistent Structure**: Use similar layouts across pages
4. **Regular Updates**: Keep content fresh and relevant
5. **Mobile Optimization**: Test pages on mobile devices

## 📅 Event Management

### Creating Events

1. **Navigate to Events**: Click "Events" in the admin sidebar
2. **Create New Event**: Click "Create New" button
3. **Fill Event Details**: Title, description, date, location
4. **Add Content**: Use rich text editor for event details
5. **Set Status**: Choose appropriate status (upcoming, past, etc.)
6. **Add Registration**: Include registration URL if applicable
7. **Save Event**: Click "Save" to create the event

### Event Structure

```typescript
{
  title: "Community Workshop",
  description: "Brief description of the event",
  content: "Detailed event information...",
  featuredImage: "event-image-reference",
  eventDate: "2024-03-15T10:00:00Z",
  endDate: "2024-03-15T16:00:00Z",
  location: "Community Center",
  locationDetails: "Room 101, 123 Main St",
  status: "upcoming",
  featured: true,
  registrationUrl: "https://example.com/register",
  maxAttendees: 50,
  eventType: "workshop"
}
```

### Event Best Practices

1. **Clear Dates**: Use consistent date formatting
2. **Detailed Locations**: Include full address and room details
3. **Registration Links**: Provide clear registration information
4. **Event Types**: Use consistent categorization
5. **Featured Events**: Highlight important events
6. **Past Events**: Archive completed events appropriately

## 🎯 Campaign Management

### Creating Campaigns

1. **Navigate to Campaigns**: Click "Campaigns" in the admin sidebar
2. **Create New Campaign**: Click "Create New" button
3. **Fill Campaign Details**: Title, description, goals
4. **Add Content**: Use rich text editor for campaign details
5. **Set Dates**: Define campaign start and end dates
6. **Add Resources**: Include petition URLs, info packs, etc.
7. **Set Status**: Choose appropriate status
8. **Save Campaign**: Click "Save" to create the campaign

### Campaign Structure

```typescript
{
  title: "Climate Action Campaign",
  description: "Join our climate action initiative",
  content: "Detailed campaign information...",
  featuredImage: "campaign-image-reference",
  status: "active",
  featured: true,
  startDate: "2024-01-01T00:00:00Z",
  endDate: "2024-12-31T23:59:59Z",
  petitionUrl: "https://example.com/petition",
  infoPackUrl: "https://example.com/info-pack",
  policyBriefUrl: "https://example.com/policy-brief"
}
```

### Campaign Best Practices

1. **Clear Goals**: Define specific campaign objectives
2. **Call to Action**: Include clear next steps for supporters
3. **Resources**: Provide downloadable materials
4. **Timeline**: Set realistic start and end dates
5. **Updates**: Regularly update campaign progress
6. **Engagement**: Encourage community participation

## 👥 Team Management

### Adding Team Members

1. **Navigate to Team Members**: Click "Team Members" in the admin sidebar
2. **Create New Member**: Click "Create New" button
3. **Fill Member Details**: Name, role, bio, photo
4. **Add Contact Info**: Email, social media links
5. **Set Type**: Choose team member, advisory board, or volunteer
6. **Set Order**: Define display order for team page
7. **Save Member**: Click "Save" to create the team member

### Team Member Structure

```typescript
{
  name: "John Smith",
  role: "Executive Director",
  bio: "John has over 10 years of experience...",
  photo: "member-photo-reference",
  type: "team",
  email: "john@example.com",
  linkedin: "https://linkedin.com/in/johnsmith",
  twitter: "https://twitter.com/johnsmith",
  order: 1,
  featured: true
}
```

### Team Management Best Practices

1. **Professional Photos**: Use high-quality, professional headshots
2. **Consistent Bios**: Keep bio lengths and styles consistent
3. **Contact Information**: Include relevant contact details
4. **Social Media**: Link to professional social media profiles
5. **Regular Updates**: Keep team information current
6. **Privacy**: Respect team members' privacy preferences

## 🗞️ Press Release Management

### Creating Press Releases

1. **Navigate to Press Releases**: Click "Press Releases" in the admin sidebar
2. **Create New Release**: Click "Create New" button
3. **Fill Release Details**: Title, excerpt, content
4. **Add Media**: Include featured image and related media
5. **Set Publication Date**: Choose when to publish
6. **Add Tags**: Include relevant tags for categorization
7. **Set Status**: Choose "Published" or "Draft"
8. **Save Release**: Click "Save" to create the press release

### Press Release Structure

```typescript
{
  title: "New Initiative Launched",
  excerpt: "Brief summary of the press release",
  content: "Full press release content...",
  featuredImage: "press-image-reference",
  publishedDate: "2024-02-15T09:00:00Z",
  status: "published",
  featured: true,
  tags: ["initiative", "announcement", "community"]
}
```

### Press Release Best Practices

1. **Clear Headlines**: Use compelling, descriptive titles
2. **Strong Excerpts**: Write engaging summaries
3. **Professional Content**: Use formal, professional language
4. **Relevant Tags**: Include appropriate categorization tags
5. **Timely Publication**: Publish at optimal times
6. **Media Kit**: Include downloadable resources when relevant

## ⚙️ Global Settings Management

### Site Settings

Manage site-wide information:

1. **Navigate to Globals**: Click "Globals" in the admin sidebar
2. **Select Site Settings**: Click on "Site Settings"
3. **Update Information**: Modify site name, tagline, description
4. **Add Logo**: Upload and set site logo
5. **Contact Information**: Update contact details
6. **Social Media**: Add social media links
7. **Save Changes**: Click "Save" to update settings

### Navigation Management

Manage site navigation:

1. **Navigate to Navigation**: Click "Navigation" in the admin sidebar
2. **Edit Main Menu**: Add, edit, or remove menu items
3. **Edit Footer Menu**: Manage footer navigation
4. **Set Link Types**: Choose internal, external, or page links
5. **Configure Behavior**: Set new tab opening preferences
6. **Save Changes**: Click "Save" to update navigation

### Homepage Management

Manage homepage content:

1. **Navigate to Homepage**: Click "Homepage" in the admin sidebar
2. **Edit Hero Section**: Update hero title, subtitle, and buttons
3. **Manage Mission**: Update mission statement and content
4. **Add Statistics**: Include key statistics and numbers
5. **Configure CTA**: Set up call-to-action sections
6. **Save Changes**: Click "Save" to update homepage

## 🔐 User Management

### User Roles

Payload CMS supports different user roles:

- **Admin**: Full access to all content and settings
- **Editor**: Can create, edit, and publish content
- **Author**: Can create and edit their own content

### Managing Users

1. **Navigate to Users**: Click "Users" in the admin sidebar
2. **Create New User**: Click "Create New" button
3. **Fill User Details**: Name, email, role
4. **Set Password**: Create secure password
5. **Assign Permissions**: Set appropriate role
6. **Save User**: Click "Save" to create the user

### User Best Practices

1. **Strong Passwords**: Use secure, unique passwords
2. **Appropriate Roles**: Assign minimal necessary permissions
3. **Regular Review**: Periodically review user access
4. **Training**: Provide training for new users
5. **Documentation**: Maintain user guidelines and procedures

## 📊 Content Organization

### Content Statuses

- **Published**: Live content visible to visitors
- **Draft**: Work in progress, not visible to visitors
- **Archived**: Old content kept for reference

### Content Categories

Organize content using:
- **Tags**: Flexible labeling system
- **Categories**: Hierarchical organization
- **Types**: Content type classification
- **Status**: Publication status
- **Dates**: Chronological organization

### Content Workflow

1. **Create**: Start with draft content
2. **Review**: Check for accuracy and quality
3. **Edit**: Make necessary revisions
4. **Approve**: Get approval from stakeholders
5. **Publish**: Make content live
6. **Monitor**: Track performance and engagement
7. **Update**: Keep content current and relevant

## 🔍 SEO Optimization

### Content SEO

1. **Title Tags**: Use descriptive, keyword-rich titles
2. **Meta Descriptions**: Write compelling descriptions
3. **Header Structure**: Use proper heading hierarchy
4. **Internal Linking**: Link to related content
5. **Image Alt Text**: Include descriptive alt text
6. **URL Slugs**: Use clean, descriptive URLs

### SEO Best Practices

1. **Keyword Research**: Identify relevant keywords
2. **Content Quality**: Create valuable, original content
3. **Regular Updates**: Keep content fresh and current
4. **Mobile Optimization**: Ensure mobile-friendly content
5. **Page Speed**: Optimize for fast loading
6. **Analytics**: Monitor performance and engagement

## 📈 Content Analytics

### Tracking Performance

Monitor content performance using:
- **Page Views**: Track visitor engagement
- **Time on Page**: Measure content quality
- **Bounce Rate**: Assess content relevance
- **Conversion Rate**: Track goal completion
- **Social Shares**: Monitor content virality

### Content Optimization

Based on analytics data:
1. **Identify Top Content**: Focus on successful content
2. **Improve Weak Content**: Enhance underperforming pages
3. **A/B Testing**: Test different content variations
4. **User Feedback**: Gather visitor input
5. **Regular Updates**: Keep content current and relevant

## 🚀 Content Publishing Workflow

### Pre-Publication Checklist

Before publishing content:
- [ ] Content is complete and accurate
- [ ] Images have alt text and captions
- [ ] Links are working and relevant
- [ ] SEO fields are filled out
- [ ] Content is proofread
- [ ] Mobile display is tested
- [ ] Publication date is set correctly

### Post-Publication Tasks

After publishing content:
- [ ] Verify content displays correctly
- [ ] Test all links and functionality
- [ ] Share on social media
- [ ] Monitor for feedback
- [ ] Track performance metrics
- [ ] Plan for future updates

## 🆘 Content Management Troubleshooting

### Common Issues

**Content Not Displaying:**
- Check content status (published vs draft)
- Verify page slug and URL
- Check for JavaScript errors
- Clear browser cache

**Images Not Loading:**
- Verify image file formats
- Check file sizes and optimization
- Ensure proper alt text
- Test image URLs

**Rich Text Formatting Issues:**
- Check for HTML validation errors
- Verify CSS styling
- Test on different devices
- Clear browser cache

**SEO Problems:**
- Verify meta tags are set
- Check URL structure
- Ensure proper heading hierarchy
- Test page loading speed

### Getting Help

1. **Check Documentation**: Review relevant guides
2. **Test in Different Browsers**: Identify browser-specific issues
3. **Clear Cache**: Clear browser and server cache
4. **Check Console**: Look for JavaScript errors
5. **Contact Support**: Reach out for technical assistance

## 🎉 Content Management Success

By following these guidelines, you'll be able to:

- ✅ Create engaging, well-structured content
- ✅ Manage media effectively
- ✅ Optimize content for SEO
- ✅ Organize content efficiently
- ✅ Maintain content quality
- ✅ Track content performance
- ✅ Collaborate effectively with team members

## 🔄 Next Steps

1. **Practice**: Start creating content using these guidelines
2. **Experiment**: Try different content formats and structures
3. **Monitor**: Track content performance and engagement
4. **Iterate**: Continuously improve based on feedback
5. **Scale**: Develop content strategies for growth

---

Effective content management is key to a successful website. By following these best practices and guidelines, you'll create content that engages your audience and achieves your goals.

**Ready to create amazing content?** Start with the [Getting Started Guide](./getting-started.md) to set up your content management system!
