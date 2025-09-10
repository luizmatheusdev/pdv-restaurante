// PDV Restaurante — Passo 1: API base
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/v1', (req, res) => {
  res.json({ name: 'PDV API', version: '0.0.1' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`PDV API rodando em http://localhost:${PORT}`);
});
