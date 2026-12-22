import { Flag, CircleDot, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export function PriorityBadge({ priority }) {
  const map = {
    High: 'badge-high',
    Medium: 'badge-medium',
    Low: 'badge-low',
  };
  return (
    <span className={`badge ${map[priority] || 'badge-low'}`}>
      <Flag size={12} />
      {priority}
    </span>
  );
}

export function StatusBadge({ status, overdue = false }) {
  if (overdue) {
    return (
      <span className="badge badge-overdue">
        <AlertCircle size={12} />
        Overdue
      </span>
    );
  }
  if (status === 'Completed') {
    return (
      <span className="badge badge-completed">
        <CheckCircle2 size={12} />
        Completed
      </span>
    );
  }
  if (status === 'In Progress') {
    return (
      <span className="badge badge-progress">
        <Clock size={12} />
        In Progress
      </span>
    );
  }
  return (
    <span className="badge badge-todo">
      <CircleDot size={12} />
      To Do
    </span>
  );
}
