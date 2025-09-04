# NEMI Website Documentation

Welcome to the NEMI (National Environmental Monitoring Initiative) website documentation. This comprehensive guide will help you understand, set up, and work with our Payload CMS + Next.js website.

## 🎯 Overview

This website is built with modern web technologies to provide a powerful, flexible, and user-friendly platform for environmental monitoring and advocacy. The system combines the content management capabilities of Payload CMS with the performance and developer experience of Next.js.

## 📚 Documentation Structure

### 🚀 Getting Started
- **[Quick Start Guide](./quick-start.md)** - Get up and running in minutes
- **[Architecture Overview](./architecture.md)** - Understand how the system works
- **[Payload Integration Guide](./payload-integration.md)** - Step-by-step integration guide

### 🛠️ Development
- **[Troubleshooting Guide](./troubleshooting.md)** - Resolve common issues
- **[API Reference](./api-reference.md)** - Complete API documentation
- **[Deployment Guide](./deployment.md)** - Deploy to production

### 📖 Content Management
- **[Content Types Guide](./content-types.md)** - Understanding collections and globals
- **[Rich Text Guide](./rich-text.md)** - Working with rich text content
- **[Media Management](./media-management.md)** - Handling images and files

## 🎯 Key Features

### Content Management
- **Dynamic Pages** - Home, About, Contact, Get Involved, Research & Policy
- **Events** - Event listings with rich content and media
- **Campaigns** - Campaign management with call-to-action features
- **Team Members** - Staff and team member profiles
- **Press Releases** - News and press release management
- **Research Reports** - Research and policy document management
- **Testimonials** - User testimonials and feedback
- **Media Library** - Centralized media management

### Technical Features
- **Rich Text Editor** - Lexical editor with full formatting support
- **Media Uploads** - Image and file management
- **SEO Optimization** - Built-in SEO features
- **Responsive Design** - Mobile-first approach
- **Performance** - Optimized for speed and Core Web Vitals
- **Security** - Built-in security features and access control

### Admin Features
- **Custom Branding** - KozkerTech orange, dark grey, and white theme
- **User Management** - Role-based access control
- **Content Workflow** - Draft, review, and publish workflow
- **Media Management** - Organized file and image handling
- **Navigation Management** - Dynamic menu and navigation control

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm package manager
- Supabase account
- Git

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd nemi-website

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your database credentials

# Start development server
pnpm dev
```

### Access Points
- **Frontend:** `http://localhost:3000`
- **Admin Panel:** `http://localhost:3000/admin`
- **API:** `http://localhost:3000/api`

## 🏗️ Architecture

### Technology Stack
- **Frontend:** Next.js 15 with App Router
- **CMS:** Payload CMS 3.0
- **Database:** Supabase PostgreSQL
- **Styling:** Tailwind CSS
- **Deployment:** Vercel
- **Language:** TypeScript

### Project Structure
```
nemi-website/
├── app/                    # Next.js app directory
│   ├── (app)/             # Main application pages
│   ├── (payload)/         # Payload admin routes
│   └── api/               # API routes
├── collections/           # Payload collections
├── globals/              # Payload globals
├── components/           # React components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── styles/               # CSS and styling
├── public/               # Static assets
└── docs/                 # Documentation
```

## 📋 Content Types

### Collections
- **Pages** - Dynamic page content
- **Events** - Event management
- **Campaigns** - Campaign content
- **Team Members** - Staff profiles
- **Press Releases** - News content
- **Research Reports** - Research documents
- **Testimonials** - User feedback
- **Media** - File and image management

### Globals
- **Site Settings** - Global site configuration
- **Navigation** - Menu and navigation structure
- **Homepage** - Homepage-specific content

## 🎨 Customization

