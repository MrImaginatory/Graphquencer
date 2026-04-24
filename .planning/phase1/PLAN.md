# Phase 1: Foundation & Basic Rendering

## Objective
Establish the project foundation, install core visualization and state management libraries, and implement the initial graph rendering from a sample dataset.

## Tasks
1. **Dependency Setup:**
   - Install `react-force-graph`, `zustand`, `lucide-react`, `clsx`, `tailwind-merge`.
   - Ensure Tailwind CSS is configured correctly.

2. **Data Modeling:**
   - Define TypeScript interfaces for Graphify nodes and edges.
   - Create a transformation utility to map `graph.json` to `{ nodes, links }`.

3. **State Management:**
   - Initialize a Zustand store to hold graph data, loading state, and basic view settings.

4. **Basic Componentry:**
   - Implement `GraphCanvas` using `react-force-graph-2d` (or WebGL if performance requires).
   - Set up a basic layout with a full-screen canvas and a header.

5. **Data Loading:**
   - Load a sample `graph.json` (or mock data) to verify rendering.

## Verification Criteria
- [ ] Application starts without errors.
- [ ] `graph.json` is parsed into the internal store.
- [ ] Nodes and edges are visible on the screen.
- [ ] Basic zoom/pan functionality works.
