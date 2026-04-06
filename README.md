# 🚀 Tech Turf - Anti-Gravity Marketplace

**A high-performance, resilient, and modernized tech marketplace frontend built with Vite 5 and ES Modules.**

Version: 3.0.0 (Anti-Gravity Edition)  
Architecture: **Modular ES Modules | Vite Powered | Resilient API Hub**

---

## 🏗️ Modernized Architecture Overview

The Tech Turf frontend has been fully refactored from a legacy vanilla script-tag system to a modern **ES Module architecture**. This transition ensures:
- **Resilient Loading**: Eliminates race conditions with a central dispatcher (`src/main.js`).
- **Scalable Features**: Logic is separated into clean services and page-specific modules.
- **Graceful Degradation**: Integrated "Anti-Gravity" fallbacks for API and asset loading.
- **Developer Experience**: Lightning-fast HMR and optimized production builds via Vite.

---

## 📁 Modern Project Structure (v3.0)

```
frontend/
├── public/                      # Static Assets
│   └── assets/                  # Optimized imagery & featured units
├── src/                         # Source Core
│   ├── main.js                  # ⭐ Central Entry Point & Dispatcher
│   ├── css/                     # Modern Vanilla CSS (Global & Page-specific)
│   ├── js/                      # Modular Logic
│   │   ├── core/                # System Level Logic (Layout, Routing)
│   │   ├── features/            # Business Logic (Cart, Chat, Shop Logic)
│   │   ├── pages/               # Page-Specific UI Logic (Shopping, Contact, etc.)
│   │   ├── effects/             # 3D & Particle Visuals (Three.js powered)
│   │   └── utils/               # Helper Utilities (Retry, Formatters)
│   ├── services/                # Data Access Layer (Resilient API Client)
│   └── components/              # Exportable UI Components
├── pages/                       # Clean HTML Templates (Vite Multi-Page)
├── index.html                   # Homepage Entry
├── vite.config.mjs              # Multi-page Bundling Configuration
└── package.json                 # Modern Tooling & Dependencies
```

---

## 🚀 Quick Start for Mentors

To review and run this project in development mode:

### 1. Installation
```bash
cd frontend
npm install
```

### 2. Launch Development Node
```bash
npm run dev
```
The application will be served at `http://localhost:5173`.

### 3. Production Deployment (Verification)
To verify the optimized build:
```bash
npm run build
npm run preview
```

---

## ✨ Engineering Highlights

### 🛰️ Resilient API Client
Our `apiClient.js` service implements **Exponential Backoff** and **Request Queuing**. If the backend server is under heavy load or momentarily unavailable, the frontend intelligently retries instead of crashing, providing a seamless "Anti-Gravity" experience.

### 🧩 Centralized Dispatcher
The `src/main.js` orchestrator uses `body.dataset.page` to dynamically initialize only the required modules for each page, drastically reducing memory footprint and improving initial load speed.

### 🎨 Premium Aesthetic Focus
We prioritize **Aesthetic Excellence**. The UI features:
- **Glassmorphism**: High-end translucent UI elements.
- **3D Interactive Shaders**: Real-time visuals powered by Three.js.
- **Featured Fallbacks**: Pre-rendered high-quality assets (Drone, Q-Core) ensure a beautiful state even when external datasets are loading.

---

## 🛠️ Tech Stack
- **Bundler**: Vite 5
- **Logic**: Vanilla ES6+ JavaScript
- **Styling**: Modern CSS3 (Grid & Flexbox systems)
- **Visuals**: Three.js (3D Rendering), Lucide (Iconography)
- **Icons**: Lucide-JS (Modular)

---

## 📄 License & Credits
Developed for **Tech Turf - Aerospace Innovation Marketplace**. This version represents a complete structural modernization.

**Last Updated:** April 2026  
**Architect:** Antigravity AI
