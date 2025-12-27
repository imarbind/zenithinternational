import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

const ZENITH_LOGO = "/images/screen-shot-2025-12-27-at-12.png"
const ZIFAM_LOGO = "/images/zifam-20pinnacle-20logo.png"

const footerLinks = {
  products: [
    { label: "Vitamins", href: "/products?category=Vitamins" },
    { label: "Bone Health", href: "/products?category=Bone Health" },
    { label: "Heart Health", href: "/products?category=Heart Health" },
    { label: "Women's Health", href: "/products?category=Women's Health" },
    { label: "Immunity", href: "/products?category=Immunity" },
  ],
  company: [
    { label: "About Zenith", href: "/about" },
    { label: "Our Story", href: "/about#story" },
    { label: "Global Presence", href: "/regions" },
    { label: "Our Partner", href: "/about#partners" },
  ],
  support: [
    { label: "Contact", href: "/contact" },
    { label: "All Products", href: "/products" },
    { label: "Distributors", href: "/contact" },
    { label: "Healthcare Professionals", href: "/contact" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-6 mb-6">
              <div className="flex items-center gap-4">
                <Image
                  src={ZENITH_LOGO || "/placeholder.svg"}
                  alt="Zenith International"
                  width={64}
                  height={64}
                  className="h-16 w-auto brightness-0 invert"
                  unoptimized
                />
                <div>
                  <h3 className="text-xl font-bold text-background">Zenith International</h3>
                  <p className="text-sm text-background/70">Premium Health Solutions</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-background/20">
                <span className="text-sm text-background/70">Proudly Promoting</span>
                <Image
                  src={ZIFAM_LOGO || "/placeholder.svg"}
                  alt="Zifam Pinnacle"
                  width={120}
                  height={45}
                  className="h-10 w-auto"
                  unoptimized
                />
              </div>
            </div>
            <p className="text-background/70 mb-6 max-w-sm">
              Nepal&apos;s first and exclusive promoter of Zifam Pinnacle Australian nutraceuticals. Delivering premium
              health solutions since 2010.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4 text-background">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-background">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-background">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} Zenith International. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-background/60">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
