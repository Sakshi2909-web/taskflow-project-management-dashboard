# TaskFlow – Smart Project Management Dashboard

TaskFlow is a modern, responsive SaaS project management dashboard built with **React.js**, **Vite**, **Recharts**, and **Lucide React**. Designed for UI/UX clarity and practical productivity workflows, it enables teams to track deliverables, manage tasks across a table or Kanban board, monitor team workload, and analyze sprint velocity—with full `localStorage` persistence.

## Features

- **Dashboard Overview**: Real-time KPI cards (Total, Completed, In Progress, Overdue), Weekly Task Completion bar chart, Priority Distribution donut chart, Recent Tasks, Upcoming Deadlines, and Project Progress bars.
- **My Tasks**: Full CRUD (Create, Read, Update, Delete) task management with form validation, inline status/priority editing, keyword search, multi-filter (status & priority), and empty states.
- **Kanban Board**: Three-column workflow (`To Do`, `In Progress`, `Completed`) supporting both native HTML5 drag-and-drop and accessible Prev/Next status controls.
- **Team & Workload**: Team member directory displaying assigned tasks and dynamically calculated completion rates.
- **Analytics & Insights**: Interactive Recharts visualizations (Weekly Productivity AreaChart, Status Breakdown BarChart, Priority Distribution PieChart, and Project Velocity).
- **Settings**: Editable user profile, Light/Dark theme preference, and one-click sample data reset—all persisted in `localStorage`.
- **Responsive Design**: Adaptive desktop, tablet, and mobile layouts with a collapsible mobile navigation drawer and zero horizontal overflow.

## Technology Stack

- **Frontend**: React.js (v19), Vite, React Router DOM
- **Icons**: Lucide React
- **Charts**: Recharts
- **Styling**: Custom CSS3 Design System (Inter typography, CSS variables, Light & Dark themes)
- **Persistence**: Browser `localStorage`

## Project Structure

```text
taskflow/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Badges.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TaskModal.jsx
│   │   ├── Toast.jsx
│   │   └── TopNav.jsx
│   ├── pages/
│   │   ├── AnalyticsPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── KanbanPage.jsx
│   │   ├── MyTasksPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── TeamPage.jsx
│   ├── utils/
│   │   ├── helpers.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation & Setup

1. Clone or open the project directory:
   ```bash
   cd taskflow
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Screenshots

> Add screenshots of the Dashboard, My Tasks, Kanban Board, Analytics, and Mobile Drawer views after running `npm run dev`.
