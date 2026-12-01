import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { MotionValue } from 'motion/react'
import { NN_HEIGHT, NN_POINTS, NN_WIDTH } from '@/components/brand/nn-mark'

export interface PointerState {
  /** -1..1 across the hero, left to right */
  x: number
  /** -1..1 across the hero, bottom to top */
  y: number
  /** True while a mouse is over the page. Touch devices use an idle path instead. */
  active: boolean
  /** Clicks and taps waiting to be handled, in the same -1..1 space. */
  taps: { x: number; y: number }[]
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
  /** The GPU dropped the scene (driver reset, sleep, too many 3D tabs). It has to be mounted again. */
  onLost?: () => void
}

/** Shared between the logo, its orbit and the field. */
interface Pulse {
  /** Jumps to 1 when the logo is clicked, then fades. Speeds up the orbit. */
  energy: number
  /** Counts clicks on the logo. Each one adds a full turn. */
  spins: number
  /** Clicks that missed the logo and become ripples. */
  fieldTaps: { x: number; y: number }[]
  /** World-space box around the logo, refreshed every frame by the field. */
  logo: THREE.Box3
  /** How high the logo's bottom has to be so no cube covers it (world y). */
  needBottom: number
}

const { damp, clamp, smoothstep } = THREE.MathUtils

const palette = {
  dark: { base: '#161b23', top: '#3a4352', logo: '#465062' },
  light: { base: '#cfd5dd', top: '#f1f3f6', logo: '#4b5566' },
}

// Voxel field
const FIELD_Y = -1.75
const CELL = 0.42
const FIELD_Z = 3.4
const BUMP = 1.2
/** The cursor bump stays between these depths, where the fog is still light. */
const NEAR_Z = 3.2
const FAR_Z = -5.5

/** Space kept between the logo and the cubes that carry it. */
const GAP = 0.06
/** Screen space kept free above the logo for the navigation bar, in pixels. */
const TOP_MARGIN_PX = 88

const RIPPLE_LIFE = 3.6
const RIPPLE_SPEED = 3.4
const ORBITERS = 14

/** Rows close to the camera flatten out so the waves never block the view. */
const front = (z: number) => 1 - smoothstep(z, -0.4, 2.2)
/** The cursor bump and ripples can come much closer, almost to the edge. */
const near = (z: number) => 1 - smoothstep(z, 2.9, 4.0)

/** The rolling waves, without the cursor bump or ripples. */
function terrain(x: number, z: number, t: number) {
  const wave = Math.sin(x * 0.42 + t * 0.55) * Math.cos(z * 0.33 - t * 0.42) * 0.5 + 0.5
  const swell = Math.sin((x + z) * 0.19 + t * 0.3) * 0.5 + 0.5
  return 0.12 + wave * swell * 1.3
}

interface Ripple {
  x: number
  z: number
  born: number
  amp: number
}

/** A ring that spreads out from where it started: a crest with a small trough behind it. */
function rippleAt(r: Ripple, x: number, z: number, t: number) {
  const age = t - r.born
  const dx = x - r.x
  const dz = z - r.z
  const k = Math.sqrt(dx * dx + dz * dz) - age * RIPPLE_SPEED
  if (k > 1.6 || k < -2.8) return 0
  const fade = (1 - age / RIPPLE_LIFE) ** 2
  return (Math.exp(-(k * k) / 0.35) - 0.4 * Math.exp(-((k + 1) ** 2) / 0.5)) * r.amp * fade
}

/**
 * Follows a camera ray to the first cube top it would touch (`lift` above the
 * waves), so the bump rises right under the cursor. A ray that passes over the
 * field, toward the horizon, stops at the far limit instead, so the bump keeps
 * following the cursor along the back of the field rather than vanishing.
 */
