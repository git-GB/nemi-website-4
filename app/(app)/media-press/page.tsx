import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PlayCircle, Newspaper, Quote, ArrowRight, ExternalLink } from "lucide-react"
import Image from "next/image"
import { getPayloadClient } from "@/lib/payload"

export default async function MediaPressPage() {
  // Fetch media & press data from Payload CMS
  const payload = await getPayloadClient()
  
  let pressReleases, testimonials
  
  try {
    // Fetch press releases
    const pressResult = await payload.find({
      collection: 'press-releases',
      where: {
        status: { equals: 'published' }
      },
      sort: '-publishedDate',
      limit: 6
    })
    pressReleases = pressResult.docs
    
    // Fetch featured testimonials
    const testimonialsResult = await payload.find({
      collection: 'testimonials',
      where: {
        featured: { equals: true }
      },
      limit: 3
    })
    testimonials = testimonialsResult.docs
  } catch (error) {
    console.error('Error fetching media & press data:', error)
    // Fallback to empty arrays if Payload is not available
    pressReleases = []
    testimonials = []
  }
  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container text-center space-y-6">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
            Media & Press
          </h1>
          <p className="max-w-[900px] mx-auto text-lg text-muted-foreground md:text-xl">
            Stay informed about NEMI’s public presence, press releases, media coverage, and impactful stories.
          </p>
        </div>
      </section>

      {/* Press Releases */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container space-y-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Press Releases
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Stay informed about NEMI’s latest news and official statements.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 lg:grid-cols-2">
            {pressReleases.length > 0 ? (
              pressReleases.map((release: any) => (
                <div key={release.id} className="grid gap-1 border-2 border-foreground p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue flex items-center gap-2 text-foreground">
                    <Newspaper className="h-5 w-5 text-primary" /> {release.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {new Date(release.publishedDate).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-muted-foreground">
                    {release.excerpt}
                  </p>
                  <Link
                    href={`/media-press/${release.slug}`}
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Read Full Release <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              ))
            ) : (
              // Fallback content if no press releases are available
              <>
                <div className="grid gap-1 border-2 border-foreground p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue flex items-center gap-2 text-foreground">
                    <Newspaper className="h-5 w-5 text-primary" /> NEMI Welcomes New Integration Fund
                  </h3>
                  <p className="text-sm text-muted-foreground">Jan 15, 2025</p>
                  <p className="text-muted-foreground">
                    Official statement on the government&apos;s new integration fund and NEMI&apos;s role in ensuring its
                    transparent allocation.
                  </p>
                  <Link
                    href="#"
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Read Full Release <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid gap-1 border-2 border-foreground p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue flex items-center gap-2 text-foreground">
                    <Newspaper className="h-5 w-5 text-primary" /> Call for Stamp 1G Visa Reform
                  </h3>
                  <p className="text-sm text-muted-foreground">Dec 1, 2024</p>
                  <p className="text-muted-foreground">
                    NEMI urges policymakers to address barriers faced by non-EU graduates on Stamp 1G visas.
                  </p>
                  <Link
                    href="#"
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Read Full Release <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </>
            )}
          </div>
          <div className="text-center pt-8">
            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
            >
              <Link href="#">View All Press Releases</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Media Coverage */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container space-y-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Media Coverage
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                See how NEMI’s work is resonating in the press.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 lg:grid-cols-2">
            <div className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bebas-neue text-foreground">
                Dublin Inquirer (May 2018) – &quot;Although Keen to Work, Some Find Dublin Employers Won’t Accept Their
                Documents&quot;
              </h3>
              <p className="text-muted-foreground text-sm">Highlighting our Stamp 1G advocacy.</p>
              <Link
                href="#"
                className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
              >
                Read Article <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
            <div className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bebas-neue text-foreground">
                The Irish Times (June 2025) – Coverage of NEMI’s Taste of Diversity Festival
              </h3>
              <p className="text-muted-foreground text-sm">Showcasing cultural unity and community engagement.</p>
              <Link
                href="#"
                className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
              >
                Read Article <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>
          <div className="text-center pt-8">
            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
            >
              <Link href="#">View All Media Mentions</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Videos & Stories */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container space-y-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Videos & Stories
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Experience NEMI’s impact through multimedia.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 lg:grid-cols-2">
            <div className="grid gap-1 border-2 border-foreground p-4 hover:shadow-lg transition-shadow">
              <div className="relative w-full aspect-video overflow-hidden border-2 border-foreground">
                <Image
                  src="/placeholder.svg?height=360&width=640"
                  width={640}
                  height={360}
                  alt="Taste of Diversity Festival Recap"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <PlayCircle className="h-16 w-16 text-white cursor-pointer" />
                </div>
              </div>
              <h3 className="text-xl font-bebas-neue pt-2 text-foreground">Taste of Diversity Festival Recap</h3>
              <p className="text-muted-foreground text-sm">
                A 2-minute recap of the Taste of Diversity Festival, interviews with participants and volunteers.
              </p>
              <Link
                href="#"
                className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
              >
                Watch Video <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="grid gap-1 border-2 border-foreground p-4 hover:shadow-lg transition-shadow">
              <div className="relative w-full aspect-video overflow-hidden border-2 border-foreground">
                <Image
                  src="/placeholder.svg?height=360&width=640"
                  width={640}
                  height={360}
                  alt="Stamp 1G Reform Explainer"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <PlayCircle className="h-16 w-16 text-white cursor-pointer" />
                </div>
              </div>
              <h3 className="text-xl font-bebas-neue pt-2 text-foreground">Campaign Spotlight: Stamp 1G Reform</h3>
              <p className="text-muted-foreground text-sm">
                A video explainer about the Stamp 1G Reform campaign, including testimonials from affected graduates.
              </p>
              <Link
                href="#"
                className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
              >
                Watch Video <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
          <div className="text-center pt-8">
            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
            >
              <Link href="#">View All Videos & Stories</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container space-y-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Testimonials
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Don’t just take our word for it – hear from those who have walked alongside us.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 lg:grid-cols-3">
            {testimonials.length > 0 ? (
              testimonials.map((testimonial: any) => (
                <div key={testimonial.id} className="grid gap-4 bg-card p-6 border-2 border-foreground hover:shadow-lg transition-shadow">
                  <Quote className="h-8 w-8 text-primary" />
                  <p className="text-muted-foreground italic">
                    &quot;{testimonial.quote}&quot;
                  </p>
                  <p className="font-semibold text-foreground">
                    - {testimonial.name}{testimonial.role ? `, ${testimonial.role}` : ''}
                  </p>
                </div>
              ))
            ) : (
              // Fallback content if no testimonials are available
              <>
                <div className="grid gap-4 bg-card p-6 border-2 border-foreground hover:shadow-lg transition-shadow">
                  <Quote className="h-8 w-8 text-primary" />
                  <p className="text-muted-foreground italic">
                    &quot;NEMI helped me find my voice in Ireland. Through their support, I secured my first job here and
                    truly feel at home now.&quot;
                  </p>
                  <p className="font-semibold text-foreground">- Adebayo, former Stamp 1G visa holder.</p>
                </div>
                <div className="grid gap-4 bg-card p-6 border-2 border-foreground hover:shadow-lg transition-shadow">
                  <Quote className="h-8 w-8 text-primary" />
                  <p className="text-muted-foreground italic">
                    &quot;As a local teacher, I've seen firsthand the positive change after NEMI's school workshops – my
                    students are more open and curious about other cultures.&quot;
                  </p>
                  <p className="font-semibold text-foreground">- Siobhan, secondary school teacher in Dublin.</p>
                </div>
                <div className="grid gap-4 bg-card p-6 border-2 border-foreground hover:shadow-lg transition-shadow">
                  <Quote className="h-8 w-8 text-primary" />
                  <p className="text-muted-foreground italic">
                    &quot;Working with NEMI on policy research has been invaluable – their on-the-ground insights make our
                    health services more inclusive.&quot;
                  </p>
                  <p className="font-semibold text-foreground">- Dr. Mahmood, HSE Policy Advisor.</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
