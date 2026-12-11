"use client";

import {
  ContactShadows,
  Edges,
  Environment,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
} from "@react-three/drei";
import { Canvas, useFrame, type RootState } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

import { brand } from "@/lib/tokens";

import type { HeroSignals } from "./signals";

/**
 * The Invisible Deal — hero scene.
 *
 * Story the geometry tells:
 *  - Two glass towers: two independent businesses.
 *  - A terracotta core inside each: its confidential limits. Visible
 *    through its own glass, never leaving it.
 *  - Two lines reach out from the towers and meet in the middle: the
 *    agents negotiate. The meeting point (Vouch) is where they connect;
 *    no line ever touches a core.
 *  - Scrolling closes the towers together like two doors. The node
 *    moves to the seam and becomes a seal: the deal is closed, and each
 *    core is still inside its own glass.
 *
 * Loaded lazily, desktop only. Mobile and reduced-motion users get
 * `HeroFallback` instead.
 */

const TOWER_W = 1.3;
const TOWER_H = 3.2;
const CORE_Y = 1.6;
const LINE_Y = 0.32;
const INTRO_DELAY = 0.5; // s
const INTRO_DURATION = 1.8; // s

/** Scroll progress window over which the towers close. */
const CLOSE_START = 0.18;
const CLOSE_END = 0.78;

const ORIGIN = new THREE.Vector3(0, 0, 0);
const BACKDROP_COLOR = new THREE.Color(brand.warmWhite);
const { damp, lerp, smoothstep } = THREE.MathUtils;
const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

/** 0 = towers apart, 1 = towers closed. */
const closure = (progress: number) => smoothstep(progress, CLOSE_START, CLOSE_END);

type SceneProps = {
  signals: RefObject<HeroSignals>;
  active: boolean;
  onReady?: () => void;
};

