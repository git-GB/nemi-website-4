import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink } from "lucide-react"
import { getPayloadClient } from "@/lib/payload"
import Image from "next/image"

export default async function CampaignsPage() {
  // Fetch campaigns data from Payload CMS
  const payload = await getPayloadClient()
  
  let activeCampaigns, pastCampaigns
  
  try {
    // Fetch active campaigns
    const activeResult = await payload.find({
      collection: 'campaigns',
      where: {
        status: { equals: 'active' }
      },
      sort: '-createdAt',
      limit: 10
    })
    activeCampaigns = activeResult.docs
    
    // Fetch past campaigns
    const pastResult = await payload.find({
      collection: 'campaigns',
      where: {
        status: { equals: 'past' }
      },
      sort: '-createdAt',
      limit: 6
    })
    pastCampaigns = pastResult.docs
  } catch (error) {
    console.error('Error fetching campaigns:', error)
    // Fallback to empty arrays if Payload is not available
    activeCampaigns = []
    pastCampaigns = []
  }
  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container text-center space-y-6">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
            Our Campaigns
          </h1>
          <p className="max-w-[900px] mx-auto text-lg text-muted-foreground md:text-xl">
            NEMI leads and supports advocacy campaigns to improve policies and conditions for non-EU migrants.
          </p>
        </div>
      </section>

      {/* Active Campaigns */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container space-y-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Active Campaigns
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Learn about our active campaigns and how you can get involved.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 lg:grid-cols-2">
            {activeCampaigns.length > 0 ? (
              activeCampaigns.map((campaign: any) => (
                <div key={campaign.id} className="grid gap-1 border-2 border-foreground p-6 hover:shadow-lg transition-shadow">
                  {campaign.featuredImage && (
                    <Image
                      src={campaign.featuredImage.url}
                      width={500}
                      height={300}
                      alt={campaign.title}
                      className="object-cover w-full h-48 mb-4 rounded"
                    />
                  )}
                  <h3 className="text-2xl font-bebas-neue text-foreground">
                    {campaign.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {campaign.content || campaign.description}
                  </p>
                  <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
                    {campaign.petitionUrl && (
                      <Button asChild className="bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
                        <Link href={campaign.petitionUrl}>
                          Sign our Petition <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                    {campaign.infoPackUrl && (
                      <Button
                        asChild
                        variant="outline"
                        className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
                      >
                        <Link href={campaign.infoPackUrl}>
                          Download Info Pack <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                    {campaign.policyBriefUrl && (
                      <Button
                        asChild
                        variant="outline"
                        className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
                      >
                        <Link href={campaign.policyBriefUrl}>
                          Read Policy Brief <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                    <Button
                      asChild
                      variant="outline"
                      className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
                    >
                      <Link href={`/campaigns/${campaign.slug}`}>Learn More</Link>
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              // Fallback content if no campaigns are available
              <>
                <div className="grid gap-1 border-2 border-foreground p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-2xl font-bebas-neue text-foreground">
                    Stamp 1G Reform – Fair Opportunities for Graduates
                  </h3>
                  <p className="text-muted-foreground">
                    Non-EU students who graduate in Ireland can stay for up to 24 months on a Stamp 1G visa to seek
                    employment. However, many face ignorance or bias from employers who insist on a Stamp 4 or EU passport.
                    This campaign fights for fair opportunities for these graduates. We're urging the government and
                    employers to formally recognize Stamp 1G holders' right to work, and to create a smoother path from
                    Stamp 1G to long-term status. We share stories of talented graduates denied jobs due to their visa
                    stamp, to highlight the brain waste Ireland incurs when these skills are overlooked.
                  </p>
                  <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
                    <Button asChild className="bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
                      <Link href="#">
                        Sign our Petition <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
                    >
                      <Link href="#">
                        Download Info Pack <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
                <div className="grid gap-1 border-2 border-foreground p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-2xl font-bebas-neue text-foreground">
                    €10M Integration Fund – Investing in Inclusion
                  </h3>
                  <p className="text-muted-foreground">
                    In 2019, the government launched a €10 million Integration Fund to support migrant integration and
                    gender equality projects. NEMI is monitoring and advocating around this fund to make sure it delivers
                    real results. We campaign for: transparent grant criteria, diverse representation in deciding where
                    funds go, and continued (or increased) funding in future budgets. We also assist grassroots migrant
                    groups in applying for these grants so that local projects get a fair share.
                  </p>
                  <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
                    <Button asChild className="bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
                      <Link href="#">
                        Message your TD <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="border-primary text-primary hover:bg-muted bg-transparent transition-colors"
                    >
                      <Link href="#">
                        Read Policy Brief <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Past Campaigns */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container space-y-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl md:text-5xl text-foreground">
                Past Campaigns
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our past advocacy efforts demonstrate our track record and impact.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 lg:grid-cols-3">
            {pastCampaigns.length > 0 ? (
              pastCampaigns.map((campaign: any) => (
                <div key={campaign.id} className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">{campaign.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {campaign.description}
                  </p>
                  <Link
                    href={`/campaigns/${campaign.slug}`}
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Learn More <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              ))
            ) : (
              // Fallback content if no past campaigns are available
              <>
                <div className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">Work Rights for Spouses (2019)</h3>
                  <p className="text-muted-foreground text-sm">
                    NEMI joined forces with other migrant rights groups to advocate that spouses of skilled non-EU workers
                    be allowed to work. This successful campaign contributed to a major policy change: since 2019, spouses
                    and partners of Critical Skills Employment Permit holders can work in Ireland on Stamp 1G without
                    needing a separate permit. This victory empowered hundreds of families to integrate and support
                    themselves.
                  </p>
                  <Link
                    href="#"
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Learn More <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">Migrant Integration Strategy Input (2021)</h3>
                  <p className="text-muted-foreground text-sm">
                    When Ireland reviewed its national Migrant Integration Strategy, NEMI mobilized non-EU communities to
                    have their say. We held focus groups and submitted a comprehensive report to the Department of Justice
                    and Equality. Our recommendations (e.g. expanding language supports and recognition of foreign
                    qualifications) were reflected in the updated strategy, ensuring non-European voices were heard in
                    national policy.
                  </p>
                  <Link
                    href="#"
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Learn More <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="grid gap-1 border-2 border-border p-4 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bebas-neue text-foreground">Pathways to Citizenship (2020)</h3>
                  <p className="text-muted-foreground text-sm">
                    This advocacy effort highlighted the long and expensive road to Irish citizenship for many non-EU
                    residents. Through testimonies and research, we pushed for reforms like reduced fees and faster
                    processing for long-term residents. While policy change is ongoing, our campaign raised parliamentary
                    questions and built public awareness about the need for a more inclusive citizenship process.
                  </p>
                  <Link
                    href="#"
                    className="text-sm text-primary hover:underline underline-offset-4 flex items-center gap-1 pt-2"
                  >
                    Learn More <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
