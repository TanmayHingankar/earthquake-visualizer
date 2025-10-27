# 🌍 Earthquake Visualizer

### 👩‍🎓 User Persona
**Name:** Casey  
**Occupation:** Geography Student  
**Goal:** Visualize recent earthquake activity around the world to study seismic patterns.

---

### 🧠 Overview
Earthquake Visualizer is a React-based web app that displays real-time earthquake data on an interactive map.  
It fetches data from the [USGS Earthquake API](https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson) and visualizes it using `react-leaflet`.

---

### ⚙️ Tech Stack
- **React (Vite)**
- **Leaflet + React-Leaflet**
- **Tailwind CSS (optional)**
- **Public API: USGS Earthquake Data**

---

### 🚀 Features
✅ Interactive map using Leaflet  
✅ Real-time earthquake markers  
✅ Popup showing magnitude, location & time  
✅ Responsive & mobile-friendly UI  
✅ Error handling for network issues  

---

### 🧩 How to Run Locally
1. Clone the repo
2. Run `npm install`
3. Run `npm run dev`
4. Open your browser → `http://localhost:5173`

---

### 🌐 Live Demo
[👉 View Deployed App on CodeSandbox](YOUR_DEPLOYED_LINK_HERE)

---

### 🧰 API Used
**Endpoint:**  
`https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson`

---

### 💬 Developer Notes
- The project was built as part of a Take-Home Challenge.
- The goal was to understand requirements, design a clean solution, and deploy a working app.
- All code is commented for clarity and modularity.

































# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
