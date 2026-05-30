// RetailOne POS Mock API Server
// Synthetic demo data only - no real company or production data

const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3000;

// ── Health check ──────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ status: 'RetailOne Mock API is running', version: '1.0.0' });
});

// Serve the demo UI
app.use(express.static('public'));

// ── Auth ──────────────────────────────────────────────────
app.post('/auth/login', (req, res) => {
  const { username, password } = req.body;
  const users = require('./data/users.json');
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  res.json({ token: 'fake-jwt-token-' + user.role, role: user.role, userId: user.id });
});

// ── Products ──────────────────────────────────────────────
app.get('/products', (req, res) => {
  const products = require('./data/products.json');
  res.json({ count: products.length, products });
});

app.post('/products', (req, res) => {
  const { productCode, name, category, status } = req.body;
  if (!productCode || !name || !category) {
    return res.status(400).json({ error: 'Missing mandatory fields: productCode, name, category' });
  }
  const products = require('./data/products.json');
  const exists = products.find(p => p.productCode === productCode);
  if (exists) return res.status(409).json({ error: 'Duplicate product code' });
  res.status(201).json({ message: 'Product created', productCode, name, category, status: status || 'ACTIVE' });
});

// ── Prices ────────────────────────────────────────────────
app.post('/prices', (req, res) => {
  const { productCode, priceType, amount, effectiveDate } = req.body;
  if (!productCode || !priceType || !amount || !effectiveDate) {
    return res.status(400).json({ error: 'Missing mandatory fields' });
  }
  const products = require('./data/products.json');
  const exists = products.find(p => p.productCode === productCode);
  if (!exists) return res.status(404).json({ error: 'Product not found. Price cannot be loaded.' });
  res.status(201).json({ message: 'Price created', productCode, priceType, amount, effectiveDate });
});

// ── POS Sale ──────────────────────────────────────────────
app.post('/pos/sale', (req, res) => {
  const { cashierId, storeId, items, paymentMode } = req.body;
  if (!cashierId || !storeId || !items || !paymentMode) {
    return res.status(400).json({ error: 'Missing mandatory fields' });
  }
  const transactionId = 'TXN-' + Date.now();
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  res.status(201).json({
    transactionId,
    status: 'SUCCESS',
    cashierId,
    storeId,
    total: total.toFixed(2),
    paymentMode,
    timestamp: new Date().toISOString()
  });
});

// ── POS Return ────────────────────────────────────────────
app.post('/pos/return', (req, res) => {
  const { originalTransactionId, reason, refundMode } = req.body;
  if (!originalTransactionId || !reason) {
    return res.status(400).json({ error: 'originalTransactionId and reason are required' });
  }
  res.json({ returnId: 'RTN-' + Date.now(), status: 'REFUND_INITIATED', refundMode: refundMode || 'ORIGINAL', reason });
});

// ── Payments ──────────────────────────────────────────────
app.post('/payments', (req, res) => {
  const { transactionId, amount, paymentMode } = req.body;
  if (!transactionId || !amount || !paymentMode) {
    return res.status(400).json({ error: 'Missing mandatory fields' });
  }
  res.json({ paymentRef: 'PAY-' + Date.now(), status: 'MATCHED', transactionId, amount, paymentMode });
});

// ── Reconciliation ────────────────────────────────────────
app.get('/reconciliation/:id', (req, res) => {
  const statuses = ['MATCHED', 'UNMATCHED', 'PENDING', 'FAILED'];
  res.json({ reconciliationId: req.params.id, status: statuses[Math.floor(Math.random() * statuses.length)], checkedAt: new Date().toISOString() });
});

// ── Alerts ────────────────────────────────────────────────
app.get('/alerts', (req, res) => {
  res.json({ alerts: require('./data/alerts.json') });
});

// ── Ingestion ─────────────────────────────────────────────
app.post('/ingestion/payload', (req, res) => {
  const { payloadId, batchId, payloadBody } = req.body;
  if (!payloadId || !batchId || !payloadBody) {
    return res.status(400).json({ error: 'payloadId, batchId, and payloadBody are required' });
  }
  res.status(201).json({ payloadId, batchId, status: 'PENDING', retryCount: 0, timestamp: new Date().toISOString() });
});

app.get('/ingestion/status/:id', (req, res) => {
  res.json({ payloadId: req.params.id, status: 'SUCCESS', retryCount: 0, timestamp: new Date().toISOString() });
});

// ── Start server ──────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`RetailOne Mock API running at http://localhost:${PORT}`);
});