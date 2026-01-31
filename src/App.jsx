// import { Canvas } from "@react-three/fiber";
// import Sun from "./components/Sun";
// import { useState } from "react";
// import Planet from "./components/Planet";
// import { Stars, OrbitControls } from "@react-three/drei";
// import * as THREE from "three";
// import SaturnGroup from "./components/SaturnGroup";
// import InfoPanel from "./components/InfoPanel";
// import OrbitRing from "./components/OrbitRing";

// function App() {
//   const [elapsed, setElapsed] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);
//   const [selected, setSelected] = useState(null);

//   const planets = [
//     { name: "Mercury", radius: 0.25, distance: 3, speed: 1.3 },
//     { name: "Venus", radius: 0.45, distance: 4.5, speed: 1 },
//     { name: "Earth", radius: 0.5, distance: 6, speed: 0.9 },
//     { name: "Mars", radius: 0.35, distance: 8, speed: 0.8 },
//     { name: "Jupiter", radius: 1.2, distance: 12, speed: 0.4 },
//     { name: "Uranus", radius: 0.7, distance: 20, speed: 0.2 },
//     { name: "Neptune", radius: 0.7, distance: 24, speed: 0.15 },
//   ];

//   return (
//     <>
//       <button
//         style={{
//           position: "absolute",
//           top: 20,
//           right: 20,
//           zIndex: 100,
//           padding: "12px 20px",
//           fontSize: "20px",
//           background: isPaused ? "#e74c3c" : "#27ae60",
//           color: "white",
//           border: "none",
//           borderRadius: "8px",
//           cursor: "pointer",
//           fontWeight: "bold",
//         }}
//         onClick={() => setIsPaused((p) => !p)}
//       >
//         {isPaused ? "Resume" : "Pause"}
//       </button>
// <Canvas camera={{ position: [0, 10, 20], fov: 45 }}>
//   <TimeController isPaused={isPaused} setElapsed={setElapsed} />

//   <ambientLight intensity={0.3} />
//   <directionalLight position={[5, 5, 5]} intensity={1.5} />

//   <Sun />

//   {planets.map((planet) => (
//     <>
//       <OrbitRing key={`${planet.name}-orbit`} radius={planet.distance} />
//       <Planet
//         key={planet.name}
//         {...planet}
//         elapsed={elapsed}
//         isPaused={isPaused}
//         onSelect={setSelected}
//       />
//     </>
//   ))}

//   <SaturnGroup elapsed={elapsed} isPaused={isPaused} onSelect={setSelected} />

//   <Stars radius={100} depth={50} count={5000} factor={4} fade />

//   <OrbitControls autoRotate={!isPaused} />
// </Canvas>

//       {selected && (
//         <InfoPanel planet={selected} onClose={() => setSelected(null)} />
//       )}
//     </>
//   );
// }

// export default App;


import { Canvas } from "@react-three/fiber";
import Sun from "./components/Sun";
import { useState } from "react";
import Planet from "./components/Planet";
import { Stars, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import SaturnGroup from "./components/SaturnGroup";
import InfoPanel from "./components/InfoPanel";
import OrbitRing from "./components/OrbitRing";

function App() {
  const [isPaused, setIsPaused] = useState(false);
  const [selected, setSelected] = useState(null);

  const planets = [
    { name: "Mercury", radius: 0.25, distance: 3, speed: 1.3 },
    { name: "Venus", radius: 0.45, distance: 4.5, speed: 1 },
    { name: "Earth", radius: 0.5, distance: 6, speed: 0.9 },
    { name: "Mars", radius: 0.35, distance: 8, speed: 0.8 },
    { name: "Jupiter", radius: 1.2, distance: 12, speed: 0.4 },
    { name: "Uranus", radius: 0.7, distance: 20, speed: 0.2 },
    { name: "Neptune", radius: 0.7, distance: 24, speed: 0.15 },
  ];

  return (
    <>
      <button
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          zIndex: 100,
          padding: "12px 20px",
          fontSize: "20px",
          background: isPaused ? "#e74c3c" : "#27ae60",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
        onClick={() => setIsPaused((p) => !p)}
      >
        {isPaused ? "Resume" : "Pause"}
      </button>

      <Canvas camera={{ position: [0, 10, 20], fov: 45 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />

        <Sun />

        {planets.map((planet) => (
          <>
            <OrbitRing key={`${planet.name}-orbit`} radius={planet.distance} />
            <Planet
              key={planet.name}
              {...planet}
              isPaused={isPaused}
              onSelect={setSelected}
            />
          </>
        ))}

        <SaturnGroup isPaused={isPaused} onSelect={setSelected} />

        <Stars radius={100} depth={50} count={5000} factor={4} fade />

        <OrbitControls
          autoRotate={!isPaused}
          mouseButtons={{
            LEFT: THREE.MOUSE.ROTATE,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.PAN,
          }}
        />
      </Canvas>

      {selected && (
        <InfoPanel planet={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}

export default App;
