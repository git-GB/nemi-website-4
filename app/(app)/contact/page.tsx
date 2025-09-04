import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import Link from "next/link"
import { getPayloadClient } from '@/lib/payload'
import { RichTextRenderer } from '@/components/RichTextRenderer'

export default async function ContactPage() {
  // Fetch dynamic content from Payload CMS
  let dynamicContent = null
  try {
    const payload = await getPayloadClient()
    const pages = await payload.find({
      collection: 'pages' as any,
      where: {
        pageType: { equals: 'contact' }
      },
      limit: 1,
    })
    
    if (pages.docs.length > 0) {
      dynamicContent = pages.docs[0] as any
    }
  } catch (error) {
    console.error('Error fetching Contact page content:', error)
  }
  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container text-center space-y-6">
          <h1 className="text-4xl font-bebas-neue tracking-tighter sm:text-5xl md:text-6xl text-foreground">
            {dynamicContent?.title || 'Get in Touch'}
          </h1>
          <p className="max-w-[900px] mx-auto text-lg text-muted-foreground md:text-xl">
            We would love to hear from you. Whether you have a question about our programs, want to get involved, or
            need support, feel free to reach out.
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

      {/* Contact Form */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
          {" "}
          {/* Removed px-4 md:px-6, container handles padding */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">Send Us a Message</h2>
            <p className="text-muted-foreground md:text-lg">
              Please use the secure contact form below to send us a message – our team will respond as soon as possible.
              Your information will be kept confidential and used only to assist you with your query.
            </p>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Your Name" required className="border-2 border-input" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@example.com"
                  required
                  className="border-2 border-input"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Subject of your message" required className="border-2 border-input" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Your message..."
                  rows={5}
                  required
                  className="border-2 border-input"
                />
              </div>
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-gray-800 transition-colors">
                Send Message
              </Button>
            </form>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bebas-neue tracking-tighter sm:text-4xl text-foreground">
              Direct Contact Information
            </h2>
            <div className="grid gap-4">
              <div className="flex items-center gap-3">
                <Mail className="h-6 w-6 text-primary" />
                <Link
                  href="mailto:info@n-emi.eu"
                  className="text-lg text-muted-foreground hover:underline underline-offset-4"
                >
                  info@n-emi.eu
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-6 w-6 text-primary" />
                <Link
                  href="tel:+35312345678"
                  className="text-lg text-muted-foreground hover:underline underline-offset-4"
                >
                  +353 (0)1 234 5678 (Mondays–Fridays, 9am–5pm)
                </Link>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                <p className="text-lg text-muted-foreground">NEMI, 12 Integration Lane, Dublin 2, Ireland</p>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <h3 className="text-2xl font-bebas-neue text-foreground">Follow Us on Social Media</h3>
              <div className="flex gap-4">
                <Link href="#" aria-label="Facebook" className="text-primary hover:text-gray-700 transition-colors">
                  <Facebook className="h-8 w-8" />
                </Link>
                <Link href="#" aria-label="Twitter" className="text-primary hover:text-gray-700 transition-colors">
                  <Twitter className="h-8 w-8" />
                </Link>
                <Link href="#" aria-label="Instagram" className="text-primary hover:text-gray-700 transition-colors">
                  <Instagram className="h-8 w-8" />
                </Link>
                <Link href="#" aria-label="LinkedIn" className="text-primary hover:text-gray-700 transition-colors">
                  <Linkedin className="h-8 w-8" />
                </Link>
              </div>
            </div>

            <p className="text-sm text-muted-foreground pt-8">
              <span className="font-semibold text-foreground">Privacy Note:</span> We value your privacy. Any personal
              data you provide via the contact form or other means is handled in compliance with GDPR and is used solely
              to respond to your requests. For more details, see our{" "}
              <Link href="#" className="underline underline-offset-2 text-primary">
                Privacy Policy
              </Link>{" "}
              linked in the footer.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
