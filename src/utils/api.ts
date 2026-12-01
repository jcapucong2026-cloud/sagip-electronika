import { AppUser, EWasteReport, ReportStatus, CenterActivityLog } from '../types';

const TOKEN_KEY = 'sagip_auth_token';
const USER_KEY = 'sagip_auth_user';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AppUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredSession(token: string | null, user: AppUser | null): void {
  if (token && user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}

function authHeaders(): HeadersInit {
  const token = getStoredToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

// Google Sign-In & Registration API
export async function apiGoogleSignIn(profile: {
  email: string;
  name: string;
  picture?: string;
  googleId?: string;
}): Promise<{ token: string; user: AppUser }> {
  const res = await fetch('/api/auth/google', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile)
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Hindi matagumpay ang Google Sign-In.');
  }

  const data = await res.json();
  setStoredSession(data.token, data.user);
  return data;
}

// Authorize Administrator using Website Owner Master Key
export async function apiAuthorizeAdmin(targetEmail: string, masterKey: string): Promise<{ success: boolean; message: string; user: AppUser }> {
  const res = await fetch('/api/auth/authorize-admin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ targetEmail, masterKey })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Nabigo ang pag-authorize sa administrator.');
  }
  return data;
}

// Verify current session
export async function apiGetMe(): Promise<AppUser | null> {
  const token = getStoredToken();
  if (!token) return null;

  try {
    const res = await fetch('/api/auth/me', {
      headers: authHeaders()
    });

    if (!res.ok) {
      setStoredSession(null, null);
      return null;
    }

    const data = await res.json();
    setStoredSession(token, data.user);
    return data.user;
  } catch {
    return getStoredUser();
  }
}

// Fetch Reports (Role-enforced on backend: user gets their own, admin gets all)
export async function apiGetReports(): Promise<EWasteReport[]> {
  const res = await fetch('/api/reports', {
    headers: authHeaders()
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Hindi ma-load ang mga ulat.');
  }

  const data = await res.json();
  return data.reports || [];
}

// Submit Report (tied to logged-in user)
export async function apiSubmitReport(reportData: {
  deviceName: string;
  category: string;
  quantity: number;
  condition: string;
  location: string;
  notes?: string;
}): Promise<EWasteReport> {
  const res = await fetch('/api/reports', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(reportData)
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Nabigo ang pagsusumite ng ulat.');
  }

  const data = await res.json();
  return data.report;
}

// Admin: Update Report Status
export async function apiUpdateReportStatus(
  reportId: string,
  status: ReportStatus,
  note?: string
): Promise<{ success: boolean; report: EWasteReport }> {
  const res = await fetch(`/api/reports/${encodeURIComponent(reportId)}/status`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ status, note })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Hindi ma-update ang status ng ulat.');
  }

  return data;
}

// Admin: Get registered users
export async function apiGetUsers(): Promise<AppUser[]> {
  const res = await fetch('/api/users', {
    headers: authHeaders()
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Hindi ma-load ang talaan ng mga user.');
  }

  return data.users || [];
}

// Admin: Toggle user status
export async function apiUpdateUserStatus(userId: string, status: 'Aktibo' | 'Naka-hold'): Promise<void> {
  const res = await fetch(`/api/users/${encodeURIComponent(userId)}/status`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ status })
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Hindi ma-update ang status ng user.');
  }
}

// Admin: Get activity logs
export async function apiGetActivityLogs(): Promise<CenterActivityLog[]> {
  const res = await fetch('/api/activity-logs', {
    headers: authHeaders()
  });

  const data = await res.json();
  return data.activityLogs || [];
}
