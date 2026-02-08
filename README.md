# Interactive 3D Car Configurator Starter Kit

This is a robust, modular starter kit for building an interactive 3D product configurator using React, React Three Fiber, and Tailwind CSS. It is designed to be easily extensible for university assignments or production prototypes.

## Tech Stack

*   **Framework:** [React](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **3D Engine:** [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) (`@react-three/fiber`)
*   **3D Helpers:** [Drei](https://github.com/pmndrs/drei) (`@react-three/drei`)
*   **State Management:** [Zustand](https://github.com/pmndrs/zustand)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)

## Getting Started

Follow these steps to run the project on your local machine.

### Prerequisites

*   [Node.js](https://nodejs.org/) (v16 or higher recommended)
*   npm (comes with Node.js) or yarn/pnpm

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <project-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

### Running Development Server

To start the local development server with hot-reload:

```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173/`).

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The output will be in the `dist/` directory. You can preview the production build using:

```bash
npm run preview
```

## Project Structure

The project follows a strict separation of concerns:

*   **`src/components/canvas/`**: Contains all 3D logic and components (e.g., `Car.jsx`, `Experience.jsx`).
    *   **`Car.jsx`**: Currently renders a placeholder mesh. See comments in the file for instructions on replacing it with a `.gltf` model.
*   **`src/components/dom/`**: Contains all 2D UI logic (e.g., `Interface.jsx`).
*   **`src/store/`**: Contains the global Zustand store (`store.js`) managing state like `carColor`.
*   **`src/App.jsx`**: The entry point that layers the 3D Canvas and the 2D Interface.

## Customization

### Changing the 3D Model

1.  Place your `.gltf` or `.glb` file in the `public/` folder (or `src/assets/`).
2.  Open `src/components/canvas/Car.jsx`.
3.  Use the `useGLTF` hook to load your model.
4.  Update the material properties based on the `carColor` from the store.

### Adding More Colors

1.  Open `src/components/dom/Interface.jsx`.
2.  Add new color objects to the `colors` array.