### Admin UI Branding
The admin panel is customized with KozkerTech branding:
- **Primary Color:** Orange (#f97316)
- **Secondary Color:** Dark Grey (#1f2937)
- **Accent Color:** White (#ffffff)
- **Custom Logo:** "K" logo with orange background

### Content Customization
- **Rich Text:** Full Lexical editor with formatting
- **Media:** Organized file management
- **Navigation:** Dynamic menu system
- **Pages:** Flexible page content system

## 🚀 Deployment

### Development
```bash
pnpm dev
```

### Production
```bash
pnpm build
pnpm start
```

### Vercel Deployment
1. Connect GitHub repository to Vercel
2. Set environment variables
3. Deploy automatically

## 🛠️ Development Workflow

### Adding New Content Types
1. Create collection/global file
2. Register in payload.config.ts
3. Run database migrations
4. Update frontend components

### Customizing Admin UI
1. Modify styles/admin.css
2. Update CSS variables
3. Customize components

### Frontend Development
1. Create components in components/
2. Add pages in app/
3. Use hooks for data fetching
4. Implement responsive design

## 📊 Performance

### Optimization Features
- **Image Optimization** - Next.js Image component
- **Caching** - API response caching
- **Code Splitting** - Automatic code splitting
- **SEO** - Built-in SEO optimization
- **Core Web Vitals** - Optimized for performance

### Monitoring
- **Vercel Analytics** - Performance monitoring
- **Core Web Vitals** - Performance metrics
- **Error Tracking** - Error monitoring

## 🔒 Security

### Built-in Security
- **Authentication** - User authentication system
- **Authorization** - Role-based access control
- **CSRF Protection** - Cross-site request forgery protection
- **CORS Configuration** - Cross-origin resource sharing
- **Input Validation** - Data validation and sanitization

### Best Practices
- **Environment Variables** - Secure configuration
- **Database Security** - Row-level security
- **API Security** - Secure API endpoints
- **Content Security** - XSS protection

## 🆘 Support

### Documentation
- **Quick Start** - Get started quickly
- **Architecture** - Understand the system
- **Troubleshooting** - Resolve issues
- **API Reference** - Complete API docs

### Community
- **Payload CMS Discord** - Community support
- **Next.js GitHub** - Framework support
- **Supabase GitHub** - Database support

### Professional Support
- **Payload CMS Support** - Professional support
- **Vercel Support** - Deployment support
- **Supabase Support** - Database support

## 🎯 Best Practices

### Content Management
- **Consistent Naming** - Use consistent naming conventions
- **Content Structure** - Organize content logically
- **Media Organization** - Use folders for media
- **SEO Optimization** - Optimize for search engines

### Development
- **Code Quality** - Follow TypeScript best practices
- **Component Reusability** - Create reusable components
- **Performance** - Optimize for performance
- **Accessibility** - Ensure accessibility compliance

### Deployment
- **Environment Variables** - Secure configuration
- **Database Backups** - Regular backups
- **Monitoring** - Set up monitoring
- **Updates** - Keep dependencies updated

## 🔄 Maintenance

### Regular Tasks
- **Dependency Updates** - Keep packages updated
- **Database Maintenance** - Regular database maintenance
- **Content Backups** - Regular content backups
- **Performance Monitoring** - Monitor performance metrics

### Monitoring
- **Error Tracking** - Monitor for errors
- **Performance Metrics** - Track performance
- **User Feedback** - Collect user feedback
- **Security Updates** - Apply security updates

## 📈 Future Enhancements

### Planned Features
- **Multi-language Support** - Internationalization
- **Advanced Search** - Enhanced search functionality
- **Analytics Integration** - Advanced analytics
- **Mobile App** - Mobile application

### Technical Improvements
- **Performance Optimization** - Further performance improvements
- **Security Enhancements** - Additional security features
- **Developer Experience** - Improved development tools
- **Content Features** - Enhanced content management

## 🎉 Conclusion

This documentation provides a comprehensive guide to working with the NEMI website. Whether you're a developer, content manager, or administrator, you'll find the information you need to effectively use and maintain the system.

### Key Takeaways
- **Modern Stack** - Built with latest technologies
- **Flexible CMS** - Powerful content management
- **Performance** - Optimized for speed
- **Security** - Built-in security features
- **Scalability** - Designed to grow with your needs

### Getting Started
1. **Read the Quick Start Guide** - Get up and running quickly
2. **Explore the Architecture** - Understand how it works
3. **Follow the Integration Guide** - Learn the implementation
4. **Use the Troubleshooting Guide** - Resolve issues
5. **Reference the API Docs** - Complete API reference

---

**Happy coding!** 🚀

For questions or support, please refer to the appropriate documentation section or reach out to the development team.