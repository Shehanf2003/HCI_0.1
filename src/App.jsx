import React from 'react'
import { Canvas } from '@react-three/fiber'
import { Experience } from './components/canvas/Experience'
import { Interface } from './components/dom/Interface'

/*
  App Component
  -------------
  The main entry point where the 3D Canvas and the 2D Interface are combined.
  The Canvas is set to fill the screen, and the Interface is overlayed on top.
*/

function App() {
  return (
    <>
      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 0, 5], fov: 45 }}
        className="touch-none" // Disable touch actions on canvas to allow orbit controls
      >
        <color attach="background" args={['#f0f0f0']} />
        <Experience />
      </Canvas>

      {/* 2D UI Overlay */}
      <Interface />
    </>
  )
}

export default App
