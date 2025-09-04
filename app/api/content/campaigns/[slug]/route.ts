import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params
    
    const payload = await getPayloadClient()
    
    const campaigns = await payload.find({
      collection: 'campaigns',
      where: {
        slug: { equals: slug }
      }
    })
    
    if (!campaigns.docs.length) {
      return NextResponse.json(
        { error: 'Campaign not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(campaigns.docs[0])
  } catch (error) {
    console.error('Error fetching campaign:', error)
    return NextResponse.json(
      { error: 'Failed to fetch campaign' },
      { status: 500 }
    )
  }
}
