# Driftly Project Overview

This document provides a comprehensive overview of the Driftly project, an e-commerce website built with React, Vite, Tailwind CSS, and TypeScript.

## Project Structure

The project is organized into several key directories, each serving a specific purpose:

*   **`public/`**: Contains static assets that are served directly by the web server.
*   **`src/`**: Contains the main source code for the React application.
    *   **`assets/`**: Stores static assets like images, icons, and fonts.
    *   **`components/`**: Reusable React components.
    *   **`contexts/`**: React Context API implementations for global state management.
    *   **`data/`**: Static data files (e.g., product lists, blog posts).
    *   **`pages/`**: Top-level React components representing different views or routes of the application.
    *   **`App.tsx`**: The root component of the application, handling routing and global layout.
    *   **`main.tsx`**: The entry point of the application, responsible for rendering the React app.
    *   **`index.css`**: Global CSS styles, including Tailwind CSS imports.

## Technologies Used

*   **React**: A JavaScript library for building user interfaces.
*   **Vite**: A fast build tool that provides a lightning-fast development experience.
*   **Tailwind CSS**: A utility-first CSS framework for rapidly building custom designs.
*   **TypeScript**: A superset of JavaScript that adds static typing to the language, improving code quality and maintainability.

## Getting Started

To set up and run the project locally, follow these steps:

1.  **Clone the repository**:

    ```bash
    git clone <repository-url>
    cd Driftly
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    # or yarn install
    ```

3.  **Start the development server**:

    ```bash
    npm run dev
    # or yarn dev
    ```

    The application will be accessible at `http://localhost:5173` (or another port if 5173 is in use).

4.  **Build for production**:

    ```bash
    npm run build
    # or yarn build
    ```

    This will generate a `dist` directory with the production-ready build.

## Documentation

For more detailed information on specific parts of the project, refer to the following README files:

*   **`torre_README.md`**: Overview of the `torre` directory.
*   **`components_README.md`**: Details on reusable React components.
*   **`contexts_README.md`**: Explanation of React Context API implementations.
*   **`data_README.md`**: Information on static data structures.
*   **`pages_README.md`**: Description of application pages and routing.
*   **`src_README.md`**: In-depth look at the `src` directory and its core files.