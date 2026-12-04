/* eslint-disable react/no-unknown-property */
'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import './Lanyard.css';

// Synchronous CanvasTexture so `map` is never null on first render
const useCardTexture = (avatarUrl, name, role) => {
  const { canvas, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1536;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return { canvas: c, texture: t };
  }, []);

  useEffect(() => {
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const drawCard = (img = null) => {
      const W = 1024;
      const H = 1536;

      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(0.55, '#070b14');
      grad.addColorStop(1, '#111827');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 18;
      ctx.strokeRect(28, 28, W - 56, H - 56);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 6;
      ctx.strokeRect(48, 48, W - 96, H - 96);

      ctx.fillStyle = '#38bdf8';
      ctx.font = '800 44px Manrope, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PORTFOLIO CMS', W / 2, 160);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 28px Manrope, system-ui, sans-serif';
      ctx.fillText('ADMIN ACCESS PASS', W / 2, 212);

      const boxSize = 440;
      const boxX = (W - boxSize) / 2;
      const boxY = 290;

      ctx.save();
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(boxX, boxY, boxSize, boxSize, 36);
      } else {
        ctx.rect(boxX, boxY, boxSize, boxSize);
      }
      ctx.clip();

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(boxX, boxY, boxSize, boxSize);

      if (img) {
        const scale = Math.max(boxSize / img.width, boxSize / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        const dx = boxX + (boxSize - dw) / 2;
        const dy = boxY + (boxSize - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
      } else {
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath();
        ctx.arc(W / 2, boxY + 170, 82, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(W / 2, boxY + 370, 130, Math.PI, 0);
        ctx.fill();
      }
      ctx.restore();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 8;
      ctx.strokeRect(boxX, boxY, boxSize, boxSize);

      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 72px Manrope, system-ui, sans-serif';
      ctx.fillText(name || 'Parthasarathy', W / 2, 860);

      ctx.fillStyle = '#10b981';
      ctx.font = '700 44px Manrope, system-ui, sans-serif';
      ctx.fillText(role || 'Java Developer', W / 2, 932);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(140, 1020);
      ctx.lineTo(W - 140, 1020);
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      for (let i = 0; i < 42; i++) {
        if (Math.sin(i * 1.5) > -0.2) {
          ctx.fillRect(156 + i * 17, 1130, Math.abs(Math.cos(i)) * 7 + 4, 150);
        }
      }

      texture.needsUpdate = true;
    };

    // Draw immediately so card is never blank on frame 1
    drawCard(null);

    if (avatarUrl) {
      const img = new Image();
      img.src = avatarUrl;
      img.onload = () => drawCard(img);
    }
  }, [canvas, texture, avatarUrl, name, role]);

  return texture;
};

export default function Lanyard({
  position = [0, 0, 15],
  fov = 20,
  transparent = true,
  avatarUrl = '/avatar.jpg',
  name = 'Parthasarathy',
  role = 'Java Developer'
}) {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="lanyard-wrapper">
      <Canvas
        camera={{ position, fov }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ alpha: transparent, antialias: true }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)}
      >
        <ambientLight intensity={2.2} />
        <directionalLight position={[4, 6, 8]} intensity={1.4} />
        <LanyardRig avatarUrl={avatarUrl} name={name} role={role} />
      </Canvas>
    </div>
  );
}

const ANCHOR = new THREE.Vector3(0, 2.45, 0);
const SEGMENT_LENGTH = 0.46;
const NODE_COUNT = 5;
const ROPE_COLORS = ['#10b981', '#06b6d4', '#0ea5e9', '#2563eb'];
const UP = new THREE.Vector3(0, 1, 0);

