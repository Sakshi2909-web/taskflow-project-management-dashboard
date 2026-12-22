import { useState, useMemo } from 'react';
import { Plus, Calendar, ArrowLeft, ArrowRight, Pencil } from 'lucide-react';
import { PriorityBadge } from '../components/Badges';
import { formatShortDate, isTaskOverdue, getMemberById } from '../utils/helpers';

const COLUMNS = [
  { id: 'To Do', label: 'To Do', dotClass: 'todo' },
  { id: 'In Progress', label: 'In Progress', dotClass: 'progress' },
  { id: 'Completed', label: 'Completed', dotClass: 'completed' },
];

export default function KanbanPage({
  tasks,
  searchQuery,
  onAddTask,
  onEditTask,
  onMoveTask,
}) {
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.project && t.project.toLowerCase().includes(q))
    );
  }, [tasks, searchQuery]);

  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, colId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverCol !== colId) setDragOverCol(colId);
  };

  const handleDrop = (e, colId) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (taskId) {
      onMoveTask(taskId, colId);
    }
    setDraggedTaskId(null);
    setDragOverCol(null);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverCol(null);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Kanban Board</h1>
          <p className="page-subtitle">
            Drag and drop cards between columns or use quick status controls.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onAddTask}>
          <Plus size={17} />
          <span>Add Task</span>
        </button>
      </div>

      <div className="kanban-grid">
        {COLUMNS.map((col, colIndex) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.id);
          return (
            <section
              key={col.id}
              className={`kanban-column ${dragOverCol === col.id ? 'drag-over' : ''}`}
              onDragOver={(e) => handleDragOver(e, col.id)}
              onDragLeave={() => setDragOverCol(null)}
              onDrop={(e) => handleDrop(e, col.id)}
              aria-label={`${col.label} column`}
            >
              <div className="kanban-col-header">
                <div className="kanban-col-title">
                  <span className={`col-dot ${col.dotClass}`} />
                  <span>{col.label}</span>
                </div>
                <span className="kanban-count">{colTasks.length}</span>
              </div>

              <div className="kanban-cards">
                {colTasks.length === 0 ? (
                  <div
                    style={{
                      padding: '28px 14px',
                      textAlign: 'center',
                      fontSize: '0.82rem',
                      color: 'var(--text-muted)',
                      border: '1px dashed var(--border-strong)',
                      borderRadius: '12px',
                    }}
                  >
                    Drop tasks here
                  </div>
                ) : (
                  colTasks.map((task) => {
                    const member = getMemberById(task.assigneeId);
                    const overdue = isTaskOverdue(task);
                    return (
                      <article
                        key={task.id}
                        className="kanban-card"
                        draggable
                        onDragStart={(e) => handleDragStart(e, task.id)}
                        onDragEnd={handleDragEnd}
                      >
                        <div className="kanban-card-top">
                          <span className="kanban-card-id">{task.id}</span>
                          <PriorityBadge priority={task.priority} />
                        </div>

                        <h3 className="kanban-card-title">{task.title}</h3>
                        <p className="kanban-card-desc">{task.description}</p>

                        <div className="kanban-card-footer">
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span
                              className="avatar"
                              style={{
                                width: 24,
                                height: 24,
                                fontSize: '0.65rem',
                                background: member.avatarColor,
                              }}
                              title={member.name}
                            >
                              {member.initials}
                            </span>
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4,
                                fontSize: '0.75rem',
                                color: overdue ? 'var(--danger-text)' : 'var(--text-muted)',
                                fontWeight: overdue ? 600 : 500,
                              }}
                            >
                              <Calendar size={12} />
                              {formatShortDate(task.dueDate)}
                            </span>
                          </div>

                          <button
                            type="button"
                            className="btn-icon-only"
                            onClick={() => onEditTask(task)}
                            aria-label={`Edit ${task.title}`}
                            title="Edit task"
                          >
                            <Pencil size={14} />
                          </button>
                        </div>

                        <div className="kanban-move-bar">
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            disabled={colIndex === 0}
                            onClick={() => onMoveTask(task.id, COLUMNS[colIndex - 1].id)}
                            style={{ opacity: colIndex === 0 ? 0.45 : 1, flex: 1 }}
                          >
                            <ArrowLeft size={13} />
                            <span>Prev</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            disabled={colIndex === COLUMNS.length - 1}
                            onClick={() => onMoveTask(task.id, COLUMNS[colIndex + 1].id)}
                            style={{ opacity: colIndex === COLUMNS.length - 1 ? 0.45 : 1, flex: 1 }}
                          >
                            <span>Next</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
