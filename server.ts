import express, { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const DB_FILE = path.join(__dirname, 'data', 'database.json');
const SESSION_SECRET = process.env.SESSION_SECRET || 'sagipelectronika-session-key-dev-2024';
const ADMIN_MASTER_KEY = process.env.ADMIN_MASTER_KEY || 'sagip-owner-admin-key-2024';

app.use(express.json());

// Interface definitions
interface User {
  id: string;
  googleId: string;
  email: string;
  name: string;
  picture: string;
  role: 'user' | 'admin';
  roleLabel: string;
  dateRegistered: string;
  status: 'Aktibo' | 'Naka-hold';
}

interface EWasteReport {
  id: string;
  userId: string;
  deviceName: string;
  category: string;
  quantity: number;
  condition: string;
  location: string;
  notes: string;
  dateSubmitted: string;
  status: 'PENDING' | 'PROCESSED' | 'REJECTED';
  submitterName: string;
  submitterEmail: string;
  estimatedWeightKg?: number;
}

interface ActivityLog {
  id: string;
  centerName: string;
  activity: string;
  timeAgo: string;
  statusColor: string;
}

interface Database {
  users: User[];
  reports: EWasteReport[];
  activityLogs: ActivityLog[];
}

// Database helper functions
function readDb(): Database {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const initial: Database = { users: [], reports: [], activityLogs: [] };
      fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
      return initial;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading database file:', err);
    return { users: [], reports: [], activityLogs: [] };
  }
}

function writeDb(data: Database): void {
  try {
    fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing database file:', err);
  }
}

// Cryptographic token helper
function generateToken(payload: { userId: string; email: string; role: string }): string {
  const data = JSON.stringify({ ...payload, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 });
  const b64Data = Buffer.from(data).toString('base64url');
  const signature = crypto.createHmac('sha256', SESSION_SECRET).update(b64Data).digest('base64url');
  return `${b64Data}.${signature}`;
}

function verifyToken(token: string): { userId: string; email: string; role: string } | null {
  try {
    const [b64Data, signature] = token.split('.');
    if (!b64Data || !signature) return null;
    const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(b64Data).digest('base64url');
    if (signature !== expectedSig) return null;
    const decoded = JSON.parse(Buffer.from(b64Data, 'base64url').toString('utf-8'));
    if (decoded.exp && decoded.exp < Date.now()) return null;
    return decoded;
  } catch {
    return null;
  }
}

// Authenticated request interface
interface AuthenticatedRequest extends Request {
  user?: User;
}

// Authentication middleware
function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Hindi awtorisado. Mangyaring mag-log in.' });
  }

  const token = authHeader.split(' ')[1];
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Hindi wasto o nag-expire na ang authentication token.' });
  }

  const db = readDb();
  const user = db.users.find((u) => u.id === payload.userId);
  if (!user) {
    return res.status(401).json({ error: 'Hindi natagpuan ang user record sa database.' });
  }

  if (user.status === 'Naka-hold') {
    return res.status(403).json({ error: 'Ang iyong account ay kasalukuyang naka-hold.' });
  }

  req.user = user;
  next();
}

// Admin-only middleware
function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ 
      error: 'Access Denied: Ang operasyong ito ay para lamang sa mga awtorisadong administrator.' 
    });
  }
  next();
}

// -------------------------------------------------------------
// BACKEND API ROUTES
// -------------------------------------------------------------

// System configuration endpoint
app.get('/api/config', (_req, res) => {
  res.json({
    googleClientId: process.env.GOOGLE_CLIENT_ID || '',
    adminMasterKeyConfigured: !!ADMIN_MASTER_KEY
  });
});

