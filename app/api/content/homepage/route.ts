import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET() {
  try {
    const payload = await getPayloadClient()
    
    // Fetch homepage content
    const homepage = await payload.findGlobal({
      slug: 'homepage',
    })
    
    // Fetch featured campaigns
    const campaigns = await payload.find({
      collection: 'campaigns',
      where: {
        featured: { equals: true },
        status: { equals: 'active' }
      },
      limit: 2
    })
    
    // Fetch featured team members
    const teamMembers = await payload.find({
      collection: 'team-members',
      where: {
        featured: { equals: true }
      },
      limit: 3,
      sort: 'order'
    })
    
    // Fetch featured testimonials
    const testimonials = await payload.find({
      collection: 'testimonials',
      where: {
        featured: { equals: true }
      },
      limit: 3
    })
    
    return NextResponse.json({
      homepage,
      campaigns: campaigns.docs,
      teamMembers: teamMembers.docs,
      testimonials: testimonials.docs
    })
  } catch (error) {
    console.error('Error fetching homepage content:', error)
    return NextResponse.json(
      { error: 'Failed to fetch homepage content' },
      { status: 500 }
    )
  }
}