export default function HeroScene({ signals, active, onReady }: SceneProps) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 2.7, 9.5], fov: 32, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
      aria-hidden
    >
      <ambientLight intensity={0.7} color={brand.warmWhite} />
      <directionalLight position={[3, 7, 5]} intensity={1.1} color={brand.warmWhite} />

      {/* Studio-style reflections built from soft area lights: no HDR download. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.2} color={brand.warmWhite} position={[0, 6, -4]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={6} color="#ffffff" position={[-2.5, 3, 5]} scale={[0.35, 8, 1]} />
        <Lightformer form="rect" intensity={4} color="#ffffff" position={[2.8, 3, 5]} scale={[0.2, 8, 1]} />
        <Lightformer
          form="rect"
          intensity={1.6}
          color={brand.warmWhite}
          position={[-6, 2, 2]}
          rotation-y={Math.PI / 2}
          scale={[6, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color={brand.peach}
          position={[6, 2, 2]}
          rotation-y={-Math.PI / 2}
          scale={[6, 4, 1]}
        />
        <Lightformer form="ring" intensity={0.8} color={brand.terracotta} position={[0, 1, 6]} scale={2} />
      </Environment>

      <Backdrop />
      <Rig signals={signals} />
      <Tower side={-1} signals={signals} />
      <Tower side={1} signals={signals} />
      <Connection signals={signals} />
      <Seam signals={signals} />
      <Anchors signals={signals} />

      <ContactShadows
        position={[0, -0.001, 0]}
        opacity={0.28}
        scale={16}
        blur={2.6}
        far={4}
        resolution={256}
        color={brand.graphite}
      />
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/* Shared pose maths                                                    */
/* ------------------------------------------------------------------ */

function viewportWidth(state: RootState) {
  return state.viewport.getCurrentViewport(state.camera, ORIGIN).width;
}

/** Tower centre on x: framed at the sides, then closing to touch at the centre. */
function towerX(vw: number, c: number) {
  const apart = Math.min((vw / 2) * 0.76, 4.1);
  const closed = TOWER_W / 2 + 0.003;
  return lerp(apart, closed, c);
}

/** Inner reach of the connection lines (0 once the towers touch). */
function lineReach(vw: number, c: number) {
  return Math.max(towerX(vw, c) - TOWER_W * lerp(0.42, 0.5, c), 0);
}

/** The Vouch node: on the line while negotiating, on the front seam once sealed. */
function nodePose(c: number, out: THREE.Vector3) {
  return out.set(0, lerp(LINE_Y, CORE_Y, c), lerp(0, TOWER_W / 2 + 0.14, c));
}

/* ------------------------------------------------------------------ */

/** Camera: pointer parallax, and a slow dolly in as the towers close. */
function Rig({ signals }: { signals: RefObject<HeroSignals> }) {
  useFrame((state, dt) => {
    const { pointer, progress } = signals.current;
    const c = closure(progress);
    const cam = state.camera;
    const parallax = 1 - 0.6 * c; // calmer once closed
    cam.position.x = damp(cam.position.x, pointer.x * 0.55 * parallax, 2.2, dt);
    cam.position.y = damp(cam.position.y, lerp(2.7, 2.0, c) + pointer.y * 0.25 * parallax, 2.2, dt);
    cam.position.z = damp(cam.position.z, lerp(9.5, 8.4, c), 3, dt);
    cam.lookAt(0, lerp(2.4, CORE_Y, c), 0);
  });
  return null;
}

function Tower({ side, signals }: { side: -1 | 1; signals: RefObject<HeroSignals> }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const c = closure(signals.current.progress);
    g.position.x = damp(g.position.x, side * towerX(viewportWidth(state), c), 6, dt);
    // Angled toward each other while apart; square to the camera as they close, like doors.
    g.rotation.y = damp(g.rotation.y, -side * 0.38 * (1 - c), 6, dt);
    // Very slow idle float while apart; settles once closed.
    g.position.y = Math.sin(state.clock.elapsedTime * 0.5 + side) * 0.03 * (1 - c);
    if (core.current) {
      const m = core.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 0.12 + 0.12 * c;
    }
  });

  const floors = useMemo(() => [0.53, 1.07, 1.6, 2.13, 2.67], []);

  return (
    <group ref={group} position={[side * 3.5, 0, 0]} rotation={[0, -side * 0.38, 0]}>
      {/* Clear optical glass shell: real refraction of the scene behind it */}
      <RoundedBox args={[TOWER_W, TOWER_H, TOWER_W]} radius={0.035} smoothness={4} position={[0, TOWER_H / 2, 0]}>
        <MeshTransmissionMaterial
          samples={4}
          resolution={512}
          transmission={1}
          thickness={0.45}
          ior={1.45}
          roughness={0.04}
          chromaticAberration={0.035}
          anisotropicBlur={0.08}
          distortion={0.06}
          distortionScale={0.4}
          temporalDistortion={0}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={2.2}
          color="#ffffff"
          attenuationColor={brand.warmWhite}
          attenuationDistance={20}
          background={BACKDROP_COLOR}
        />
      </RoundedBox>
      <mesh position={[0, TOWER_H / 2, 0]}>
        <boxGeometry args={[TOWER_W, TOWER_H, TOWER_W]} />
        <meshBasicMaterial visible={false} />
        <Edges threshold={15} color={brand.graphite} transparent opacity={0.22} />
      </mesh>
      {/* Edge reflection: a bright vertical highlight on the outer leading corner */}
      <mesh position={[(side * TOWER_W) / 2 + side * 0.004, TOWER_H / 2, TOWER_W / 2 + 0.004]}>
        <boxGeometry args={[0.012, TOWER_H - 0.02, 0.012]} />
        <meshBasicMaterial color={brand.warmWhite} toneMapped={false} />
      </mesh>

      {/* Floor plates: the architecture of an organisation */}
      {floors.map((y) => (
        <mesh key={y} position={[0, y, 0]} renderOrder={1}>
          <boxGeometry args={[TOWER_W - 0.06, 0.014, TOWER_W - 0.06]} />
          <meshStandardMaterial color={brand.graphite} transparent opacity={0.14} roughness={0.6} depthWrite={false} />
        </mesh>
      ))}

      {/* Confidential core: walk-away price, budget, strategy. Tinted glass vault. */}
      <mesh ref={core} position={[0, CORE_Y, 0]} renderOrder={1}>
        <boxGeometry args={[0.36, 0.84, 0.36]} />
        <meshStandardMaterial
          color={brand.terracotta}
          emissive={brand.terracotta}
          emissiveIntensity={0.12}
          roughness={0.35}
          transparent
          opacity={0.85}
        />
        <Edges threshold={15} color={brand.terracotta} />
      </mesh>
    </group>
  );
}

/**
 * Two terracotta lines grow from the inner faces of the towers and meet
 * at the centre node. As the towers close the lines shorten to nothing
 * and the node travels to the front seam, where it becomes the seal.
 */