function landOnField(ray: THREE.Ray, t: number, intro: number, lift: number, out: THREE.Vector3) {
  const o = ray.origin
  const d = ray.direction
  if (d.z > -1e-3) return out.set(o.x, FIELD_Y, FAR_Z)

  const surface = (s: number) => {
    const z = o.z + d.z * s
    return FIELD_Y + (terrain(o.x + d.x * s, z, t) * front(z) + lift * near(z)) * intro + 0.02
  }
  const end = (FAR_Z - o.z) / d.z
  const steps = 48
  let prev = 0
  for (let i = 1; i <= steps; i++) {
    const s = (end * i) / steps
    if (o.y + d.y * s <= surface(s)) {
      let lo = prev
      let hi = s
      for (let j = 0; j < 6; j++) {
        const mid = (lo + hi) / 2
        if (o.y + d.y * mid <= surface(mid)) hi = mid
        else lo = mid
      }
      out.copy(d).multiplyScalar(hi).add(o)
      out.z = Math.min(out.z, NEAR_Z)
      return out
    }
    prev = s
  }
  return out.copy(d).multiplyScalar(end).add(o)
}

/** Small seeded random, so the orbit looks the same on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export default function HeroScene(props: HeroSceneProps) {
  const { reduced, paused, onReady, onLost } = props
  return (
    <Canvas
      flat
      dpr={[1, 1.6]}
      camera={{ position: [0, 1.4, 9], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : paused ? 'never' : 'always'}
      // Pointer handling lives in the hero, so skip re-measuring on every scroll.
      resize={{ scroll: false, debounce: { scroll: 0, resize: 120 } }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        onReady?.()
      }}
      aria-hidden
    >
      <Scene {...props} />
      <LossGuard onLost={onLost} />
    </Canvas>
  )
}

function LossGuard({ onLost }: { onLost?: () => void }) {
  const gl = useThree((s) => s.gl)
  const latest = useRef(onLost)
  latest.current = onLost
  useEffect(() => {
    const canvas = gl.domElement
    const lost = () => latest.current?.()
    // It may already be gone before this listener is attached.
    if (gl.getContext().isContextLost()) lost()
    canvas.addEventListener('webglcontextlost', lost)
    return () => canvas.removeEventListener('webglcontextlost', lost)
  }, [gl])
  return null
}

function Scene({ accent, background, dark, progress, pointer, reduced }: HeroSceneProps) {
  const { scene, camera, size, viewport } = useThree()
  const colors = dark ? palette.dark : palette.light
  const mobile = size.width < 768
  const portrait = size.width / size.height < 1
  const logoMesh = useRef<THREE.Mesh>(null)
  const pulse = useRef<Pulse>({ energy: 0, spins: 0, fieldTaps: [], logo: new THREE.Box3(), needBottom: -Infinity })
  const tmp = useMemo(() => ({ caster: new THREE.Raycaster(), ndc: new THREE.Vector2(), box: new THREE.Box3() }), [])

  // Logo sits on the right on wide screens and above the text on tall ones.
  const layout = portrait
    ? { x: 0, y: viewport.height * 0.24, s: Math.min(1.1, (viewport.width * 0.6) / NN_WIDTH) }
    : { x: viewport.width * 0.25, y: 0.45, s: Math.min(1.6, (viewport.width * 0.34) / NN_WIDTH) }

  useLayoutEffect(() => {
    scene.fog = new THREE.Fog(background, mobile ? 7 : 8, mobile ? 18 : 21)
  }, [scene, background, mobile])

  useFrame((_, delta) => {
    // Camera dips and tilts as the hero scrolls away.
    const p = progress.get()
    camera.position.y = 1.8 - p * 1.1
    camera.lookAt(0, -0.3 - p * 0.6, 0)

    // Clicks on the logo spin it, anywhere else they ripple the field.
    const pl = pulse.current
    pl.energy = damp(pl.energy, 0, 1.3, delta)
    const taps = pointer.current.taps
    while (taps.length) {
      const tap = taps.shift()!
      if (reduced) continue
      tmp.caster.setFromCamera(tmp.ndc.set(tap.x, tap.y), camera)
      const logo = logoMesh.current
      if (logo && tmp.caster.ray.intersectsBox(tmp.box.setFromObject(logo))) {
        pl.spins++
        pl.energy = 1
      } else {
        pl.fieldTaps.push(tap)
      }
    }
  })

  return (
    <>
      <ambientLight intensity={dark ? 0.55 : 1.15} />
      <directionalLight position={[-4, 8, 5]} intensity={dark ? 2 : 1.6} color="#e6ebf3" />
      <directionalLight position={[5, 2, -4]} intensity={dark ? 1.8 : 1.1} color={accent} />
      <CursorLight accent={accent} pointer={pointer} reduced={reduced} dark={dark} />
      <NnLogo
        color={colors.logo}
        accent={accent}
        pointer={pointer}
        progress={progress}
        pulse={pulse}
        reduced={reduced}
        layout={layout}
        meshRef={logoMesh}
      />
      <VoxelField
        accent={accent}
        base={colors.base}
        top={colors.top}
        pointer={pointer}
        pulse={pulse}
        reduced={reduced}
        mobile={mobile}
        originX={layout.x}
        logoMesh={logoMesh}
      />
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
    const ty = p.active && !reduced ? clamp(p.y * 2.6 + 0.5, 0.1, 3) : Math.cos(t * 0.3) * 0.6 + 0.9
    light.current.position.x = damp(light.current.position.x, clamp(tx, -6, 6), 4, delta)
    light.current.position.y = damp(light.current.position.y, ty, 4, delta)
  })
  return <pointLight ref={light} position={[2, 0.8, 2.4]} intensity={dark ? 9 : 6} distance={6.5} decay={1.6} color={accent} />
}

/** The studio logo, extruded from the same outline as the SVG. */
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

