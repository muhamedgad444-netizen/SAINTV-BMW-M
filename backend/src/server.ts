import * as http from 'node:http';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { repository } from './repository.js';
import {
  validateCreateOrderPayload,
  validateEmailPayload,
  validateOrderStatus,
} from './validators.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, '..', '..', 'frontend', 'dist');
const PORT = Number(process.env.PORT ?? 4000);
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? '*';

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
};

function sendJson(res: http.ServerResponse, status: number, payload: unknown): void {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': CORS_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req: http.IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    req.on('data', (chunk: Uint8Array) => {
      totalBytes += chunk.length;
      if (totalBytes > 1_048_576) {
        reject(new Error('Payload too large'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function serveFrontendAsset(pathname: string, res: http.ServerResponse): boolean {
  if (!fs.existsSync(FRONTEND_DIST)) return false;

  const safeRel = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '');
  let targetPath = path.join(FRONTEND_DIST, safeRel);

  if (!fs.existsSync(targetPath) || !fs.statSync(targetPath).isFile()) {
    targetPath = path.join(FRONTEND_DIST, 'index.html');
  }
  if (!fs.existsSync(targetPath)) return false;

  const ext = path.extname(targetPath).toLowerCase();
  const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';
  const content = fs.readFileSync(targetPath);

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=86400',
  });
  res.end(content);
  return true;
}

const server = http.createServer(async (req, res) => {
  const method = req.method ?? 'GET';
  const rawUrl = req.url ?? '/';
  const [pathname] = rawUrl.split('?');

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': CORS_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end();
    return;
  }

  try {
    // 1. Health Endpoint
    if (method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, {
        status: 'ok',
        service: '@saintv/backend',
        storage: repository.getStorageMode(),
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString(),
      });
      return;
    }

    // 2. Products Catalog
    if (method === 'GET' && pathname === '/api/products') {
      const products = repository.getProducts();
      sendJson(res, 200, { count: products.length, products });
      return;
    }

    // 3. Single Product by ID or SKU
    if (method === 'GET' && pathname.startsWith('/api/products/')) {
      const idOrSku = decodeURIComponent(pathname.slice('/api/products/'.length));
      const product = repository.getProductByIdOrSku(idOrSku);
      if (!product) {
        sendJson(res, 404, { error: 'Product not found.' });
        return;
      }
      sendJson(res, 200, { product });
      return;
    }

    // 4. Branches & Logistics Config
    if (method === 'GET' && pathname === '/api/branches') {
      sendJson(res, 200, repository.getBranchesConfig());
      return;
    }

    // 5. Public Order Tracking Lookup by SV-M-XXXXX
    if (method === 'GET' && pathname.startsWith('/api/orders/track/')) {
      const orderNum = decodeURIComponent(pathname.slice('/api/orders/track/'.length));
      const order = repository.getOrderByNumber(orderNum);
      if (!order) {
        sendJson(res, 404, { error: `Order ${orderNum.toUpperCase()} not found.` });
        return;
      }
      sendJson(res, 200, { order });
      return;
    }

    // 6. List All Orders (Fulfillment Desk)
    if (method === 'GET' && pathname === '/api/orders') {
      const orders = repository.getOrders();
      sendJson(res, 200, { count: orders.length, orders });
      return;
    }

    // 7. Create Order (validates + decrements inventory + persists)
    if (method === 'POST' && pathname === '/api/orders') {
      const body = await readJsonBody(req);
      const validated = validateCreateOrderPayload(body);
      if (!validated.ok) {
        sendJson(res, 400, { error: validated.error });
        return;
      }
      const created = await repository.createOrder(validated.data);
      if (!created.ok) {
        sendJson(res, 409, { error: created.error });
        return;
      }
      sendJson(res, 201, { order: created.order });
      return;
    }

    // 8. Update Order Status
    if (
      method === 'PATCH' &&
      pathname.startsWith('/api/orders/') &&
      pathname.endsWith('/status')
    ) {
      const orderId = decodeURIComponent(
        pathname.slice('/api/orders/'.length, -'/status'.length)
      );
      const body = await readJsonBody(req);
      const nextStatus = validateOrderStatus(body);
      if (!nextStatus) {
        sendJson(res, 400, { error: 'Invalid status value.' });
        return;
      }
      const updated = repository.updateOrderStatus(orderId, nextStatus);
      if (!updated) {
        sendJson(res, 404, { error: 'Order not found.' });
        return;
      }
      sendJson(res, 200, { order: updated });
      return;
    }

    // 9. Early Drop Newsletter Subscription
    if (method === 'POST' && pathname === '/api/newsletter') {
      const body = await readJsonBody(req);
      const email = validateEmailPayload(body);
      if (!email) {
        sendJson(res, 400, { error: 'Please provide a valid email address.' });
        return;
      }
      const result = await repository.addNewsletterSubscriber(email);
      sendJson(res, 200, { ok: true, email, ...result });
      return;
    }

    if (pathname.startsWith('/api/')) {
      sendJson(res, 404, { error: `Unknown API endpoint: ${method} ${pathname}` });
      return;
    }

    // Production SPA fallback when frontend/dist exists
    if (serveFrontendAsset(pathname, res)) {
      return;
    }

    sendJson(res, 200, {
      service: 'SAINTV x BMW M Motorsport API',
      endpoints: [
        'GET /api/health',
        'GET /api/products',
        'GET /api/branches',
        'GET /api/orders',
        'GET /api/orders/track/:orderNumber',
        'POST /api/orders',
        'PATCH /api/orders/:id/status',
        'POST /api/newsletter',
      ],
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error';
    sendJson(res, 500, { error: message });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[SAINTV x BMW M Backend] API running on http://localhost:${PORT}`);
});
