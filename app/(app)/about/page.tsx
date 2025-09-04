import Image from "next/image"
import { CheckCircle } from "lucide-react"
import { getPayloadClient } from '@/lib/payload'
import { RichTextRenderer } from '@/components/RichTextRenderer'

export default async function AboutPage() {
  // Fetch dynamic content from Payload CMS
  let dynamicContent = null
  try {
    const payload = await getPayloadClient()
    const pages = await payload.find({
      collection: 'pages' as any,
      where: {
        pageType: { equals: 'about' }
      },
      limit: 1,
    })
    
    if (pages.docs.length > 0) {
      dynamicContent = pages.docs[0] as any
    }
  } catch (error) {
    console.error('Error fetching About page content:', error)
  }
  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container text-center space-y-6">
          <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
            {dynamicContent?.title || 'About NEMI'}
          </h1>
          <p className="max-w-[900px] mx-auto text-lg text-muted-foreground md:text-xl">
            Learn about our mission, history, and the dedicated team behind the Non-European Migrant Initiative.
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

      {/* Mission and Vision */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">
              Our Mission and Vision
            </h2>
            <p className="text-muted-foreground md:text-lg">
              NEMI’s mission is to promote inclusion, equality, and opportunity for non-European migrants in Ireland. We
              envision an Ireland where migrants from all backgrounds are empowered to thrive and participate fully in
              civic, cultural, and economic life. Our vision is rooted in the belief that a diverse Ireland is a
              stronger Ireland, with communities enriched by the contributions of people from around the world.
            </p>
          </div>
          <Image
            src="/placeholder.svg?height=400&width=600"
            width={600}
            height={400}
            alt="Mission and Vision"
            className="mx-auto aspect-video overflow-hidden object-cover border-2 border-foreground"
          />
        </div>
      </section>

      {/* Our Background */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <Image
            src="/placeholder.svg?height=400&width=600"
            width={600}
            height={400}
            alt="Our Background"
            className="mx-auto aspect-video overflow-hidden object-cover lg:order-last border-2 border-foreground"
          />
          <div className="space-y-4">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">Our Background</h2>
            <p className="text-muted-foreground md:text-lg">
              Founded in 2018 by a group of migrants and Irish allies, NEMI was created in response to the challenges
              non-EU residents face – from work permission hurdles to social isolation. What began as a small
              volunteer-led movement has grown into a nationally recognized initiative. We have built trust in migrant
              communities, forged partnerships with local organizations, and engaged with policymakers to drive positive
              change. Our history is defined by grassroots action and tangible wins (like expanded work rights for
              spouses of migrant workers in 2019), illustrating our commitment to both public engagement and policy
              impact.
            </p>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container text-center space-y-8">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="space-y-2">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">Our Team</h2>
            <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl">
              NEMI is powered by a dedicated team that reflects the diversity we champion.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex flex-col items-center space-y-4">
              <Image
                src="/placeholder.svg?height=150&width=150"
                width={150}
                height={150}
                alt="Team Member 1"
                className="rounded-full object-cover w-36 h-36 border-2 border-foreground"
              />
              <h3 className="text-xl font-bebas-neue text-foreground">John Doe</h3>
              <p className="text-sm text-muted-foreground">Policy Expert</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <Image
                src="/placeholder.svg?height=150&width=150"
                width={150}
                height={150}
                alt="Team Member 2"
                className="rounded-full object-cover w-36 h-36 border-2 border-foreground"
              />
              <h3 className="text-xl font-bebas-neue text-foreground">Jane Smith</h3>
              <p className="text-sm text-muted-foreground">Community Outreach Coordinator</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <Image
                src="/placeholder.svg?height=150&width=150"
                width={150}
                height={150}
                alt="Team Member 3"
                className="rounded-full object-cover w-36 h-36 border-2 border-foreground"
              />
              <h3 className="text-xl font-bebas-neue text-foreground">Michael O&apos;Connell</h3>
              <p className="text-sm text-muted-foreground">Program Manager</p>
            </div>
          </div>
          <p className="text-muted-foreground md:text-lg max-w-3xl mx-auto">
            We also have dozens of volunteers across Ireland – students, professionals, and community leaders – who lend
            their skills to our campaigns, events, and research. We believe in leading by example: our team’s
            multicultural makeup embodies the integration we want to see in society.
          </p>
        </div>
      </section>

      {/* Advisory Board */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container text-center space-y-8">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="space-y-2">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">Advisory Board</h2>
            <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl">
              Our advisory board provides guidance and credibility.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex flex-col items-center space-y-4">
              <Image
                src="/placeholder.svg?height=150&width=150"
                width={150}
                height={150}
                alt="Advisor 1"
                className="rounded-full object-cover w-36 h-36 border-2 border-foreground"
              />
              <h3 className="text-xl font-bebas-neue text-foreground">Dr. Anya Sharma</h3>
              <p className="text-sm text-muted-foreground">Human Rights Expert</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <Image
                src="/placeholder.svg?height=150&width=150"
                width={150}
                height={150}
                alt="Advisor 2"
                className="rounded-full object-cover w-36 h-36 border-2 border-foreground"
              />
              <h3 className="text-xl font-bebas-neue text-foreground">Liam Kelly</h3>
              <p className="text-sm text-muted-foreground">Former Member of Parliament (TD)</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <Image
                src="/placeholder.svg?height=150&width=150"
                width={150}
                height={150}
                alt="Advisor 3"
                className="rounded-full object-cover w-36 h-36 border-2 border-foreground"
              />
              <h3 className="text-xl font-bebas-neue text-foreground">Prof. Ciara Byrne</h3>
              <p className="text-sm text-muted-foreground">Public Health Expert (HSE)</p>
            </div>
          </div>
          <p className="text-muted-foreground md:text-lg max-w-3xl mx-auto">
            Composed of respected figures in human rights, public policy, health, and education – including migrant
            community leaders and Irish allies. The board meets regularly to ensure NEMI’s strategies are effective,
            accountable, and aligned with our mission.
          </p>
        </div>
      </section>

      {/* Legal Status & Governance */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">
              Legal Status & Governance
            </h2>
            <p className="text-muted-foreground md:text-lg">
              NEMI is a registered non-profit organization (NGO) in Ireland, operating with full transparency and
              accountability. We are structured as a charitable company limited by guarantee, with no political
              affiliation. Our governance framework includes a volunteer board of directors (distinct from the advisory
              board) that oversees compliance, finances, and strategic direction. We adhere to Ireland’s Charities
              Governance Code, ensuring ethical practices and prudent use of funds. As a not-for-profit initiative, we
              rely on grants, donations, and volunteer support – and we are committed to using these resources to
              maximize impact for the communities we serve.
            </p>
          </div>
          <Image
            src="/placeholder.svg?height=400&width=600"
            width={600}
            height={400}
            alt="Legal Status & Governance"
            className="mx-auto aspect-video overflow-hidden object-cover border-2 border-foreground"
          />
        </div>
      </section>

      {/* Our Values */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container text-center space-y-8">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="space-y-2">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">Our Values</h2>
            <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl">
              At NEMI, our work is guided by core values: Inclusivity, Empowerment, Collaboration, and Integrity.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col items-center space-y-2">
              <CheckCircle className="h-10 w-10 text-primary" />
              <h3 className="text-xl font-bebas-neue text-foreground">Inclusivity</h3>
              <p className="text-sm text-muted-foreground">
                Welcoming people of all cultures, faiths, and backgrounds.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <CheckCircle className="h-10 w-10 text-primary" />
              <h3 className="text-xl font-bebas-neue text-foreground">Empowerment</h3>
              <p className="text-sm text-muted-foreground">Equipping migrants with information and tools to succeed.</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <CheckCircle className="h-10 w-10 text-primary" />
              <h3 className="text-xl font-bebas-neue text-foreground">Collaboration</h3>
              <p className="text-sm text-muted-foreground">
                Working with communities, government agencies, and other NGOs.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <CheckCircle className="h-10 w-10 text-primary" />
              <h3 className="text-xl font-bebas-neue text-foreground">Integrity</h3>
              <p className="text-sm text-muted-foreground">
                Maintaining non-partisanship and honesty in everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
