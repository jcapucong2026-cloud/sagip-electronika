export type PageId = 
  | 'home' 
  | 'impormasyon' 
  | 'magsumite' 
  | 'sentro' 
  | 'tungkol' 
  | 'makipag-ugnayan'
  | 'user-dashboard'
  | 'admin-dashboard';

export type ReportStatus = 'PENDING' | 'PROCESSED' | 'REJECTED' | 'Naitala' | 'Sinusuri' | 'Nai-endorso';

export interface EWasteReport {
  id: string;
  userId?: string;
  deviceName: string;
  category: 'smartphones' | 'laptops' | 'accessories' | 'batteries' | 'other' | string;
  quantity: number;
  condition: 'functional' | 'minor_damage' | 'non_functional' | 'scrap' | string;
  location: string;
  notes: string;
  dateSubmitted: string;
  status: ReportStatus;
  submitterName?: string;
  submitterEmail?: string;
  estimatedWeightKg?: number;
}

export type UserRole = 'super_admin' | 'admin' | 'user';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  dateRegistered: string;
  status: 'Aktibo' | 'Naka-hold';
  reportsCount: number;
  avatarUrl?: string;
  picture?: string;
}

export interface CenterActivityLog {
  id: string;
  centerName: string;
  activity: string;
  timeAgo: string;
  statusColor: 'emerald' | 'slate' | 'amber';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  dateSent: string;
}

export interface CollectionCenter {
  id: string;
  name: string;
  region: 'Metro Manila' | 'Calabarzon' | 'Central Luzon' | 'Visayas' | 'Mindanao';
  city: string;
  address: string;
  status: 'BERIPIKADO' | 'NAGHIHINTAY';
  statusLabel: string;
  acceptedCategories: string[];
  submissionSchedule?: string;
  processDetails: string;
  isAcademicReference?: boolean;
  notes?: string;
  contactNumber?: string;
}
