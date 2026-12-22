import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import TaskModal from './components/TaskModal';
import ToastContainer from './components/Toast';
import DashboardPage from './pages/DashboardPage';
import MyTasksPage from './pages/MyTasksPage';
import KanbanPage from './pages/KanbanPage';
import TeamPage from './pages/TeamPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import {
  loadTasks,
  saveTasks,
  getInitialTasks,
  loadProfile,
  saveProfile,
  loadTheme,
  saveTheme,
} from './utils/storage';
import { generateTaskId, getTodayISO } from './utils/helpers';

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [profile, setProfile] = useState(loadProfile);
  const [theme, setTheme] = useState(loadTheme);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSaveTask = (formData) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id
            ? {
                ...t,
                ...formData,
                completedDate:
                  formData.status === 'Completed'
                    ? t.completedDate || getTodayISO()
                    : null,
              }
            : t
        )
      );
      addToast('Task updated successfully.');
    } else {
      const newTask = {
        id: generateTaskId(tasks),
        ...formData,
        completedDate: formData.status === 'Completed' ? getTodayISO() : null,
      };
      setTasks((prev) => [newTask, ...prev]);
      addToast('New task created.');
    }
    setModalOpen(false);
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    addToast('Task deleted.');
  };

  const handleUpdateTaskField = (taskId, field, value) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const updated = { ...t, [field]: value };
        if (field === 'status') {
          updated.completedDate = value === 'Completed' ? getTodayISO() : null;
        }
        return updated;
      })
    );
    addToast(`Task ${field} updated.`);
  };

  const handleMoveTask = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId || t.status === newStatus) return t;
        return {
          ...t,
          status: newStatus,
          completedDate: newStatus === 'Completed' ? getTodayISO() : null,
        };
      })
    );
    addToast(`Moved task to ${newStatus}.`);
  };

  const handleSaveProfile = (nextProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    addToast('Profile settings saved.');
  };

  const handleToggleTheme = (nextTheme) => {
    setTheme(nextTheme);
    addToast(`Switched to ${nextTheme} mode.`);
  };

  const handleResetDemoData = () => {
    const fresh = getInitialTasks();
    setTasks(fresh);
    saveTasks(fresh);
    addToast('Sample tasks restored.');
  };

  const activeTaskCount = tasks.filter((t) => t.status !== 'Completed').length;

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeTaskCount={activeTaskCount}
      />

      <div className="main-area">
        <TopNav
          onMenuClick={() => setSidebarOpen(true)}
          onAddTask={handleOpenCreateModal}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          profile={profile}
          tasks={tasks}
        />

        <main className="page-content">
          <Routes>
            <Route
              path="/"
              element={<DashboardPage tasks={tasks} onEditTask={handleOpenEditModal} />}
            />
            <Route
              path="/tasks"
              element={
                <MyTasksPage
                  tasks={tasks}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  onAddTask={handleOpenCreateModal}
                  onEditTask={handleOpenEditModal}
                  onDeleteTask={handleDeleteTask}
                  onUpdateTaskField={handleUpdateTaskField}
                />
              }
            />
            <Route
              path="/kanban"
              element={
                <KanbanPage
                  tasks={tasks}
                  searchQuery={searchQuery}
                  onAddTask={handleOpenCreateModal}
                  onEditTask={handleOpenEditModal}
                  onMoveTask={handleMoveTask}
                />
              }
            />
            <Route path="/team" element={<TeamPage tasks={tasks} />} />
            <Route path="/analytics" element={<AnalyticsPage tasks={tasks} />} />
            <Route
              path="/settings"
              element={
                <SettingsPage
                  profile={profile}
                  onSaveProfile={handleSaveProfile}
                  theme={theme}
                  onToggleTheme={handleToggleTheme}
                  onResetDemoData={handleResetDemoData}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />

      <ToastContainer toasts={toasts} />
    </div>
  );
}
