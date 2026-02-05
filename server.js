import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import createChargeHandler from './api/create-charge.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- V34 NUCLEAR GATEWAY ---
const app = express();
const PORT = process.env.PORT || 8080;

// 1. ABSOLUTE TOP PRIORITY
app.use(express.json());
const apiRouter = express.Router();
const V_ID = '2026-01-22-V34-NUCLEAR';

apiRouter.get('/health', (req, res) => {
    res.json({ status: 'ACTIVE', version: V_ID, node: process.version });
});

apiRouter.all('/create-charge', async (req, res) => {
    console.log(`[${V_ID}] HANDSHAKE START`);
    try {
        if (typeof createChargeHandler !== 'function') throw new Error('BACKEND_IMPORT_ERROR');
        await createChargeHandler(req, res);
    } catch (err) {
        console.error(`[${V_ID}] FATAL:`, err);
        if (!res.headersSent) res.status(500).json({ success: false, error: 'V34_CRASH', msg: err.message });
    }
});

apiRouter.all('*', (req, res) => {
    res.status(534).json({ error: 'V34_UNMAPPED', path: req.url });
});

app.use('/v34', apiRouter);
app.use('/api', apiRouter);

// 2. LOGGING & STATIC
app.use((req, res, next) => {
    console.log(`[V34-REQ] ${req.method} ${req.url}`);
    next();
});

// CRITICAL: Serve static files FIRST with proper MIME types
// This ensures sitemap.xml, robots.txt, etc. are served correctly
app.use(express.static(path.join(__dirname, 'dist'), {
    setHeaders: (res, filePath) => {
        // Set correct Content-Type for XML files
        if (filePath.endsWith('.xml')) {
            res.setHeader('Content-Type', 'application/xml; charset=utf-8');
        }
        // Set correct Content-Type for text files
        if (filePath.endsWith('.txt')) {
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        }
    }
}));

// CRITICAL: Exclude sitemap, robots, and other static files from SPA routing
// These MUST return actual files, not index.html
const staticFileExtensions = ['.xml', '.txt', '.json', '.ico', '.png', '.jpg', '.jpeg', '.svg', '.webp', '.mp4', '.mov', '.pdf'];
const staticFilePaths = ['/sitemap.xml', '/robots.txt', '/video-sitemap.xml', '/manifest.json', '/llms.txt'];

// Check if request is for a static file that should NOT be rewritten
const isStaticFile = (req) => {
    const reqPath = req.path.toLowerCase();
    // Check exact paths
    if (staticFilePaths.some(sp => reqPath === sp || reqPath.startsWith(sp))) {
        return true;
    }
    // Check file extensions
    if (staticFileExtensions.some(ext => reqPath.endsWith(ext))) {
        return true;
    }
    return false;
};

// SPA fallback - ONLY for non-static files
// This runs AFTER express.static, so if static file exists, it's already served
app.get('*', (req, res, next) => {
    // Double-check: if it's a static file and wasn't served by express.static, return 404
    if (isStaticFile(req)) {
        const filePath = path.join(__dirname, 'dist', req.path);
        // Check if file exists
        const fs = require('fs');
        if (fs.existsSync(filePath)) {
            // Set correct Content-Type
            if (req.path.endsWith('.xml')) {
                res.setHeader('Content-Type', 'application/xml; charset=utf-8');
            } else if (req.path.endsWith('.txt')) {
                res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            }
            res.sendFile(filePath);
        } else {
            res.status(404).send('File not found');
        }
        return;
    }
    // For all other routes, serve index.html (SPA routing)
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// CRITICAL: Render requires binding to 0.0.0.0, not just PORT
// Without this, you get 502 Bad Gateway errors
app.listen(PORT, "0.0.0.0", () => {
    console.log(`[IRIS-V34] NUCLEAR GATEWAY ONLINE: ${PORT} (bound to 0.0.0.0)`);
});
