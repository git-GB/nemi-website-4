import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight, ExternalLink, Calendar } from 'lucide-react'
import { RichTextRenderer } from '@/components/RichTextRenderer'

interface CampaignPageProps {
  params: {
    slug: string
  }
}

export default async function CampaignPage({ params }: CampaignPageProps) {
  const { slug } = await params
  
  const payload = await getPayloadClient()
  
  try {
    const campaigns = await payload.find({
      collection: 'campaigns' as any,
      where: {
        slug: { equals: slug }
      }
    })

    if (!campaigns.docs.length) {
      return notFound()
    }

    const campaign = campaigns.docs[0] as any

    return (
      <main className="flex-1">
        {/* Back Button */}
        <div className="container py-6">
          <Link href="/campaigns">
            <Button variant="outline" className="border-primary text-primary hover:bg-muted bg-transparent transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Campaigns
            </Button>
          </Link>
        </div>

        {/* Campaign Header */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
                {campaign.title}
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                {campaign.description}
              </p>
              
              {/* Campaign Status */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="capitalize">Status: {campaign.status}</span>
                </div>
                {campaign.startDate && (
                  <div className="flex items-center gap-2">
                    <span>Started: {new Date(campaign.startDate).toLocaleDateString()}</span>
                  </div>
                )}
                {campaign.endDate && (
                  <div className="flex items-center gap-2">
                    <span>Ended: {new Date(campaign.endDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Campaign Content */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto grid gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Campaign Image */}
              {campaign.featuredImage && (
                <div className="order-2 lg:order-1">
                  <Image
                    src={campaign.featuredImage.url}
                    width={600}
                    height={400}
                    alt={campaign.title}
                    className="object-cover w-full h-64 lg:h-80 rounded-lg border-2 border-foreground"
                  />
                </div>
              )}
              
              {/* Campaign Actions */}
              <div className="order-1 lg:order-2 space-y-6">
                <div>
                  <h2 className="text-2xl font-bebas-neue text-foreground mb-4">Take Action</h2>
                  <div className="space-y-4">
                    {campaign.petitionUrl && (
                      <Button
                        asChild
                        size="lg"
                        className="w-full bg-primary text-primary-foreground hover:bg-gray-800 transition-colors"
                      >
                        <Link href={campaign.petitionUrl}>
                          Sign our Petition <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                    
                    {campaign.infoPackUrl && (
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="w-full border-primary text-primary hover:bg-muted bg-transparent transition-colors"
                      >
                        <Link href={campaign.infoPackUrl}>
                          Download Info Pack <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                    
                    {campaign.policyBriefUrl && (
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="w-full border-primary text-primary hover:bg-muted bg-transparent transition-colors"
                      >
                        <Link href={campaign.policyBriefUrl}>
                          Read Policy Brief <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Campaign Status */}
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Campaign Status</h3>
                  <p className="text-muted-foreground capitalize">{campaign.status}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Campaign Content */}
        {campaign.content && (
          <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bebas-neue text-foreground mb-6">About This Campaign</h2>
                <RichTextRenderer content={campaign.content} />
              </div>
            </div>
          </section>
        )}

        {/* Call to Action */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container text-center space-y-6">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              Support Our Campaigns
            </h2>
            <p className="max-w-[800px] mx-auto text-lg text-muted-foreground md:text-xl">
              Join us in advocating for migrant rights and inclusion in Ireland.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
                <Link href="/campaigns">View All Campaigns</Link>
              </Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-muted bg-transparent transition-colors">
                <Link href="/get-involved">Get Involved</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    )
  } catch (error) {
    console.error('Error fetching campaign:', error)
    return notFound()
  }
}

// Generate static params for better performance
export async function generateStaticParams() {
  const payload = await getPayloadClient()
  
  try {
    const campaigns = await payload.find({
      collection: 'campaigns' as any,
      where: {
        status: { equals: 'published' }
      },
      limit: 1000,
    })

    return campaigns.docs.map((campaign) => ({
      slug: campaign.slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}
