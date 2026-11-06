import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { MotionValue } from 'motion/react'
import { NN_HEIGHT, NN_POINTS, NN_WIDTH } from '@/components/brand/nn-mark'

export interface PointerState {
  /** Normalized -1..1, left to right */
  x: number
  /** Normalized -1..1, bottom to top */
  y: number
  /** True once a mouse has moved. Touch devices use an automatic path instead. */
  active: boolean
}

export interface HeroSceneProps {
  accent: string
  background: string
  dark: boolean
  progress: MotionValue<number>
  pointer: RefObject<PointerState>
  reduced: boolean
  paused: boolean
  onReady?: () => void
}

const { damp, clamp, smoothstep } = THREE.MathUtils

const palette = {
  dark: { base: '#161b23', top: '#3a4352', logo: '#465062' },
  light: { base: '#cfd5dd', top: '#f1f3f6', logo: '#4b5566' },
}

export default function HeroScene(props: HeroSceneProps) {
  const { reduced, paused, onReady } = props
  return (
    <Canvas
      flat
      dpr={[1, 1.6]}
      camera={{ position: [0, 1.4, 9], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : paused ? 'never' : 'always'}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        onReady?.()
      }}
      aria-hidden
    >
      <Scene {...props} />
    </Canvas>
  )
}

function Scene({ accent, background, dark, progress, pointer, reduced }: HeroSceneProps) {
  const { scene, camera, size, viewport } = useThree()
  const colors = dark ? palette.dark : palette.light
  const mobile = size.width < 768
  const portrait = size.width / size.height < 1

  // Logo sits on the right on wide screens and above the text on tall ones.
  const layout = portrait
    ? { x: 0, y: viewport.height * 0.24, s: Math.min(1.1, (viewport.width * 0.6) / NN_WIDTH) }
    : { x: viewport.width * 0.25, y: 0.45, s: Math.min(1.6, (viewport.width * 0.34) / NN_WIDTH) }

  useLayoutEffect(() => {
    scene.fog = new THREE.Fog(background, mobile ? 7 : 8, mobile ? 18 : 21)
  }, [scene, background, mobile])

  // Camera dips and tilts as the hero scrolls away.
  useFrame(() => {
    const p = progress.get()
    camera.position.y = 1.8 - p * 1.1
    camera.lookAt(0, -0.3 - p * 0.6, 0)
  })

  return (
    <>
      <ambientLight intensity={dark ? 0.55 : 1.15} />
      <directionalLight position={[-4, 8, 5]} intensity={dark ? 2 : 1.6} color="#e6ebf3" />
      <directionalLight position={[5, 2, -4]} intensity={dark ? 1.8 : 1.1} color={accent} />
      <CursorLight accent={accent} pointer={pointer} reduced={reduced} dark={dark} />
      <NnLogo color={colors.logo} pointer={pointer} progress={progress} reduced={reduced} layout={layout} />
      <VoxelField accent={accent} base={colors.base} top={colors.top} pointer={pointer} reduced={reduced} mobile={mobile} />
    </>
  )
}

/** A colored light that follows the mouse and catches the logo's bevels. */
function CursorLight({
  accent,
  pointer,
  reduced,
  dark,
}: {
  accent: string
  pointer: RefObject<PointerState>
  reduced: boolean
  dark: boolean
}) {
  const light = useRef<THREE.PointLight>(null!)
  useFrame((state, delta) => {
    const p = pointer.current
    const t = state.clock.elapsedTime
    const tx = p.active && !reduced ? p.x * 5 : Math.sin(t * 0.4) * 2.5 + 1.5
    // Kept above the floor so it lights the logo rather than the voxels.
    const ty = p.active && !reduced ? Math.max(0.1, p.y * 2.6 + 0.5) : Math.cos(t * 0.3) * 0.6 + 0.9
    light.current.position.x = damp(light.current.position.x, tx, 4, delta)
    light.current.position.y = damp(light.current.position.y, ty, 4, delta)
  })
  return <pointLight ref={light} position={[2, 0.8, 2.4]} intensity={dark ? 9 : 6} distance={6.5} decay={1.6} color={accent} />
}

function useNnGeometry() {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    NN_POINTS.forEach(([x, y], i) => {
      const px = x - NN_WIDTH / 2
      const py = y - NN_HEIGHT / 2
      if (i === 0) shape.moveTo(px, py)
      else shape.lineTo(px, py)
    })
    shape.closePath()
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.035,
      bevelSegments: 1,
      curveSegments: 1,
    })
    geo.center()
    return geo
  }, [])
  useLayoutEffect(() => () => geometry.dispose(), [geometry])
  return geometry
}

