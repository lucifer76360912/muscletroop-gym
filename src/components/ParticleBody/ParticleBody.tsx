import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createAthleteMaterial, getAthleteMeshData } from '../../three/muscularModel';

interface ParticleBodyProps {
  isMobile: boolean;
  reducedMotion: boolean;
  scrollProgress: number;
}

const AthleteHeroScene: React.FC<{
  isMobile: boolean;
  reducedMotion: boolean;
  scrollProgress: number;
}> = ({ isMobile, reducedMotion, scrollProgress }) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const shardsRef = useRef<THREE.InstancedMesh>(null);
  const dustRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const athleteData = useMemo(() => getAthleteMeshData(), []);
  const { material: athleteMaterial, uniforms } = useMemo(
    () => createAthleteMaterial({ activeMuscle: null, veinIntensity: 1.25 }),
    []
  );

  // Use sampled surface vertices for subtle floating energy shards around the sculpted 3D physique
  const shards = useMemo(() => {
    const raw = athleteData.particleSamples;
    const step = isMobile ? 3 : 1;
    const list: Array<{
      base: THREE.Vector3;
      normal: THREE.Vector3;
      scatter: THREE.Vector3;
      scale: number;
      phase: number;
      isLime: boolean;
    }> = [];

    let seed = 777;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < raw.length; i += step) {
      const s = raw[i];
      // Offset particles slightly outward from the sculpted mesh surface
      const offset = 0.03 + rand() * 0.14;
      const base = s.pos.clone().addScaledVector(s.normal, offset);
      list.push({
        base,
        normal: s.normal,
        scatter: new THREE.Vector3(
          (rand() - 0.5) * 3.4,
          (rand() - 0.5) * 3.0,
          (rand() - 0.5) * 2.4
        ),
        scale: 0.008 + rand() * 0.012,
        phase: rand() * Math.PI * 2,
        isLime: s.isLime || rand() < 0.38,
      });
    }
    return list;
  }, [athleteData, isMobile]);

  const dustCount = isMobile ? 120 : 280;
  const dustGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(dustCount * 3);
    let s = 4242;
    const r = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
    for (let i = 0; i < dustCount; i++) {
      positions[i * 3] = (r() - 0.5) * 4.8;
      positions[i * 3 + 1] = (r() - 0.5) * 4.6;
      positions[i * 3 + 2] = (r() - 0.5) * 3.2;
    }
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, [dustCount]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpVec = useMemo(() => new THREE.Vector3(), []);
  const pointerWorld = useMemo(() => new THREE.Vector3(), []);
  const limeColor = useMemo(() => new THREE.Color('#C6FF36'), []);
  const silverColor = useMemo(() => new THREE.Color('#CBD5E1'), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    if (!shardsRef.current) return;
    for (let i = 0; i < shards.length; i++) {
      shardsRef.current.setColorAt(i, shards[i].isLime ? limeColor : silverColor);
    }
    if (shardsRef.current.instanceColor) {
      shardsRef.current.instanceColor.needsUpdate = true;
    }
  }, [shards, limeColor, silverColor]);

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    uniforms.uTime.value = t;

    const disperse = Math.min(1, Math.max(0, scrollProgress * 1.35));

    if (groupRef.current) {
      // Smooth athletic idle sway + responsive cursor look
      const targetRotY = (reducedMotion ? 0.16 : Math.sin(t * 0.35) * 0.28 + 0.12) + pointer.x * 0.38;
      const targetRotX = pointer.y * -0.1;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.055;
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.055;

      // Subtle breathing pulse
      const breath = reducedMotion ? 1 : 1 + Math.sin(t * 1.35) * 0.012;
      groupRef.current.scale.setScalar(breath);
    }

    if (meshRef.current) {
      // Fade/recede core physique cleanly during scroll dispersion
      const scaleOut = Math.max(0.001, 1 - disperse * 0.45);
      meshRef.current.scale.setScalar(scaleOut);
      athleteMaterial.opacity = Math.max(0, 1 - disperse * 1.15);
      athleteMaterial.transparent = disperse > 0.01;
    }

    if (dustRef.current && !reducedMotion) {
      dustRef.current.rotation.y = t * 0.03;
    }

    if (!shardsRef.current) return;
    pointerWorld.set(pointer.x * 1.35, pointer.y * 1.5, 0.3);

    for (let i = 0; i < shards.length; i++) {
      const p = shards[i];
      const floatAmt = reducedMotion ? 0 : Math.sin(t * 1.4 + p.phase) * 0.018;
      tmpVec.copy(p.base).addScaledVector(p.normal, floatAmt);

      if (disperse > 0.001) {
        tmpVec.addScaledVector(p.scatter, disperse * disperse);
      }

      if (!reducedMotion && !isMobile) {
        const dx = tmpVec.x - pointerWorld.x;
        const dy = tmpVec.y - pointerWorld.y;
        const distSq = dx * dx + dy * dy;
        const rad = 0.55;
        if (distSq < rad * rad && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / rad) * 0.18;
          tmpVec.x += (dx / dist) * force;
          tmpVec.y += (dy / dist) * force;
          tmpVec.z += force * 0.5;
          tempColor.copy(limeColor);
          shardsRef.current.setColorAt(i, tempColor);
        } else if (i % 3 === 0) {
          shardsRef.current.setColorAt(i, p.isLime ? limeColor : silverColor);
        }
      }

      dummy.position.copy(tmpVec);
      dummy.rotation.set(p.phase + t * 0.4, p.phase * 1.2 + t * 0.3, 0);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      shardsRef.current.setMatrixAt(i, dummy.matrix);
    }

    shardsRef.current.instanceMatrix.needsUpdate = true;
    if (!reducedMotion && !isMobile && shardsRef.current.instanceColor) {
      shardsRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Studio three-point + lime rim lighting matching the MUSCLETROOP 3D reference sheet */}
      <ambientLight intensity={0.55} />
      <directionalLight position={[2.8, 4.2, 4.0]} intensity={2.4} color="#FFFFFF" />
      <directionalLight position={[-3.5, 2.2, 1.5]} intensity={1.15} color="#94A3B8" />
      <directionalLight position={[-2.4, 2.8, -3.5]} intensity={3.2} color="#C6FF36" />
      <directionalLight position={[2.6, -1.2, -3.2]} intensity={2.2} color="#C6FF36" />
      <pointLight position={[0, 0.8, 2.6]} intensity={1.35} color="#E2E8F0" />

      <group ref={groupRef} position={[0, -0.02, 0]}>
        {/* Sculpted Realistic 3D Athletic Physique */}
        <mesh
          ref={meshRef}
          geometry={athleteData.geometry}
          material={athleteMaterial}
          castShadow
          receiveShadow
        />

        {/* Subtle orbiting electric-lime energy shards */}
        <instancedMesh ref={shardsRef} args={[undefined, undefined, shards.length]}>
          <tetrahedronGeometry args={[1, 0]} />
          <meshStandardMaterial roughness={0.25} metalness={0.6} emissive="#0B0F08" />
        </instancedMesh>

        {/* Ground ring accent */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.75, 0]}>
          <ringGeometry args={[0.78, 0.81, 64]} />
          <meshBasicMaterial
            color="#C6FF36"
            transparent
            opacity={Math.max(0, 0.35 * (1 - scrollProgress * 1.5))}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <points ref={dustRef} geometry={dustGeometry}>
        <pointsMaterial
          size={isMobile ? 0.02 : 0.015}
          color="#94A3B8"
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </>
  );
};

const WebGLFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center">
    <div className="relative h-72 w-72 sm:h-96 sm:w-96 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-[#C6FF36]/10 blur-3xl animate-pulse" />
      <svg viewBox="0 0 260 280" className="h-full w-full" fill="none">
        <path
          d="M130 26 C144 26 154 37 154 52 C154 66 144 76 130 76 C116 76 106 66 106 52 C106 37 116 26 130 26Z"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <path
          d="M92 86 L130 78 L168 86 L212 104 L224 166 L216 232 L192 232 L188 164 L172 132 L162 248 L98 248 L88 132 L72 164 L68 232 L44 232 L36 166 L48 104 Z"
          stroke="#C6FF36"
          strokeWidth="1.4"
          fill="rgba(198,255,54,0.04)"
        />
      </svg>
    </div>
  </div>
);

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const ParticleBody: React.FC<ParticleBodyProps> = ({
  isMobile,
  reducedMotion,
  scrollProgress,
}) => {
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    setHasWebGL(detectWebGL());
  }, []);

  if (!hasWebGL) {
    return <WebGLFallback />;
  }

  return (
    <div className="relative h-full w-full select-none">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_54%_45%,rgba(198,255,54,0.12),transparent_58%)]"
        aria-hidden="true"
      />
      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 2]}
        camera={{ position: [0, 0.14, isMobile ? 4.8 : 4.25], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <AthleteHeroScene
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
        />
      </Canvas>
    </div>
  );
};
