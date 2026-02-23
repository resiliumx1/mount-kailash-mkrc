# How to add the Hero 3D background to another webpage

## Option A: Paste this prompt into the agent (recommended)

Copy the block below and paste it into the Cursor agent when you're in your other project. The agent will install deps and add the component.

```
Add a full-screen 3D hero background to this project. Use this exact implementation:

- A single React component that renders a rotating black rounded cube with a sphere cutout and a white glowing sphere inside (WebGL/Three.js via React Three Fiber).
- Dependencies to add: three, @react-three/fiber, @react-three/csg, @react-three/postprocessing, postprocessing
- The 3D scene uses: RoundedBoxGeometry(2,2,2,7,0.2) as base, sphere subtraction radius 1.25, inner emissive sphere radius 0.8; meshPhysicalMaterial on the shell (black, metalness 0.95, clearcoat 1) and on the inner sphere (white, emissive); N8AO, Bloom (two passes), SMAA postprocessing; multiple directional/point/ambient lights as in the reference.
- Export one component (e.g. Hero3DBackground) that accepts an optional className and renders the Canvas full size. So the page can do: a wrapper div (relative, full viewport), the background (absolute inset-0), and my content on top with relative z-10.

Reference implementation is in the file I'll attach: Hero3DBackground-portable.tsx
```

Then attach or paste the contents of `Hero3DBackground-portable.tsx` in the same chat so the agent has the exact code.

---

## Option B: Copy the file and install deps yourself

1. Copy `Hero3DBackground-portable.tsx` into your other project (e.g. `src/components/Hero3DBackground.tsx`).

2. In that project, install dependencies:
   ```bash
   npm install three @react-three/fiber @react-three/csg @react-three/postprocessing postprocessing
   ```

3. Use the component:
   ```tsx
   import { Hero3DBackground } from './components/Hero3DBackground'

   export default function MyPage() {
     return (
       <div className="relative min-h-screen">
         <Hero3DBackground className="absolute inset-0" />
         <div className="relative z-10">
           {/* Your existing page content */}
         </div>
       </div>
     )
   }
   ```

---

## Short one-liner prompt (if you already have R3F/Three)

If the other project already has React Three Fiber and Three.js:

```
Add the 3D hero background from the attached Hero3DBackground-portable.tsx: rotating black rounded cube with sphere cutout and white inner glow, with N8AO/Bloom/SMAA. Install @react-three/csg and @react-three/postprocessing if missing. Export Hero3DBackground and use it as a full-bleed background behind my content.
```

Then attach `Hero3DBackground-portable.tsx`.
