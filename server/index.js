const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const Link = require('./models/Link');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tinylink', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.get('/healthz', (req, res) => {
  res.status(200).json({
    ok: true,
    version: '1.0'
  });
});

app.post('/api/links', async (req, res) => {
  try {
    const { url, code } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const urlPattern = /^https?:\/\/.+/;
    if (!urlPattern.test(url)) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    let shortCode = code;
    if (!shortCode) {
      const { customAlphabet } = require('nanoid');
      const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
      const nanoid = customAlphabet(alphabet, 6);
      shortCode = nanoid();
    } else {
      if (!/^[A-Za-z0-9]{6,8}$/.test(shortCode)) {
        return res.status(400).json({ error: 'Code must be 6-8 alphanumeric characters' });
      }
    }

    const existingLink = await Link.findOne({ code: shortCode });
    if (existingLink) {
      return res.status(409).json({ error: 'Code already exists' });
    }

    const link = new Link({
      code: shortCode,
      url: url,
      clicks: 0,
      lastClicked: null
    });

    await link.save();
    res.status(201).json(link);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/links', async (req, res) => {
  try {
    const links = await Link.find().sort({ createdAt: -1 });
    res.json(links);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/links/:code', async (req, res) => {
  try {
    const link = await Link.findOne({ code: req.params.code });
    if (!link) {
      return res.status(404).json({ error: 'Link not found' });
    }
    res.json(link);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/links/:code', async (req, res) => {
  try {
    const link = await Link.findOneAndDelete({ code: req.params.code });
    if (!link) {
      return res.status(404).json({ error: 'Link not found' });
    }
    res.json({ message: 'Link deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/:code', async (req, res) => {
  try {
    const code = req.params.code;
    
    if (code === 'code' || code.startsWith('api') || code === 'healthz') {
      return res.status(404).json({ error: 'Not found' });
    }
    
    if (!/^[A-Za-z0-9]{6,8}$/.test(code)) {
      return res.status(404).json({ error: 'Not found' });
    }

    const link = await Link.findOne({ code: code });
    if (!link) {
      return res.status(404).json({ error: 'Link not found' });
    }

    link.clicks += 1;
    link.lastClicked = new Date();
    await link.save();

    res.redirect(302, link.url);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.use(express.static('../client/build'));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

