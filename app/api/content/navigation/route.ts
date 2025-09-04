import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET() {
  try {
    const payload = await getPayloadClient()
    
    const navigation = await payload.findGlobal({
      slug: 'navigation' as any,
    })

    return NextResponse.json({
      success: true,
      data: navigation,
    })
  } catch (error) {
    console.error('Error fetching navigation:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch navigation data',
        fallback: {
          mainMenu: [
            { label: 'Home', type: 'internal', url: '/', openInNewTab: false },
            { label: 'About Us', type: 'internal', url: '/about', openInNewTab: false },
            { label: 'Campaigns', type: 'internal', url: '/campaigns', openInNewTab: false },
            { label: 'Research & Policy', type: 'internal', url: '/research-policy', openInNewTab: false },
            { label: 'Media & Press', type: 'internal', url: '/media-press', openInNewTab: false },
            { label: 'Get Involved', type: 'internal', url: '/get-involved', openInNewTab: false },
            { label: 'Events', type: 'internal', url: '/events', openInNewTab: false },
            { label: 'Contact', type: 'internal', url: '/contact', openInNewTab: false },
          ],
          footerMenu: []
        }
      },
      { status: 500 }
    )
  }
}
