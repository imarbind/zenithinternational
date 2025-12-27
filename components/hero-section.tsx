"use client"

import { Suspense, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Shield, Award } from "lucide-react"

const Canvas = dynamic(() => import("@react-three/fiber").then((mod) => mod.Canvas), { ssr: false })
const Environment = dynamic(() => import("@react-three/drei").then((mod) => mod.Environment), { ssr: false })
const Float = dynamic(() => import("@react-three/drei").then((mod) => mod.Float), { ssr: false })
const MeshDistortMaterial = dynamic(() => import("@react-three/drei").then((mod) => mod.MeshDistortMaterial), {
  ssr: false,
})

import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

const BLUE_PRIMARY = "#3B82F6"
const BLUE_LIGHT = "#60A5FA"
const PURPLE_ACCENT = "#8B5CF6"

const ZENITH_LOGO = "/images/screen-shot-2025-12-27-at-12.png"
const ZIFAM_LOGO = "/images/zifam-20pinnacle-20logo.png"

function AnimatedCapsule() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={meshRef}>
        <mesh position={[0, 0, 0]}>
          <capsuleGeometry args={[0.8, 2, 32, 64]} />
          <MeshDistortMaterial color={BLUE_PRIMARY} distort={0.1} speed={2} roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.82, 0.05, 16, 100]} />
          <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.1} />
        </mesh>
        {[...Array(8)].map((_, i) => (
          <mesh key={i} position={[Math.sin(i * 0.8) * 2, Math.cos(i * 0.8) * 1.5, Math.sin(i * 0.4) * 1]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color={PURPLE_ACCENT} emissive={PURPLE_ACCENT} emissiveIntensity={0.5} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <group ref={groupRef} position={[3, 0, -2]} scale={0.5}>
      {[...Array(20)].map((_, i) => (
        <group key={i}>
          <mesh position={[Math.sin(i * 0.6) * 1.5, i * 0.3 - 3, Math.cos(i * 0.6) * 1.5]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color={BLUE_LIGHT} metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[-Math.sin(i * 0.6) * 1.5, i * 0.3 - 3, -Math.cos(i * 0.6) * 1.5]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color={PURPLE_ACCENT} metalness={0.6} roughness={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color={BLUE_PRIMARY} />
      <Suspense fallback={null}>
        <AnimatedCapsule />
        <DNAHelix />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  )
}

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10" />}>
          <Scene3D />
        </Suspense>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10" />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl pt-24">
          {/* Proudly Promoting - Main Focus */}
          <div className="w-full py-6 px-8 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20">
            <span className="text-lg font-semibold text-primary mb-3 block tracking-wide">Proudly Promoting</span>
            <div className="flex items-center gap-4">
              <Image
                src={ZIFAM_LOGO || "/placeholder.svg"}
                alt="Zifam Pinnacle"
                width={180}
                height={70}
                className="h-14 w-auto"
                unoptimized
              />
              <div className="h-10 w-px bg-border" />
              <span className="text-sm text-muted-foreground max-w-xs">
                Australia&apos;s leading nutraceutical manufacturer with global presence in 30+ countries
              </span>
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-foreground">
          <span className="block">Premium Australian</span>
          <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Nutraceuticals
          </span>
          <span className="block text-2xl md:text-3xl font-medium text-muted-foreground mt-2">for Nepal</span>
        </h1>

        <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
          Your trusted gateway to premium Australian nutraceuticals. As the exclusive distributor of Zifam Pinnacle
          products in Nepal, we bring you TGA-approved, scientifically formulated health supplements manufactured under
          the strictest international quality standards.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 group">
            <Link href="/products">
              Explore Products
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-border hover:bg-secondary bg-transparent">
            <Link href="/about/zifam-pinnacle">About Zifam Pinnacle</Link>
          </Button>
        </div>

        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">TGA Approved</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Natural Ingredients</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Australian Made</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
