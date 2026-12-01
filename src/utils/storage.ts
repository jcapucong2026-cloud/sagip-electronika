import { EWasteReport, ContactMessage, AppUser, CenterActivityLog, ReportStatus } from '../types';

const REPORTS_KEY = 'sagipelectronika_reports';
const MESSAGES_KEY = 'sagipelectronika_messages';
const USERS_KEY = 'sagipelectronika_users';
const AUTH_KEY = 'sagipelectronika_auth_user';
const ACTIVITY_KEY = 'sagipelectronika_activity_logs';

export const INITIAL_REPORTS: EWasteReport[] = [
  {
    id: 'SE-2024-101',
    deviceName: 'iPhone 12 Pro',
    category: 'smartphones',
    quantity: 1,
    condition: 'minor_damage',
    location: 'Quezon City',
    notes: 'Basag ang likod na salamin ngunit gumagana pa ang camera at touch screen.',
    dateSubmitted: 'Ngayon, 10:30 AM',
    status: 'PENDING',
    submitterName: 'Maria Santos',
    submitterEmail: 'maria.santos@email.ph',
    estimatedWeightKg: 0.19
  },
  {
    id: 'SE-2024-102',
    deviceName: 'MacBook Pro 2015',
    category: 'laptops',
    quantity: 1,
    condition: 'non_functional',
    location: 'Manila',
    notes: 'Kailangan palitan ang battery at keyboard. Na-format na ang SSD.',
    dateSubmitted: 'Kahapon, 2:45 PM',
    status: 'PROCESSED',
    submitterName: 'Juan Dela Cruz',
    submitterEmail: 'juan.delacruz@email.ph',
    estimatedWeightKg: 1.58
  },
  {
    id: 'SE-2024-103',
    deviceName: 'Samsung Smart TV (43")',
    category: 'other',
    quantity: 1,
    condition: 'scrap',
    location: 'Pasig City',
    notes: 'May guhit ang display panel. Kompleto ang power cord at remote control.',
    dateSubmitted: 'Nov 5, 2024',
    status: 'PROCESSED',
    submitterName: 'Liza Soberano',
    submitterEmail: 'liza.soberano@email.ph',
    estimatedWeightKg: 8.20
  },
  {
    id: 'SE-2024-104',
    deviceName: 'Dell Monitor (24")',
    category: 'accessories',
    quantity: 1,
    condition: 'scrap',
    location: 'Makati City',
    notes: 'Sunog ang internal power supply board. Basag ang casing.',
    dateSubmitted: 'Nov 4, 2024',
    status: 'REJECTED',
    submitterName: 'Pedro Penduko',
    submitterEmail: 'pedro.penduko@email.ph',
    estimatedWeightKg: 3.40
  },
  {
    id: 'SE-2024-105',
    deviceName: 'Samsung Galaxy J7 (2016)',
    category: 'smartphones',
    quantity: 2,
    condition: 'minor_damage',
    location: 'Quezon City',
    notes: 'Basag ang screen ngunit buo pa ang battery case.',
    dateSubmitted: 'Oct 28, 2024',
    status: 'PROCESSED',
    submitterName: 'Juan Dela Cruz',
    submitterEmail: 'juan.delacruz@email.ph',
    estimatedWeightKg: 0.34
  }
];

export const INITIAL_USERS: AppUser[] = [
  {
    id: 'USR-001',
    name: 'Admin Juan',
    email: 'admin@sagipelectronika.ph',
    role: 'super_admin',
    roleLabel: 'Super Admin',
    dateRegistered: 'Oct 1, 2024',
    status: 'Aktibo',
    reportsCount: 18,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'USR-002',
    name: 'Maria Santos',
    email: 'maria.santos@email.ph',
    role: 'user',
    roleLabel: 'Regular User',
    dateRegistered: 'Oct 15, 2024',
    status: 'Aktibo',
    reportsCount: 4
  },
  {
    id: 'USR-003',
    name: 'Juan Dela Cruz',
    email: 'juan.delacruz@email.ph',
    role: 'user',
    roleLabel: 'Regular User',
    dateRegistered: 'Oct 18, 2024',
    status: 'Aktibo',
    reportsCount: 3
  },
  {
    id: 'USR-004',
    name: 'Liza Soberano',
    email: 'liza.soberano@email.ph',
    role: 'user',
    roleLabel: 'Regular User',
    dateRegistered: 'Nov 2, 2024',
    status: 'Aktibo',
    reportsCount: 2
  },
  {
    id: 'USR-005',
    name: 'Pedro Penduko',
    email: 'pedro.penduko@email.ph',
    role: 'user',
    roleLabel: 'Regular User',
    dateRegistered: 'Nov 3, 2024',
    status: 'Naka-hold',
    reportsCount: 1
  }
];

