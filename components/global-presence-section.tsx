"use client"

import { Suspense, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { regions } from "@/lib/products-data"

const Canvas = dynamic(() => import("@react-three/fiber").then((mod) => mod.Canvas), { ssr: false })
const Sphere = dynamic(() => import("@react-three/drei").then((mod) => mod.Sphere), { ssr: false })
const Float = dynamic(() => import("@react-three/drei").then((mod) => mod.Float), { ssr: false })

import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

function Globe() {
  const meshRef = useRef<THREE.Mesh>(null)
  const pointsRef = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  const pointsCount = 2000
  const positions = new Float32Array(pointsCount * 3)
  for (let i = 0; i < pointsCount; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const radius = 2
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi)
  }

  return (
    <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group>
        <Sphere ref={meshRef} args={[2, 64, 64]}>
          <meshStandardMaterial color="#1e3a5f" wireframe transparent opacity={0.3} />
        </Sphere>

        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={pointsCount} array={positions} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial size={0.02} color="#3b82f6" transparent opacity={0.6} />
        </points>

        {[...Array(16)].map((_, i) => {
          const theta = (i / 16) * Math.PI * 2
          const phi = Math.PI * 0.3 + Math.random() * 0.4
          const radius = 2.05
          return (
            <mesh
              key={i}
              position={[
                radius * Math.sin(phi) * Math.cos(theta),
                radius * Math.cos(phi),
                radius * Math.sin(phi) * Math.sin(theta),
              ]}
            >
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.8} />
            </mesh>
          )
        })}
      </group>
    </Float>
  )
}

function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#3b82f6" />
      <Suspense fallback={null}>
        <Globe />
      </Suspense>
    </Canvas>
  )
}

export function GlobalPresenceSection() {
  const displayRegions = regions.slice(0, 8)

  return (
    <section id="global" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-sm font-medium text-primary mb-4 block">Global Reach</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground leading-tight">
              Serving Health <br />
              <span className="text-primary">Across Continents</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Zifam Pinnacle's commitment to global health extends across 30+ countries, bringing Australian-quality
              nutraceuticals to diverse populations. Our presence spans Asia, Middle East, Africa, and beyond.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {displayRegions.map((country, index) => (
                <div
                  key={country.name}
                  className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <Image
                    src={`https://flagcdn.com/w40/${country.flag.toLowerCase()}.png`}
                    alt={country.name}
                    width={32}
                    height={24}
                    className="rounded"
                  />
                  <div>
                    <p className="font-medium text-foreground text-sm">{country.name}</p>
                    <p className="text-xs text-muted-foreground">{country.region}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button asChild className="group">
              <Link href="/regions">
                View All Regions
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* 3D Globe */}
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
  )
}
