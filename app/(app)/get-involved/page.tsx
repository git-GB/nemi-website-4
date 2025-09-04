import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Handshake, GraduationCap, Heart } from "lucide-react"
import Image from "next/image"
import { getPayloadClient } from '@/lib/payload'
import { RichTextRenderer } from '@/components/RichTextRenderer'

export default async function GetInvolvedPage() {
  // Fetch dynamic content from Payload CMS
  let dynamicContent = null
  try {
    const payload = await getPayloadClient()
    const pages = await payload.find({
      collection: 'pages' as any,
      where: {
        pageType: { equals: 'get-involved' }
      },
      limit: 1,
    })
    
    if (pages.docs.length > 0) {
      dynamicContent = pages.docs[0] as any
    }
  } catch (error) {
    console.error('Error fetching Get Involved page content:', error)
  }
  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container text-center space-y-6">
          <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
            {dynamicContent?.title || 'Get Involved'}
          </h1>
          <p className="max-w-[900px] mx-auto text-lg text-muted-foreground md:text-xl">
            NEMI's strength comes from people who get involved. Discover how you can participate in our mission.
          </p>
        </div>
      </section>

      {/* Dynamic Content Section */}
      {dynamicContent?.content && (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <RichTextRenderer content={dynamicContent.content} />
            </div>
          </div>
        </section>
      )}

      {/* Volunteer Opportunities */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">
              Volunteer Opportunities
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Join a community of passionate volunteers driving change on the ground. NEMI offers volunteer roles to
              suit different skills and schedules:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">Campaign Volunteers:</span> Help us collect petition
                signatures, distribute information, and spread the word on social media.
              </li>
              <li>
                <span className="font-semibold text-foreground">Event Volunteers:</span> Lend a hand at NEMI events like
                the Taste of Diversity Festival or community workshops.
              </li>
              <li>
                <span className="font-semibold text-foreground">Outreach & Mentorship:</span> Work directly with
                migrants through our programs, helping newcomers practice English, prepare CVs, or navigate services.
              </li>
            </ul>
            <p className="text-muted-foreground md:text-lg">
              Volunteering with NEMI is rewarding and flexible. Whether you can give one day a month or a few hours a
              week, we welcome your support.
            </p>
            <Button asChild className="mt-4 bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
              <Link href="#">
                Sign Up to Volunteer <Handshake className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <Image
            src="/placeholder.svg?height=600&width=800"
            width={800}
            height={600}
            alt="Volunteer Opportunities"
            className="mx-auto aspect-video overflow-hidden object-cover border-2 border-foreground"
          />
        </div>
      </section>

      {/* Internships & Student Projects */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <Image
            src="/placeholder.svg?height=600&width=800"
            width={800}
            height={600}
            alt="Internships & Student Projects"
            className="mx-auto aspect-video overflow-hidden object-cover lg:order-last border-2 border-foreground"
          />
          <div className="space-y-4">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">
              Internships & Student Projects
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Are you a student or recent graduate looking to make a difference? NEMI provides internship opportunities
              and supports academic projects that align with our mission:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">Internships:</span> We occasionally offer internships
                (part-time or full-time, project-based) in areas like research, communications, event management, or
                graphic design.
              </li>
              <li>
                <span className="font-semibold text-foreground">Student Projects:</span> We welcome collaborations with
                students (undergraduate or postgraduate) on research or community initiatives.
              </li>
            </ul>
            <p className="text-muted-foreground md:text-lg">
              NEMI can provide data, mentorship, or context for dissertations or class projects that focus on migration,
              integration, or related themes.
            </p>
            <Button asChild className="mt-4 bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
              <Link href="/contact">
                Contact us about internships/projects <GraduationCap className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Donate & Support */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">Donate & Support</h2>
            <p className="text-muted-foreground md:text-lg">
              Help us sustain and expand our work by contributing financially. NEMI is a non-profit that relies on
              donations and grants to run our campaigns and programs. Even a small contribution makes a big difference
              in what we can achieve:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">One-Time or Monthly Donation:</span> Make a secure
                online donation.
              </li>
              <li>
                <span className="font-semibold text-foreground">Sponsor a Project:</span> If you or your company would
                like to sponsor a specific initiative, we’d love to discuss partnership opportunities.
              </li>
              <li>
                <span className="font-semibold text-foreground">Fundraising & Events:</span> You can also support NEMI
                by attending our fundraisers or even hosting your own.
              </li>
            </ul>
            <p className="text-muted-foreground md:text-lg">
              All donations go directly toward NEMI’s mission-driven activities, and we are committed to financial
              transparency. As a registered charity, donations may be tax-deductible.
            </p>
            <Button asChild className="mt-4 bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
              <Link href="#">
                Donate Now <Heart className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <Image
            src="/placeholder.svg?height=600&width=800"
            width={800}
            height={600}
            alt="Donate & Support"
            className="mx-auto aspect-video overflow-hidden object-cover border-2 border-foreground"
          />
        </div>
      </section>
    </main>
  )
}
