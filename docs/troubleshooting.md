# Troubleshooting Guide

This guide helps you resolve common issues when working with Payload CMS and Next.js integration.

## 🎯 Overview

This troubleshooting guide covers:
- Common setup and configuration issues
- Database connection problems
- Content management issues
- Frontend display problems
- Performance and optimization issues
- Deployment and production issues

## 🚀 Setup and Configuration Issues

### Issue: "Cannot find module 'payload'"

**Symptoms:**
- Build errors mentioning missing Payload modules
- Import errors in your code

**Solutions:**

1. **Check Installation:**
   ```bash
   pnpm list payload
   ```

2. **Reinstall Dependencies:**
   ```bash
   pnpm install
   ```

3. **Clear Cache:**
   ```bash
   pnpm store prune
   rm -rf node_modules
   pnpm install
   ```

### Issue: "PAYLOAD_SECRET is required"

**Symptoms:**
- Application fails to start
- Error message about missing PAYLOAD_SECRET

**Solutions:**

1. **Check Environment Variables:**
   ```bash
   # Verify .env.local exists and contains:
   PAYLOAD_SECRET=your-secret-key-here
   ```

2. **Generate New Secret:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Restart Development Server:**
   ```bash
   pnpm dev
   ```

### Issue: "Database connection failed"

**Symptoms:**
- Database connection errors
- Unable to access admin panel

**Solutions:**

1. **Verify Database URI:**
   ```env
   DATABASE_URI=postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres
   ```

2. **Check Supabase Connection:**
   - Verify project is active
   - Check database password
   - Ensure connection string is correct

3. **Test Connection:**
   ```bash
   # Test with psql
   psql "postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres"
   ```

## 🗄️ Database Issues

### Issue: "Table does not exist"

**Symptoms:**
- Database errors about missing tables
- Collections not accessible

**Solutions:**

1. **Run Migrations:**
   ```bash
   npx payload migrate
   ```

2. **Check Collection Names:**
   - Verify collection slugs match database tables
   - Check for typos in collection definitions

3. **Reset Database:**
   ```bash
   # WARNING: This will delete all data
   npx payload migrate:reset
   ```

### Issue: "Permission denied"

**Symptoms:**
- Database access denied errors
- Unable to create or update content

**Solutions:**

1. **Check Database Permissions:**
   - Verify user has proper permissions
   - Check Row Level Security (RLS) settings

2. **Update Access Control:**
   ```typescript
   // collections/YourCollection.ts
   export const YourCollection: CollectionConfig = {
     slug: 'your-collection',
     access: {
       read: () => true,
       create: ({ req: { user } }) => !!user,
       update: ({ req: { user } }) => !!user,
       delete: ({ req: { user } }) => user?.role === 'admin',
     },
     // ... rest of config
   }
   ```

### Issue: "Database connection timeout"

**Symptoms:**
- Slow database queries
- Connection timeout errors

**Solutions:**

1. **Optimize Queries:**
   ```typescript
   // Use specific field selection
   const result = await payload.find({
     collection: 'your-collection',
     select: {
       title: true,
       slug: true,
     },
     limit: 10,
   })
   ```

2. **Check Database Performance:**
   - Monitor Supabase dashboard
   - Check for slow queries
   - Optimize database indexes

3. **Implement Caching:**
   ```typescript
   // Add caching to API routes
   export async function GET() {
     const data = await fetchData()
     
     return NextResponse.json(data, {
       headers: {
         'Cache-Control': 'public, s-maxage=60',
       },
     })
   }
   ```

## 🎨 Content Management Issues

### Issue: "Rich text not displaying"

**Symptoms:**
- Rich text content shows as `[object Object]`
- Content appears as raw JSON

**Solutions:**

1. **Use RichTextRenderer:**
   ```typescript
   import { RichTextRenderer } from '@/components/RichTextRenderer'
   
   <RichTextRenderer content={page.content} />
   ```

2. **Check Content Structure:**
   ```typescript
   // Verify content has proper structure
   console.log('Content:', JSON.stringify(content, null, 2))
   ```

3. **Update RichTextRenderer:**
   - Ensure it handles all Lexical node types
   - Check for proper text node rendering
   - Verify heading tag generation

### Issue: "Images not loading"

**Symptoms:**
- Images show broken links
- Media files not accessible

**Solutions:**

1. **Check Media Configuration:**
   ```typescript
   // collections/Media.ts
   export const Media: CollectionConfig = {
     slug: 'media',
     upload: {
       staticDir: 'media',
     },
     // ... rest of config
   }
   ```

2. **Verify File Paths:**
   ```typescript
   // Check image URLs
   console.log('Image URL:', image.url)
   ```

3. **Use Next.js Image Component:**
   ```typescript
   import Image from 'next/image'
   
   <Image
     src={image.url}
     alt={image.alt}
     width={800}
     height={600}
   />
   ```

### Issue: "Content not saving"

**Symptoms:**
- Changes not persisting
- Save button not working

**Solutions:**

