import { Mail, CheckCircle2 } from 'lucide-react';
import { TEAM_MEMBERS } from '../utils/storage';
import { StatusBadge } from '../components/Badges';
import { isTaskOverdue } from '../utils/helpers';

export default function TeamPage({ tasks }) {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Team & Workload</h1>
          <p className="page-subtitle">
            Monitor team member capacity, assigned deliverables, and completion rates.
          </p>
        </div>
      </div>

      <div className="team-grid">
        {TEAM_MEMBERS.map((member) => {
          const assigned = tasks.filter((t) => t.assigneeId === member.id);
          const completed = assigned.filter((t) => t.status === 'Completed').length;
          const rate = assigned.length > 0 ? Math.round((completed / assigned.length) * 100) : 0;

          return (
            <div key={member.id} className="card team-card">
              <div className="team-card-header">
                <div
                  className="avatar avatar-lg"
                  style={{ background: member.avatarColor }}
                >
                  {member.initials}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>{member.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {member.role}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    {member.department}
                  </div>
                </div>
                <span className={`team-status ${member.status === 'Online' ? 'online' : ''}`}>
                  {member.status}
                </span>
              </div>

              <div className="progress-item">
                <div className="progress-header">
                  <span>Task Completion</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {completed}/{assigned.length} ({rate}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${rate}%` }} />
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--text-muted)',
                    marginBottom: 8,
                  }}
                >
                  Assigned Tasks ({assigned.length})
                </div>
                <div className="team-tasks-mini">
                  {assigned.length === 0 ? (
                    <div className="team-task-row" style={{ color: 'var(--text-muted)' }}>
                      No tasks currently assigned
                    </div>
                  ) : (
                    assigned.slice(0, 3).map((t) => (
                      <div key={t.id} className="team-task-row">
                        <span
                          style={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            fontWeight: 500,
                          }}
                        >
                          {t.title}
                        </span>
                        <StatusBadge status={t.status} overdue={isTaskOverdue(t)} />
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: 10,
                  borderTop: '1px solid var(--border-color)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Mail size={14} />
                  {member.email}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <CheckCircle2 size={14} color="#10B981" />
                  {completed} done
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
