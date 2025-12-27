"use client"

import { Suspense, useRef, useMemo } from "react"
import Image from "next/image"
import dynamic from "next/dynamic"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Globe } from "lucide-react"
import { regions } from "@/lib/products-data"

const Canvas = dynamic(() => import("@react-three/fiber").then((mod) => mod.Canvas), { ssr: false })
const Sphere = dynamic(() => import("@react-three/drei").then((mod) => mod.Sphere), { ssr: false })
const Float = dynamic(() => import("@react-three/drei").then((mod) => mod.Float), { ssr: false })
const Environment = dynamic(() => import("@react-three/drei").then((mod) => mod.Environment), { ssr: false })

import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

function AnimatedGlobe() {
  const meshRef = useRef<THREE.Mesh>(null)
  const pointsRef = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.08
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.08
    }
  })

  const positions = useMemo(() => {
    const pointsCount = 3000
    const pos = new Float32Array(pointsCount * 3)
    for (let i = 0; i < pointsCount; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const radius = 2.5
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = radius * Math.cos(phi)
    }
    return pos
  }, [])

  const markerPositions = useMemo(() => {
    return regions.map((_, i) => {
      const theta = (i / regions.length) * Math.PI * 2
      const phi = Math.PI * 0.3 + (i % 3) * 0.2
      const radius = 2.55
      return [
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta),
      ] as [number, number, number]
    })
  }, [])

  return (
    <Float speed={0.3} rotationIntensity={0.05} floatIntensity={0.2}>
      <group>
        <Sphere ref={meshRef} args={[2.5, 64, 64]}>
          <meshStandardMaterial color="#1e3a5f" wireframe transparent opacity={0.2} />
        </Sphere>

        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={3000} array={positions} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial size={0.015} color="#3b82f6" transparent opacity={0.7} />
        </points>

        {markerPositions.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#3b82f6" />
      <Suspense fallback={null}>
        <AnimatedGlobe />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  )
}

const regionGroups = [
  {
    title: "Headquarters",
    regions: regions.filter((r) => r.region === "Headquarters"),
  },
  {
    title: "South Asia",
    regions: regions.filter((r) => r.region === "South Asia"),
  },
  {
    title: "Southeast Asia",
    regions: regions.filter((r) => r.region === "Southeast Asia"),
  },
  {
    title: "East Asia",
    regions: regions.filter((r) => r.region === "East Asia"),
  },
  {
    title: "Other Regions",
    regions: regions.filter((r) => !["Headquarters", "South Asia", "Southeast Asia", "East Asia"].includes(r.region)),
  },
]

export default function RegionsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-medium text-primary mb-4 block">Global Presence</span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground leading-tight">
                Serving Health <br />
                <span className="text-primary">Across the Globe</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Zifam Pinnacle's commitment to global health extends across 30+ countries worldwide. From Australia to
                Asia, Middle East to Africa, we're bringing premium Australian nutraceuticals to diverse populations
                around the world.
              </p>
              <div className="flex flex-wrap gap-8">
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">30+</p>
                  <p className="text-sm text-muted-foreground">Countries Served</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">6</p>
                  <p className="text-sm text-muted-foreground">Continents Reached</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">250+</p>
                  <p className="text-sm text-muted-foreground">Products Globally</p>
                </div>
              </div>
            </div>
            <div className="h-[400px] lg:h-[500px]">
              <Suspense
                fallback={<div className="w-full h-full bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl" />}
              >
                <Scene3D />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Regions Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          {regionGroups.map(
            (group) =>
              group.regions.length > 0 && (
                <div key={group.title} className="mb-16 last:mb-0">
                  <h2 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
                    <Globe className="w-6 h-6 text-primary" />
                    {group.title}
                  </h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {group.regions.map((region) => (
                      <Card
                        key={region.name}
                        className="group overflow-hidden border-border hover:border-primary/30 transition-all duration-300"
                      >
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4 mb-4">
                            <Image
                              src={`https://flagcdn.com/w80/${region.flag.toLowerCase()}.png`}
                              alt={region.name}
                              width={48}
                              height={36}
                              className="rounded shadow-sm"
                            />
                            <div>
                              <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                                {region.name}
                              </h3>
                              <p className="text-xs text-muted-foreground">{region.region}</p>
                            </div>
                          </div>
                          {region.url !== "#" && (
                            <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                              <a href={region.url} target="_blank" rel="noopener noreferrer">
                                Visit Website
                                <ExternalLink className="w-4 h-4 ml-2" />
                              </a>
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ),
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground overflow-hidden">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Interested in Distributing Our Products?</h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                We're always looking for reliable distribution partners across the globe. Join our network and bring
                premium Australian nutraceuticals to your market.
              </p>
              <Button asChild size="lg" variant="secondary">
                <a href="/contact">Contact Us for Partnership</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  )
}
