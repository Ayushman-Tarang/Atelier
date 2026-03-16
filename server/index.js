const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

// In-memory user store (for demo only)
const users = [];

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function createToken() {
  return crypto.randomBytes(24).toString('hex');
}

// In-memory sessions: token -> userId
const sessions = new Map();

const products = [
  // Women's Clothing
  { id: 1, name: 'Silk Blouse', category: 'women', price: 89, image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400', description: 'Elegant silk blouse with a timeless cut.' },
  { id: 2, name: 'Wool Coat', category: 'women', price: 245, image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400', description: 'Classic wool overcoat for the modern woman.' },
  { id: 3, name: 'Midi Dress', category: 'women', price: 129, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400', description: 'Flowing midi dress in premium fabric.' },
  { id: 4, name: 'Cashmere Sweater', category: 'women', price: 179, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400', description: 'Ultra-soft cashmere blend sweater.' },
  { id: 5, name: 'Tailored Trousers', category: 'women', price: 145, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400', description: 'High-waist tailored trousers.' },
  { id: 6, name: 'Evening Gown', category: 'women', price: 349, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400', description: 'Stunning evening gown for special occasions.' },
  // Men's Clothing
  { id: 7, name: 'Oxford Shirt', category: 'men', price: 79, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400', description: 'Classic white oxford dress shirt.' },
  { id: 8, name: 'Wool Blazer', category: 'men', price: 289, image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400', description: 'Refined wool blazer for business and leisure.' },
  { id: 9, name: 'Chinos', category: 'men', price: 95, image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400', description: 'Comfortable chino pants in versatile colors.' },
  { id: 10, name: 'Merino Cardigan', category: 'men', price: 165, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400', description: 'Luxurious merino wool cardigan.' },
  { id: 11, name: 'Leather Jacket', category: 'men', price: 395, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', description: 'Premium leather bomber jacket.' },
  { id: 12, name: 'Suit Trousers', category: 'men', price: 185, image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400', description: 'Tailored suit trousers.' },
];

app.get('/api/products', (req, res) => {
  const { category } = req.query;
  if (category) {
    const filtered = products.filter(p => p.category === category);
    return res.json(filtered);
  }
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

app.get('/api/categories', (req, res) => {
  res.json([{ id: 'women', label: 'Women' }, { id: 'men', label: 'Men' }]);
});

// Auth routes
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password are required.' });
  }

  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const user = {
    id: users.length + 1,
    name,
    email,
    passwordHash: hashPassword(password),
  };

  users.push(user);

  const token = createToken();
  sessions.set(token, user.id);

  res.status(201).json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = createToken();
  sessions.set(token, user.id);

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
});

app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const [, token] = authHeader.split(' ');

  if (!token || !sessions.has(token)) {
    return res.status(401).json({ error: 'Not authenticated.' });
  }

  const userId = sessions.get(token);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(401).json({ error: 'Session invalid.' });
  }

  res.json({ id: user.id, name: user.name, email: user.email });
});

app.post('/api/auth/logout', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const [, token] = authHeader.split(' ');
  if (token && sessions.has(token)) {
    sessions.delete(token);
  }
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
