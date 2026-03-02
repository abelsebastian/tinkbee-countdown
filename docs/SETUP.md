# Tinkbee Landing Page - Setup Guide

## Project Structure Conversion

Your project has been converted from a basic Vite + React setup to a full shadcn/ui + TypeScript + Tailwind CSS project.

## Installation Steps

Run the following command to install all dependencies:

```bash
npm install
```

This will install:
- TypeScript and type definitions
- Tailwind CSS and its dependencies
- shadcn/ui utilities (clsx, tailwind-merge, class-variance-authority)
- All existing dependencies

## What Was Changed

### 1. TypeScript Configuration
- Added `tsconfig.json` for TypeScript compiler options
- Added `tsconfig.node.json` for Vite config
- Renamed `.jsx` files to `.tsx`
- Configured path aliases (`@/*` points to `./src/*`)

### 2. Tailwind CSS Setup
- Created `tailwind.config.js` with shadcn theme
- Created `postcss.config.js` for PostCSS processing
- Updated `src/index.css` with Tailwind directives and CSS variables
- Added dark mode support

### 3. shadcn/ui Structure
- Created `src/lib/utils.ts` with the `cn()` utility function
- Created `src/components/ui/` folder for shadcn components
- Added the MinimalHero component to `src/components/ui/hero-minimalism.tsx`

### 4. Path Aliases
- Updated `vite.config.ts` to support `@/` imports
- All imports can now use `@/components/...` instead of relative paths

## Component Integration

### MinimalHero Component

**Location:** `src/components/ui/hero-minimalism.tsx`

**Features:**
- Animated particle canvas background
- Animated grid lines on mount
- Fully responsive design
- Self-contained styles (no external CSS needed)
- Custom font (Hubot Sans from CDN)

**Usage:**

```tsx
import MinimalHero from "@/components/ui/hero-minimalism";

export default function DemoOne() {
  return <MinimalHero />;
}
```

**Demo file created:** `src/demo.tsx`

### Component Analysis

**Dependencies:**
- React hooks: `useEffect`, `useRef`
- No external dependencies (self-contained)

**Props:**
- None (fully self-contained component)

**State:**
- Canvas particle system managed internally
- No external state management needed

**Assets:**
- Font: Hubot Sans (loaded from CDN)
- No images required
- All visuals are generated programmatically

**Responsive Behavior:**
- Canvas automatically resizes on window resize
- Typography uses `clamp()` for fluid scaling
- Mobile-optimized layout

## Why `/components/ui` Folder?

The `/components/ui` folder is the shadcn/ui convention for:

1. **Separation of Concerns:** UI primitives live in `/ui`, while feature components live in `/components`
2. **Consistency:** All shadcn components install to this location
3. **Reusability:** UI components are designed to be reused across the app
4. **Easy Updates:** When you add shadcn components via CLI, they go here automatically

## Running the Project

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Using the MinimalHero Component

### Option 1: Replace Current Landing Page

Update `src/App.tsx`:

```tsx
import MinimalHero from "@/components/ui/hero-minimalism";

function App() {
  return <MinimalHero />;
}

export default App;
```

### Option 2: Use as Demo Page

The component is already set up in `src/demo.tsx`. Import it wherever needed:

```tsx
import DemoOne from "@/demo";

// Use in your routing or component tree
<DemoOne />
```

### Option 3: Customize the Component

The component is fully customizable. Edit `src/components/ui/hero-minimalism.tsx` to:
- Change brand name and links
- Modify text content
- Adjust colors (CSS variables in the `<style>` tag)
- Customize particle behavior
- Change animation timings

## Next Steps

1. Run `npm install` to install all dependencies
2. Run `npm run dev` to start the development server
3. Visit the demo at `http://localhost:5173`
4. Customize the MinimalHero component to match your brand
5. Add more shadcn components as needed: `npx shadcn@latest add button`

## Troubleshooting

If you encounter any issues:

1. **Module resolution errors:** Make sure `tsconfig.json` paths are correct
2. **Tailwind not working:** Verify `tailwind.config.js` content paths include your files
3. **Import errors:** Use `@/` prefix for all imports from `src/`
4. **Type errors:** Run `npm install` to ensure all type definitions are installed

## Additional Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
