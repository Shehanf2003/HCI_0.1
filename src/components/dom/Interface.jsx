import React from 'react'
import { useConfiguratorStore } from '../../store/store'

/*
  Interface Component
  -------------------
  This component renders the 2D UI overlay using HTML and Tailwind CSS.
  It allows the user to interact with the configuration (e.g., change colors).
*/

const colors = [
  { name: 'Red', value: '#ef4444' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Yellow', value: '#eab308' },
  { name: 'Black', value: '#171717' },
  { name: 'White', value: '#ffffff' },
]

export const Interface = () => {
  const carColor = useConfiguratorStore((state) => state.carColor)
  const setCarColor = useConfiguratorStore((state) => state.setCarColor)

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex flex-col justify-end pb-12">
      {/*
        Container for the color picker
        pointer-events-auto is needed to re-enable clicks on this element
        since the parent has pointer-events-none
      */}
      <div className="mx-auto bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl pointer-events-auto">
        <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
          Choose Color
        </h2>
        <div className="flex gap-4">
          {colors.map((color) => (
            <button
              key={color.name}
              className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 focus:outline-none ${
                carColor === color.value ? 'border-blue-500 scale-110' : 'border-transparent'
              }`}
              style={{ backgroundColor: color.value }}
              onClick={() => setCarColor(color.value)}
              aria-label={`Select ${color.name}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
