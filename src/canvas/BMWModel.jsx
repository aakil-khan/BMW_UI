import { useGLTF } from "@react-three/drei";
import bmwModel from "../assets/bmw-m4.glb";

export default function BMWModel() {
  const { scene } = useGLTF(bmwModel);

  return (
    <primitive
      object={scene}
      scale={0.45}
      position={[0, -1.5, 0]}
      rotation={[0, Math.PI / 2, 0]}
    />
  );
}

useGLTF.preload(bmwModel);