1. **Check Validation:**
   - Verify required fields are filled
   - Check field validation rules
   - Review error messages

2. **Check Permissions:**
   ```typescript
   // Verify user has update permissions
   access: {
     update: ({ req: { user } }) => !!user,
   }
   ```

3. **Check Network:**
   - Verify internet connection
   - Check for JavaScript errors
   - Review browser console

## 🎨 Frontend Display Issues

### Issue: "Pages not found"

**Symptoms:**
- 404 errors on dynamic pages
- Content not displaying

**Solutions:**

1. **Check Page Generation:**
   ```typescript
   // app/[slug]/page.tsx
   export async function generateStaticParams() {
     const payload = await getPayload()
     const pages = await payload.find({
       collection: 'pages',
       where: { status: { equals: 'published' } }
     })
     
     return pages.docs.map((page) => ({
       slug: page.slug,
     }))
   }
   ```

2. **Verify Content Status:**
   - Check if content is published
   - Verify slug is correct
   - Ensure content exists in database

3. **Check API Routes:**
   ```typescript
   // Test API endpoint
   fetch('/api/content/pages')
     .then(res => res.json())
     .then(data => console.log(data))
   ```

### Issue: "Navigation not working"

**Symptoms:**
- Menu items not displaying
- Navigation links broken

**Solutions:**

1. **Check Navigation Global:**
   ```typescript
   // Verify navigation data structure
   const navigation = await payload.findGlobal({
     slug: 'navigation'
   })
   console.log('Navigation:', navigation)
   ```

2. **Update Navigation Component:**
   ```typescript
   // components/SiteHeader.tsx
   const navigation = await fetch('/api/content/navigation')
     .then(res => res.json())
   
   return (
     <nav>
       {navigation.mainMenu?.map((item) => (
         <Link key={item.id} href={item.url}>
           {item.label}
         </Link>
       ))}
     </nav>
   )
   ```

3. **Check Link Types:**
   - Verify internal vs external links
   - Check URL formatting
   - Ensure page relationships are correct

### Issue: "Styling not applying"

**Symptoms:**
- Custom CSS not working
- Admin branding not showing

**Solutions:**

1. **Check CSS File Path:**
   ```typescript
   // payload.config.ts
   export default buildConfig({
     admin: {
       css: path.resolve(dirname, './styles/admin.css'),
     },
     // ... rest of config
   })
   ```

2. **Verify CSS Specificity:**
   ```css
   /* Use specific selectors */
   .nav__brand h1 {
     color: var(--brand-white) !important;
   }
   ```

3. **Check CSS Variables:**
   ```css
   /* Ensure variables are defined */
   :root {
     --brand-primary: #f97316;
   }
   ```

## 🚀 Performance Issues

### Issue: "Slow page loading"

**Symptoms:**
- Pages take long to load
- Poor Core Web Vitals scores

**Solutions:**

1. **Optimize Images:**
   ```typescript
   import Image from 'next/image'
   
   <Image
     src={image.url}
     alt={image.alt}
     width={800}
     height={600}
     priority={isAboveFold}
     placeholder="blur"
   />
   ```

2. **Implement Caching:**
   ```typescript
   // Add caching headers
   export async function GET() {
     const data = await fetchData()
     
     return NextResponse.json(data, {
       headers: {
         'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
       },
     })
   }
   ```

3. **Optimize Database Queries:**
   ```typescript
   // Use specific field selection
   const pages = await payload.find({
     collection: 'pages',
     select: {
       title: true,
       slug: true,
       status: true,
     },
     where: { status: { equals: 'published' } },
     limit: 10,
   })
   ```

### Issue: "High database usage"

**Symptoms:**
- Database quota exceeded
- Slow query performance

**Solutions:**

1. **Optimize Queries:**
   - Use specific field selection
   - Implement pagination
   - Add database indexes

2. **Implement Caching:**
   ```typescript
   // Cache frequently accessed data
   const cache = new Map()
   
   export async function getCachedData(key: string) {
     if (cache.has(key)) {
       return cache.get(key)
     }
     
     const data = await fetchData()
     cache.set(key, data)
     return data
   }
   ```

3. **Monitor Database:**
   - Check Supabase dashboard
   - Review slow queries
   - Optimize database indexes

## 🚀 Deployment Issues

### Issue: "Build fails on Vercel"

**Symptoms:**
- Deployment fails
- Build errors in Vercel logs

**Solutions:**

1. **Check Environment Variables:**
   - Verify all required variables are set
   - Check variable names and values
   - Ensure no typos in variable names

2. **Check Dependencies:**
   ```bash
   # Verify all dependencies are in package.json
   pnpm install
   pnpm build
   ```

3. **Check Build Logs:**
   - Review Vercel build logs
   - Look for specific error messages
   - Check for missing dependencies

### Issue: "Admin panel not accessible"

**Symptoms:**
- Cannot access admin panel
- Authentication errors

**Solutions:**

