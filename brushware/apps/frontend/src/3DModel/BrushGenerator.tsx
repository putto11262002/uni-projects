import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const BrushGenerator = () => {
  // Define state variables for brush parameters
  const [height, setHeight] = useState(3);
  const [width, setWidth] = useState(3);
  const [length, setLength] = useState(30);

  return (
    <div>
      <h1 className="text-lg mt-3 mb-2 font-bold">3D Brush Generator</h1>
      {/* Create a form to input brush parameters */}
      <form>
        <label htmlFor="height">Height:</label>
        <input
          type="number"
          id="height"
          value={height}
          onChange={(e) => setHeight(parseFloat(e.target.value))}
        />

        <label htmlFor="width">Width:</label>
        <input
          type="number"
          id="width"
          value={width}
          onChange={(e) => setWidth(parseFloat(e.target.value))}
        />

        <label htmlFor="length">Length:</label>
        <input
          type="number"
          id="length"
          value={length}
          onChange={(e) => setLength(parseFloat(e.target.value))}
        />
      </form>

      {/* Render the 3D brush based on the entered parameters */}
      <Canvas style={{ height: "400px" }} camera={{ position: [0, 0, 50] }}>
        <OrbitControls />
        <mesh>
          <boxGeometry args={[length, height, width]} />
          <meshPhongMaterial color={0x44aa88} />
        </mesh>
      </Canvas>
    </div>
  );
};

export default BrushGenerator;
