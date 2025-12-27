"use client"

import { Suspense, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import dynamic from "next/dynamic"
import { CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const Canvas = dynamic(() => import("@react-three/fiber").then((mod) => mod.Canvas), { ssr: false })
const Float = dynamic(() => import("@react-three/drei").then((mod) => mod.Float), { ssr: false })
const MeshTransmissionMaterial = dynamic(
  () => import("@react-three/drei").then((mod) => mod.MeshTransmissionMaterial),
  {
    ssr: false,
  },
)

import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

const ZENITH_LOGO = "/images/screen-shot-2025-12-27-at-12.png"
const ZIFAM_LOGO = "/images/zifam-20pinnacle-20logo.png"

function MoleculeModel() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef} scale={1.2}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <MeshTransmissionMaterial color="#3b82f6" thickness={0.5} roughness={0.1} transmission={0.9} ior={1.5} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2
          const radius = 1.5
          return (
            <group key={i}>
              <mesh position={[Math.cos(angle) * radius, Math.sin(i * 0.5) * 0.5, Math.sin(angle) * radius]}>
                <sphereGeometry args={[0.25, 24, 24]} />
                <meshStandardMaterial color={i % 2 === 0 ? "#60a5fa" : "#3b82f6"} metalness={0.7} roughness={0.2} />
              </mesh>
              <mesh>
                <cylinderGeometry args={[0.02, 0.02, radius * 0.9, 8]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.5} />
              </mesh>
            </group>
          )
        })}
      </group>
    </Float>
  )
}

function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} intensity={0.3} color="#3b82f6" />
      <Suspense fallback={null}>
        <MoleculeModel />
      </Suspense>
    </Canvas>
  )
}

const highlights = [
  "Nepal's first and sole promoter of Zifam Pinnacle Australian products",
  "Established in 2010 by Mr. Bichari Prasad Yadav",
  "Exclusive distribution partnership with Zifam Pinnacle, Australia",
  "Products manufactured by CMPS under TGA standards",
  "Nationwide distribution network across Nepal",
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* 3D Model */}
          <div className="h-[400px] lg:h-[500px] order-2 lg:order-1">
            <Suspense
              fallback={<div className="w-full h-full bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl" />}
            >
              <Scene3D />
            </Suspense>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-4 mb-6 p-4 bg-background rounded-xl border border-border">
              <Image
                src={ZENITH_LOGO || "/placeholder.svg"}
                alt="Zenith International"
                width={50}
                height={50}
                className="h-12 w-auto"
                unoptimized
              />
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">Exclusive Promoter of</span>
                <Image
                  src={ZIFAM_LOGO || "/placeholder.svg"}
                  alt="Zifam Pinnacle"
                  width={100}
                  height={36}
                  className="h-8 w-auto"
                  unoptimized
                />
              </div>
            </div>

            <span className="text-sm font-medium text-primary mb-4 block">About Zenith International</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground leading-tight">
              Promoting Australian <br />
              <span className="text-primary">Nutraceutical Excellence</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Zenith International is the proud promoter and exclusive distributor of Zifam Pinnacle products in Nepal.
              Since 2010, we have been bringing world-class Australian nutraceuticals to the Nepalese market, pioneering
              the introduction of TGA-approved health supplements to Nepal under the visionary leadership of our
              founder.
            </p>

            <div className="space-y-4 mb-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>

            <Button asChild className="group">
              <Link href="/about">
                Learn More About Zenith
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
