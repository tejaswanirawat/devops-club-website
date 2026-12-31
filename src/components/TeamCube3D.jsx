
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, Float } from "@react-three/drei";

function ProjectionPedestal() {
  const rings = useRef([]);
  const core = useRef();
  const platform = useRef();

  useFrame((state, delta) => {
    rings.current.forEach((ring, index) => {
      if (ring) {
        ring.rotation.z += delta * (index % 2 === 0 ? 0.25 : -0.2);
      }
    });

    if (core.current) {
      core.current.rotation.y += delta;
      core.current.rotation.x += delta * 0.5;
    }

    if (platform.current) {
      platform.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
    }
  });

  return (
    <>
      {/* Bottom metallic foundation */}
      <mesh position={[0, -2.15, 0]}>
        <cylinderGeometry args={[1.7, 1.9, 0.3, 12]} />
        <meshStandardMaterial
          color="#10172B"
          metalness={0.95}
          roughness={0.2}
        />
      </mesh>

      {/* Foundation edge */}
      <mesh position={[0, -2.0, 0]}>
        <cylinderGeometry args={[1.72, 1.72, 0.06, 64]} />
        <meshStandardMaterial
          color="#0B3150"
          emissive="#00DFFF"
          emissiveIntensity={1.8}
          metalness={0.9}
        />
      </mesh>

      {/* Main raised pedestal */}
      <group ref={platform} position={[0, -1.65, 0]}>
        <mesh>
          <cylinderGeometry args={[1.35, 1.5, 0.55, 12]} />
          <meshStandardMaterial
            color="#17243C"
            metalness={0.95}
            roughness={0.22}
          />
        </mesh>

        {/* Pedestal top */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[1.35, 1.35, 0.08, 64]} />
          <meshStandardMaterial
            color="#123B50"
            emissive="#00DFFF"
            emissiveIntensity={1.2}
            metalness={0.9}
          />
        </mesh>

        {/* Top emitter */}
        <mesh position={[0, 0.37, 0]}>
          <cylinderGeometry args={[0.65, 0.75, 0.08, 48]} />
          <meshStandardMaterial
            color="#07152B"
            metalness={1}
            roughness={0.15}
          />
        </mesh>

        {/* Central energy core */}
        <Float speed={2} floatIntensity={0.15}>
          <mesh ref={core} position={[0, 0.55, 0]}>
            <octahedronGeometry args={[0.23, 1]} />
            <meshStandardMaterial
              color="#E5FFFF"
              emissive="#00F0FF"
              emissiveIntensity={4}
              metalness={0.6}
              roughness={0.15}
            />
          </mesh>
        </Float>
      </group>

      {/* Rotating holographic rings */}
      {[1.05, 0.8, 0.55].map((radius, index) => (
        <mesh
          key={radius}
          ref={(element) => (rings.current[index] = element)}
          position={[0, -1.23 + index * 0.08, 0]}
          rotation={[Math.PI / 2, index * 0.4, 0]}
        >
          <torusGeometry args={[radius, 0.018, 12, 80]} />
          <meshStandardMaterial
            color={index === 1 ? "#FF2BD6" : "#00F0FF"}
            emissive={index === 1 ? "#FF2BD6" : "#00F0FF"}
            emissiveIntensity={3}
          />
        </mesh>
      ))}

      {/* Vertical projection beam */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.58, 0.3, 2.9, 48, 1, true]} />
        <meshBasicMaterial
          color="#00EFFF"
          transparent
          opacity={0.13}
          side={2}
          depthWrite={false}
        />
      </mesh>

      {/* Floating beam particles */}
      <Sparkles
        count={110}
        position={[0, 0.2, 0]}
        scale={[3.5, 4.5, 3.5]}
        size={2}
        speed={0.5}
        color="#9AFBFF"
      />

      {/* Lighting */}
      <pointLight
        position={[0, 1, 0]}
        intensity={18}
        color="#00F0FF"
      />
    </>
  );
}

