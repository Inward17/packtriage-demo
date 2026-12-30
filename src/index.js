const express = require('express');
const jwt = require('jsonwebtoken');
const _ = require('lodash');
const axios = require('axios');

const app = express();
app.use(express.json());

app.post('/preferences', (req, res) => {
  res.json(_.merge({ theme: 'light' }, req.body));
});

app.get('/me', (req, res) => {
  try {
    res.json(jwt.verify(req.headers.authorization ?? '', process.env.JWT_SECRET));
  } catch {
    res.status(401).json({ error: 'invalid token' });
  }
});

app.get('/status', async (req, res) => {
  const { status } = await axios.get('https://example.com');
  res.json({ upstream: status });
});

app.listen(process.env.PORT ?? 3000);
