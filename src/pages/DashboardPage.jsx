import { Link, useNavigate } from 'react-router-dom';
import {
  CheckSquare,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  FolderKanban,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  getTaskStats,
  getWeeklyChartData,
  getPriorityDistribution,
  getProjectProgress,
  isTaskOverdue,
  formatShortDate,
  getMemberById,
} from '../utils/helpers';
import { PriorityBadge, StatusBadge } from '../components/Badges';

export default function DashboardPage({ tasks, onEditTask }) {
  const navigate = useNavigate();
  const stats = getTaskStats(tasks);
  const weeklyData = getWeeklyChartData(tasks);
  const priorityData = getPriorityDistribution(tasks);
  const projectProgress = getProjectProgress(tasks);

  const statCards = [
    {
      id: 'total',
      label: 'Total Tasks',
      value: stats.total,
      meta: `${stats.completionRate}% overall completion`,
      icon: CheckSquare,
      iconTone: 'navy',
      to: '/tasks',
      ariaLabel: `Total Tasks: ${stats.total}. Click to view all tasks.`,
    },
    {
      id: 'completed',
      label: 'Completed Tasks',
      value: stats.completed,
      meta: 'Delivered across active projects',
      icon: CheckCircle2,
      iconTone: 'green',
      to: '/tasks?status=Completed',
      ariaLabel: `Completed Tasks: ${stats.completed}. Click to view completed tasks.`,
    },
    {
      id: 'in-progress',
      label: 'In Progress',
      value: stats.inProgress,
      meta: `${stats.todo} tasks waiting in To Do`,
      icon: Clock,
      iconTone: 'amber',
      to: '/tasks?status=In%20Progress',
      ariaLabel: `In Progress: ${stats.inProgress}. Click to view in-progress tasks.`,
    },
    {
      id: 'overdue',
      label: 'Overdue Tasks',
      value: stats.overdue,
      meta: stats.overdue > 0 ? 'Requires immediate attention' : 'All deadlines on track',
      icon: AlertTriangle,
      iconTone: 'red',
      to: '/tasks?status=Overdue',
      ariaLabel: `Overdue Tasks: ${stats.overdue}. Click to view overdue tasks.`,
    },
  ];

  const recentTasks = [...tasks].slice(0, 5);
  const upcomingDeadlines = [...tasks]
    .filter((t) => t.status !== 'Completed')
    .sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''))
    .slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">
            Track sprint velocity, task priorities, and upcoming team deliverables.
          </p>
        </div>
        <Link to="/tasks" className="btn btn-secondary btn-sm">
          <span>View All Tasks</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* 4 Statistics Cards */}
      <div className="stats-grid">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              className="stat-card stat-card-interactive"
              onClick={() => navigate(card.to)}
              aria-label={card.ariaLabel}
            >
              <div>
                <div className="stat-label">{card.label}</div>
                <div className="stat-value">{card.value}</div>
                <div className="stat-meta">{card.meta}</div>
              </div>
              <div className={`stat-icon-box ${card.iconTone}`}>
                <Icon size={22} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="dashboard-charts-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Weekly Task Completion</h2>
              <p className="card-subtitle">Completed vs. planned tasks over the last 7 days</p>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '10px',
                    fontSize: '13px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="completed" name="Completed" fill="#2563EB" radius={[6, 6, 0, 0]} barSize={22} />
                <Bar dataKey="planned" name="Due / Planned" fill="#93C5FD" radius={[6, 6, 0, 0]} barSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Task Priority Distribution</h2>
              <p className="card-subtitle">Breakdown by urgency level</p>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="46%"
                  innerRadius={56}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {priorityData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '10px',
                    fontSize: '13px',
                  }}
                />
                <Legend verticalAlign="bottom" height={32} wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom 3 Columns: Recent Tasks, Upcoming Deadlines, Project Progress */}
      <div className="dashboard-bottom-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Recent Tasks</h2>
              <p className="card-subtitle">Latest items in your workspace</p>
            </div>
            <Link to="/tasks" className="btn btn-secondary btn-sm">
              Manage
            </Link>
          </div>
          <div className="compact-list">
            {recentTasks.length === 0 ? (
              <p className="card-subtitle">No tasks available yet.</p>
            ) : (
              recentTasks.map((task) => {
                const member = getMemberById(task.assigneeId);
                return (
                  <div
                    key={task.id}
                    className="compact-item"
                    onClick={() => onEditTask(task)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="compact-item-main">
                      <div className="compact-item-title">{task.title}</div>
                      <div className="compact-item-sub">
                        {task.project} • {member.name}
                      </div>
                    </div>
                    <StatusBadge status={task.status} overdue={isTaskOverdue(task)} />
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Upcoming Deadlines</h2>
              <p className="card-subtitle">Active tasks sorted by due date</p>
            </div>
            <CalendarClock size={18} color="var(--text-muted)" />
          </div>
          <div className="compact-list">
            {upcomingDeadlines.length === 0 ? (
              <p className="card-subtitle">All tasks are completed.</p>
            ) : (
              upcomingDeadlines.map((task) => {
                const overdue = isTaskOverdue(task);
                return (
                  <div key={task.id} className="compact-item">
                    <div className="compact-item-main">
                      <div className="compact-item-title">{task.title}</div>
                      <div
                        className="compact-item-sub"
                        style={{ color: overdue ? 'var(--danger-text)' : undefined }}
                      >
                        {overdue ? 'Overdue • ' : 'Due '}
                        {formatShortDate(task.dueDate)}
                      </div>
                    </div>
                    <PriorityBadge priority={task.priority} />
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Project Progress</h2>
              <p className="card-subtitle">Completion rate by initiative</p>
            </div>
            <FolderKanban size={18} color="var(--text-muted)" />
          </div>
          <div className="compact-list" style={{ gap: '16px' }}>
            {projectProgress.map((proj) => (
              <div key={proj.name} className="progress-item">
                <div className="progress-header">
                  <span>{proj.name}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                    {proj.completed}/{proj.total} ({proj.percent}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${proj.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