/** The studio logo, extruded from the same outline as the SVG. */
function NnLogo({
  color,
  pointer,
  progress,
  reduced,
  layout: base,
}: {
  color: string
  pointer: RefObject<PointerState>
  progress: MotionValue<number>
  reduced: boolean
  layout: { x: number; y: number; s: number }
}) {
  const group = useRef<THREE.Group>(null!)
  const geometry = useNnGeometry()

  useFrame((state, delta) => {
    const g = group.current
    const t = state.clock.elapsedTime
    const p = progress.get()
    const ptr = pointer.current
    const follow = ptr.active && !reduced
    const rotY = -0.32 + (follow ? ptr.x * 0.35 : Math.sin(t * 0.35) * 0.12) + p * 1.1
    const rotX = 0.1 + (follow ? -ptr.y * 0.18 : 0) - p * 0.25
    g.rotation.y = damp(g.rotation.y, rotY, 3, delta)
    g.rotation.x = damp(g.rotation.x, rotX, 3, delta)
    g.position.x = damp(g.position.x, base.x, 3, delta)
    g.position.y = base.y + (reduced ? 0 : Math.sin(t * 0.9) * 0.07) + p * 1.4
    const s = damp(g.scale.x, base.s, reduced ? 100 : 2.2, delta)
    g.scale.setScalar(s)
  })

  return (
    <group ref={group} position={[base.x, base.y - 0.4, 0]} scale={base.s * 0.72} rotation={[0.1, -0.9, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial color={color} metalness={0.25} roughness={0.42} flatShading />
      </mesh>
    </group>
  )
}

/** A grid of cubes rolling like waves, rising under the cursor. */
function VoxelField({
  accent,
  base,
  top,
  pointer,
  reduced,
  mobile,
}: {
  accent: string
  base: string
  top: string
  pointer: RefObject<PointerState>
  reduced: boolean
  mobile: boolean
}) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const { camera } = useThree()
  const cols = mobile ? 30 : 46
  const rows = mobile ? 28 : 34
  const cell = 0.42
  const count = cols * rows
  const fieldY = -1.75

  const tmp = useMemo(
    () => ({
      object: new THREE.Object3D(),
      color: new THREE.Color(),
      base: new THREE.Color(),
      top: new THREE.Color(),
      accent: new THREE.Color(),
      ray: new THREE.Raycaster(),
      ndc: new THREE.Vector2(),
      plane: new THREE.Plane(new THREE.Vector3(0, 1, 0), -fieldY),
      hit: new THREE.Vector3(),
      focus: new THREE.Vector3(0, fieldY, -3),
    }),
    [],
  )

  useLayoutEffect(() => {
    tmp.base.set(base)
    tmp.top.set(top)
    tmp.accent.set(accent)
    for (let i = 0; i < count; i++) mesh.current.setColorAt(i, tmp.base)
    mesh.current.instanceColor!.needsUpdate = true
  }, [base, top, accent, count, tmp])

  useFrame((state, delta) => {
    const t = reduced ? 3 : state.clock.elapsedTime
    const intro = reduced ? 1 : smoothstep(t, 0.15, 1.9)
    const ptr = pointer.current

    // Where the cursor points on the field. Without a mouse, a slow path.
    let tx: number
    let tz: number
    if (ptr.active && !reduced) {
      tmp.ndc.set(ptr.x, ptr.y)
      tmp.ray.setFromCamera(tmp.ndc, camera)
      const hit = tmp.ray.ray.intersectPlane(tmp.plane, tmp.hit)
      tx = hit ? hit.x : 0
      tz = hit ? clamp(hit.z, -10, 0.6) : -3
    } else {
      tx = Math.sin(t * 0.32) * 5
      tz = Math.cos(t * 0.24) * 2.5 - 3.5
    }
    tmp.focus.x = damp(tmp.focus.x, tx, 3.5, delta)
    tmp.focus.z = damp(tmp.focus.z, tz, 3.5, delta)

    const { object, color } = tmp
    let i = 0
    for (let ix = 0; ix < cols; ix++) {
      const x = (ix - (cols - 1) / 2) * cell
      for (let iz = 0; iz < rows; iz++) {
        const z = 2.6 - iz * cell
        // Rows close to the camera flatten out so they never block the view.
        const front = 1 - smoothstep(z, -0.4, 2.2)
        const wave = Math.sin(x * 0.42 + t * 0.55) * Math.cos(z * 0.33 - t * 0.42) * 0.5 + 0.5
        const swell = Math.sin((x + z) * 0.19 + t * 0.3) * 0.5 + 0.5
        const dx = x - tmp.focus.x
        const dz = z - tmp.focus.z
        const bump = Math.exp(-(dx * dx + dz * dz) / 2.2)
        const h = (0.12 + wave * swell * 1.3 + bump * 1.2) * intro * front + 0.02

        object.position.set(x, fieldY + h / 2, z)
        object.scale.set(1, h, 1)
        object.updateMatrix()
        mesh.current.setMatrixAt(i, object.matrix)

        color.copy(tmp.base).lerp(tmp.top, clamp(h / 1.3, 0, 1))
        if (h > 1.0) color.lerp(tmp.accent, clamp((h - 1.0) / 0.4, 0, 0.95))
        mesh.current.setColorAt(i, color)
        i++
      }
    }
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.instanceColor!.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[cell * 0.86, 1, cell * 0.86]} />
      <meshStandardMaterial roughness={0.78} metalness={0.05} />
    </instancedMesh>
  )
}
