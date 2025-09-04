import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import { getPayloadClient } from "@/lib/payload"
import { RichTextRenderer } from "@/components/RichTextRenderer"

export default async function HomePage() {
  // Fetch data from Payload CMS
  const payload = await getPayloadClient()
  
  let homepage, campaigns, teamMembers, testimonials
  
  try {
    // Fetch homepage content from global
    homepage = await payload.findGlobal({
      slug: 'homepage' as any,
    })
    
    // Also fetch from Pages collection for additional content
    const homePage = await payload.find({
      collection: 'pages' as any,
      where: {
        pageType: { equals: 'home' }
      },
      limit: 1,
    })
    
    if (homePage.docs.length > 0) {
      // Merge page content with homepage global
      const pageData = homePage.docs[0] as any
      if (pageData.content) {
        homepage.pageContent = pageData.content
      }
    }
    
    // Fetch featured campaigns
    const campaignsResult = await payload.find({
      collection: 'campaigns',
      where: {
        featured: { equals: true },
        status: { equals: 'active' }
      },
      limit: 2
    })
    campaigns = campaignsResult.docs
    
    // Fetch featured team members
    const teamResult = await payload.find({
      collection: 'team-members',
      where: {
        featured: { equals: true }
      },
      limit: 3,
      sort: 'order'
    })
    teamMembers = teamResult.docs
    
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
    console.error('Error fetching homepage data:', error)
    // Fallback to default values if Payload is not available
    homepage = {
      hero: {
        title: 'Empowering Non-EU Migrants to Thrive in Ireland.',
        subtitle: 'A concise tagline prominently communicates NEMI\'s purpose and sets a welcoming, hopeful tone.',
        primaryButton: { text: 'Get Involved', url: '/get-involved' },
        secondaryButton: { text: 'Learn More', url: '/about' }
      },
      mission: {
        title: 'Our Mission',
        content: 'NEMI is a community-driven initiative championing the inclusion, rights, and well-being of non-European migrants in Ireland.'
      },
      statistics: [
        { number: '300,000+', description: 'non-EU nationals live in Ireland today, contributing to our communities and economy.' },
        { number: '37%', description: 'of Ireland\'s non-Irish residents come from outside the EU, representing dozens of cultures and languages in our society.' },
        { number: '1,000+', description: 'supporters have signed NEMI petitions in the past year, showing strong public backing for our campaigns.' }
      ],
      callToAction: {
        title: 'Building an inclusive Ireland takes all of us.',
        content: 'Whether you volunteer your time, lend your voice to a petition, or donate, you can help make a difference.',
        buttonText: 'Get Involved',
        buttonUrl: '/get-involved'
      }
    }
    campaigns = []
    teamMembers = []
    testimonials = []
  }
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            width={1920}
            height={1080}
            alt="Empowering Non-EU Migrants"
            className="object-cover w-full h-full opacity-30"
            style={{ transform: "translateY(var(--parallax-y, 0px))" }} // Subtle parallax via CSS variable
          />
        </div>
        <div className="container relative z-10 text-center">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none text-foreground">
              {homepage.hero.title}
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              {homepage.hero.subtitle}
            </p>
            <div className="flex justify-center gap-4">
              <Link href={homepage.hero.primaryButton.url}>
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
                  {homepage.hero.primaryButton.text}
                </Button>
              </Link>
              <Link href={homepage.hero.secondaryButton.url}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
                >
                  {homepage.hero.secondaryButton.text}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center space-y-6">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
              {homepage.mission.title}
            </h2>
            <div className="text-lg text-muted-foreground md:text-xl">
              <RichTextRenderer content={homepage.mission.content} />
            </div>
          </div>
        </div>
      </section>

      {/* Additional Page Content from Pages Collection */}
      {homepage.pageContent && (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container">
            <div className="mx-auto max-w-4xl">
              <RichTextRenderer content={homepage.pageContent} />
            </div>
          </div>
        </section>
      )}

      {/* Current Campaigns Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="flex flex-col items-center justify-center space-y-8 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Current Campaigns
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Introduce key advocacy efforts with brief summaries and clear calls to action.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-5xl">
              {campaigns.length > 0 ? (
                campaigns.map((campaign: any) => (
                  <Card key={campaign.id} className="flex flex-col border-2 border-foreground hover:shadow-lg transition-shadow">
                    <CardHeader>
                      {campaign.featuredImage && (
                        <Image
                          src={campaign.featuredImage.url}
                          width={500}
                          height={300}
                          alt={campaign.title}
                          className="object-cover w-full h-48 mb-4"
                        />
                      )}
                      <CardTitle className="text-foreground font-bebas-neue">
                        {campaign.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {campaign.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between">
                      <p className="text-sm text-muted-foreground mb-4">
                        {campaign.content}
                      </p>
                      <Button
                        asChild
                        className="w-full bg-primary text-primary-foreground hover:bg-gray-800 transition-colors"
                      >
                        <Link href={campaign.petitionUrl || '/campaigns'}>
                          {campaign.petitionUrl ? 'Sign the Petition' : 'Learn More'} <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))
              ) : (
                // Fallback content if no campaigns are available
                <>
                  <Card className="flex flex-col border-2 border-foreground hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <Image
                        src="/placeholder.svg?height=300&width=500"
                        width={500}
                        height={300}
                        alt="Stamp 1G Reform"
                        className="object-cover w-full h-48 mb-4"
                      />
                      <CardTitle className="text-foreground font-bebas-neue">
                        Stamp 1G Reform – Fair Opportunities for Graduates
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        Tackling the barriers faced by non-EU graduates on Stamp 1G visas.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between">
                      <p className="text-sm text-muted-foreground mb-4">
                        We advocate for employer recognition of Stamp 1G work permissions and pathways to long-term
                        residency for those who study here. Join our call for fair opportunities for all graduates.
                      </p>
                      <Button
                        asChild
                        className="w-full bg-primary text-primary-foreground hover:bg-gray-800 transition-colors"
                      >
                        <Link href="#">
                          Sign the Petition <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                  <Card className="flex flex-col border-2 border-foreground hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <Image
                        src="/placeholder.svg?height=300&width=500"
                        width={500}
                        height={300}
                        alt="€10M Integration Fund"
                        className="object-cover w-full h-48 mb-4"
                      />
                      <CardTitle className="text-foreground font-bebas-neue">
                        €10M Integration Fund – Investing in Inclusion
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        Ensuring government funding translates into real integration projects on the ground.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between">
                      <p className="text-sm text-muted-foreground mb-4">
                        We are pushing for transparent allocation of the promised €10 million national integration fund and
                        for community groups to have easy access to these resources. Support our efforts to turn funding
                        into action.
                      </p>
                      <Button
                        asChild
                        className="w-full bg-primary text-primary-foreground hover:bg-gray-800 transition-colors"
                      >
                        <Link href="/campaigns">
                          Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                  Key Statistics
                </h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                  Highlight impactful statistics that underscore the need for NEMI’s work.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {homepage.statistics.map((stat: any, index: number) => (
                  <Card key={index} className={`border-2 border-foreground hover:shadow-lg transition-shadow ${index === 2 ? 'sm:col-span-2' : ''}`}>
                    <CardHeader>
                      <CardTitle className="text-4xl font-bebas-neue text-primary">{stat.number}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {stat.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            <Image
              src="/placeholder.svg?height=600&width=800"
              width={800}
              height={600}
              alt="Key Statistics"
              className="mx-auto aspect-video overflow-hidden object-cover object-center sm:w-full border-2 border-foreground"
            />
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container text-center space-y-6">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl">
            {homepage.callToAction.title}
          </h2>
          <p className="mx-auto max-w-[800px] text-lg md:text-xl">
            {homepage.callToAction.content}
          </p>
          <Link href={homepage.callToAction.buttonUrl}>
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-gray-200 transition-colors">
              {homepage.callToAction.buttonText}
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}
