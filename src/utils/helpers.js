import { PROJECTS, TEAM_MEMBERS } from './storage';

export function getTodayISO() {
  return new Date().toISOString().split('T')[0];
}

export function isTaskOverdue(task) {
  if (!task?.dueDate || task.status === 'Completed') return false;
  return task.dueDate < getTodayISO();
}

export function formatDate(dateStr) {
  if (!dateStr) return 'No due date';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDate(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function getTodayDisplay() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getMemberById(id) {
  return TEAM_MEMBERS.find((m) => m.id === id) || TEAM_MEMBERS[0];
}

export function getTaskStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  const inProgress = tasks.filter((t) => t.status === 'In Progress').length;
  const todo = tasks.filter((t) => t.status === 'To Do').length;
  const overdue = tasks.filter((t) => isTaskOverdue(t)).length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return { total, completed, inProgress, todo, overdue, completionRate };
}

export function getPriorityDistribution(tasks) {
  const counts = { High: 0, Medium: 0, Low: 0 };
  tasks.forEach((t) => {
    if (counts[t.priority] !== undefined) counts[t.priority] += 1;
  });
  return [
    { name: 'High', value: counts.High, color: '#EF4444' },
    { name: 'Medium', value: counts.Medium, color: '#F59E0B' },
    { name: 'Low', value: counts.Low, color: '#3B82F6' },
  ];
}

export function getStatusDistribution(tasks) {
  return [
    { name: 'To Do', count: tasks.filter((t) => t.status === 'To Do').length, fill: '#94A3B8' },
    { name: 'In Progress', count: tasks.filter((t) => t.status === 'In Progress').length, fill: '#2563EB' },
    { name: 'Completed', count: tasks.filter((t) => t.status === 'Completed').length, fill: '#10B981' },
  ];
}

export function getWeeklyChartData(tasks) {
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = d.toISOString().split('T')[0];
    const label = d.toLocaleDateString('en-US', { weekday: 'short' });

    const completedOnDay = tasks.filter(
      (t) => t.status === 'Completed' && (t.completedDate === iso || (!t.completedDate && t.dueDate === iso))
    ).length;

    const dueOnDay = tasks.filter((t) => t.dueDate === iso).length;

    days.push({
      day: label,
      date: iso,
      completed: completedOnDay,
      planned: dueOnDay,
    });
  }
  return days;
}

export function getProjectProgress(tasks) {
  return PROJECTS.map((project) => {
    const projectTasks = tasks.filter((t) => t.project === project);
    const total = projectTasks.length;
    const completed = projectTasks.filter((t) => t.status === 'Completed').length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return {
      name: project,
      total,
      completed,
      percent,
    };
  });
}

export function getInitials(name) {
  if (!name) return 'TF';
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export function generateTaskId(tasks) {
  const maxNum = tasks.reduce((max, t) => {
    const num = parseInt(String(t.id).replace(/\D/g, ''), 10);
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 100);
  return `TSK-${maxNum + 1}`;
}
