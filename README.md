# Kanban Board

A modern, minimal Kanban board built with React + Vite. Features drag-and-drop, LocalStorage persistence, and a sleek dark UI.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Features

- **Columns** — Create, rename (click title), and delete columns
- **Tasks** — Add, edit, and delete tasks with title, description, priority, and tags
- **Drag & Drop** — Drag tasks between columns using native HTML5 DnD
- **Persistence** — All data saved to LocalStorage automatically
- **Responsive** — Horizontal scroll on smaller screens

## Stack

- React 18 + Vite 5
- Pure CSS (no CSS-in-JS, no UI libraries)
- HTML5 Drag and Drop API

## Structure

```
src/
  components/
    Board.jsx      # Root component, state management
    Column.jsx     # Column with DnD drop zone
    TaskCard.jsx   # Draggable task card
    Modal.jsx      # Task edit + confirm modals
  styles/
    global.css     # Variables, resets, animations
    Board.css      # Header, layout
    Column.css     # Column styles
    TaskCard.css   # Card styles
    Modal.css      # Modal styles
  App.jsx
  main.jsx
```
