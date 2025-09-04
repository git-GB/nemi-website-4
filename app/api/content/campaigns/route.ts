import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') || 'active'
    const featured = searchParams.get('featured')
    const limit = parseInt(searchParams.get('limit') || '10')
    
    const payload = await getPayloadClient()
    
    const where: any = {}
    
    if (status) {
      where.status = { equals: status }
    }
    
    if (featured === 'true') {
      where.featured = { equals: true }
    }
    
    const campaigns = await payload.find({
      collection: 'campaigns',
      where,
      limit,
      sort: '-createdAt'
    })
    
    return NextResponse.json(campaigns.docs)
  } catch (error) {
    console.error('Error fetching campaigns:', error)
    return NextResponse.json(
      { error: 'Failed to fetch campaigns' },
      { status: 500 }
    )
  }
}