export const INITIAL_ACTIVITY_LOGS: CenterActivityLog[] = [
  {
    id: 'ACT-001',
    centerName: 'UP Diliman Hub',
    activity: 'Tumanggap ng 15 bagong smartphones para sa recycling.',
    timeAgo: '10 minuto ang nakalipas',
    statusColor: 'emerald'
  },
  {
    id: 'ACT-002',
    centerName: 'Makati Recovery Center',
    activity: 'Bagong beripikasyon na ulat ay naisumite.',
    timeAgo: '1 oras ang nakalipas',
    statusColor: 'slate'
  },
  {
    id: 'ACT-003',
    centerName: 'Pasig Green Hub',
    activity: 'Na-update ang contact information.',
    timeAgo: '3 oras ang nakalipas',
    statusColor: 'slate'
  }
];

export function getSavedReports(): EWasteReport[] {
  try {
    const raw = localStorage.getItem(REPORTS_KEY);
    if (!raw) {
      localStorage.setItem(REPORTS_KEY, JSON.stringify(INITIAL_REPORTS));
      return INITIAL_REPORTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_REPORTS;
  }
}

export function saveReport(reportData: Omit<EWasteReport, 'id' | 'dateSubmitted' | 'status'> & { status?: ReportStatus }): EWasteReport {
  const current = getSavedReports();
  const nextNumber = current.length + 101;
  const newReport: EWasteReport = {
    ...reportData,
    id: `SE-2024-${nextNumber}`,
    dateSubmitted: 'Ngayon, ' + new Date().toLocaleTimeString('tl-PH', { hour: '2-digit', minute: '2-digit' }),
    status: reportData.status || 'PENDING',
    submitterName: reportData.submitterName || 'Juan Dela Cruz',
    submitterEmail: reportData.submitterEmail || 'user@sagipelectronika.ph',
    estimatedWeightKg: reportData.estimatedWeightKg || (reportData.quantity * 0.5)
  };

  const updated = [newReport, ...current];
  try {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save report to localStorage', err);
  }
  return newReport;
}

export function updateReportStatus(reportId: string, newStatus: ReportStatus): boolean {
  try {
    const current = getSavedReports();
    const updated = current.map((r) => {
      if (r.id === reportId) {
        return { ...r, status: newStatus };
      }
      return r;
    });
    localStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
    return true;
  } catch (err) {
    console.error('Failed to update report status', err);
    return false;
  }
}

export function getRegisteredUsers(): AppUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify(INITIAL_USERS));
      return INITIAL_USERS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_USERS;
  }
}

export function updateUserStatus(userId: string, newStatus: 'Aktibo' | 'Naka-hold'): boolean {
  try {
    const users = getRegisteredUsers();
    const updated = users.map((u) => (u.id === userId ? { ...u, status: newStatus } : u));
    localStorage.setItem(USERS_KEY, JSON.stringify(updated));
    return true;
  } catch (err) {
    console.error('Failed to update user status', err);
    return false;
  }
}

export function getCenterActivityLogs(): CenterActivityLog[] {
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY);
    if (!raw) {
      localStorage.setItem(ACTIVITY_KEY, JSON.stringify(INITIAL_ACTIVITY_LOGS));
      return INITIAL_ACTIVITY_LOGS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ACTIVITY_LOGS;
  }
}

export function addCenterActivityLog(log: Omit<CenterActivityLog, 'id'>): void {
  try {
    const current = getCenterActivityLogs();
    const newLog: CenterActivityLog = {
      ...log,
      id: `ACT-${Date.now().toString().slice(-4)}`
    };
    const updated = [newLog, ...current];
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to add activity log', err);
  }
}

// Session authentication helper
export function getCurrentAuthUser(): AppUser | null {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) {
      // Default to null so user can test login, or can log in with Super Admin
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setCurrentAuthUser(user: AppUser | null): void {
  try {
    if (user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  } catch (err) {
    console.error('Failed to set current auth user', err);
  }
}

export function saveContactMessage(msg: Omit<ContactMessage, 'id' | 'dateSent'>): ContactMessage {
  try {
    const raw = localStorage.getItem(MESSAGES_KEY);
    const list: ContactMessage[] = raw ? JSON.parse(raw) : [];
    const newMsg: ContactMessage = {
      ...msg,
      id: `MSG-${Date.now().toString().slice(-6)}`,
      dateSent: new Date().toLocaleString('tl-PH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    list.unshift(newMsg);
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(list));
    return newMsg;
  } catch (err) {
    console.error('Failed to save message', err);
    return {
      ...msg,
      id: 'MSG-001',
      dateSent: new Date().toLocaleDateString()
    };
  }
}
