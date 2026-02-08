import React, { useEffect, useLayoutEffect, Suspense } from 'react'
import { useGLTF } from '@react-three/drei'
import { useConfiguratorStore } from '../../store/store'

const TARGET_MATERIAL_NAME = 'Body_Paint'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error loading model:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }

    return this.props.children
  }
}

const CarModel = ({ scale = 1, ...props }) => {
  const { scene, nodes, materials } = useGLTF('/models/camry.glb')
  const carColor = useConfiguratorStore((state) => state.carColor)

  useEffect(() => {
    console.log('Model loaded:', { nodes, materials })
  }, [nodes, materials])

  useLayoutEffect(() => {
    const targetMaterial = materials[TARGET_MATERIAL_NAME]
    if (targetMaterial) {
      targetMaterial.color.set(carColor)
    } else {
      // If the material name is incorrect, we might want to log it to help debugging
      // console.warn(`Material "${TARGET_MATERIAL_NAME}" not found in model.`)
    }
  }, [materials, carColor])

  return <primitive object={scene} scale={scale} {...props} />
}

export const Car = (props) => {
  return (
    <ErrorBoundary
      fallback={
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="red" />
        </mesh>
      }
    >
      <Suspense
        fallback={
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="gray" wireframe />
          </mesh>
        }
      >
        <CarModel {...props} />
      </Suspense>
    </ErrorBoundary>
  )
}
