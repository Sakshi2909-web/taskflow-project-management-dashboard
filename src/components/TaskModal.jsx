import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { PROJECTS, TEAM_MEMBERS } from '../utils/storage';
import { getTodayISO } from '../utils/helpers';

const INITIAL_FORM = {
  title: '',
  description: '',
  dueDate: getTodayISO(),
  priority: 'Medium',
  status: 'To Do',
  project: PROJECTS[0],
  assigneeId: TEAM_MEMBERS[0].id,
};

export default function TaskModal({ isOpen, onClose, onSave, editingTask }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (editingTask) {
        setForm({
          title: editingTask.title || '',
          description: editingTask.description || '',
          dueDate: editingTask.dueDate || getTodayISO(),
          priority: editingTask.priority || 'Medium',
          status: editingTask.status || 'To Do',
          project: editingTask.project || PROJECTS[0],
          assigneeId: editingTask.assigneeId || TEAM_MEMBERS[0].id,
        });
      } else {
        setForm({ ...INITIAL_FORM, dueDate: getTodayISO() });
      }
      setErrors({});
    }
  }, [isOpen, editingTask]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) {
      nextErrors.title = 'Task title is required.';
    } else if (form.title.trim().length < 3) {
      nextErrors.title = 'Title must be at least 3 characters.';
    }
    if (!form.dueDate) {
      nextErrors.dueDate = 'Please select a due date.';
    }
    if (!form.description.trim()) {
      nextErrors.description = 'Please enter a short task description.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
      >
        <div className="modal-header">
          <h2 id="task-modal-title" className="modal-title">
            {editingTask ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button type="button" className="btn-icon-only" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-field full">
                <label className="form-label" htmlFor="task-title">
                  Task Title *
                </label>
                <input
                  id="task-title"
                  type="text"
                  className="input"
                  placeholder="e.g., Redesign onboarding checklist"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
                {errors.title && <span className="form-error">{errors.title}</span>}
              </div>

              <div className="form-field full">
                <label className="form-label" htmlFor="task-desc">
                  Description *
                </label>
                <textarea
                  id="task-desc"
                  rows={3}
                  className="textarea"
                  placeholder="Describe deliverables, acceptance criteria, or notes..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
                {errors.description && <span className="form-error">{errors.description}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="task-due">
                  Due Date *
                </label>
                <input
                  id="task-due"
                  type="date"
                  className="input"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                />
                {errors.dueDate && <span className="form-error">{errors.dueDate}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="task-priority">
                  Priority
                </label>
                <select
                  id="task-priority"
                  className="select"
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="task-status">
                  Status
                </label>
                <select
                  id="task-status"
                  className="select"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="task-assignee">
                  Assignee
                </label>
                <select
                  id="task-assignee"
                  className="select"
                  value={form.assigneeId}
                  onChange={(e) => setForm({ ...form, assigneeId: e.target.value })}
                >
                  {TEAM_MEMBERS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.role})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field full">
                <label className="form-label" htmlFor="task-project">
                  Project
                </label>
                <select
                  id="task-project"
                  className="select"
                  value={form.project}
                  onChange={(e) => setForm({ ...form, project: e.target.value })}
                >
                  {PROJECTS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingTask ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
