import React, { useMemo, useRef, useState } from 'react';
import { Canvas, ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Target, Info } from 'lucide-react';
import { gymConfig, MuscleGroupData } from '../../data/gymConfig';
import {
  MUSCLE_ZONE_INDEX,
  classifyMuscleAtPoint,
  createAthleteMaterial,
  getAthleteMeshData,
} from '../../three/muscularModel';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AnatomyFigure3DProps {
  view: 'front' | 'back';
  activeMuscle: MuscleGroupData['id'];
  onHoverMuscle: (id: MuscleGroupData['id'] | null) => void;
  onSelectMuscle: (id: MuscleGroupData['id']) => void;
  ariaLabel: string;
}

const AnatomyScene: React.FC<{
  view: 'front' | 'back';
  activeMuscle: MuscleGroupData['id'];
  onHoverMuscle: (id: MuscleGroupData['id'] | null) => void;
  onSelectMuscle: (id: MuscleGroupData['id']) => void;
  reducedMotion: boolean;
}> = ({ view, activeMuscle, onHoverMuscle, onSelectMuscle, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const athleteData = useMemo(() => getAthleteMeshData(), []);
  const { material, uniforms } = useMemo(
    () => createAthleteMaterial({ activeMuscle, veinIntensity: 0.28 }),
    []
  );

  // Sync highlighted anatomical zone directly into shader uniform
  uniforms.uActiveMuscle.value = MUSCLE_ZONE_INDEX[activeMuscle];

  const baseRotY = view === 'front' ? 0 : Math.PI;

  useFrame(({ clock, pointer }) => {
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    uniforms.uTime.value = t;
    if (groupRef.current) {
      const sway = reducedMotion ? 0 : Math.sin(t * 0.7) * 0.06;
      const targetRotY = baseRotY + sway + pointer.x * 0.22;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.08;
    }
  });

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const localPoint = groupRef.current
      ? groupRef.current.worldToLocal(e.point.clone())
      : e.point;
    const hitZone = classifyMuscleAtPoint(localPoint, view);
    if (hitZone) {
      document.body.style.cursor = 'pointer';
      onHoverMuscle(hitZone);
    } else {
      document.body.style.cursor = 'auto';
      onHoverMuscle(null);
    }
  };

  const handlePointerOut = () => {
    document.body.style.cursor = 'auto';
    onHoverMuscle(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const localPoint = groupRef.current
      ? groupRef.current.worldToLocal(e.point.clone())
      : e.point;
    const hitZone = classifyMuscleAtPoint(localPoint, view);
    if (hitZone) {
      onSelectMuscle(hitZone);
    }
  };

  return (
    <>
      <ambientLight intensity={0.62} />
      <directionalLight position={[2.6, 4.0, 4.0]} intensity={2.4} color="#FFFFFF" />
      <directionalLight position={[-3.2, 2.0, 2.0]} intensity={1.3} color="#CBD5E1" />
      <directionalLight position={[-2.5, 2.5, -3.5]} intensity={2.8} color="#C6FF36" />
      <directionalLight position={[2.5, -1.0, -3.2]} intensity={2.0} color="#C6FF36" />

      <group ref={groupRef} rotation={[0, baseRotY, 0]} position={[0, -0.02, 0]}>
        <mesh
          geometry={athleteData.geometry}
          material={material}
          onPointerMove={handlePointerMove}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.75, 0]}>
          <ringGeometry args={[0.68, 0.71, 48]} />
          <meshBasicMaterial color="#C6FF36" transparent opacity={0.32} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </>
  );
};

const AnatomyFigure3D: React.FC<AnatomyFigure3DProps> = ({
  view,
  activeMuscle,
  onHoverMuscle,
  onSelectMuscle,
  ariaLabel,
}) => {
  const reducedMotion = useReducedMotion();

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className="relative h-[340px] sm:h-[400px] w-full select-none"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.08, 4.25], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <AnatomyScene
          view={view}
          activeMuscle={activeMuscle}
          onHoverMuscle={onHoverMuscle}
          onSelectMuscle={onSelectMuscle}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
};