/** The studio logo. Leans toward the cursor, rises on scroll, spins when clicked. */
function NnLogo({
  color,
  accent,
  pointer,
  progress,
  pulse,
  reduced,
  layout: base,
  meshRef,
}: {
  color: string
  accent: string
  pointer: RefObject<PointerState>
  progress: MotionValue<number>
  pulse: RefObject<Pulse>
  reduced: boolean
  layout: { x: number; y: number; s: number }
  meshRef: RefObject<THREE.Mesh | null>
}) {
  const outer = useRef<THREE.Group>(null!)
  const inner = useRef<THREE.Group>(null!)
  const geometry = useNnGeometry()
  const { camera, size } = useThree()
  const motion = useMemo(() => ({ rotX: 0.1, rotY: -0.9, spin: 0, target: 0, seen: 0, lift: 0 }), [])
  const ray = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const p = progress.get()
    const ptr = pointer.current
    const follow = ptr.active && !reduced
    motion.rotY = damp(motion.rotY, -0.32 + (follow ? ptr.x * 0.35 : Math.sin(t * 0.35) * 0.12) + p * 1.1, 3, delta)
    motion.rotX = damp(motion.rotX, 0.1 + (follow ? -clamp(ptr.y, -1, 1) * 0.18 : 0) - p * 0.25, 3, delta)

    // Each click adds a full turn. At most two turns queue up.
    const pl = pulse.current
    if (pl.spins !== motion.seen) {
      motion.target = Math.min(motion.target + (pl.spins - motion.seen) * Math.PI * 2, motion.spin + Math.PI * 4)
      motion.seen = pl.spins
    }
    motion.spin = damp(motion.spin, motion.target, 2.6, delta)
    inner.current.rotation.set(motion.rotX, motion.rotY + motion.spin, 0)

    const g = outer.current

    // The logo always stays fully in view. Cubes rising under or in front of it
    // push it up (they become its pedestal), but never past the top of the
    // frame below the navigation bar. If it would not fit, it moves down.
    const box = pl.logo
    if (!box.isEmpty()) {
      ray
        .set(0, 1 - (2 * TOP_MARGIN_PX) / size.height, 0.5)
        .unproject(camera)
        .sub(camera.position)
      const visibleTop = camera.position.y + (ray.y * (g.position.z - camera.position.z)) / ray.z
      const room = visibleTop - (box.max.y - motion.lift)
      const want = pl.needBottom - (box.min.y - motion.lift)
      const target = room < 0 ? room : clamp(want, 0, room)
      const urgent = target > motion.lift || target === room
      motion.lift = damp(motion.lift, target, reduced ? 100 : urgent ? 8 : 2.5, delta)
    }

    g.position.x = damp(g.position.x, base.x, 3, delta)
    g.position.y = base.y + (reduced ? 0 : Math.sin(t * 0.9) * 0.07) + motion.lift
    g.scale.setScalar(damp(g.scale.x, base.s, reduced ? 100 : 2.2, delta))
  })

  return (
    <group ref={outer} position={[base.x, base.y - 0.4, 0]} scale={base.s * 0.72}>
      <group ref={inner} rotation={[0.1, -0.9, 0]}>
        <mesh ref={meshRef} geometry={geometry}>
          <meshStandardMaterial color={color} metalness={0.25} roughness={0.42} flatShading />
        </mesh>
      </group>
      <Orbiters accent={accent} color={color} pulse={pulse} reduced={reduced} />
    </group>
  )
}

