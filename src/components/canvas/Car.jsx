import React, { useRef } from 'react'
import { useConfiguratorStore } from '../../store/store'

/*
  Car Component
  -------------
  This component currently renders a placeholder mesh (Box) to demonstrate the
  connection between the Zustand store and the 3D scene.

  To replace this with a GLTF model:
  1. Use the `useGLTF` hook from `@react-three/drei`.
  2. Load your model file (e.g., '/models/car.glb').
  3. Traverse the model's nodes or access specific materials to apply the color.

  Example:
  const { nodes, materials } = useGLTF('/car.glb')

  // Inside the return:
  <primitive object={nodes.Scene} />

  // Apply color:
  useEffect(() => {
    if (materials.Body) materials.Body.color.set(carColor)
  }, [carColor])
*/

export const Car = (props) => {
  // Access the carColor from the store
  const carColor = useConfiguratorStore((state) => state.carColor)

  // Reference to the mesh (optional, for animations or direct manipulation)
  const meshRef = useRef()

  return (
    <mesh ref={meshRef} {...props}>
      {/* BoxGeometry: args = [width, height, depth] */}
      <boxGeometry args={[2, 1, 4]} />
      {/* MeshStandardMaterial reacts to light */}
      <meshStandardMaterial color={carColor} />
    </mesh>
  )
}
