import Link from "next/link"
import Image from "next/image"

export function SiteFooter() {
  return (
    <footer className="border-t py-6 md:py-0 bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-2">
          {" "}
          {/* Removed px-8, container handles padding */}
          <Link href="/" className="flex items-center space-x-2">
            {" "}
            {/* Wrapped logo in Link */}
            <Image src="/images/nemi-logo.png" alt="NEMI Logo" width={120} height={40} className="h-auto w-auto" />
          </Link>
          <p className="text-center text-sm leading-loose md:text-left text-muted-foreground">
            &copy; {new Date().getFullYear()} NEMI. All rights reserved.
          </p>
        </div>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4 text-muted-foreground">
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  )
}
