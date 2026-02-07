import React from 'react'
import { Stage, PresentationControls } from '@react-three/drei'
import { Car } from './Car'

/*
  Experience Component
  -------------------
  This component acts as the main scene container within the Canvas.
  It sets up the environment, lighting, and camera controls.
*/

export const Experience = () => {
  return (
    <PresentationControls
      speed={1.5}
      global
      polar={[-0.1, Math.PI / 4]} // Limit vertical rotation
      rotation={[Math.PI / 8, Math.PI / 4, 0]} // Initial rotation
    >
      <Stage environment="city" intensity={0.6} contactShadow={false}>
        <Car />
      </Stage>
    </PresentationControls>
  )
}