function Connection({ signals }: { signals: RefObject<HeroSignals> }) {
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const node = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const pose = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const c = closure(signals.current.progress);
    const intro = easeOut((t - INTRO_DELAY) / INTRO_DURATION);
    const reach = lineReach(viewportWidth(state), c);

    for (const [mesh, side] of [
      [left.current, -1],
      [right.current, 1],
    ] as const) {
      if (!mesh) continue;
      const len = Math.max(reach * intro, 0.0001);
      mesh.scale.y = len;
      mesh.position.x = side * (reach - len / 2);
      mesh.visible = len > 0.002;
    }

    if (node.current) {
      const shown = easeOut((t - INTRO_DELAY - INTRO_DURATION * 0.85) / 0.6);
      const s = damp(node.current.scale.x, shown * (1 + 0.5 * c), 6, dt);
      node.current.scale.setScalar(Math.max(s, 0.0001));
      nodePose(c, pose);
      node.current.position.set(pose.x, pose.y - LINE_Y, pose.z);
      // Spins while negotiating, settles facing the viewer once sealed.
      node.current.rotation.y = t * 0.6 * (1 - c);
    }
    if (ring.current) {
      const m = ring.current.material as THREE.MeshBasicMaterial;
      m.opacity = 0.15 + 0.7 * c;
      // Lies flat around the line while apart; stands up facing the camera as a seal.
      ring.current.rotation.x = lerp(Math.PI / 2, 0, c);
      ring.current.rotation.z = t * 0.2 * (1 - c);
    }
  });

  return (
    <group position={[0, LINE_Y, 0]}>
      <mesh ref={left} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.011, 0.011, 1, 8]} />
        <meshBasicMaterial color={brand.terracotta} toneMapped={false} />
      </mesh>
      <mesh ref={right} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.011, 0.011, 1, 8]} />
        <meshBasicMaterial color={brand.terracotta} toneMapped={false} />
      </mesh>
      <group ref={node} scale={0.0001}>
        <mesh>
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial
            color={brand.terracotta}
            emissive={brand.terracotta}
            emissiveIntensity={0.4}
            roughness={0.3}
          />
        </mesh>
        <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.006, 8, 64]} />
          <meshBasicMaterial color={brand.terracotta} transparent opacity={0.15} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/** A thin terracotta line drawn up and down the front seam once the towers meet. */
function Seam({ signals }: { signals: RefObject<HeroSignals> }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!mesh.current) return;
    const c = closure(signals.current.progress);
    const draw = smoothstep(c, 0.85, 1);
    mesh.current.scale.y = Math.max(draw, 0.0001);
    mesh.current.visible = draw > 0.001;
  });
  return (
    <mesh ref={mesh} position={[0, CORE_Y, TOWER_W / 2 + 0.006]}>
      <boxGeometry args={[0.008, TOWER_H * 0.92, 0.008]} />
      <meshBasicMaterial color={brand.terracotta} toneMapped={false} />
    </mesh>
  );
}

/**
 * Projects 3D anchor points to the screen and moves the hero's DOM
 * information panels there, so the panels float with the towers under
 * parallax. Writes styles directly: no React re-renders per frame.
 */
function Anchors({ signals }: { signals: RefObject<HeroSignals> }) {
  const v = useMemo(() => new THREE.Vector3(), []);
  const pose = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const { anchors, progress } = signals.current;
    const c = closure(progress);
    const { width, height } = state.size;
    const x = towerX(viewportWidth(state), c);
    nodePose(c, pose);

    const place = (el: HTMLElement | null, px: number, py: number, pz: number) => {
      if (!el) return;
      v.set(px, py, pz).project(state.camera);
      const sx = (v.x * 0.5 + 0.5) * width;
      const sy = (-v.y * 0.5 + 0.5) * height;
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
    };

    // Imperative DOM writes inside the frame loop (outside React render) are
    // the point of this component; the compiler rule can't see that.
    /* eslint-disable react-hooks/immutability */
    place(anchors.left, -x - c * 0.9, 2.45, 0.7);
    place(anchors.right, x + c * 0.9, 2.45, 0.7);
    place(anchors.center, pose.x, lerp(LINE_Y + 0.32, -0.25, c), pose.z);
    place(anchors.seal, pose.x, pose.y, pose.z);
    /* eslint-enable react-hooks/immutability */
  });

  return null;
}

/**
 * A faint blueprint wall behind the towers. The page shows through it,
 * but it gives the glass something to refract, so the towers read as
 * thick optical glass rather than flat white panels.
 */
function Backdrop() {
  const texture = useMemo(() => {
    const size = 1024;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    const glow = ctx.createRadialGradient(size / 2, size * 0.55, 0, size / 2, size * 0.55, size * 0.5);
    glow.addColorStop(0, "rgba(231,182,165,0.55)");
    glow.addColorStop(1, "rgba(231,182,165,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = "rgba(41,44,48,0.16)";
    ctx.lineWidth = 2;
    for (let i = 0; i <= size; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
    const fade = ctx.createRadialGradient(size / 2, size / 2, size * 0.2, size / 2, size / 2, size * 0.5);
    fade.addColorStop(0, "rgba(0,0,0,1)");
    fade.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, size, size);
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);

  return (
    <mesh position={[0, 2.2, -3.2]}>
      <planeGeometry args={[18, 18]} />
      <meshBasicMaterial map={texture} transparent opacity={0.32} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
