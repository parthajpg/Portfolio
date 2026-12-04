import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Float } from '@react-three/drei';

function ArchitecturalNodes() {
  const ref = useRef();
  const positions = useMemo(() => {
    const count = 1400;
    const pts = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pts[i * 3] = (Math.random() - 0.5) * 11;
      pts[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pts[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.03;
      ref.current.rotation.x -= delta * 0.015;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#64748b"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        opacity={0.35}
      />
    </Points>
  );
}

function GeometricCore() {
  const outerRef = useRef();
  const innerRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.14;
      outerRef.current.rotation.x = t * 0.08;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.18;
      innerRef.current.rotation.z = t * 0.1;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.45}>
      <group position={[2.2, 0.1, 0]}>
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial color="#1d4ed8" wireframe transparent opacity={0.22} />
        </mesh>
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial
            color="#0b0f17"
            roughness={0.35}
            metalness={0.2}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      </group>
    </Float>
  );
}

function CameraRig({ mouse }) {
  const { camera } = useThree();

  useFrame(() => {
    camera.position.x += (mouse.current[0] * 0.35 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.current[1] * 0.2 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

const HeroScene = () => {
  const mouse = useRef([0, 0]);

  return (
    <div
      style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
      onMouseMove={(e) => {
        mouse.current = [
          (e.clientX / window.innerWidth) * 2 - 1,
          -(e.clientY / window.innerHeight) * 2 + 1,
        ];
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={0.9} color="#ffffff" />
        <ArchitecturalNodes />
        <GeometricCore />
        <CameraRig mouse={mouse} />
      </Canvas>
    </div>
  );
};

export default HeroScene;
