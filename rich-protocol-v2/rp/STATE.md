# RICH PROTOCOL STATE AND TRACKER

This file serves as the master memory and architectural roadmap for the Rich Protocol codebase. 
**AI INSTRUCTION**: Upon entering a new conversation, ALWAYS read this file first before proceeding.

## 1. WHAT HAS BEEN BUILT SO FAR
- **Core Next.js Scaffold**: Tailwind + App Router + Pure Black & Liquid Gold design system (`watermorphism`).
- **RPC-Engine 25k-Scale**: A deeply complex WebGL background engine using `Float32Arrays`. 
  - Modules: `ParticleSwarm`, `FluidDynamics`, `GravityNode`, `RigidBody`, `WaveFunction`, `EntanglementNode`, `QuantumSim`.
  - Shaders: `coreShaders`, `physicsShaders`, `quantumShaders`.
- **Frontend Pages**: `/home`, `/trading`, `/crypto`, `/affiliate` styled extensively with animations.
- **Error Boundaries / Crash Recovery**: Custom CRT-glitch `error.tsx` (with 5-second auto-reboot) and spinning void `not-found.tsx`.
- **Global Debugging**: A hidden `DebugConsole.tsx` (press `~`) injected via `layout.tsx` to monitor FPS and logs.

## 2. RECENT FIXES & ADDITIONS
- Fixed broken placeholder affiliate links by routing them to a functional `/access` dashboard.
- [IN PROGRESS] Creating a fully functional `nodemailer` integration for the `NewsletterForm` (replacing the simulated backend).
- [IN PROGRESS] Fixing CSS clipping/overflow text glitches on the Affiliate and Crypto metrics text.
- [IN PROGRESS] Automated AI News Engine (`app/api/ai-news/route.ts`).

## 3. WHAT NEEDS TO BE BUILT NEXT (FURTHER SECTIONS)
- **AI Automation Engine**: Inject real/synthetic API calls to harvest Trading/Crypto/Affiliate news seamlessly into the frontend pages (`AINewsFeed.tsx`).
- **Complete Localization/Translation**: If requested.
- **E2E Component Validation**: Double check mobile layout breakpoints.
- **Final Vercel Deployment**: Push repository to Production.
