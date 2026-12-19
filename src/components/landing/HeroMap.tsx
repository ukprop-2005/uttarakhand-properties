import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

// City coordinates (relative x,y in scene units)
const CITIES: { name: string; pos: [number, number, number]; big?: boolean }[] = [
  { name: "Delhi", pos: [-3.2, 0.4, 0], big: true },
  { name: "Dwarka", pos: [-3.6, 0.1, 0.2] },
  { name: "Noida", pos: [-2.9, 0.55, -0.1] },
  { name: "Gurgaon", pos: [-3.4, 0.15, -0.3] },
  { name: "Haldwani", pos: [1.2, 0.6, 0.2] },
  { name: "Haridwar", pos: [-0.7, 0.9, 0.1] },
  { name: "Rishikesh", pos: [-0.4, 1.15, 0] },
  { name: "Dehradun", pos: [-0.9, 1.4, -0.2] },
  { name: "Mussoorie", pos: [-0.6, 1.7, -0.1] },
  { name: "Nainital", pos: [1.5, 1.1, 0] },
];

const CONNECTIONS: [string, string][] = [
  ["Delhi", "Dwarka"], ["Delhi", "Noida"], ["Delhi", "Gurgaon"],
  ["Delhi", "Haridwar"], ["Haridwar", "Rishikesh"], ["Rishikesh", "Dehradun"],
  ["Dehradun", "Mussoorie"], ["Delhi", "Haldwani"], ["Haldwani", "Nainital"],
  ["Haridwar", "Dehradun"], ["Nainital", "Rishikesh"],
];

function CityNode({ position, big, delay }: { position: [number, number, number]; big?: boolean; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    const t = s.clock.getElapsedTime() + delay;
    const scale = 1 + Math.sin(t * 2) * 0.15;
    ref.current.scale.setScalar(scale);
  });
  return (
    <group position={position}>
      <mesh ref={ref}>
        <sphereGeometry args={[big ? 0.09 : 0.06, 24, 24]} />
        <meshBasicMaterial color="#F5D48A" />
      </mesh>
      <mesh>
        <sphereGeometry args={[big ? 0.25 : 0.18, 24, 24]} />
        <meshBasicMaterial color="#F5D48A" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

function GlowLine({ from, to, offset }: { from: THREE.Vector3; to: THREE.Vector3; offset: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const mid = from.clone().lerp(to, 0.5);
    mid.y += 0.4;
    const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
    return new THREE.TubeGeometry(curve, 40, 0.008, 8, false);
  }, [from, to]);

  useFrame((s) => {
    const t = s.clock.getElapsedTime() + offset;
    const mat = ref.current?.material as THREE.MeshBasicMaterial;
    if (mat) mat.opacity = 0.3 + Math.sin(t * 1.5) * 0.25;
  });

  return (
    <mesh ref={ref} geometry={geometry}>
      <meshBasicMaterial color="#E9C46A" transparent opacity={0.5} />
    </mesh>
  );
}

function FloatingBuilding({ position, type, delay }: { position: [number, number, number]; type: "tower" | "villa"; delay: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    ref.current.rotation.y = s.clock.getElapsedTime() * 0.2 + delay;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
      <group ref={ref} position={position}>
        {type === "tower" ? (
          <>
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.25, 0.9, 0.25]} />
              <meshStandardMaterial color="#0a0a0f" metalness={0.9} roughness={0.15} emissive="#E9C46A" emissiveIntensity={0.1} />
            </mesh>
            <mesh position={[0, 0.95, 0]}>
              <boxGeometry args={[0.15, 0.2, 0.15]} />
              <meshStandardMaterial color="#E9C46A" emissive="#E9C46A" emissiveIntensity={0.6} />
            </mesh>
          </>
        ) : (
          <>
            <mesh position={[0, 0.15, 0]}>
              <boxGeometry args={[0.5, 0.3, 0.4]} />
              <meshStandardMaterial color="#12121a" metalness={0.7} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.4, 0]} rotation={[0, Math.PI / 4, 0]}>
              <coneGeometry args={[0.35, 0.25, 4]} />
              <meshStandardMaterial color="#E9C46A" metalness={0.9} roughness={0.2} emissive="#E9C46A" emissiveIntensity={0.15} />
            </mesh>
          </>
        )}
      </group>
    </Float>
  );
}

function Scene({ mouse }: { mouse: { x: number; y: number } }) {
  const group = useRef<THREE.Group>(null);
  const cityMap = useMemo(() => {
    const m = new Map<string, THREE.Vector3>();
    CITIES.forEach(c => m.set(c.name, new THREE.Vector3(...c.pos)));
    return m;
  }, []);

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y += (mouse.x * 0.3 - group.current.rotation.y) * 0.05;
    group.current.rotation.x += (-mouse.y * 0.15 - group.current.rotation.x) * 0.05;
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#E9C46A" />
      <pointLight position={[-5, -3, 3]} intensity={0.6} color="#ffffff" />
      <Environment preset="night" />

      <group ref={group}>
        {/* subcontinent hint plane */}
        <mesh position={[-1, 0.5, -0.5]} rotation={[-Math.PI / 2.2, 0, 0]}>
          <planeGeometry args={[10, 6]} />
          <meshBasicMaterial color="#0a0a12" transparent opacity={0.3} />
        </mesh>

        {/* grid */}
        <gridHelper args={[14, 28, "#2a2a35", "#15151c"]} position={[0, -0.3, 0]} />

        {CITIES.map((c, i) => (
          <CityNode key={c.name} position={c.pos} big={c.big} delay={i * 0.3} />
        ))}
        {CONNECTIONS.map(([a, b], i) => {
          const from = cityMap.get(a)!;
          const to = cityMap.get(b)!;
          return <GlowLine key={`${a}-${b}`} from={from} to={to} offset={i * 0.5} />;
        })}

        <FloatingBuilding position={[-2.2, 1.2, 1]} type="tower" delay={0} />
        <FloatingBuilding position={[2.4, 1.4, 0.8]} type="villa" delay={1.5} />
        <FloatingBuilding position={[0.3, 1.8, 1.2]} type="tower" delay={3} />
        <FloatingBuilding position={[-3.5, 1.6, 0.6]} type="villa" delay={2} />
      </group>
    </>
  );
}

export function HeroMap() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  return (
    <div
      className="absolute inset-0"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setMouse({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
    >
      <Canvas camera={{ position: [0, 1.4, 5.2], fov: 55 }} dpr={[1, 2]}>
        <Scene mouse={mouse} />
      </Canvas>
    </div>
  );
}
