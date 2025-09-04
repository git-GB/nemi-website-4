"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Users } from 'lucide-react'
import Image from 'next/image'
import { usePayloadData } from '@/hooks/use-payload-data'

interface Event {
  id: string
  title: string
  description: string
  eventDate: string
  location: string
  slug: string
  featuredImage?: {
    url: string
  }
  registrationUrl?: string
  maxAttendees?: number
}

interface EventsListProps {
  status?: 'upcoming' | 'past' | 'published'
  limit?: number
  showFilters?: boolean
}

export function EventsList({ status = 'upcoming', limit = 10, showFilters = true }: EventsListProps) {
  const [filterStatus, setFilterStatus] = useState(status)
  
  const { data: events, loading, error } = usePayloadData<Event[]>({
    endpoint: 'events',
    params: {
      status: filterStatus,
      limit: limit.toString()
    }
  })

  if (loading) {
    return (
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-card p-6 border-2 border-foreground animate-pulse">
            <div className="h-4 bg-muted rounded mb-4"></div>
            <div className="h-3 bg-muted rounded mb-2"></div>
            <div className="h-3 bg-muted rounded mb-4"></div>
            <div className="h-8 bg-muted rounded"></div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Error loading events: {error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {showFilters && (
        <div className="flex flex-wrap gap-2 justify-center">
          <Button
            variant={filterStatus === 'upcoming' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('upcoming')}
            className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
          >
            Upcoming Events
          </Button>
          <Button
            variant={filterStatus === 'past' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('past')}
            className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
          >
            Past Events
          </Button>
          <Button
            variant={filterStatus === 'published' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('published')}
            className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
          >
            All Events
          </Button>
        </div>
      )}

      {events && events.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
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
              {event.maxAttendees && (
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Users className="h-4 w-4 text-primary" /> Max {event.maxAttendees} attendees
                </p>
              )}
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
                    <Link href={event.registrationUrl}>Register</Link>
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
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No events found.</p>
        </div>
      )}
    </div>
  )
}
