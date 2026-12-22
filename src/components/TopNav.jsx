import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, Plus, Menu, Calendar, AlertCircle, Clock } from 'lucide-react';
import { getTodayDisplay, getInitials, isTaskOverdue, formatShortDate } from '../utils/helpers';

export default function TopNav({
  onMenuClick,
  onAddTask,
  searchQuery,
  onSearchChange,
  profile,
  tasks,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function handleOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const overdueTasks = tasks.filter((t) => isTaskOverdue(t));
  const activeUpcoming = tasks
    .filter((t) => t.status !== 'Completed' && !isTaskOverdue(t))
    .slice(0, 3);

  const handleSearchInput = (e) => {
    const val = e.target.value;
    onSearchChange(val);
    if (val.trim() && location.pathname !== '/tasks' && location.pathname !== '/kanban') {
      navigate('/tasks');
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="topbar-search">
          <Search size={16} className="topbar-search-icon" />
          <input
            type="search"
            className="topbar-search-input"
            placeholder="Search tasks, projects, or descriptions..."
            value={searchQuery}
            onChange={handleSearchInput}
            aria-label="Search tasks"
          />
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-date" title="Today's Date">
          <Calendar size={15} />
          <span>{getTodayDisplay()}</span>
        </div>

        <div className="notif-popover-wrap" ref={notifRef}>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
          >
            <Bell size={18} />
            {overdueTasks.length > 0 && <span className="notif-dot" />}
          </button>

          {notifOpen && (
            <div className="notif-popover" role="dialog" aria-label="Task Notifications">
              <div className="notif-popover-header">
                <span className="notif-popover-title">Notifications</span>
                <span className="badge badge-overdue">{overdueTasks.length} overdue</span>
              </div>
              <div className="notif-list">
                {overdueTasks.length === 0 && activeUpcoming.length === 0 ? (
                  <div className="notif-item">All tasks are on track.</div>
                ) : (
                  <>
                    {overdueTasks.map((t) => (
                      <div key={t.id} className="notif-item">
                        <div className="notif-item-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <AlertCircle size={14} color="#EF4444" />
                          <span>{t.title}</span>
                        </div>
                        <div className="notif-item-meta">
                          Overdue • Due {formatShortDate(t.dueDate)}
                        </div>
                      </div>
                    ))}
                    {activeUpcoming.map((t) => (
                      <div key={t.id} className="notif-item">
                        <div className="notif-item-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Clock size={14} color="#2563EB" />
                          <span>{t.title}</span>
                        </div>
                        <div className="notif-item-meta">
                          {t.status} • Due {formatShortDate(t.dueDate)}
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="user-pill"
          onClick={() => navigate('/settings')}
          title="Open Profile Settings"
        >
          <div className="avatar">{getInitials(profile.name)}</div>
          <div className="user-pill-info">
            <span className="user-pill-name">{profile.name}</span>
            <span className="user-pill-role">{profile.role}</span>
          </div>
        </button>

        <button type="button" className="btn btn-primary" onClick={onAddTask}>
          <Plus size={17} />
          <span className="btn-add-label">Add New Task</span>
        </button>
      </div>
    </header>
  );
}
