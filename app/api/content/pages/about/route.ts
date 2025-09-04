import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET() {
  try {
    const payload = await getPayloadClient()
    
    // Try to find an About page in the Pages collection
    const pages = await payload.find({
      collection: 'pages' as any,
      where: {
        pageType: { equals: 'about' }
      },
      limit: 1,
    })

    if (pages.docs.length > 0) {
      return NextResponse.json({
        success: true,
        data: pages.docs[0],
      })
    }

    // Fallback to static content if no dynamic page found
    return NextResponse.json({
      success: true,
      data: {
        title: 'About NEMI',
        content: null, // Will use static content
        featuredImage: null,
        pageType: 'about',
        status: 'published',
        slug: 'about',
      },
    })
  } catch (error) {
    console.error('Error fetching About page:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch About page data',
        fallback: {
          title: 'About NEMI',
          content: null,
          featuredImage: null,
          pageType: 'about',
          status: 'published',
          slug: 'about',
        }
      },
      { status: 500 }
    )
  }
}
