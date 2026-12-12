# Mahendra — Personal Engineering Portfolio (2026)

A premium, highly interactive personal portfolio website for **Mahendra**, a 2026 B.Tech Electronics & Communication Engineering graduate (CGPA: 9.14 / 10) and aspiring software engineer & product builder.

Designed with an aesthetic inspired by **Apple, Linear, Vercel, and Awwwards-winning portfolios**, featuring purposeful GSAP animations, Lenis smooth scrolling, context-aware cursor physics, and a lightweight Three.js interactive canvas.

---

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite](https://vitejs.dev/) + [Tailwind CSS v4](https://tailwindcss.com/)
- **Motion & Interactions**:
  - [GSAP](https://greensock.com/gsap/) (ScrollTrigger, quickTo transforms, timelines, scrub pinning)
  - [Lenis](https://lenis.darkroom.engineering/) (Smooth inertial scroll synchronized with GSAP ticker)
- **3D & Canvas**: [Three.js](https://threejs.org/) (Cybernetic particle constellation with mouse damping)
- **Icons & Visuals**: [Lucide Icons](https://lucide.dev/) + Custom SVG Monograms & Brand Icons
- **Effects**: [canvas-confetti](https://www.npmjs.com/package/canvas-confetti) for interaction feedback

---

## ✨ Features & Architecture

1. **Editorial Hero Section**:
   - Giant typography reveal: `MAHENDRA` with clip-path mask entrance and staggered letters
   - Ambient interactive Three.js particle constellation with inertial mouse reactivity
   - Live availability pill with pulsating emerald status
   - Coordinated magnetic CTA buttons & continuous animated scroll indicator
2. **Context-Aware Custom Cursor**:
   - Hardware-accelerated dot + trailing ring via GSAP `quickTo`
   - Dynamically morphs text labels (`VIEW`, `OPEN`, `EXPLORE`, `COPY`, `SEND`)
   - Automatically disabled on touch screens (`pointer: coarse`)
3. **Floating Smart Navigation**:
   - Translucent glass pill (`backdrop-blur-md`) with `M` monogram
   - Auto-hides on downward scroll, reappears on upward scroll
   - Active section scroll spy indicator
   - Mobile slide-over drawer with keyboard trap
4. **Editorial About Section**:
   - *"Engineering Ideas Into Real Products"*
   - Bridges low-level ECE hardware intuition with modern high-throughput software architecture
   - Interactive metric cards highlighting **9.14 / 10 CGPA distinction**, hardware-informed software, and product velocity
5. **Interactive Skills Matrix**:
   - Categorized across *Frontend, Backend, Programming, Database, AI / ML, Tools, Electronics*
   - Dynamic real-time inspection engine with related technologies, ecosystem tags, and architectural context
   - Live search filter and category pills (zero fake percentage bars)
6. **Flagship & Featured Projects**:
   - **TESTLYNC** (Flagship): Diagnostic healthcare platform connecting patients with labs, phlebotomist fleet dispatch, home sample collection, and encrypted digital reports built with Flutter, Supabase & PostgreSQL
   - **EdgeSense IoT**: Ultra-low latency embedded telemetry and anomaly radar with ESP8266, MQTT broker, and React 60fps dashboard
   - **NeuroVision AI**: Edge computer vision defect inspection pipeline with PyTorch, OpenCV, ONNX INT8 quantization, and FastAPI
   - **Synapse Flow**: High-throughput distributed event automation engine with TypeScript, Node.js, and Redis BullMQ
   - 3D card tilt physics, mockups with dark window chrome, and full **System Architecture Modal**
7. **Journey & Education Timeline**:
   - Progressive scroll-drawn SVG/CSS track illuminated as the user scrolls
   - Academic distinction showcase: B.Tech ECE (2026 Batch, CGPA 9.14)
8. **Currently Exploring**:
   - Infinite horizontal marquee ticker + interactive research interest cards
9. **Dramatic Contact Section & Dossier**:
   - Big typography: *"Let's Build Something Great"*
   - One-click copy email button with tactile feedback
   - Interactive message form with validation, dispatch simulation, and celebratory confetti burst
   - Verified resume/dossier modal with print/PDF support
10. **Accessibility & Performance**:
    - Complete `prefers-reduced-motion` compliance
    - Modular chunk splitting (`three`, `gsap`, `ui-vendors`, `index`)

---

## 🛠️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Production Build & Preview
```bash
npm run build
npm run preview
```
