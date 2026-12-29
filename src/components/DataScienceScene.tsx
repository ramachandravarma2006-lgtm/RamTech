import { useMemo, useRef, useState, useEffect, Component } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function RotatingDataCube({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  const edgeGeom = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2.15, 2.15, 2.15)), [])
  const innerEdgeGeom = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.35, 1.35, 1.35)), [])

  const nodePositions = useMemo(() => {
    const coords: [number, number, number][] = []
    const s = 1.075
    for (const x of [-s, s]) {
      for (const y of [-s, s]) {
        for (const z of [-s, s]) {
          coords.push([x, y, z])
        }
      }
    }
    return coords
  }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    if (!groupRef.current) return

    const targetX = state.pointer.y * 0.35
    const targetY = state.pointer.x * 0.45

    if (!reducedMotion) {
      groupRef.current.rotation.y += dt * 0.28
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0.35 + targetX, dt * 2.2)
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetY * 0.25, dt * 2.2)

      if (coreRef.current) {
        coreRef.current.rotation.x -= dt * 0.45
        coreRef.current.rotation.y -= dt * 0.38
      }
      if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.34
      if (ring2Ref.current) ring2Ref.current.rotation.x -= dt * 0.28
      if (ring3Ref.current) ring3Ref.current.rotation.y += dt * 0.22
    }
  })

  return (
    <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef} scale={0.95}>
        {/* Outer translucent glass cube */}
        <mesh>
          <boxGeometry args={[2.15, 2.15, 2.15]} />
          <meshPhysicalMaterial
            color="#0d0d1a"
            transparent
            opacity={0.32}
            roughness={0.14}
            metalness={0.55}
            transmission={0.25}
            clearcoat={1}
          />
        </mesh>

        {/* Crisp neon outer edges */}
        <lineSegments geometry={edgeGeom}>
          <lineBasicMaterial color="#00d4ff" transparent opacity={0.9} />
        </lineSegments>

        {/* Inner wireframe cube */}
        <mesh ref={coreRef}>
          <boxGeometry args={[1.35, 1.35, 1.35]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={0.55}
            transparent
            opacity={0.22}
            roughness={0.2}
            metalness={0.8}
          />
          <lineSegments geometry={innerEdgeGeom}>
            <lineBasicMaterial color="#ff2e63" transparent opacity={0.95} />
          </lineSegments>
        </mesh>

        {/* Glowing central AI core */}
        <mesh>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#00d4ff"
            emissiveIntensity={1.6}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>

        {/* 8 glowing vertex data nodes */}
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={idx % 3 === 0 ? '#ff2e63' : idx % 3 === 1 ? '#00d4ff' : '#a855f7'}
              emissiveIntensity={2.0}
            />
          </mesh>
        ))}

        {/* Orbiting glowing neon rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[2.35, 0.024, 16, 128]} />
          <meshStandardMaterial
            color="#ff2e63"
            emissive="#ff2e63"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[Math.PI / 1.9, -0.7, 0.4]}>
          <torusGeometry args={[2.7, 0.02, 16, 128]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#00d4ff"
            emissiveIntensity={1.7}
            toneMapped={false}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[0.4, Math.PI / 3.2, 0.9]}>
          <torusGeometry args={[3.05, 0.016, 16, 128]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  )
}

function DataNodeCloud({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, colors } = useMemo(() => {
    const count = 160
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#ff2e63'),
      new THREE.Color('#00d4ff'),
      new THREE.Color('#a855f7'),
    ]

    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 3.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72
      pos[i * 3 + 2] = r * Math.cos(phi)

      const c = palette[i % palette.length]
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [])

  useFrame((_, delta) => {
    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y += Math.min(delta, 0.05) * 0.06
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

function CubeFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-52 w-52 animate-pulse-glow rounded-3xl border border-cyan-400/50 bg-gradient-to-br from-[#ff2e63]/20 via-[#a855f7]/20 to-[#00d4ff]/20 shadow-[0_0_60px_rgba(0,212,255,0.2)]">
        <div className="absolute inset-4 rounded-2xl border border-[#ff2e63]/60" />
        <div className="absolute inset-10 rotate-45 rounded-xl border border-[#a855f7]/70" />
      </div>
    </div>
  )
}

export function DataScienceScene() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="relative h-full w-full">
      <SceneErrorBoundary fallback={<CubeFallback />}>
        <Canvas
          camera={{ position: [0, 0.25, 7.6], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[5, 4, 5]} intensity={2.4} color="#00d4ff" />
          <pointLight position={[-5, -3, 4]} intensity={2.2} color="#ff2e63" />
          <pointLight position={[0, 5, -4]} intensity={1.8} color="#a855f7" />

          <RotatingDataCube reducedMotion={reducedMotion} />
          <DataNodeCloud reducedMotion={reducedMotion} />
          {!reducedMotion && (
            <Sparkles count={45} scale={7.5} size={1.6} speed={0.28} color="#00d4ff" opacity={0.55} />
          )}
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}
