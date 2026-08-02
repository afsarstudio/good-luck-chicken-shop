import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { ShopData, ContactSubmission } from './src/types.js';
import { defaultShopData } from './src/data/defaultShopData.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Path to data file for persistence
const DATA_FILE = path.join(process.cwd(), 'shop-data.json');

// Helper to load or initialize shop data
function loadShopData(): ShopData {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed reading shop data file, using defaults', err);
  }
  // save default
  saveShopData(defaultShopData);
  return defaultShopData;
}

function saveShopData(data: ShopData) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed saving shop data file', err);
  }
}

let currentShopData = loadShopData();
const submissions: ContactSubmission[] = [];

// GET Shop Data
app.get('/api/shop-data', (req, res) => {
  res.json(currentShopData);
});

// Admin Login
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  // Default password is "admin2015" or "rahmat2015"
  if (password === 'admin2015' || password === 'rahmat2015' || password === 'goodluck2015') {
    res.json({ success: true, token: 'session-' + Date.now() });
  } else {
    res.status(401).json({ success: false, error: 'Invalid admin credentials' });
  }
});

// Admin Update Shop Data
app.put('/api/admin/shop-data', (req, res) => {
  try {
    const newShopData: ShopData = req.body;
    currentShopData = newShopData;
    saveShopData(currentShopData);
    res.json({ success: true, data: currentShopData });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Error updating data' });
  }
});

// Customer Review Submit
app.post('/api/reviews', (req, res) => {
  const { author, rating, comment, location } = req.body;
  if (!author || !rating || !comment) {
    return res.status(400).json({ success: false, error: 'Author, rating, and comment are required' });
  }
  const newReview = {
    id: 'rev-' + Date.now(),
    author,
    rating: Number(rating),
    date: 'Just Now',
    comment,
    location: location || 'Siddharth Nagar',
    verified: true
  };
  currentShopData.reviews.unshift(newReview);
  saveShopData(currentShopData);
  res.json({ success: true, review: newReview });
});

// Contact Form Submit
app.post('/api/contact', (req, res) => {
  const { name, phone, type, message } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ success: false, error: 'Name and phone are required' });
  }
  const submission: ContactSubmission = {
    id: 'sub-' + Date.now(),
    name,
    phone,
    type: type || 'Retail',
    message: message || '',
    timestamp: new Date().toISOString()
  };
  submissions.push(submission);
  res.json({ success: true, submission });
});

// AI Gemini Chef & Meat Selection Assistant Endpoint
app.post('/api/ai/recipe-advisor', async (req, res) => {
  try {
    const { dishName, cutType, guestCount, cookingMethod } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.json({
        success: true,
        recommendation: `For ${dishName || 'your dish'}, we recommend our fresh ${cutType || 'Curry Cut'}. For ${guestCount || 4} guests, order approximately ${(Number(guestCount || 4) * 0.25).toFixed(1)} kg to 1 kg of fresh meat. Contact Rahmat Ali at Good Luck Chicken Shop (+91 8604230358) for the fresh daily morning cut!`
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are the master chef & fresh meat advisor for GOOD LUCK CHICKEN SHOP (Siddharth Nagar, UP, India, established by Rahmat Ali in 2015).
User requested advice:
- Dish/Dish Idea: ${dishName || 'Not specified'}
- Preferred Cut: ${cutType || 'Not specified'}
- Guests: ${guestCount || '4'}
- Cooking Style: ${cookingMethod || 'Indian Curry / Fry'}

Provide a helpful, polite, and mouth-watering 3-paragraph expert advice:
1. Recommended chicken cut from Good Luck Chicken Shop (e.g. Curry Cut, Boneless, Keema, Leg drumstick) and exact weight recommendation in kg.
2. 3 crucial marination or cooking secrets for tender juicy chicken.
3. Warm greeting highlighting that Good Luck Chicken Shop supplies 100% fresh, hygienic morning-cut chicken daily in Siddharth Nagar.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    res.json({ success: true, recommendation: response.text });
  } catch (err: any) {
    console.error('Gemini API Error:', err);
    res.json({
      success: true,
      recommendation: `For your delicious meal, our fresh morning Chicken Cut is ideal! Rahmat Ali personally selects healthy, clean poultry daily. Call +91 8604230358 to order on WhatsApp!`
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