function LanyardRig({ avatarUrl, name, role }) {
  const cardGroupRef = useRef();
  const segmentRefs = useRef([]);

  const cardTexture = useCardTexture(avatarUrl, name, role);

  const nodes = useRef(
    Array.from({ length: NODE_COUNT }, (_, i) => ({
      pos: new THREE.Vector3(0, ANCHOR.y - i * SEGMENT_LENGTH, 0),
      old: new THREE.Vector3(0, ANCHOR.y - i * SEGMENT_LENGTH, 0)
    }))
  );

  const [dragged, setDragged] = useState(false);
  const [hovered, setHovered] = useState(false);
  const dragOffset = useRef(new THREE.Vector3());
  const targetDragPos = useRef(new THREE.Vector3());
  const rayVec = useMemo(() => new THREE.Vector3(), []);
  const dirVec = useMemo(() => new THREE.Vector3(), []);
  const segDir = useMemo(() => new THREE.Vector3(), []);
  const midPt = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
  }, [hovered, dragged]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.033);
    const list = nodes.current;

    for (let i = 1; i < NODE_COUNT; i++) {
      const n = list[i];
      const vx = (n.pos.x - n.old.x) * 0.96;
      const vy = (n.pos.y - n.old.y) * 0.96;
      const vz = (n.pos.z - n.old.z) * 0.96;
      n.old.copy(n.pos);
      n.pos.x += vx;
      n.pos.y += vy - 18 * dt * dt;
      n.pos.z += vz;
    }

    if (dragged) {
      rayVec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dirVec.copy(rayVec).sub(state.camera.position).normalize();
      rayVec.copy(state.camera.position).add(dirVec.multiplyScalar(state.camera.position.length()));
      targetDragPos.current.copy(rayVec).sub(dragOffset.current);
      targetDragPos.current.x = THREE.MathUtils.clamp(targetDragPos.current.x, -4.5, 4.5);
      targetDragPos.current.y = THREE.MathUtils.clamp(targetDragPos.current.y, -1.6, 2.2);
      targetDragPos.current.z = THREE.MathUtils.clamp(targetDragPos.current.z, -1.5, 1.5);
      list[NODE_COUNT - 1].pos.copy(targetDragPos.current);
    }

    for (let iter = 0; iter < 10; iter++) {
      list[0].pos.copy(ANCHOR);
      if (dragged) {
        list[NODE_COUNT - 1].pos.copy(targetDragPos.current);
      }

      for (let i = 0; i < NODE_COUNT - 1; i++) {
        const a = list[i].pos;
        const b = list[i + 1].pos;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dz = b.z - a.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.0001;
        const diff = (dist - SEGMENT_LENGTH) / dist;

        if (i === 0) {
          b.x -= dx * diff;
          b.y -= dy * diff;
          b.z -= dz * diff;
        } else if (dragged && i + 1 === NODE_COUNT - 1) {
          a.x += dx * diff;
          a.y += dy * diff;
          a.z += dz * diff;
        } else {
          a.x += dx * diff * 0.5;
          a.y += dy * diff * 0.5;
          a.z += dz * diff * 0.5;
          b.x -= dx * diff * 0.5;
          b.y -= dy * diff * 0.5;
          b.z -= dz * diff * 0.5;
        }
      }
    }

    // Update each 3D rope cylinder segment
    for (let i = 0; i < NODE_COUNT - 1; i++) {
      const mesh = segmentRefs.current[i];
      if (!mesh) continue;
      const a = list[i].pos;
      const b = list[i + 1].pos;
      midPt.addVectors(a, b).multiplyScalar(0.5);
      segDir.subVectors(b, a);
      const len = segDir.length() || 0.001;
      segDir.normalize();
      mesh.position.copy(midPt);
      mesh.scale.set(1, len + 0.04, 1);
      mesh.quaternion.setFromUnitVectors(UP, segDir);
    }

    // Update card transform from bottom clamp node
    const clampNode = list[NODE_COUNT - 1];
    const prevNode = list[NODE_COUNT - 2];
    if (cardGroupRef.current) {
      cardGroupRef.current.position.set(clampNode.pos.x, clampNode.pos.y - 1.02, clampNode.pos.z);

      const swingX = (clampNode.pos.x - prevNode.pos.x) * 0.9;
      const swingZ = (clampNode.pos.z - prevNode.pos.z) * 0.9;
      const velX = clampNode.pos.x - clampNode.old.x;
      cardGroupRef.current.rotation.z = THREE.MathUtils.lerp(cardGroupRef.current.rotation.z, swingX, 0.2);
      cardGroupRef.current.rotation.x = THREE.MathUtils.lerp(cardGroupRef.current.rotation.x, -swingZ, 0.2);
      cardGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        cardGroupRef.current.rotation.y,
        THREE.MathUtils.clamp(velX * 2.5, -0.5, 0.5),
        0.12
      );
    }
  });

  return (
    <>
      {/* Top Anchor Hardware */}
      <mesh position={[ANCHOR.x, ANCHOR.y, ANCHOR.z]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#10b981" metalness={0.4} roughness={0.3} />
      </mesh>

      {/* Green-to-Blue 3D Rope Segments */}
      {ROPE_COLORS.map((color, i) => (
        <mesh
          key={color}
          ref={(el) => {
            segmentRefs.current[i] = el;
          }}
        >
          <cylinderGeometry args={[0.045, 0.045, 1, 12]} />
          <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} />
        </mesh>
      ))}

      {/* Interactive Hanging ID Card */}
      <group
        ref={cardGroupRef}
        scale={1.55}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onPointerUp={(e) => {
          e.target.releasePointerCapture(e.pointerId);
          setDragged(false);
        }}
        onPointerDown={(e) => {
          e.target.setPointerCapture(e.pointerId);
          const clampPos = nodes.current[NODE_COUNT - 1].pos;
          dragOffset.current.copy(e.point).sub(clampPos);
          setDragged(true);
        }}
      >
        <mesh>
          <boxGeometry args={[0.8, 1.2, 0.04]} />
          <meshStandardMaterial
            map={cardTexture}
            roughness={0.6}
            metalness={0.05}
          />
        </mesh>
        {/* Metallic clip */}
        <mesh position={[0, 0.63, 0]}>
          <boxGeometry args={[0.14, 0.08, 0.06]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.2} />
        </mesh>
        {/* Clamp ring */}
        <mesh position={[0, 0.69, 0]}>
          <torusGeometry args={[0.08, 0.022, 10, 20]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.25} />
        </mesh>
      </group>
    </>
  );
}
