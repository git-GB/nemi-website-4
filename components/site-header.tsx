"use client"

import { Menu } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { useNavigation } from "@/hooks/use-navigation"

export function SiteHeader() {
  const pathname = usePathname()
  const { navigation, loading } = useNavigation()

  // Fallback navigation items
  const fallbackNavItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/campaigns", label: "Campaigns" },
    { href: "/research-policy", label: "Research & Policy" },
    { href: "/media-press", label: "Media & Press" },
    { href: "/get-involved", label: "Get Involved" },
    { href: "/events", label: "Events" },
    { href: "/contact", label: "Contact" },
  ]

  // Convert Payload navigation to our format
  const navItems = navigation?.mainMenu?.map((item) => {
    let href = item.url || '/'
    
    // Handle different link types
    if (item.type === 'page' && item.page?.slug) {
      href = `/${item.page.slug}`
    } else if (item.type === 'external' && item.url) {
      href = item.url
    }
    
    return {
      href,
      label: item.label,
      openInNewTab: item.openInNewTab || false
    }
  }) || fallbackNavItems

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        {" "}
        {/* Added justify-between */}
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/images/nemi-logo.png" alt="NEMI Logo" width={120} height={40} className="h-auto w-auto" />
        </Link>
        <div className="hidden md:flex flex-1 justify-center">
          <nav className="flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target={item.openInNewTab ? "_blank" : "_self"}
                rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors hover:underline underline-offset-4",
                  pathname === item.href ? "underline" : "no-underline",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center md:hidden">
          {" "}
          {/* Moved SheetTrigger to align right on mobile */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0 bg-background/90 backdrop-blur-sm">
              <Link href="/" className="flex items-center space-x-2 p-4">
                {" "}
                {/* Added padding for logo in sheet */}
                <Image src="/images/nemi-logo.png" alt="NEMI Logo" width={120} height={40} className="h-auto w-auto" />
              </Link>
              <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
                <nav className="flex flex-col space-y-3">
                  {" "}
                  {/* Changed div to nav for semantics */}
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      target={item.openInNewTab ? "_blank" : "_self"}
                      rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                      className={cn(
                        "text-sm font-medium transition-colors hover:underline underline-offset-4",
                        pathname === item.href ? "underline" : "no-underline",
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
