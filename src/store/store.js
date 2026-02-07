import { create } from 'zustand'

export const useConfiguratorStore = create((set) => ({
  carColor: '#ef4444', // Default to Tailwind red-500
  currentPart: 'body',
  setCarColor: (color) => set({ carColor: color }),
  setCurrentPart: (part) => set({ currentPart: part }),
}))
