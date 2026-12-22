import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CheckSquare,
  Kanban,
  Users,
  BarChart3,
  Settings,
  Layers,
  X,
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose, activeTaskCount }) {
  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/tasks', label: 'My Tasks', icon: CheckSquare, badge: activeTaskCount },
    { to: '/kanban', label: 'Kanban Board', icon: Kanban },
    { to: '/team', label: 'Team', icon: Users },
    { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main Navigation">
        <div className="sidebar-brand">
          <div className="brand-logo-wrap">
            <div className="brand-icon">
              <Layers size={20} strokeWidth={2.2} />
            </div>
            <div className="brand-text">
              <span className="brand-name">TaskFlow</span>
              <span className="brand-tagline">Smart Workspace</span>
            </div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Workspace</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {typeof item.badge === 'number' && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-workspace-card">
            <div className="workspace-title">Celebal Product Suite</div>
            <div className="workspace-sub">Q4 Sprint • Active Release</div>
          </div>
        </div>
      </aside>
    </>
  );
}