export default function TeamCube3D({ member }) {
  return (
    <div className="relative h-[620px] w-full overflow-hidden">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.12),transparent_65%)]" />

      {/* Three-dimensional pedestal */}
      <Canvas
        camera={{ position: [0, 0, 8], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.3} />

        <pointLight
          position={[3, 4, 4]}
          intensity={35}
          color="#00F0FF"
        />

        <pointLight
          position={[-4, 2, 2]}
          intensity={25}
          color="#B43CFF"
        />

        <pointLight
          position={[0, -2, -3]}
          intensity={20}
          color="#FF2BD6"
        />

        <ProjectionPedestal />
      </Canvas>

      {/* FLOATING MEMBER HOLOGRAM */}
      <div
        key={member.id}
        className="absolute left-1/2 top-4 z-20 w-[min(420px,94%)] -translate-x-1/2 animate-[profileAppear_0.8s_ease-out]"
      >
        <div className="relative overflow-hidden border border-cyan-200/70 bg-[#07152D]/90 p-5 shadow-[0_0_40px_rgba(0,240,255,0.3),inset_0_0_25px_rgba(0,240,255,0.06)] backdrop-blur-2xl">

          {/* HUD corners */}
          <span className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-cyan-200" />
          <span className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-cyan-200" />
          <span className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-cyan-200" />
          <span className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-cyan-200" />

          {/* Scanning light */}
          <div className="pointer-events-none absolute left-0 top-0 h-px w-full animate-[profileScan_3s_linear_infinite] bg-cyan-100 shadow-[0_0_15px_3px_rgba(0,240,255,0.7)]" />

          {/* Hologram header */}
          <div className="mb-4 flex items-center justify-between border-b border-cyan-200/20 pb-3">
            <span className="font-mono text-[9px] tracking-[0.25em] text-cyan-200">
              DEVOPS // MEMBER DATABASE
            </span>

            <span className="flex items-center gap-2 font-mono text-[9px] text-[#B6FF3C]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#B6FF3C]" />
              CONNECTED
            </span>
          </div>

          {/* Member portrait */}
          <div className="relative mx-auto mb-4 h-36 w-32 overflow-hidden border border-cyan-200/70 bg-cyan-400/10 shadow-[0_0_25px_rgba(0,240,255,0.15)]">

            <div className="absolute inset-0 flex items-center justify-center text-4xl font-black text-cyan-100">
              {member.initials}
            </div>

            {member.photo && (
              <img
                src={member.photo}
                alt={member.name}
                className="relative z-10 h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            )}

            <div className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(transparent_50%,rgba(0,240,255,0.12)_50%)] bg-[length:100%_4px]" />
          </div>

          {/* Name and designation */}
          <div className="text-center">
            <p className="font-mono text-[9px] tracking-[0.3em] text-cyan-200/70">
              IDENTITY CONFIRMED
            </p>

            <h2 className="mt-2 text-2xl font-black text-white drop-shadow-[0_0_12px_rgba(0,240,255,0.5)]">
              {member.name}
            </h2>

            <p className="mt-2 font-mono text-sm font-bold tracking-widest text-cyan-200">
              {member.designation}
            </p>

            <p className="mt-1 font-mono text-[9px] tracking-widest text-white/50">
              {member.department}
            </p>
          </div>

          {/* Personal message */}
          <div className="mt-5 border-t border-cyan-200/20 pt-4">
            <p className="mb-2 font-mono text-[9px] tracking-[0.25em] text-cyan-200">
              MESSAGE FROM THE MEMBER
            </p>

            <p className="text-center text-sm leading-6 text-[#D9E8F5]">
              “{member.note}”
            </p>
          </div>

          {/* Footer */}
          <div className="mt-4 flex justify-between border-t border-cyan-200/20 pt-3 font-mono text-[8px] tracking-widest text-cyan-100/50">
            <span>SUBJECT // 00{member.id}</span>
            <span>BENNETT // DEVOPS</span>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] tracking-[0.25em] text-cyan-200/70">
        HOLOGRAPHIC PROJECTION // ACTIVE
      </div>

      <style>{`
        @keyframes profileAppear {
          0% {
            opacity: 0;
            transform: translate(-50%, 25px) scale(0.85);
            filter: blur(10px);
          }
          100% {
            opacity: 1;
            transform: translate(-50%, 0) scale(1);
            filter: blur(0);
          }
        }

        @keyframes profileScan {
          0% {
            top: 0;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