export const MuscleExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<MuscleGroupData['id']>('chest');
  const [hoveredId, setHoveredId] = useState<MuscleGroupData['id'] | null>(null);

  const activeId = hoveredId ?? selectedId;
  const activeMuscle =
    gymConfig.muscleExplorer.find((m) => m.id === activeId) ?? gymConfig.muscleExplorer[0];

  const activeView = activeMuscle.view;

  const handleSelect = (id: MuscleGroupData['id']) => {
    setSelectedId(id);
    setHoveredId(null);
  };

  return (
    <section
      id="muscle-explorer"
      className="relative border-t border-white/10 bg-[#111316] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-12 sm:mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#C6FF36]">
              04 · INTERACTIVE ANATOMY GUIDE
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-white">
              UNDERSTAND YOUR BODY.
              <span className="mt-1 block text-[#C6FF36]">TRAIN WITH PURPOSE.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#A1A1AA]">
            Select any muscle group on the 3D anatomical figures or quick-select bar to inspect
            target training mechanics and foundational gym movements.
          </p>
        </div>

        {/* Interactive Explorer Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: 3D Front & Back Anatomical Figures */}
          <div className="lg:col-span-6 rounded-sm border border-white/10 bg-[#08090B] p-5 sm:p-8">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]">
                ANATOMICAL MAP · {activeView === 'front' ? 'ANTERIOR (FRONT)' : 'POSTERIOR (BACK)'}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleSelect('chest')}
                  className={`rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    activeView === 'front'
                      ? 'bg-[#C6FF36] text-[#08090B]'
                      : 'border border-white/15 text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Front
                </button>
                <button
                  type="button"
                  onClick={() => handleSelect('back')}
                  className={`rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    activeView === 'back'
                      ? 'bg-[#C6FF36] text-[#08090B]'
                      : 'border border-white/15 text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  Back
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-6 items-center">
              {/* ANTERIOR (FRONT) 3D MODEL */}
              <div className="flex flex-col items-center">
                <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
                  FRONT
                </span>
                <AnatomyFigure3D
                  view="front"
                  activeMuscle={activeId}
                  onHoverMuscle={setHoveredId}
                  onSelectMuscle={handleSelect}
                  ariaLabel="Anterior human muscular anatomy diagram"
                />
              </div>

              {/* POSTERIOR (BACK) 3D MODEL */}
              <div className="flex flex-col items-center">
                <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
                  BACK
                </span>
                <AnatomyFigure3D
                  view="back"
                  activeMuscle={activeId}
                  onHoverMuscle={setHoveredId}
                  onSelectMuscle={handleSelect}
                  ariaLabel="Posterior human muscular anatomy diagram"
                />
              </div>
            </div>
          </div>

          {/* Right: Muscle Selector Pills + Detailed Training Card */}
          <div className="lg:col-span-6 space-y-6">
            {/* Quick-Select Muscle Group Grid */}
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A1A1AA]">
                SELECT MUSCLE GROUP (9 ZONES)
              </p>
              <div className="flex flex-wrap gap-2">
                {gymConfig.muscleExplorer.map((muscle) => {
                  const selected = activeMuscle.id === muscle.id;
                  return (
                    <button
                      key={muscle.id}
                      type="button"
                      onClick={() => handleSelect(muscle.id)}
                      onMouseEnter={() => setHoveredId(muscle.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className={`rounded-sm px-3.5 py-2 font-display text-xs font-bold uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6FF36] ${
                        selected
                          ? 'bg-[#C6FF36] text-[#08090B] shadow-[0_0_20px_rgba(198,255,54,0.22)]'
                          : 'border border-white/10 bg-[#17191D] text-[#A1A1AA] hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {muscle.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Muscle Details Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMuscle.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="rounded-sm border border-white/10 bg-[#17191D] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6FF36]">
                      {activeMuscle.anatomicalRegion}
                    </span>
                    <h3 className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                      {activeMuscle.name}
                    </h3>
                  </div>
                  <span className="rounded-sm border border-[#C6FF36]/40 bg-[#C6FF36]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6FF36]">
                    {activeMuscle.view} view
                  </span>
                </div>

                {/* Training Focus */}
                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF36]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
                        Training Focus
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">
                        {activeMuscle.focus}
                      </p>
                    </div>
                  </div>

                  {/* Example Exercises */}
                  <div className="flex items-start gap-3">
                    <Dumbbell className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF36]" />
                    <div className="w-full">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
                        Key Exercises
                      </p>
                      <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {activeMuscle.exercises.map((exercise) => (
                          <li
                            key={exercise}
                            className="rounded-sm border border-white/10 bg-[#111316] px-3 py-2.5 text-xs font-medium text-white"
                          >
                            {exercise}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Execution Cue */}
                  <div className="rounded-sm border border-white/10 bg-[#08090B]/70 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6FF36]">
                      Form &amp; Execution Cue
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#A1A1AA]">
                      {activeMuscle.trainingTip}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Educational disclaimer */}
            <p className="flex items-center gap-2 text-xs text-[#A1A1AA]/80">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#C6FF36]" />
              Educational strength-training reference only. Always warm up properly and ask our
              floor trainers for technique feedback.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
