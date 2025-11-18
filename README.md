# Musculos - React + TypeScript + Tailwind CSS

A modern React application scaffolded with Vite, featuring TypeScript for type safety and Tailwind CSS for styling.

## Features

- ⚡ **Vite** - Lightning-fast build tool and development server
- 🔷 **TypeScript** - Full type safety and better IDE support
- 🎨 **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- ⚛️ **React 19** - Latest React features and improvements
- 📦 **ESLint & TypeScript ESLint** - Code quality and type checking

## Prerequisites

- Node.js 20.19+ or 22.12+ (current: v20.9.0)
- npm 10.1.0 or higher

## Getting Started

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Building

Create a production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## Project Structure

```
musculos/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and other assets
│   ├── components/     # Reusable React components
│   ├── App.tsx         # Main application component
│   ├── App.css         # App-specific styles
│   ├── index.css       # Global styles (with Tailwind directives)
│   ├── main.tsx        # Application entry point
│   └── vite-env.d.ts   # Vite type definitions
├── index.html          # HTML entry point
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── postcss.config.js   # PostCSS configuration
└── package.json        # Project dependencies
```

## Technologies Used

- **React** - UI library
- **TypeScript** - Programming language
- **Tailwind CSS** - CSS framework
- **Vite** - Build tool and dev server
- **PostCSS** - CSS preprocessor
- **ESLint** - Code linter
- **Autoprefixer** - CSS vendor prefix tool

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Tailwind CSS

Tailwind CSS is configured and ready to use. Start styling your components with Tailwind utility classes:

```jsx
<div className="flex items-center justify-center min-h-screen bg-gray-100">
  <h1 className="text-4xl font-bold text-blue-600">Welcome to Musculos</h1>
</div>
```

## Styling Guidelines

- Use Tailwind utility classes for all styling
- Keep components modular and composable
- Use component-level Tailwind classes
- Avoid inline CSS and CSS modules
- For custom styles, extend Tailwind config in `tailwind.config.js`

## Learn More

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)

## License

This project is open source and available under the MIT License.
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
