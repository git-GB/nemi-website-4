import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params
    
    const payload = await getPayloadClient()
    
    const pressReleases = await payload.find({
      collection: 'press-releases',
      where: {
        slug: { equals: slug }
      }
    })
    
    if (!pressReleases.docs.length) {
      return NextResponse.json(
        { error: 'Press release not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(pressReleases.docs[0])
  } catch (error) {
    console.error('Error fetching press release:', error)
    return NextResponse.json(
      { error: 'Failed to fetch press release' },
      { status: 500 }
    )
  }
}
