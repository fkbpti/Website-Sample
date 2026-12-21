import 'dotenv/config';
import crypto from 'crypto';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

const ALLOWED_SERVICES = new Set([
  'Website Design',
  'Web Development',
  'UI/UX Design',
  'Branding',
  'E-commerce Development',
]);

const ALLOWED_BUDGETS = new Set([
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
  'Not sure yet',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory per-IP rate limiter (10 requests per 15 min window)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const ipHits = new Map<string, number[]>();

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ipKey) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ipKey, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ipKey, timestamps);
  return false;
}

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  receivedAt: string;
}

function appendInquirySafely(entry: StoredInquiry): void {
  if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path boundary');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  let existing: StoredInquiry[] = [];
  if (fs.existsSync(INQUIRIES_FILE)) {
    try {
      const raw = fs.readFileSync(INQUIRIES_FILE, 'utf8');
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as StoredInquiry[];
      }
    } catch {
      existing = [];
    }
  }

  existing.push(entry);
  const tmpFile = path.resolve(DATA_DIR, `inquiries.${crypto.randomBytes(6).toString('hex')}.tmp`);
  if (!tmpFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp file path boundary');
  }
  fs.writeFileSync(tmpFile, JSON.stringify(existing, null, 2), 'utf8');
  fs.renameSync(tmpFile, INQUIRIES_FILE);
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\0/g, '').slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, brand: 'SAMPLE WEBSITE' });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;

    // Silent honeypot discard for automated bots
    const honeypot = cleanText(body.website, 120);
    if (honeypot.length > 0) {
      res.status(201).json({
        ok: true,
        id: `SW-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
        receivedAt: new Date().toISOString(),
      });
      return;
    }

    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const name = cleanText(body.name, 120);
    const email = cleanText(body.email, 180).toLowerCase();
    const company = cleanText(body.company, 140);
    const service = cleanText(body.service, 80);
    const budget = cleanText(body.budget, 60);
    const message = cleanText(body.message, 3000);

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please provide your full name.' });
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!ALLOWED_SERVICES.has(service)) {
      res.status(400).json({ ok: false, error: 'Please choose a valid service option.' });
      return;
    }
    const safeBudget = ALLOWED_BUDGETS.has(budget) ? budget : 'Not sure yet';
    if (message.length < 15) {
      res.status(400).json({
        ok: false,
        error: 'Please share at least 15 characters describing your project.',
      });
      return;
    }

    const inquiry: StoredInquiry = {
      id: `SW-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      name,
      email,
      company,
      service,
      budget: safeBudget,
      message,
      receivedAt: new Date().toISOString(),
    };

    try {
      appendInquirySafely(inquiry);
      res.status(201).json({
        ok: true,
        id: inquiry.id,
        receivedAt: inquiry.receivedAt,
      });
    } catch (err) {
      console.error('Failed to store inquiry:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        ok: false,
        error: 'Unable to save your inquiry right now. Please reach us directly via email or WhatsApp.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SAMPLE WEBSITE server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
