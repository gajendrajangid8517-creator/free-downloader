const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const validPlatforms = ['youtube', 'instagram', 'twitter', 'facebook'];

app.post('/api/download', (req, res) => {
  const { url, platform } = req.body;

  if (!url || typeof url !== 'string') {
    return res.status(400).json({ success: false, message: 'URL required' });
  }

  if (!validPlatforms.includes(platform)) {
    return res.status(400).json({ success: false, message: 'Invalid platform' });
  }

  return res.json({
    success: true,
    message: `Demo: ${platform} download request received.`,
    url,
    platform,
    downloadLink: `https://example.com/download?platform=${platform}&url=${encodeURIComponent(url)}`
  });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
