import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import { useRef } from "react";

import BMWModel from "./BMWModel";
import Lights from "./Lights";

function Scene({ darkMode, controlsRef }) {
  return (
    <>
      {/* BMW Model */}
      <BMWModel />

      {/* Lighting */}
      <Lights darkMode={darkMode} />

      {/* Stage */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.5, 0]}
      >
        <planeGeometry args={[30, 30]} />

        <meshStandardMaterial
          color={darkMode ? "#0b0d10" : "#cfd1d4"}
          roughness={darkMode ? 0.3 : 0.4}
          metalness={0.35}
        />
      </mesh>

      {/* BMW Shadow */}
      <ContactShadows
        position={[0, -1.48, 0]}
        opacity={darkMode ? 0.45 : 0.25}
        scale={10}
        blur={3}
        far={4}
        resolution={512}
      />

      {/* Camera Controls */}
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        autoRotate={false}
        minDistance={5}
        maxDistance={15}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, -0.8, 0]}
      />
    </>
  );
}

export default function Showroom({ darkMode }) {
  const controlsRef = useRef();

  const zoomIn = () => {
    if (!controlsRef.current) return;

    controlsRef.current.dollyIn(1.2);
    controlsRef.current.update();
  };

  const zoomOut = () => {
    if (!controlsRef.current) return;

    controlsRef.current.dollyOut(1.2);
    controlsRef.current.update();
  };

  return (
    <div className="relative h-[500px] w-full overflow-hidden md:h-[600px]">
      {/* 3D Canvas */}

      <Canvas
        camera={{
          position: [6, 2.5, 7],
          fov: 40,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <Scene
          darkMode={darkMode}
          controlsRef={controlsRef}
        />
      </Canvas>

      {/* Zoom Controls */}

      <div className="absolute right-6 top-6 z-20 flex flex-col gap-2">
        <button
          onClick={zoomIn}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-current/20 bg-black/10 text-xl backdrop-blur-md transition hover:scale-105"
          aria-label="Zoom in"
        >
          +
        </button>

        <button
          onClick={zoomOut}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-current/20 bg-black/10 text-xl backdrop-blur-md transition hover:scale-105"
          aria-label="Zoom out"
        >
          −
        </button>
      </div>
    </div>
  );
}