// Google Sign-In & Registration Endpoint
// Enforces: Every newly registered account automatically receives the "user" role.
// Never allow users to choose or change their own role.
app.post('/api/auth/google', (req, res) => {
  const { email, name, picture, googleId } = req.body;

  if (!email || !name) {
    return res.status(400).json({ error: 'Kinakailangan ang wastong email at pangalan mula sa Google account.' });
  }

  const cleanEmail = String(email).trim().toLowerCase();
  const db = readDb();
  let user = db.users.find((u) => u.email.toLowerCase() === cleanEmail);

  if (!user) {
    // New user registration: AUTOMATICALLY ASSIGN "user" ROLE.
    // Client has ZERO say in role assignment.
    user = {
      id: `usr_${crypto.randomBytes(6).toString('hex')}`,
      googleId: googleId || `gid_${crypto.randomBytes(8).toString('hex')}`,
      email: cleanEmail,
      name: String(name).trim(),
      picture: picture || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      role: 'user', // Mandatory default
      roleLabel: 'Regular User',
      dateRegistered: new Date().toISOString().split('T')[0],
      status: 'Aktibo'
    };

    db.users.push(user);
    writeDb(db);
  } else {
    // Update profile picture and name if changed in Google, but PRESERVE existing database-stored role!
    user.name = String(name).trim() || user.name;
    if (picture) user.picture = picture;
    writeDb(db);
  }

  const token = generateToken({ userId: user.id, email: user.email, role: user.role });
  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      picture: user.picture,
      role: user.role,
      roleLabel: user.roleLabel,
      dateRegistered: user.dateRegistered,
      status: user.status
    }
  });
});

// Admin Authorization Endpoint
// Allows the website owner to authorize an administrator account using the secure ADMIN_MASTER_KEY
app.post('/api/auth/authorize-admin', (req, res) => {
  const { targetEmail, masterKey } = req.body;

  if (!masterKey || masterKey !== ADMIN_MASTER_KEY) {
    return res.status(403).json({ error: 'Maling Admin Master Key. Hindi awtorisado ang pagtatalaga ng admin.' });
  }

  if (!targetEmail) {
    return res.status(400).json({ error: 'Pakilagay ang email address ng user na bibigyan ng admin role.' });
  }

  const cleanEmail = String(targetEmail).trim().toLowerCase();
  const db = readDb();
  const user = db.users.find((u) => u.email.toLowerCase() === cleanEmail);

  if (!user) {
    return res.status(404).json({ error: `Hindi pa nakarehistro ang account na ${cleanEmail}. Kailangan muna siyang mag-sign in gamit ang Google.` });
  }

  user.role = 'admin';
  user.roleLabel = 'Authorized Administrator';

  // Add audit log
  db.activityLogs.unshift({
    id: `ACT-${Date.now().toString().slice(-4)}`,
    centerName: 'Security Master Desk',
    activity: `Na-authorize si ${user.name} (${user.email}) bilang opisyal na Administrator.`,
    timeAgo: 'Kani-kanina lang',
    statusColor: 'emerald'
  });

  writeDb(db);

  res.json({
    success: true,
    message: `Matagumpay na itinalaga si ${user.name} (${user.email}) bilang Administrator.`,
    user
  });
});

// Current User Profile Endpoint
app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res) => {
  res.json({ user: req.user });
});

// Reports Endpoint (Role-Protected Querying):
// - Regular users get ONLY their own reports
// - Administrators get ALL system reports
app.get('/api/reports', requireAuth, (req: AuthenticatedRequest, res) => {
  const db = readDb();
  const user = req.user!;

  if (user.role === 'admin') {
    // Admin sees all reports
    return res.json({ reports: db.reports });
  }

  // Regular user sees ONLY their own reports
  const personalReports = db.reports.filter((r) => r.userId === user.id);
  res.json({ reports: personalReports });
});

