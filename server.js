const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT_DIR = __dirname;
const INDEX_FILE = path.join(ROOT_DIR, 'Index.html');

app.use(express.static(ROOT_DIR, { index: 'Index.html' }));

app.get(['/', '/index.html', '/Index.html'], (req, res) => {
  res.sendFile(INDEX_FILE);
});

app.listen(PORT, HOST, () => {
  console.log(`Paper Screen static server listening on http://${HOST}:${PORT}`);
});
