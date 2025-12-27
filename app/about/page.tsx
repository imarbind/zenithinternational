"use client"

import { useRef } from "react"
import Image from "next/image"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshTransmissionMaterial, Environment } from "@react-three/drei"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Award, Shield, Users, Globe, Building2, Target, Lightbulb } from "lucide-react"
import type * as THREE from "three"

function FloatingMolecule() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.1
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={groupRef} scale={1.5}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <MeshTransmissionMaterial color="#3b82f6" thickness={0.4} roughness={0.1} transmission={0.95} ior={1.5} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2
          const radius = 1.2
          return (
            <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(i * 0.3) * 0.3, Math.sin(angle) * radius]}>
              <sphereGeometry args={[0.2, 24, 24]} />
              <meshStandardMaterial color={i % 2 === 0 ? "#60a5fa" : "#3b82f6"} metalness={0.7} roughness={0.2} />
            </mesh>
          )
        })}
      </group>
    </Float>
  )
}

const milestones = [
  {
    year: "2010",
    title: "Company Founded",
    description: "Zenith International established as first Australian nutraceutical importer in Nepal",
  },
  {
    year: "2012",
    title: "Nationwide Distribution",
    description: "Expanded distribution network to cover all major cities in Nepal",
  },
  {
    year: "2015",
    title: "Product Range Expansion",
    description: "Increased product portfolio to over 20 premium health supplements",
  },
  {
    year: "2020",
    title: "Healthcare Partnership",
    description: "Established partnerships with major healthcare institutions across Nepal",
  },
  {
    year: "2024",
    title: "Digital Transformation",
    description: "Launched digital platforms for enhanced customer engagement",
  },
]

const values = [
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "All products manufactured under TGA standards with rigorous quality control",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Dedicated to improving health outcomes through premium nutrition",
  },
  {
    icon: Globe,
    title: "Global Standards",
    description: "Australian-made products meeting international pharmaceutical standards",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Continuously introducing new scientifically-backed formulations",
  },
]

const team = [
  {
    name: "Mr. Bichari Prasad Yadav",
    role: "Founder & Managing Director",
    image: "/placeholder.svg?height=300&width=300",
  },
  { name: "Dr. Sanjay Kumar", role: "Medical Director", image: "/placeholder.svg?height=300&width=300" },
  { name: "Mrs. Sunita Sharma", role: "Operations Director", image: "/placeholder.svg?height=300&width=300" },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-medium text-primary mb-4 block">About Zenith International</span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground leading-tight">
                Pioneering Health <br />
                <span className="text-primary">Excellence in Nepal</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Since 2010, Zenith International has been at the forefront of bringing world-class Australian
                nutraceuticals to Nepal. As the sole importer of Zifam Pinnacle products, we are committed to improving
                health outcomes through premium, scientifically-formulated supplements.
              </p>
              <div className="flex flex-wrap gap-8">
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">14+</p>
                  <p className="text-sm text-muted-foreground">Years of Excellence</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">20+</p>
                  <p className="text-sm text-muted-foreground">Premium Products</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">100+</p>
                  <p className="text-sm text-muted-foreground">Distribution Partners</p>
                </div>
              </div>
            </div>
            <div className="h-[400px] lg:h-[500px]">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={1} />
                <pointLight position={[-5, -5, -5]} intensity={0.3} color="#3b82f6" />
                <FloatingMolecule />
                <Environment preset="city" />
              </Canvas>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-sm font-medium text-primary mb-4 block">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              The Journey of <span className="text-primary">Zenith International</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Founded by visionary entrepreneur Mr. Bichari Prasad Yadav, Zenith International emerged from a deep
              understanding of Nepal's healthcare needs and a passion for bringing the best of Australian nutraceuticals
              to the Nepalese people.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Zenith International Facility"
                width={600}
                height={500}
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Our journey began when we recognized a significant gap in the Nepalese healthcare market - the absence
                of high-quality, internationally manufactured nutraceuticals. With a vision to bridge this gap, we
                established an exclusive partnership with Zifam Pinnacle, Australia's leading nutraceutical
                manufacturer.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our products are manufactured by Contract Manufacturing and Packaging Services (CMPS), a wholly-owned
                Australian pharmaceutical company established in 2000. CMPS operates under strict TGA (Therapeutic Goods
                Administration) standards, ensuring every product meets the highest quality benchmarks.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-sm">TGA Certified</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-sm">Australian Made</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-sm">ISO Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary mb-4 block">Our Milestones</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              A Journey of <span className="text-primary">Growth</span>
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <Card className="inline-block">
                      <CardContent className="p-6">
                        <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                        <h3 className="text-lg font-semibold text-foreground mt-2">{milestone.title}</h3>
                        <p className="text-muted-foreground text-sm mt-1">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="hidden md:flex w-12 h-12 rounded-full bg-primary items-center justify-center flex-shrink-0 z-10">
                    <span className="text-primary-foreground font-bold text-sm">{index + 1}</span>
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary mb-4 block">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              What <span className="text-primary">Drives Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={value.title} className="group hover:border-primary/30 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary mb-4 block">Our Partners</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Trusted <span className="text-primary">Partnerships</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Building2 className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">Zifam Pinnacle</h3>
                    <p className="text-sm text-muted-foreground">Australia</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Zifam Pinnacle is a leading Australian nutraceutical company with a global presence spanning over 30
                  countries. Their commitment to quality and innovation makes them the ideal partner for our mission in
                  Nepal.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">CMPS Australia</h3>
                    <p className="text-sm text-muted-foreground">Manufacturing Partner</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  Contract Manufacturing and Packaging Services (CMPS) is a wholly-owned Australian pharmaceutical
                  company established in 2000, operating under strict TGA standards to ensure the highest quality
                  products.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary mb-4 block">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Our <span className="text-primary">Team</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => (
              <Card key={member.name} className="group overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                    <p className="text-sm text-primary">{member.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Vision Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-8">
                <Target className="w-12 h-12 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="leading-relaxed opacity-90">
                  To improve the health and well-being of the Nepalese population by providing access to world-class
                  Australian nutraceuticals, backed by scientific research and manufactured under the highest quality
                  standards.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary">
              <CardContent className="p-8">
                <Lightbulb className="w-12 h-12 mb-6 text-primary" />
                <h3 className="text-2xl font-bold mb-4 text-foreground">Our Vision</h3>
                <p className="leading-relaxed text-muted-foreground">
                  To become the most trusted name in nutraceutical distribution in Nepal, recognized for our commitment
                  to quality, customer satisfaction, and contribution to the nation's healthcare ecosystem.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
