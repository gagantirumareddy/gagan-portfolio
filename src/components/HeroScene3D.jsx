import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

function ProcessorPins() {
  const pins = useMemo(() => {
    const items = [];
    const countPerSide = 8;
    const span = 1.3;
    const offset = 0.88;
    for (let i = 0; i < countPerSide; i++) {
      const t = -span / 2 + (span / (countPerSide - 1)) * i;
      items.push({ pos: [t, -0.06, offset], rot: [0, 0, 0] });
      items.push({ pos: [t, -0.06, -offset], rot: [0, 0, 0] });
      items.push({ pos: [offset, -0.06, t], rot: [0, Math.PI / 2, 0] });
      items.push({ pos: [-offset, -0.06, t], rot: [0, Math.PI / 2, 0] });
    }
    return items;
  }, []);

  return (
    <group>
      {pins.map((pin, idx) => (
        <mesh key={idx} position={pin.pos} rotation={pin.rot}>
          <boxGeometry args={[0.055, 0.04, 0.16]} />
          <meshStandardMaterial color="#d4a359" metalness={0.85} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function CircuitTraces() {
  const traces = useMemo(
    () => [
      [
        [-2.1, 0.03, -1.2],
        [-1.3, 0.03, -1.2],
        [-0.95, 0.03, -0.85],
      ],
      [
        [2.1, 0.03, -1.0],
        [1.35, 0.03, -1.0],
        [0.95, 0.03, -0.6],
      ],
      [
        [-2.0, 0.03, 1.1],
        [-1.2, 0.03, 1.1],
        [-0.9, 0.03, 0.75],
      ],
      [
        [2.1, 0.03, 1.2],
        [1.25, 0.03, 1.2],
        [0.9, 0.03, 0.8],
      ],
      [
        [-0.5, 0.03, 1.9],
        [-0.5, 0.03, 1.25],
        [-0.25, 0.03, 0.95],
      ],
      [
        [0.6, 0.03, -1.9],
        [0.6, 0.03, -1.2],
        [0.35, 0.03, -0.95],
      ],
    ],
    []
  );

  return (
    <group>
      {traces.map((pts, idx) => (
        <Line
          key={idx}
          points={pts}
          color={idx % 2 === 0 ? '#B7FF4A' : '#c98b42'}
          lineWidth={1.6}
          transparent
          opacity={0.75}
        />
      ))}
    </group>
  );
}

function SignalWave() {
  const lineRef = useRef(null);
  const count = 48;

  const basePoints = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const x = -2.2 + (4.4 * i) / (count - 1);
      arr.push(new THREE.Vector3(x, 0.85, -1.4));
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    const t = clock.getElapsedTime();
    const positions = lineRef.current.geometry.attributes.position;
    if (!positions) return;
    for (let i = 0; i < count; i++) {
      const x = -2.2 + (4.4 * i) / (count - 1);
      const y = 0.95 + Math.sin(x * 2.4 - t * 2.6) * 0.18;
      positions.setXYZ(i, x, y, -1.35);
    }
    positions.needsUpdate = true;
  });

  return (
    <line ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={new Float32Array(basePoints.flatMap((p) => [p.x, p.y, p.z]))}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#B7FF4A" transparent opacity={0.65} />
    </line>
  );
}

function DataParticles() {
  const pointsRef = useRef(null);
  const count = 130;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 7.5;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 4.2;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5.0;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#B7FF4A"
        size={0.038}
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

function EngineeringRig() {
  const rigRef = useRef(null);
  const coreRef = useRef(null);

  useFrame((state, delta) => {
    if (rigRef.current) {
      const targetX = 0.42 + state.pointer.y * 0.14;
      const targetY = -0.35 + state.pointer.x * 0.25;
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetX,
        delta * 3
      );
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetY,
        delta * 3
      );
    }

    if (coreRef.current) {
      const pulse = 0.75 + Math.sin(state.clock.getElapsedTime() * 2.4) * 0.25;
      coreRef.current.material.emissiveIntensity = pulse;
    }
  });

  return (
    <group ref={rigRef} rotation={[0.42, -0.35, 0.06]} position={[0, -0.15, 0]}>
      {/* Main PCB Board */}
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[4.6, 0.12, 4.0]} />
        <meshStandardMaterial color="#0d1710" metalness={0.35} roughness={0.65} />
      </mesh>

      {/* PCB Rim Accent */}
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[4.64, 0.04, 4.04]} />
        <meshStandardMaterial
          color="#16291a"
          emissive="#B7FF4A"
          emissiveIntensity={0.12}
          roughness={0.5}
        />
      </mesh>

      <CircuitTraces />

      {/* Central Microprocessor Package */}
      <group position={[0, 0.06, 0]}>
        <mesh>
          <boxGeometry args={[1.65, 0.14, 1.65]} />
          <meshStandardMaterial color="#141815" metalness={0.6} roughness={0.35} />
        </mesh>

        {/* Brushed Heatspreader */}
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[1.28, 0.08, 1.28]} />
          <meshStandardMaterial color="#232924" metalness={0.85} roughness={0.25} />
        </mesh>

        {/* Glowing Silicon Core */}
        <mesh ref={coreRef} position={[0, 0.15, 0]}>
          <boxGeometry args={[0.56, 0.03, 0.56]} />
          <meshStandardMaterial
            color="#B7FF4A"
            emissive="#B7FF4A"
            emissiveIntensity={0.9}
            roughness={0.2}
          />
        </mesh>

        <ProcessorPins />
      </group>

      {/* Surface-Mount Capacitors & Inductors on PCB */}
      {[
        [-1.6, 0.06, -1.2],
        [-1.6, 0.06, -0.8],
        [1.55, 0.06, 0.9],
        [1.55, 0.06, 1.3],
      ].map((pos, i) => (
        <mesh key={i} position={pos}>
          <cylinderGeometry args={[0.12, 0.12, 0.22, 18]} />
          <meshStandardMaterial color="#2a312c" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}

      {/* Secondary IC / Memory Modules */}
      <mesh position={[-1.45, 0.02, 0.9]}>
        <boxGeometry args={[0.68, 0.1, 0.95]} />
        <meshStandardMaterial color="#171d18" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[1.45, 0.02, -0.95]}>
        <boxGeometry args={[0.72, 0.1, 0.65]} />
        <meshStandardMaterial color="#171d18" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Floating Electronic Components */}
      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.45}>
        <mesh position={[-1.65, 0.95, 0.4]} rotation={[0.6, 0.4, 0]}>
          <torusGeometry args={[0.2, 0.055, 12, 24]} />
          <meshStandardMaterial
            color="#d4a359"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[1.65, 0.85, -0.3]} rotation={[0.3, 0.7, 0.2]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color="#B7FF4A"
            emissive="#B7FF4A"
            emissiveIntensity={0.45}
            wireframe
          />
        </mesh>
      </Float>

      <SignalWave />
    </group>
  );
}

export default function HeroScene3D({ inView = true, eventSource }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.25, 5.4], fov: 45 }}
      frameloop={inView ? 'always' : 'demand'}
      eventSource={eventSource}
      eventPrefix="client"
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.35} color="#f5f5f0" />
      <pointLight position={[-3, 2.5, 2]} intensity={1.8} color="#B7FF4A" />
      <pointLight position={[3, -1, -2]} intensity={0.9} color="#74b830" />

      <EngineeringRig />
      <DataParticles />
    </Canvas>
  );
}
