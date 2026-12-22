const STORAGE_KEYS = {
  TASKS: 'taskflow_tasks_v1',
  PROFILE: 'taskflow_profile_v1',
  THEME: 'taskflow_theme_v1',
  NOTIFICATIONS: 'taskflow_notifications_v1',
};

function offsetDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export const TEAM_MEMBERS = [
  {
    id: 'tm-1',
    name: 'Aarav Mehta',
    role: 'Product Lead',
    department: 'Product & Strategy',
    email: 'aarav.mehta@taskflow.io',
    avatarColor: '#1E3A8A',
    initials: 'AM',
    status: 'Online',
  },
  {
    id: 'tm-2',
    name: 'Priya Sharma',
    role: 'Senior UI/UX Designer',
    department: 'Design Systems',
    email: 'priya.sharma@taskflow.io',
    avatarColor: '#2563EB',
    initials: 'PS',
    status: 'Online',
  },
  {
    id: 'tm-3',
    name: 'Rohan Verma',
    role: 'Frontend Architect',
    department: 'Engineering',
    email: 'rohan.verma@taskflow.io',
    avatarColor: '#0F766E',
    initials: 'RV',
    status: 'In Meeting',
  },
  {
    id: 'tm-4',
    name: 'Ananya Nair',
    role: 'Backend Engineer',
    department: 'Platform & API',
    email: 'ananya.nair@taskflow.io',
    avatarColor: '#4338CA',
    initials: 'AN',
    status: 'Online',
  },
  {
    id: 'tm-5',
    name: 'Kabir Patel',
    role: 'QA & Release Lead',
    department: 'Quality Engineering',
    email: 'kabir.patel@taskflow.io',
    avatarColor: '#0369A1',
    initials: 'KP',
    status: 'Offline',
  },
];

export const PROJECTS = [
  'Core Design System',
  'Customer Portal v2',
  'Analytics Engine',
  'Mobile App Sync',
];

export function getInitialTasks() {
  return [
    {
      id: 'TSK-101',
      title: 'Finalize Design Tokens & Typography Scale',
      description:
        'Audit spacing, elevation, and navy/soft-blue color tokens across all dashboard views.',
      status: 'Completed',
      priority: 'High',
      dueDate: offsetDate(-3),
      completedDate: offsetDate(-4),
      assigneeId: 'tm-2',
      project: 'Core Design System',
    },
    {
      id: 'TSK-102',
      title: 'Implement Responsive Sidebar Drawer',
      description:
        'Build collapsible mobile navigation drawer with keyboard focus trapping and smooth transitions.',
      status: 'Completed',
      priority: 'Medium',
      dueDate: offsetDate(-2),
      completedDate: offsetDate(-2),
      assigneeId: 'tm-3',
      project: 'Customer Portal v2',
    },
    {
      id: 'TSK-103',
      title: 'Optimize Recharts Weekly Productivity Series',
      description:
        'Aggregate task completion metrics by weekday and add interactive custom tooltips.',
      status: 'In Progress',
      priority: 'High',
      dueDate: offsetDate(2),
      completedDate: null,
      assigneeId: 'tm-3',
      project: 'Analytics Engine',
    },
    {
      id: 'TSK-104',
      title: 'API Contract Review for Workspace Sync',
      description:
        'Validate REST payload schemas and error codes with the platform engineering team.',
      status: 'In Progress',
      priority: 'High',
      dueDate: offsetDate(-1),
      completedDate: null,
      assigneeId: 'tm-4',
      project: 'Mobile App Sync',
    },
    {
      id: 'TSK-105',
      title: 'User Onboarding Empty State Illustrations',
      description:
        'Design clean vector empty states for task lists, search results, and Kanban columns.',
      status: 'To Do',
      priority: 'Low',
      dueDate: offsetDate(4),
      completedDate: null,
      assigneeId: 'tm-2',
      project: 'Core Design System',
    },
    {
      id: 'TSK-106',
      title: 'Regression Suite for Task Filtering & Search',
      description:
        'Verify multi-filter combinations across status, priority, and keyword queries.',
      status: 'To Do',
      priority: 'Medium',
      dueDate: offsetDate(1),
      completedDate: null,
      assigneeId: 'tm-5',
      project: 'Customer Portal v2',
    },
    {
      id: 'TSK-107',
      title: 'Q4 Sprint Roadmap & Stakeholder Sign-off',
      description:
        'Prepare executive summary of milestone velocity and resource allocation.',
      status: 'Completed',
      priority: 'High',
      dueDate: offsetDate(-1),
      completedDate: offsetDate(-1),
      assigneeId: 'tm-1',
      project: 'Analytics Engine',
    },
    {
      id: 'TSK-108',
      title: 'Accessibility Audit (WCAG 2.1 AA Contrast)',
      description:
        'Check all interactive buttons, badges, and form inputs for contrast compliance.',
      status: 'In Progress',
      priority: 'Medium',
      dueDate: offsetDate(3),
      completedDate: null,
      assigneeId: 'tm-2',
      project: 'Core Design System',
    },
    {
      id: 'TSK-109',
      title: 'Legacy Notification Service Deprecation',
      description:
        'Migrate remaining webhook consumers to the new event-driven notification queue.',
      status: 'To Do',
      priority: 'High',
      dueDate: offsetDate(-2),
      completedDate: null,
      assigneeId: 'tm-4',
      project: 'Mobile App Sync',
    },
    {
      id: 'TSK-110',
      title: 'Publish Component Storybook Documentation',
      description:
        'Document props, states, and usage guidelines for Modal, Badge, and StatCard.',
      status: 'Completed',
      priority: 'Low',
      dueDate: offsetDate(0),
      completedDate: offsetDate(0),
      assigneeId: 'tm-1',
      project: 'Core Design System',
    },
  ];
}

export const DEFAULT_PROFILE = {
  name: 'Nishant Kulkarni',
  role: 'UI/UX & Frontend Intern',
  email: 'nishant.k@celebaltech.com',
  department: 'Product Engineering',
  bio: 'Designing intuitive, accessible SaaS interfaces and scalable React applications.',
};

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TASKS);
    if (!raw) {
      const initial = getInitialTasks();
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getInitialTasks();
  } catch {
    return getInitialTasks();
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

export function loadTheme() {
  try {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {
    // Ignore storage errors
  }
}