1. **Check Environment Variables:**
   ```env
   PAYLOAD_SECRET=your-secret-key
   DATABASE_URI=your-database-uri
   NEXT_PUBLIC_SERVER_URL=https://your-domain.com
   ```

2. **Verify Database Connection:**
   - Check database is accessible
   - Verify connection string
   - Test database connectivity

3. **Check User Creation:**
   - Ensure admin user exists
   - Verify user permissions
   - Check authentication settings

### Issue: "Content not loading in production"

**Symptoms:**
- Content works locally but not in production
- API errors in production

**Solutions:**

1. **Check API Routes:**
   ```typescript
   // Verify API routes are working
   export async function GET() {
     try {
       const payload = await getPayload()
       const data = await payload.find({
         collection: 'pages',
         where: { status: { equals: 'published' } }
       })
       
       return NextResponse.json(data)
     } catch (error) {
       console.error('API Error:', error)
       return NextResponse.json(
         { error: 'Internal Server Error' },
         { status: 500 }
       )
     }
   }
   ```

2. **Check Database Access:**
   - Verify production database is accessible
   - Check database permissions
   - Ensure content exists in production

3. **Check CORS Settings:**
   ```typescript
   // payload.config.ts
   export default buildConfig({
     cors: [
       'https://your-domain.com',
       'https://www.your-domain.com',
     ],
     csrf: [
       'https://your-domain.com',
       'https://www.your-domain.com',
     ],
     // ... rest of config
   })
   ```

## 🔧 Development Issues

### Issue: "Hot reload not working"

**Symptoms:**
- Changes not reflecting in browser
- Need to manually refresh

**Solutions:**

1. **Check File Watchers:**
   ```bash
   # Increase file watcher limit
   echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
   sudo sysctl -p
   ```

2. **Restart Development Server:**
   ```bash
   pnpm dev
   ```

3. **Check File Changes:**
   - Verify files are being saved
   - Check for syntax errors
   - Ensure files are in correct locations

### Issue: "TypeScript errors"

**Symptoms:**
- TypeScript compilation errors
- Type mismatches

**Solutions:**

1. **Check Type Definitions:**
   ```typescript
   // Ensure proper type imports
   import type { CollectionConfig } from 'payload'
   import type { GlobalConfig } from 'payload'
   ```

2. **Update Type Definitions:**
   ```bash
   # Regenerate Payload types
   npx payload generate:types
   ```

3. **Check Type Casting:**
   ```typescript
   // Use proper type casting
   const result = await payload.find({
     collection: 'pages' as any,
     where: { status: { equals: 'published' } }
   })
   ```

## 🆘 Getting Help

### Debugging Steps

1. **Check Console Logs:**
   ```bash
   # Check browser console for errors
   # Check terminal for build errors
   # Check Vercel function logs
   ```

2. **Test Locally:**
   ```bash
   # Reproduce issue locally
   pnpm dev
   ```

3. **Check Documentation:**
   - Review relevant guides
   - Check Payload CMS documentation
   - Review Next.js documentation

### Common Error Messages

**"Module not found":**
- Check import paths
- Verify dependencies are installed
- Check file extensions

**"Cannot read property of undefined":**
- Check data structure
- Add null checks
- Verify API responses

**"Permission denied":**
- Check user permissions
- Verify authentication
- Review access control rules

**"Database connection failed":**
- Check connection string
- Verify database is running
- Check network connectivity

### Support Resources

1. **Documentation:**
   - [Payload CMS Docs](https://payloadcms.com/docs)
   - [Next.js Docs](https://nextjs.org/docs)
   - [Supabase Docs](https://supabase.com/docs)

2. **Community:**
   - [Payload CMS Discord](https://discord.gg/payload)
   - [Next.js GitHub](https://github.com/vercel/next.js)
   - [Supabase GitHub](https://github.com/supabase/supabase)

3. **Professional Support:**
   - [Payload CMS Support](https://payloadcms.com/support)
   - [Vercel Support](https://vercel.com/support)
   - [Supabase Support](https://supabase.com/support)

## 🎉 Troubleshooting Success

By following this guide, you should be able to:

- ✅ Resolve common setup issues
- ✅ Fix database connection problems
- ✅ Troubleshoot content management issues
- ✅ Resolve frontend display problems
- ✅ Optimize performance issues
- ✅ Fix deployment problems

## 🔄 Prevention Tips

1. **Regular Updates:**
   - Keep dependencies updated
   - Monitor for security vulnerabilities
   - Test changes in development first

2. **Backup Strategy:**
   - Regular database backups
   - Content exports
   - Version control for code

3. **Monitoring:**
   - Set up error monitoring
   - Monitor performance metrics
   - Track user feedback

4. **Documentation:**
   - Document custom configurations
   - Keep troubleshooting notes
   - Maintain change logs

---

This troubleshooting guide should help you resolve most common issues. For complex problems, don't hesitate to reach out to the community or professional support services.

**Still having issues?** Check the [Architecture Overview](./architecture.md) to better understand how the system works, or review the [Payload Integration Guide](./payload-integration.md) for implementation details.
