import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Download, ExternalLink } from "lucide-react"
import Image from "next/image"
import { getPayloadClient } from '@/lib/payload'
import { RichTextRenderer } from '@/components/RichTextRenderer'

export default async function ResearchPolicyPage() {
  // Fetch dynamic content from Payload CMS
  let dynamicContent = null
  try {
    const payload = await getPayloadClient()
    const pages = await payload.find({
      collection: 'pages' as any,
      where: {
        pageType: { equals: 'research-policy' }
      },
      limit: 1,
    })
    
    if (pages.docs.length > 0) {
      dynamicContent = pages.docs[0] as any
    }
  } catch (error) {
    console.error('Error fetching Research & Policy page content:', error)
  }
  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container text-center space-y-6">
          <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
            {dynamicContent?.title || 'Research & Policy'}
          </h1>
          <p className="max-w-[900px] mx-auto text-lg text-muted-foreground md:text-xl">
            NEMI is committed to evidence-based advocacy, positioning ourselves as a thought leader and credible voice
            on migrant issues.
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

      {/* Research & Reports */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">
              Research & Reports
            </h2>
            <p className="text-muted-foreground md:text-lg">
              We conduct original research to shed light on the experiences of non-EU migrants and to inform policy
              solutions. Our reports are grounded in community surveys, academic partnerships, and firsthand stories.
              For example, “Breaking Barriers: Non-EU Migrants and Healthcare Access in Ireland (2024)” was a NEMI study
              highlighting gaps in the health system for migrants (e.g. language barriers and cultural competency
              issues) and proposing fixes.
            </p>
            <p className="text-muted-foreground md:text-lg">
              We also publish policy briefs on specific topics – concise papers that offer recommendations for
              government and agencies. Recent briefs include improving the work permit system, enhancing integration in
              schools, and mental health support for migrant communities. All our publications are available for
              download, and we encourage decision-makers and researchers alike to use our findings to drive change.
            </p>
            <div className="pt-4 space-y-2">
              <h3 className="text-xl font-bebas-neue text-foreground">Featured Reports:</h3>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:underline underline-offset-4 flex items-center gap-2 text-primary">
                    Breaking Barriers: Non-EU Migrants and Healthcare Access in Ireland (2024){" "}
                    <Download className="h-4 w-4" />
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:underline underline-offset-4 flex items-center gap-2 text-primary">
                    Policy Brief: Improving the Work Permit System <Download className="h-4 w-4" />
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:underline underline-offset-4 flex items-center gap-2 text-primary">
                    Policy Brief: Enhancing Integration in Schools <Download className="h-4 w-4" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <Image
            src="/placeholder.svg?height=600&width=800"
            width={800}
            height={600}
            alt="Research & Reports"
            className="mx-auto aspect-video overflow-hidden object-cover border-2 border-foreground"
          />
        </div>
      </section>

      {/* Policy Submissions & Advocacy */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <Image
            src="/placeholder.svg?height=600&width=800"
            width={800}
            height={600}
            alt="Policy Submissions & Advocacy"
            className="mx-auto aspect-video overflow-hidden object-cover lg:order-last border-2 border-foreground"
          />
          <div className="space-y-4">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">
              Policy Submissions & Advocacy
            </h2>
            <p className="text-muted-foreground md:text-lg">
              NEMI actively engages in public consultations and legislative processes to ensure migrant perspectives are
              included. We have made formal submissions to bodies such as:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
              <li>
                <span className="font-semibold text-foreground">Health Service Executive (HSE):</span> Submission on
                Culturally Inclusive Healthcare (2025) – Offering recommendations to the HSE on providing translation
                services and cultural awareness training for staff, many of which were acknowledged in the HSE’s
                National Service Plan.
              </li>
              <li>
                <span className="font-semibold text-foreground">Department of Health:</span> Consultation on the
                National Mental Health Policy (2024) – Highlighting the needs of migrant patients, which led to
                follow-up discussions with department officials.
              </li>
              <li>
                <span className="font-semibold text-foreground">Oireachtas (Irish Parliament):</span> Parliamentary
                Committee Submission on Immigration Reform (2023) – Presenting evidence on issues like visa delays,
                family reunification, and pathways to residency. Our briefing was cited during Dáil Éireann debates,
                underscoring NEMI’s role as a key stakeholder.
              </li>
            </ul>
            <p className="text-muted-foreground md:text-lg">
              In addition, we frequently publish open letters and expert opinions in the media on pressing policy issues
              (for instance, calling for humanitarian visa extensions during global crises). By sharing our research and
              insights, NEMI builds credibility and influences policy in a constructive, non-partisan manner.
            </p>
            <Button asChild className="mt-4 bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
              <Link href="#">
                View All Submissions <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
