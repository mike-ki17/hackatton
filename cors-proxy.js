// Simple CORS proxy server
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Enable CORS for all routes
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Proxy middleware
app.use('/api', createProxyMiddleware({
  target: 'https://inventoryapp.usbtopia.usbbog.edu.co',
  changeOrigin: true,
  pathRewrite: {
    '^/api': '', // remove /api prefix
  },
  onError: (err, req, res) => {
    console.log('Proxy Error:', err);
    res.status(500).json({ error: 'Proxy Error' });
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log('Proxying request:', req.method, req.url);
  },
  onProxyRes: (proxyRes, req, res) => {
    console.log('Proxy response:', proxyRes.statusCode, req.url);
  }
}));

app.listen(PORT, () => {
  console.log(`CORS Proxy server running on http://localhost:${PORT}`);
  console.log(`Proxying requests from http://localhost:5173/api/* to https://inventoryapp.usbtopia.usbbog.edu.co/*`);
});
