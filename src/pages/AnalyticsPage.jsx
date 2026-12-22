import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  getTaskStats,
  getWeeklyChartData,
  getPriorityDistribution,
  getStatusDistribution,
  getProjectProgress,
} from '../utils/helpers';

export default function AnalyticsPage({ tasks }) {
  const stats = getTaskStats(tasks);
  const weeklyData = getWeeklyChartData(tasks);
  const priorityData = getPriorityDistribution(tasks);
  const statusData = getStatusDistribution(tasks);
  const projectData = getProjectProgress(tasks);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics & Insights</h1>
          <p className="page-subtitle">
            Live productivity metrics calculated directly from your workspace tasks.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div>
            <div className="stat-label">Completion Rate</div>
            <div className="stat-value">{stats.completionRate}%</div>
            <div className="stat-meta">{stats.completed} of {stats.total} tasks completed</div>
          </div>
        </div>
        <div className="stat-card">
          <div>
            <div className="stat-label">Active Workload</div>
            <div className="stat-value">{stats.inProgress + stats.todo}</div>
            <div className="stat-meta">{stats.inProgress} in progress • {stats.todo} to do</div>
          </div>
        </div>
        <div className="stat-card">
          <div>
            <div className="stat-label">High Priority</div>
            <div className="stat-value">
              {tasks.filter((t) => t.priority === 'High').length}
            </div>
            <div className="stat-meta">Critical path deliverables</div>
          </div>
        </div>
        <div className="stat-card">
          <div>
            <div className="stat-label">Overdue Items</div>
            <div className="stat-value">{stats.overdue}</div>
            <div className="stat-meta">Past scheduled due date</div>
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Weekly Productivity Trend</h2>
              <p className="card-subtitle">7-day completed vs. planned task volume</p>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData} margin={{ top: 10, right: 14, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="completedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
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
                <Area
                  type="monotone"
                  dataKey="completed"
                  name="Completed"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  fill="url(#completedGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="planned"
                  name="Planned"
                  stroke="#64748B"
                  strokeWidth={2}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Task Completion Statistics</h2>
              <p className="card-subtitle">Current distribution across workflow stages</p>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData} margin={{ top: 10, right: 14, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-color)',
                    borderRadius: '10px',
                    fontSize: '13px',
                  }}
                />
                <Bar dataKey="count" name="Tasks" radius={[8, 8, 0, 0]} barSize={44}>
                  {statusData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Priority Distribution</h2>
              <p className="card-subtitle">High, medium, and low urgency split</p>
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
                  outerRadius={90}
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

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Project Velocity Breakdown</h2>
              <p className="card-subtitle">Completion percentage per project</p>
            </div>
          </div>
          <div className="compact-list" style={{ gap: '18px', paddingTop: 6 }}>
            {projectData.map((p) => (
              <div key={p.name} className="progress-item">
                <div className="progress-header">
                  <span>{p.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {p.completed} / {p.total} tasks ({p.percent}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${p.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