// Submit Report Endpoint (Tied to Authenticated User)
app.post('/api/reports', requireAuth, (req: AuthenticatedRequest, res) => {
  const user = req.user!;
  const { deviceName, category, quantity, condition, location, notes } = req.body;

  if (!deviceName || !category || !quantity || !condition || !location) {
    return res.status(400).json({ error: 'Kulang ang mga kinakailangang impormasyon sa ulat.' });
  }

  const db = readDb();
  const nextNum = db.reports.length + 101;
  const newReport: EWasteReport = {
    id: `SE-2024-${nextNum}`,
    userId: user.id, // Strictly tied to authenticated user ID
    deviceName: String(deviceName).trim(),
    category: String(category).trim(),
    quantity: Math.max(1, parseInt(quantity, 10) || 1),
    condition: String(condition).trim(),
    location: String(location).trim(),
    notes: String(notes || '').trim(),
    dateSubmitted: 'Ngayon, ' + new Date().toLocaleTimeString('tl-PH', { hour: '2-digit', minute: '2-digit' }),
    status: 'PENDING',
    submitterName: user.name,
    submitterEmail: user.email,
    estimatedWeightKg: (parseInt(quantity, 10) || 1) * 0.75
  };

  db.reports.unshift(newReport);

  // Add activity log
  db.activityLogs.unshift({
    id: `ACT-${Date.now().toString().slice(-4)}`,
    centerName: 'Online Portal',
    activity: `Bagong ulat: ${newReport.deviceName} mula kay ${user.name} (${newReport.location}).`,
    timeAgo: 'Kani-kanina lang',
    statusColor: 'emerald'
  });

  writeDb(db);
  res.status(201).json({ report: newReport });
});

// Admin Update Report Status Endpoint
app.patch('/api/reports/:id/status', requireAuth, requireAdmin, (req: AuthenticatedRequest, res) => {
  const { id } = req.params;
  const { status, note } = req.body;

  if (!['PENDING', 'PROCESSED', 'REJECTED'].includes(status)) {
    return res.status(400).json({ error: 'Hindi wastong status value.' });
  }

  const db = readDb();
  const report = db.reports.find((r) => r.id === id);
  if (!report) {
    return res.status(404).json({ error: 'Hindi natagpuan ang ulat.' });
  }

  report.status = status;
  if (note) {
    report.notes = report.notes ? `${report.notes} | [Admin Note]: ${note}` : `[Admin Note]: ${note}`;
  }

  db.activityLogs.unshift({
    id: `ACT-${Date.now().toString().slice(-4)}`,
    centerName: 'Admin Desk',
    activity: `Binago ang ulat ${report.id} (${report.deviceName}) patungong ${status} ni ${req.user!.name}.`,
    timeAgo: 'Kani-kanina lang',
    statusColor: status === 'PROCESSED' ? 'emerald' : status === 'REJECTED' ? 'amber' : 'slate'
  });

  writeDb(db);
  res.json({ success: true, report });
});

// Admin Users List Endpoint
app.get('/api/users', requireAuth, requireAdmin, (_req, res) => {
  const db = readDb();
  const usersWithCounts = db.users.map((u) => {
    const count = db.reports.filter((r) => r.userId === u.id).length;
    return {
      ...u,
      reportsCount: count
    };
  });
  res.json({ users: usersWithCounts });
});

// Admin Update User Status Endpoint
app.patch('/api/users/:id/status', requireAuth, requireAdmin, (req: AuthenticatedRequest, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['Aktibo', 'Naka-hold'].includes(status)) {
    return res.status(400).json({ error: 'Hindi wastong user status.' });
  }

  const db = readDb();
  const user = db.users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: 'Hindi natagpuan ang user.' });
  }

  user.status = status;
  writeDb(db);
  res.json({ success: true, user });
});

// Admin Activity Logs Endpoint
app.get('/api/activity-logs', requireAuth, requireAdmin, (_req, res) => {
  const db = readDb();
  res.json({ activityLogs: db.activityLogs });
});

// -------------------------------------------------------------
// VITE DEV SERVER MIDDLEWARE (SPA Integration)
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SagipElectronika Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
