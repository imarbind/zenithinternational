"use client"

import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Award, Shield, FlaskConical, Leaf, Factory, MapPin, Users, ArrowRight } from "lucide-react"

const ZIFAM_LOGO = "/images/zifam-20pinnacle-20logo.png"

const globalRegions = [
  { name: "South East Asia", countries: "Philippines, Vietnam, Cambodia, Myanmar, Laos" },
  { name: "South Asia", countries: "Nepal, Bangladesh, Sri Lanka, Pakistan" },
  { name: "Middle East", countries: "UAE, Saudi Arabia, Kuwait, Oman, Qatar, Bahrain" },
  { name: "Africa", countries: "Kenya, Tanzania, Uganda, Nigeria, Ghana, South Africa" },
  { name: "Central Asia", countries: "Kazakhstan, Uzbekistan, Turkmenistan" },
  { name: "Pacific", countries: "Papua New Guinea, Fiji, Solomon Islands" },
]

const certifications = [
  {
    icon: Shield,
    title: "TGA Licensed",
    description: "Australian Therapeutic Goods Administration licensed manufacturer",
  },
  { icon: Award, title: "GMP Certified", description: "Good Manufacturing Practice certified facilities" },
  { icon: FlaskConical, title: "ISO 9001:2015", description: "International quality management system certification" },
  { icon: Leaf, title: "Halal Certified", description: "Products certified Halal for Muslim consumers" },
]

const productCategories = [
  { name: "Vitamins & Minerals", count: "50+", description: "Essential nutrients for daily health" },
  { name: "Bone & Joint Health", count: "15+", description: "Calcium, Vitamin D, and specialty formulations" },
  { name: "Heart Health", count: "12+", description: "Omega-3, CoQ10, and cardiovascular support" },
  { name: "Women's Health", count: "10+", description: "Prenatal, postnatal, and hormonal balance" },
  { name: "Immunity Support", count: "8+", description: "Immune boosters and antioxidants" },
  { name: "Specialty Products", count: "20+", description: "Targeted health solutions" },
]

export default function ZifamPinnaclePage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Image
                  src={ZIFAM_LOGO || "/placeholder.svg"}
                  alt="Zifam Pinnacle"
                  width={200}
                  height={80}
                  className="h-16 w-auto"
                  unoptimized
                />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground leading-tight">
                Australia&apos;s Leading <br />
                <span className="text-primary">Nutraceutical Manufacturer</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Zifam Pinnacle is a premier Australian pharmaceutical and nutraceutical company with a global presence
                spanning over 30 countries. With state-of-the-art manufacturing facilities and a commitment to quality,
                Zifam Pinnacle delivers world-class health supplements trusted by millions worldwide.
              </p>
              <div className="flex flex-wrap gap-8 mb-8">
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">30+</p>
                  <p className="text-sm text-muted-foreground">Countries Served</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">100+</p>
                  <p className="text-sm text-muted-foreground">Product Range</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">20+</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
              </div>
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                <Link href="/products">
                  Explore Our Products
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-8 flex items-center justify-center">
                <Image
                  src="/australian-pharmaceutical-manufacturing-facility-m.jpg"
                  alt="Zifam Pinnacle Facility"
                  width={500}
                  height={500}
                  className="rounded-2xl object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Factory className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Australian Made</p>
                    <p className="text-xs text-muted-foreground">TGA Licensed Facilities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About CMPS Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary mb-4 block">Manufacturing Excellence</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Contract Manufacturing & <br />
                <span className="text-primary">Packaging Services (CMPS)</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                All Zifam Pinnacle products are manufactured by CMPS, a wholly-owned Australian pharmaceutical company
                established in 2000. CMPS operates TGA-licensed manufacturing facilities that meet the highest
                international standards for pharmaceutical and nutraceutical production.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                The facilities are equipped with cutting-edge technology for tablet pressing, encapsulation, liquid
                filling, and packaging. Every batch undergoes rigorous quality testing to ensure consistency, potency,
                and safety.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-sm">TGA Licensed</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-sm">GMP Certified</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-sm">ISO Certified</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/pharmaceutical-manufacturing-laboratory-clean-room.jpg"
                alt="CMPS Manufacturing Facility"
                width={600}
                height={500}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary mb-4 block">Quality Assurance</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Certifications & <span className="text-primary">Standards</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <Card key={cert.title} className="group hover:border-primary/30 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <cert.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{cert.title}</h3>
                  <p className="text-muted-foreground text-sm">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary mb-4 block">Product Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Comprehensive Health <span className="text-primary">Solutions</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Zifam Pinnacle offers a wide range of scientifically-formulated nutraceuticals designed to address diverse
              health needs across all age groups.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((category) => (
              <Card key={category.name} className="group hover:border-primary/30 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
                    <span className="text-2xl font-bold text-primary">{category.count}</span>
                  </div>
                  <p className="text-muted-foreground text-sm">{category.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Global Presence Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary mb-4 block">Worldwide Reach</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Global <span className="text-primary">Presence</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Zifam Pinnacle products are distributed across more than 30 countries through a network of trusted
              partners like Zenith International.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {globalRegions.map((region) => (
              <Card key={region.name} className="group hover:border-primary/30 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{region.name}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">{region.countries}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link href="/regions">Explore All Regions</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partnership with Zenith Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="container mx-auto px-6">
          <Card className="overflow-hidden border-primary/20">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-6">
                    <Users className="w-8 h-8 text-primary" />
                    <span className="text-sm font-medium text-primary">Our Partner in Nepal</span>
                  </div>
                  <h2 className="text-3xl font-bold mb-4 text-foreground">Zenith International</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Zenith International is our exclusive distributor in Nepal, ensuring that the people of Nepal have
                    access to premium Australian nutraceuticals. With their deep understanding of the local healthcare
                    landscape and commitment to quality, Zenith International is the perfect partner to represent Zifam
                    Pinnacle in Nepal.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                      <Link href="/about">About Zenith International</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/contact">Contact Us</Link>
                    </Button>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 md:p-12 flex items-center justify-center">
                  <div className="text-center">
                    <Image
                      src="/images/screen-shot-2025-12-27-at-12.png"
                      alt="Zenith International"
                      width={150}
                      height={150}
                      className="h-32 w-auto mx-auto mb-4"
                      unoptimized
                    />
                    <p className="text-lg font-semibold text-foreground">Zenith International</p>
                    <p className="text-sm text-muted-foreground">Exclusive Distributor for Nepal</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Experience the <span className="text-primary">Zifam Pinnacle</span> Difference
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Discover our complete range of premium Australian nutraceuticals, now available in Nepal through Zenith
              International. Experience the quality that millions trust worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
                <Link href="/products">
                  Browse Products
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Contact for Enquiries</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