/** Small cubes circling the logo on a tilted ring. They whirl when the logo is clicked. */
function Orbiters({ accent, color, pulse, reduced }: { accent: string; color: string; pulse: RefObject<Pulse>; reduced: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const items = useMemo(() => {
    const rand = seeded(7)
    return Array.from({ length: ORBITERS }, (_, i) => ({
      phase: (i / ORBITERS) * Math.PI * 2 + rand() * 0.4,
      radius: 1.2 + rand() * 0.4,
      lift: (rand() - 0.5) * 0.45,
      size: 0.04 + rand() * 0.055,
      speed: 0.2 + rand() * 0.16,
      axis: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(),
      tumble: 0.5 + rand() * 1.4,
      accent: i % 3 === 0,
    }))
  }, [])
  const tmp = useMemo(() => ({ object: new THREE.Object3D(), color: new THREE.Color(), travel: 0 }), [])

  useLayoutEffect(() => {
    items.forEach((it, i) => mesh.current.setColorAt(i, tmp.color.set(it.accent ? accent : color)))
    mesh.current.instanceColor!.needsUpdate = true
  }, [accent, color, items, tmp])

  useFrame((state, delta) => {
    const t = reduced ? 2 : state.clock.elapsedTime
    const energy = pulse.current.energy
    tmp.travel += reduced ? 0 : delta * (1 + energy * 7)
    const grow = reduced ? 1 : smoothstep(t, 0.9, 2.4)
    const o = tmp.object
    items.forEach((it, i) => {
      const a = it.phase + tmp.travel * it.speed
      o.position.set(Math.cos(a) * it.radius, it.lift + Math.sin(t * 0.9 + i * 1.7) * 0.05, Math.sin(a) * it.radius)
      o.quaternion.setFromAxisAngle(it.axis, t * it.tumble * (1 + energy))
      o.scale.setScalar(it.size * grow * (1 + energy * 0.35))
      o.updateMatrix()
      mesh.current.setMatrixAt(i, o.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group rotation={[0.32, 0, -0.16]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, ORBITERS]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.5} metalness={0.2} />
      </instancedMesh>
    </group>
  )
}

/** A grid of cubes rolling like waves, rising under the cursor, rippling where you click. */
function VoxelField({
  accent,
  base,
  top,
  pointer,
  pulse,
  reduced,
  mobile,
  originX,
  logoMesh,
}: {
  accent: string
  base: string
  top: string
  pointer: RefObject<PointerState>
  pulse: RefObject<Pulse>
  reduced: boolean
  mobile: boolean
  originX: number
  logoMesh: RefObject<THREE.Mesh | null>
}) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const { camera } = useThree()
  const cols = mobile ? 30 : 46
  const rows = mobile ? 30 : 36
  const count = cols * rows
  const halfWidth = ((cols - 1) / 2) * CELL

  const tmp = useMemo(
    () => ({
      object: new THREE.Object3D(),
      color: new THREE.Color(),
      base: new THREE.Color(),
      top: new THREE.Color(),
      accent: new THREE.Color(),
      caster: new THREE.Raycaster(),
      ndc: new THREE.Vector2(),
      aim: new THREE.Vector3(),
      focus: new THREE.Vector3(0, FIELD_Y, -3),
      ripples: [] as Ripple[],
      nextAmbient: 5,
      dropped: false,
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

    /** Where a point on screen lands on the field. */
    const project = (x: number, y: number, lift: number) => {
      tmp.caster.setFromCamera(tmp.ndc.set(x, y), camera)
      landOnField(tmp.caster.ray, t, intro, lift, tmp.aim)
      tmp.aim.x = clamp(tmp.aim.x, -halfWidth + 0.8, halfWidth - 0.8)
      return tmp.aim
    }
    const spawn = (x: number, z: number, amp: number) => {
      if (tmp.ripples.length >= 8) tmp.ripples.shift()
      tmp.ripples.push({ x, z, born: t, amp })
    }

    // The bump follows the cursor. Without a mouse it drifts on a slow path.
    let tx: number
    let tz: number
    if (ptr.active && !reduced) {
      const aim = project(ptr.x, ptr.y, BUMP * 0.85)
      tx = aim.x
      tz = aim.z
    } else {
      tx = Math.sin(t * 0.32) * 5
      tz = Math.cos(t * 0.24) * 2.5 - 3.5
    }
    tmp.focus.x = damp(tmp.focus.x, tx, 3.5, delta)
    tmp.focus.z = damp(tmp.focus.z, tz, 3.5, delta)

    if (!reduced) {
      const taps = pulse.current.fieldTaps
      while (taps.length) {
        const tap = taps.shift()!
        const aim = project(tap.x, tap.y, 0.3)
        spawn(aim.x, aim.z, 0.95)
        tmp.nextAmbient = Math.max(tmp.nextAmbient, t + 5)
      }
      // One drop under the logo as the field rises, then a quiet ripple now and then.
      if (!tmp.dropped && t > 1.3) {
        tmp.dropped = true
        spawn(originX, -0.6, 0.8)
      }
      if (t > tmp.nextAmbient) {
        tmp.nextAmbient = t + 4.5 + Math.random() * 3
        spawn((Math.random() * 2 - 1) * halfWidth * 0.6, -1.5 - Math.random() * 5, 0.45)
      }
      while (tmp.ripples.length && t - tmp.ripples[0].born > RIPPLE_LIFE) tmp.ripples.shift()
    }

    // Where the logo is right now, so cubes in front of or under it never cover it.
    const box = pulse.current.logo
    const logo = logoMesh.current
    if (logo) {
      logo.updateWorldMatrix(true, false)
      box.setFromObject(logo)
    }
    const guard = !!logo && !box.isEmpty()
    const { x: camX, y: camY, z: camZ } = camera.position
    const logoZ = (box.min.z + box.max.z) / 2
    const floor = box.min.y - GAP
    const half = CELL * 0.43
    let need = -Infinity

    const { object, color, ripples } = tmp
    let i = 0
    for (let ix = 0; ix < cols; ix++) {
      const x = (ix - (cols - 1) / 2) * CELL
      for (let iz = 0; iz < rows; iz++) {
        const z = FIELD_Z - iz * CELL
        const f = front(z)
        const n = near(z)
        const dx = x - tmp.focus.x
        const dz = z - tmp.focus.z
        const bump = Math.exp(-(dx * dx + dz * dz) / 2.2)
        let ripple = 0
        for (let r = 0; r < ripples.length; r++) ripple += rippleAt(ripples[r], x, z, t)
        let h = Math.max(0.02, (terrain(x, z, t) * f + (bump * BUMP + ripple) * n) * intro + 0.02)

        if (guard && z + half > box.min.z) {
          // How high this cube's top reaches at the logo's depth, as seen from the camera.
          const k = (camZ - logoZ) / (camZ - (z - half))
          const left = camX + (x - half - camX) * k
          const right = camX + (x + half - camX) * k
          if (right > box.min.x && left < box.max.x) {
            const reach = camY + (FIELD_Y + h - camY) * k
            if (reach > need) need = reach
            // Cubes stop just under the logo, so it rests on them.
            if (reach > floor) h = Math.max(0.02, camY + (floor - camY) / k - FIELD_Y)
          }
        }

        object.position.set(x, FIELD_Y + h / 2, z)
        object.scale.set(1, h, 1)
        object.updateMatrix()
        mesh.current.setMatrixAt(i, object.matrix)

        color.copy(tmp.base).lerp(tmp.top, clamp(h / 1.3, 0, 1))
        if (h > 1.0) color.lerp(tmp.accent, clamp((h - 1.0) / 0.4, 0, 0.95))
        // Ripple crests light up in the accent color as they pass.
        if (ripple > 0.04) color.lerp(tmp.accent, clamp(ripple * n, 0, 0.8))
        mesh.current.setColorAt(i, color)
        i++
      }
    }
    pulse.current.needBottom = need + GAP
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.instanceColor!.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[CELL * 0.86, 1, CELL * 0.86]} />
      <meshStandardMaterial roughness={0.78} metalness={0.05} />
    </instancedMesh>
  )
}
