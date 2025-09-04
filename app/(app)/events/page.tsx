import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react"
import { getPayloadClient } from "@/lib/payload"
import Image from "next/image"

export default async function EventsPage() {
  // Fetch events data from Payload CMS
  const payload = await getPayloadClient()
  
  let upcomingEvents, pastEvents
  
  try {
    // Fetch upcoming events
    const upcomingResult = await payload.find({
      collection: 'events',
      where: {
        status: { equals: 'upcoming' }
      },
      sort: 'eventDate',
      limit: 10
    })
    upcomingEvents = upcomingResult.docs
    
    // Fetch past events
    const pastResult = await payload.find({
      collection: 'events',
      where: {
        status: { equals: 'past' }
      },
      sort: '-eventDate',
      limit: 6
    })
    pastEvents = pastResult.docs
  } catch (error) {
    console.error('Error fetching events:', error)
    // Fallback to empty arrays if Payload is not available
    upcomingEvents = []
    pastEvents = []
  }
  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container text-center space-y-6">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
            Our Events
          </h1>
          <p className="max-w-[900px] mx-auto text-lg text-muted-foreground md:text-xl">
            NEMI hosts a variety of events to engage the public, celebrate diversity, and drive dialogue on migrant
            integration.
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container space-y-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Upcoming Events
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Join us at our upcoming events – everyone is welcome!
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 lg:grid-cols-3">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event: any) => (
                <div key={event.id} className="grid gap-1 bg-card p-6 border-2 border-foreground hover:shadow-lg transition-shadow">
                  {event.featuredImage && (
                    <Image
                      src={event.featuredImage.url}
                      width={400}
                      height={200}
                      alt={event.title}
                      className="object-cover w-full h-32 mb-4 rounded"
                    />
                  )}
                  <h3 className="text-xl font-bebas-neue text-foreground">{event.title}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-primary" /> 
                    {new Date(event.eventDate).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-primary" /> {event.location}
                  </p>
                  <p className="text-muted-foreground text-sm pt-2">
                    {event.description}
                  </p>
                  <div className="flex gap-2 mt-4">
                    {event.registrationUrl && (
                      <Button
                        asChild
                        size="sm"
                        className="bg-primary text-primary-foreground hover:bg-gray-800 transition-colors"
                      >
                        <Link href={event.registrationUrl}>Register Here</Link>
                      </Button>
                    )}
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
                    >
                      <Link href={`/events/${event.slug}`}>Learn More</Link>
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              // Fallback content if no events are available
              <>
                <div className="grid gap-1 bg-card p-6 border-2 border-foreground hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">Community Integration Roundtable</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-primary" /> March 15, 2025
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-primary" /> Dublin City Library (Conference Room)
                  </p>
                  <p className="text-muted-foreground text-sm pt-2">
                    An open forum bringing together migrants, local residents, and officials to discuss integration
                    challenges and solutions, focusing on healthcare access.
                  </p>
                  <Button
                    asChild
                    size="sm"
                    className="mt-4 bg-primary text-primary-foreground hover:bg-gray-800 transition-colors"
                  >
                    <Link href="#">Register Here</Link>
                  </Button>
                </div>
                <div className="grid gap-1 bg-card p-6 border-2 border-foreground hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">School Diversity Workshop</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-primary" /> April 2025 (dates TBC)
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-primary" /> Nationwide (various secondary schools)
                  </p>
                  <p className="text-muted-foreground text-sm pt-2">
                    Interactive workshops on cultural diversity and inclusion for secondary school students, featuring
                    firsthand migrant stories.
                  </p>
                  <Button
                    asChild
                    size="sm"
                    className="mt-4 bg-primary text-primary-foreground hover:bg-gray-800 transition-colors"
                  >
                    <Link href="/contact">Get Your School Involved</Link>
                  </Button>
                </div>
                <div className="grid gap-1 bg-card p-6 border-2 border-foreground hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">Taste of Diversity Festival 2025</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-primary" /> Summer 2025
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-primary" /> Phoenix Park, Dublin (tentative)
                  </p>
                  <p className="text-muted-foreground text-sm pt-2">
                    Our annual vibrant celebration of Ireland's multicultural society, featuring international cuisine,
                    music, dance, and art.
                  </p>
                  <Button
                    asChild
                    size="sm"
                    className="mt-4 bg-primary text-primary-foreground hover:bg-gray-800 transition-colors"
                  >
                    <Link href="#">Join the Festival</Link>
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container space-y-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Past Events Highlights
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We’re proud of the events we’ve hosted over the years, which have brought people together and sparked
                positive change.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 lg:grid-cols-3">
            {pastEvents.length > 0 ? (
              pastEvents.map((event: any) => (
                <div key={event.id} className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">{event.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {event.description}
                  </p>
                  <Link
                    href={`/events/${event.slug}`}
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Learn More <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              ))
            ) : (
              // Fallback content if no past events are available
              <>
                <div className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">Taste of Diversity Festival 2024</h3>
                  <p className="text-muted-foreground text-sm">
                    Held in central Dublin, our flagship festival attracted over 500 attendees, with representation from 20+
                    nationalities. It was covered by local media for its showcase of cultural unity.
                  </p>
                  <Link
                    href="#"
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    View Photo Gallery <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">Migrant Health Roundtable 2024</h3>
                  <p className="text-muted-foreground text-sm">
                    A series of roundtables focused on healthcare, where non-EU community members sat down with HSE
                    representatives to co-create solutions. These discussions directly informed our submission to the HSE.
                  </p>
                  <Link
                    href="#"
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Read Summary Report <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">Youth Voices School Workshops (2023)</h3>
                  <p className="text-muted-foreground text-sm">
                    NEMI volunteers visited 10 schools across Dublin and Cork, engaging over 300 students in conversations
                    about migration and inclusion. Teachers reported increased empathy and curiosity among students.
                  </p>
                  <Link
                    href="#"
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Read Student Testimonials <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </>
            )}
          </div>
          <div className="text-center pt-8">
            <p className="text-muted-foreground md:text-lg">
              Have an idea for an event or want to invite NEMI to your community? We’re all ears.
            </p>
            <Button asChild className="mt-4 bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
              <Link href="/contact">
                Contact us to collaborate on an event <Users className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
