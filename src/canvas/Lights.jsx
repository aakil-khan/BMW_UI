import { Environment } from "@react-three/drei";

export default function Lights({ darkMode }) {
  return (
    <>
      {/* Main soft light */}
      <ambientLight
        intensity={darkMode ? 0.8 : 1.2}
      />

      {/* Large studio light */}
      <directionalLight
        position={[5, 8, 6]}
        intensity={darkMode ? 3 : 2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      {/* Front fill */}
      <directionalLight
        position={[-5, 4, 8]}
        intensity={darkMode ? 1.5 : 1.2}
      />

      {/* Rim light */}
      <pointLight
        position={[0, 5, -6]}
        intensity={darkMode ? 3 : 1.8}
      />

      {/* Side light */}
      <pointLight
        position={[6, 3, 2]}
        intensity={darkMode ? 2 : 1.2}
      />

      <Environment
        preset="studio"
        environmentIntensity={darkMode ? 0.5 : 0.65}
      />
    </>
  );
}