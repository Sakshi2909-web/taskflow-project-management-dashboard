import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  ClipboardList,
  RotateCcw,
} from 'lucide-react';
import { formatDate, isTaskOverdue, getMemberById } from '../utils/helpers';
import { PriorityBadge, StatusBadge } from '../components/Badges';

const VALID_STATUS_FILTERS = ['All', 'To Do', 'In Progress', 'Completed', 'Overdue'];

export default function MyTasksPage({
  tasks,
  searchQuery,
  onSearchChange,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onUpdateTaskField,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStatus = searchParams.get('status');
  const [statusFilter, setStatusFilter] = useState(
    VALID_STATUS_FILTERS.includes(initialStatus) ? initialStatus : 'All'
  );
  const [priorityFilter, setPriorityFilter] = useState('All');

  useEffect(() => {
    const paramStatus = searchParams.get('status');
    const nextStatus = VALID_STATUS_FILTERS.includes(paramStatus) ? paramStatus : 'All';
    setStatusFilter(nextStatus);
  }, [searchParams]);

  const handleStatusFilterChange = (nextStatus) => {
    setStatusFilter(nextStatus);
    const nextParams = new URLSearchParams(searchParams);
    if (nextStatus === 'All') {
      nextParams.delete('status');
    } else {
      nextParams.set('status', nextStatus);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tasks.filter((t) => {
      const matchesQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.project && t.project.toLowerCase().includes(q));

      const matchesStatus =
        statusFilter === 'All'
          ? true
          : statusFilter === 'Overdue'
          ? isTaskOverdue(t)
          : t.status === statusFilter;
      const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;
      return matchesQuery && matchesStatus && matchesPriority;
    });
  }, [tasks, searchQuery, statusFilter, priorityFilter]);

  const clearFilters = () => {
    onSearchChange('');
    setPriorityFilter('All');
    handleStatusFilterChange('All');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Tasks</h1>
          <p className="page-subtitle">
            Create, filter, and manage all workspace tasks with instant persistence.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onAddTask}>
          <Plus size={17} />
          <span>New Task</span>
        </button>
      </div>

      <div className="filters-bar">
        <div className="filters-group">
          <div className="filter-search">
            <Search size={15} className="filter-search-icon" />
            <input
              type="search"
              className="input"
              placeholder="Filter by title, description, or project..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Filter tasks"
            />
          </div>

          <select
            className="select filter-select"
            value={statusFilter}
            onChange={(e) => handleStatusFilterChange(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Overdue">Overdue</option>
          </select>

          <select
            className="select filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          {(searchQuery || statusFilter !== 'All' || priorityFilter !== 'All') && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={clearFilters}>
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          )}
        </div>

        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          Showing {filteredTasks.length} of {tasks.length} tasks
        </span>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <ClipboardList size={24} />
          </div>
          <h3 className="empty-title">No matching tasks found</h3>
          <p className="empty-desc">
            Try adjusting your search or filter criteria, or create a new task.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={clearFilters}>
              Clear Filters
            </button>
            <button type="button" className="btn btn-primary" onClick={onAddTask}>
              <Plus size={16} />
              <span>Add Task</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="table-wrap">
            <table className="task-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Due Date</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assignee</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => {
                  const overdue = isTaskOverdue(task);
                  const member = getMemberById(task.assigneeId);
                  return (
                    <tr key={task.id}>
                      <td>
                        <div className="task-title-cell">{task.title}</div>
                        <div className="task-desc-cell" title={task.description}>
                          {task.description}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 500, color: overdue ? 'var(--danger-text)' : undefined }}>
                          {formatDate(task.dueDate)}
                        </div>
                        {overdue && (
                          <div style={{ fontSize: '0.72rem', color: 'var(--danger-text)', fontWeight: 600 }}>
                            Overdue
                          </div>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <PriorityBadge priority={task.priority} />
                          <select
                            className="inline-select"
                            value={task.priority}
                            onChange={(e) => onUpdateTaskField(task.id, 'priority', e.target.value)}
                            aria-label={`Change priority for ${task.title}`}
                          >
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                          </select>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <StatusBadge status={task.status} overdue={overdue} />
                          <select
                            className="inline-select"
                            value={task.status}
                            onChange={(e) => onUpdateTaskField(task.id, 'status', e.target.value)}
                            aria-label={`Change status for ${task.title}`}
                          >
                            <option value="To Do">To Do</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span
                            className="avatar"
                            style={{
                              width: 26,
                              height: 26,
                              fontSize: '0.68rem',
                              background: member.avatarColor,
                            }}
                          >
                            {member.initials}
                          </span>
                          <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>{member.name}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
                          <button
                            type="button"
                            className="btn-icon-only"
                            onClick={() => onEditTask(task)}
                            aria-label={`Edit ${task.title}`}
                            title="Edit task"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            className="btn-icon-only danger"
                            onClick={() => onDeleteTask(task.id)}
                            aria-label={`Delete ${task.title}`}
                            title="Delete task"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mobile-task-cards">
            {filteredTasks.map((task) => {
              const overdue = isTaskOverdue(task);
              const member = getMemberById(task.assigneeId);
              return (
                <article key={task.id} className="card mobile-task-card">
                  <div className="mobile-task-card-top">
                    <div className="mobile-task-badges">
                      <StatusBadge status={task.status} overdue={overdue} />
                      <PriorityBadge priority={task.priority} />
                    </div>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button
                        type="button"
                        className="btn-icon-only"
                        onClick={() => onEditTask(task)}
                        aria-label={`Edit ${task.title}`}
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        type="button"
                        className="btn-icon-only danger"
                        onClick={() => onDeleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="task-title-cell">{task.title}</div>
                  <p className="mobile-task-desc">{task.description}</p>

                  <div className="mobile-task-meta">
                    <span style={{ color: overdue ? 'var(--danger-text)' : 'var(--text-secondary)', fontWeight: overdue ? 600 : 500 }}>
                      {overdue ? 'Overdue • ' : 'Due: '}
                      {formatDate(task.dueDate)}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <span
                        className="avatar"
                        style={{
                          width: 22,
                          height: 22,
                          fontSize: '0.62rem',
                          background: member.avatarColor,
                        }}
                      >
                        {member.initials}
                      </span>
                      <span>{member.name}</span>
                    </span>
                  </div>

                  <div className="mobile-task-controls">
                    <select
                      className="inline-select"
                      value={task.status}
                      onChange={(e) => onUpdateTaskField(task.id, 'status', e.target.value)}
                      aria-label={`Mobile status for ${task.title}`}
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <select
                      className="inline-select"
                      value={task.priority}
                      onChange={(e) => onUpdateTaskField(task.id, 'priority', e.target.value)}
                      aria-label={`Mobile priority for ${task.title}`}
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
