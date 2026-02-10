import {
  GizmoHelper,
  GizmoViewport,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Canvas, useLoader } from "@react-three/fiber";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { GLTF } from "three/examples/jsm/loaders/GLTFLoader";
import { Vector3 } from "three";
import { Suspense } from "react";

import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
type GLTFResult = GLTF & {
  nodes: any;
  materials: any;
};
export function PlasticRollerBrushCanvas({ fileUrl }: { fileUrl: string }) {
  return (
    <Canvas className="h-full w-full" camera={{  }}>
      <Suspense fallback={<Html center>Rendering 3D Model...</Html>}>
        <PlasticRollerBrush  fileUrl={fileUrl}/>
      </Suspense>
    </Canvas>
  );
}

export function PlasticRollerBrush({ fileUrl }: { fileUrl: string }) {
    // get file extension
    const pathSegment = fileUrl.split("/");
    const filename = pathSegment[pathSegment.length - 1];
    const fileParts = filename.split(".");
    const fileExtension = fileParts[fileParts.length - 1];
  
    let obj;
    if (fileExtension === "obj") {
      obj = useLoader(OBJLoader, fileUrl);
    }
  
    if (fileExtension === "glb" || fileExtension === "gltf") {
      obj = useLoader(GLTFLoader, fileUrl);
    }
  
    if (!obj) {
      return null;
    }

  return (
    <>
      <OrbitControls makeDefault enableZoom={false} />

      <GizmoHelper alignment="bottom-right" margin={[100, 100]}>
        <GizmoViewport  labelColor="white" axisHeadScale={1} />
      </GizmoHelper>

      <directionalLight intensity={2} color={"white"} position={new Vector3(2, 8, 3)} />
      <directionalLight intensity={2} color={"white"} position={new Vector3(-2, -8, -3)} />
      {/* <ambientLight/> */}
     <object3D rotation={[0, 90, 0]}>
     <primitive castshadow object={obj} />

   
     </object3D>
    </>
  );
}
