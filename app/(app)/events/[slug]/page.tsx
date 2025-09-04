import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Users, ArrowLeft } from 'lucide-react'
import { RichTextRenderer } from '@/components/RichTextRenderer'

interface EventPageProps {
  params: {
    slug: string
  }
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params
  
  const payload = await getPayloadClient()
  
  try {
    const events = await payload.find({
      collection: 'events' as any,
      where: {
        slug: { equals: slug }
      }
    })

    if (!events.docs.length) {
      return notFound()
    }

    const event = events.docs[0] as any

    return (
      <main className="flex-1">
        {/* Back Button */}
        <div className="container py-6">
          <Link href="/events">
            <Button variant="outline" className="border-primary text-primary hover:bg-muted bg-transparent transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Events
            </Button>
          </Link>
        </div>

        {/* Event Header */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
                {event.title}
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                {event.description}
              </p>
              
              {/* Event Details */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>
                    {new Date(event.eventDate).toLocaleDateString('en-US', { 
                      weekday: 'long',
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>{event.location}</span>
                </div>
                {event.maxAttendees && (
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span>Max {event.maxAttendees} attendees</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Event Content */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto grid gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Event Image */}
              {event.featuredImage && (
                <div className="order-2 lg:order-1">
                  <Image
                    src={event.featuredImage.url}
                    width={600}
                    height={400}
                    alt={event.title}
                    className="object-cover w-full h-64 lg:h-80 rounded-lg border-2 border-foreground"
                  />
                </div>
              )}
              
              {/* Event Details */}
              <div className="order-1 lg:order-2 space-y-6">
                <div>
                  <h2 className="text-2xl font-bebas-neue text-foreground mb-4">Event Details</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-foreground">Date & Time</h3>
                      <p className="text-muted-foreground">
                        {new Date(event.eventDate).toLocaleDateString('en-US', { 
                          weekday: 'long',
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-foreground">Location</h3>
                      <p className="text-muted-foreground">{event.location}</p>
                      {event.locationDetails && (
                        <p className="text-sm text-muted-foreground mt-1">{event.locationDetails}</p>
                      )}
                    </div>
                    
                    {event.eventType && (
                      <div>
                        <h3 className="font-semibold text-foreground">Event Type</h3>
                        <p className="text-muted-foreground capitalize">{event.eventType.replace('-', ' ')}</p>
                      </div>
                    )}
                    
                    {event.maxAttendees && (
                      <div>
                        <h3 className="font-semibold text-foreground">Capacity</h3>
                        <p className="text-muted-foreground">{event.maxAttendees} attendees</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Registration Button */}
                {event.registrationUrl && (
                  <div>
                    <Button
                      asChild
                      size="lg"
                      className="w-full bg-primary text-primary-foreground hover:bg-gray-800 transition-colors"
                    >
                      <Link href={event.registrationUrl}>
                        Register for this Event
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Event Content */}
        {event.content && (
          <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bebas-neue text-foreground mb-6">About This Event</h2>
                <RichTextRenderer content={event.content} />
              </div>
            </div>
          </section>
        )}

        {/* Call to Action */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container text-center space-y-6">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              Interested in More Events?
            </h2>
            <p className="max-w-[800px] mx-auto text-lg text-muted-foreground md:text-xl">
              Stay updated with all our upcoming events and community activities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
                <Link href="/events">View All Events</Link>
              </Button>
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-muted bg-transparent transition-colors">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    )
  } catch (error) {
    console.error('Error fetching event:', error)
    return notFound()
  }
}

// Generate static params for better performance
export async function generateStaticParams() {
  const payload = await getPayloadClient()
  
  try {
    const events = await payload.find({
      collection: 'events' as any,
      where: {
        status: { equals: 'published' }
      },
      limit: 1000,
    })

    return events.docs.map((event) => ({
      slug: event.slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}
