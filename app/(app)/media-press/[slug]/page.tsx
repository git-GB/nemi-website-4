import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, Newspaper } from 'lucide-react'
import { RichTextRenderer } from '@/components/RichTextRenderer'

interface PressReleasePageProps {
  params: {
    slug: string
  }
}

export default async function PressReleasePage({ params }: PressReleasePageProps) {
  const { slug } = await params
  
  const payload = await getPayloadClient()
  
  try {
    const pressReleases = await payload.find({
      collection: 'press-releases' as any,
      where: {
        slug: { equals: slug }
      }
    })

    if (!pressReleases.docs.length) {
      return notFound()
    }

    const release = pressReleases.docs[0] as any

    return (
      <main className="flex-1">
        {/* Back Button */}
        <div className="container py-6">
          <Link href="/media-press">
            <Button variant="outline" className="border-primary text-primary hover:bg-muted bg-transparent transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Media & Press
            </Button>
          </Link>
        </div>

        {/* Press Release Header */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="flex items-center justify-center gap-2 text-primary mb-4">
                <Newspaper className="h-6 w-6" />
                <span className="text-sm font-semibold uppercase tracking-wide">Press Release</span>
              </div>
              
              <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
                {release.title}
              </h1>
              
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Calendar className="h-5 w-5" />
                <span>
                  {new Date(release.publishedDate).toLocaleDateString('en-US', { 
                    weekday: 'long',
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </span>
              </div>
              
              <p className="text-lg text-muted-foreground md:text-xl max-w-3xl mx-auto">
                {release.excerpt}
              </p>
            </div>
          </div>
        </section>

        {/* Press Release Content */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              {/* Featured Image */}
              {release.featuredImage && (
                <div className="mb-8">
                  <Image
                    src={release.featuredImage.url}
                    width={800}
                    height={400}
                    alt={release.title}
                    className="object-cover w-full h-64 lg:h-80 rounded-lg border-2 border-foreground"
                  />
                </div>
              )}
              
              {/* Content */}
              <RichTextRenderer content={release.content} />
              
              {/* Tags */}
              {release.tags && release.tags.length > 0 && (
                <div className="mt-8 pt-8 border-t border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {release.tags.map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container text-center space-y-6">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              Stay Updated
            </h2>
            <p className="max-w-[800px] mx-auto text-lg text-muted-foreground md:text-xl">
              Follow our latest news and press releases to stay informed about NEMI's work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
                <Link href="/media-press">View All Press Releases</Link>
              </Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-muted bg-transparent transition-colors">
                <Link href="/contact">Contact Media Team</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    )
  } catch (error) {
    console.error('Error fetching press release:', error)
    return notFound()
  }
}

// Generate static params for better performance
export async function generateStaticParams() {
  const payload = await getPayloadClient()
  
  try {
    const pressReleases = await payload.find({
      collection: 'press-releases' as any,
      where: {
        status: { equals: 'published' }
      },
      limit: 1000,
    })

    return pressReleases.docs.map((release) => ({
      slug: release.slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}
