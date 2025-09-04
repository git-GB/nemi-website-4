import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'all'
    const featured = searchParams.get('featured')
    const limit = parseInt(searchParams.get('limit') || '10')
    
    const payload = await getPayloadClient()
    
    const where: any = {}
    
    if (type !== 'all') {
      where.type = { equals: type }
    }
    
    if (featured === 'true') {
      where.featured = { equals: true }
    }
    
    const teamMembers = await payload.find({
      collection: 'team-members',
      where,
      limit,
      sort: 'order'
    })
    
    return NextResponse.json(teamMembers.docs)
  } catch (error) {
    console.error('Error fetching team members:', error)
    return NextResponse.json(
      { error: 'Failed to fetch team members' },
      { status: 500 }
    )
  }
}
