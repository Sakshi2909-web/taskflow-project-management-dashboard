import { useState } from 'react';
import { Sun, Moon, RotateCcw, Save } from 'lucide-react';
import { getInitials } from '../utils/helpers';

export default function SettingsPage({
  profile,
  onSaveProfile,
  theme,
  onToggleTheme,
  onResetDemoData,
}) {
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.email.trim() || !form.email.includes('@')) {
      nextErrors.email = 'Valid email address is required.';
    }
    if (!form.role.trim()) nextErrors.role = 'Role is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSaveProfile({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role.trim(),
      department: form.department.trim(),
      bio: form.bio.trim(),
    });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Manage your profile details, appearance preferences, and workspace data.
          </p>
        </div>
      </div>

      <div className="settings-grid">
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="avatar avatar-lg">{getInitials(form.name)}</div>
              <div>
                <h2 className="card-title">Profile Information</h2>
                <p className="card-subtitle">Saved locally in your browser</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="form-field">
                <label className="form-label" htmlFor="profile-name">
                  Full Name *
                </label>
                <input
                  id="profile-name"
                  type="text"
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="profile-role">
                  Role *
                </label>
                <input
                  id="profile-role"
                  type="text"
                  className="input"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                />
                {errors.role && <span className="form-error">{errors.role}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="profile-email">
                  Email Address *
                </label>
                <input
                  id="profile-email"
                  type="email"
                  className="input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="profile-dept">
                  Department
                </label>
                <input
                  id="profile-dept"
                  type="text"
                  className="input"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                />
              </div>

              <div className="form-field full">
                <label className="form-label" htmlFor="profile-bio">
                  Bio
                </label>
                <textarea
                  id="profile-bio"
                  rows={3}
                  className="textarea"
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                />
              </div>
            </div>

            <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">
                <Save size={16} />
                <span>Save Profile</span>
              </button>
            </div>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Theme Preference</h2>
                <p className="card-subtitle">Choose your preferred workspace appearance</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                type="button"
                className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onToggleTheme('light')}
                style={{ flex: 1 }}
              >
                <Sun size={16} />
                <span>Light Mode</span>
              </button>
              <button
                type="button"
                className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onToggleTheme('dark')}
                style={{ flex: 1 }}
              >
                <Moon size={16} />
                <span>Dark Mode</span>
              </button>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Workspace Data</h2>
                <p className="card-subtitle">
                  Restore initial sample tasks if you want to reset your demo board.
                </p>
              </div>
            </div>
            <button type="button" className="btn btn-danger" onClick={onResetDemoData}>
              <RotateCcw size={16} />
              <span>Reset Sample Tasks</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
