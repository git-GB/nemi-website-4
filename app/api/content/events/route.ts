import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') || 'upcoming'
    const limit = parseInt(searchParams.get('limit') || '10')
    
    const payload = await getPayloadClient()
    
    const where: any = {}
    
    if (status) {
      where.status = { equals: status }
    }
    
    const events = await payload.find({
      collection: 'events',
      where,
      limit,
      sort: status === 'upcoming' ? 'eventDate' : '-eventDate'
    })
    
    return NextResponse.json(events.docs)
  } catch (error) {
    console.error('Error fetching events:', error)
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    )
  }
}
