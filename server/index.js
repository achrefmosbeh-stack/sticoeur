import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const PRODUCTS_FILE = path.join(__dirname, 'data', 'products.json');
const ORDERS_FILE = path.join(__dirname, 'data', 'orders.json');
const CUSTOM_REQUESTS_FILE = path.join(__dirname, 'data', 'custom_requests.json');

// Helper functions for reading/writing JSON files safely
function readJson(filePath) {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return [];
  }
}

function writeJson(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
    return false;
  }
}

// 1. Categories
app.get('/api/categories', (req, res) => {
  const categories = [
    { id: 'all', name: 'Tous les Stickers', icon: 'Sparkles', count: 15 },
    { id: 'tounsi', name: '🇹🇳 100% Tounsi', icon: 'Flame', count: 5 },
    { id: 'tech', name: '⚡ Tech & Dev', icon: 'Cpu', count: 4 },
    { id: 'anime', name: '🎮 Anime & Gaming', icon: 'Zap', count: 2 },
    { id: 'aesthetic', name: '🎨 Aesthetic & Art', icon: 'Palette', count: 2 },
    { id: 'packs', name: '📦 Packs & Bundles', icon: 'Package', count: 2 }
  ];
  res.json(categories);
});

// 2. Products
app.get('/api/products', (req, res) => {
  let products = readJson(PRODUCTS_FILE);
  const { category, search, sort, finish } = req.query;

  if (category && category !== 'all') {
    products = products.filter(p => p.category === category);
  }

  if (finish && finish !== 'all') {
    products = products.filter(p => p.finish.toLowerCase().includes(finish.toLowerCase()));
  }

  if (search) {
    const query = search.toLowerCase();
    products = products.filter(p => 
      p.title.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query) ||
      (p.badge && p.badge.toLowerCase().includes(query))
    );
  }

  if (sort === 'price-asc') {
    products.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    products.sort((a, b) => b.price - a.price);
  } else if (sort === 'popular') {
    products.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.rating - a.rating);
  }

  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const products = readJson(PRODUCTS_FILE);
  const product = products.find(p => p.id === req.params.id || p.slug === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Sticker non trouvé' });
  }
  res.json(product);
});

// Admin Add Product
app.post('/api/products', (req, res) => {
  const products = readJson(PRODUCTS_FILE);
  const { title, category, price, originalPrice, description, finish, size, badge, stock, color, icon } = req.body;

  if (!title || !price || !category) {
    return res.status(400).json({ error: 'Veuillez remplir le titre, le prix et la catégorie' });
  }

  const newProduct = {
    id: `stic-${Date.now().toString().slice(-4)}`,
    title,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    category,
    categoryName: category === 'tounsi' ? '100% Tounsi' : category === 'tech' ? 'Tech & Dev' : category === 'anime' ? 'Anime & Gaming' : category === 'aesthetic' ? 'Aesthetic & Art' : 'Packs & Bundles',
    price: parseFloat(price),
    originalPrice: originalPrice ? parseFloat(originalPrice) : parseFloat(price) + 1.0,
    description: description || 'Sticker vinyle waterproof haute qualité découpé à la forme.',
    finish: finish || 'Holographique',
    size: size || '7 x 7 cm',
    badge: badge || 'Nouveau',
    stock: parseInt(stock, 10) || 50,
    rating: 5.0,
    reviewsCount: 1,
    color: color || '#ec4899',
    icon: icon || 'Sparkles',
    illustrationType: 'custom',
    popular: true
  };

  products.unshift(newProduct);
  writeJson(PRODUCTS_FILE, products);
  res.status(201).json(newProduct);
});

// Admin Update Product
app.put('/api/products/:id', (req, res) => {
  const products = readJson(PRODUCTS_FILE);
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Sticker introuvable' });
  }

  products[index] = { ...products[index], ...req.body };
  writeJson(PRODUCTS_FILE, products);
  res.json(products[index]);
});

// Admin Delete Product
app.delete('/api/products/:id', (req, res) => {
  let products = readJson(PRODUCTS_FILE);
  const initialLength = products.length;
  products = products.filter(p => p.id !== req.params.id);

  if (products.length === initialLength) {
    return res.status(404).json({ error: 'Sticker non trouvé' });
  }

  writeJson(PRODUCTS_FILE, products);
  res.json({ message: 'Sticker supprimé avec succès' });
});

// 3. Orders & Checkout
app.post('/api/orders', (req, res) => {
  const { customer, items, notes } = req.body;

  if (!customer || !customer.fullName || !customer.phone || !customer.governorate) {
    return res.status(400).json({ error: 'Informations de livraison incomplètes (Nom, Téléphone, Gouvernorat requis)' });
  }

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Votre panier est vide' });
  }

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  // Free delivery for orders >= 50 DT, otherwise 7 DT delivery flat fee across Tunisia
  const shipping = subtotal >= 50 ? 0.0 : 7.0;
  const total = subtotal + shipping;

  const orderId = `STIC-${Math.floor(1000 + Math.random() * 9000)}`;

  const newOrder = {
    id: orderId,
    createdAt: new Date().toISOString(),
    customer: {
      fullName: customer.fullName.trim(),
      phone: customer.phone.trim(),
      email: customer.email ? customer.email.trim() : '',
      governorate: customer.governorate,
      city: customer.city ? customer.city.trim() : '',
      address: customer.address ? customer.address.trim() : '',
      notes: notes || customer.notes || ''
    },
    items,
    subtotal: Math.round(subtotal * 100) / 100,
    shipping,
    total: Math.round(total * 100) / 100,
    paymentMethod: 'COD',
    status: 'nouveau',
    statusLabel: 'Nouvelle Commande'
  };

  const orders = readJson(ORDERS_FILE);
  orders.unshift(newOrder);
  writeJson(ORDERS_FILE, orders);

  // Decrement stock for purchased products
  const products = readJson(PRODUCTS_FILE);
  items.forEach(orderItem => {
    const prod = products.find(p => p.id === orderItem.id);
    if (prod && prod.stock > 0) {
      prod.stock = Math.max(0, prod.stock - orderItem.quantity);
    }
  });
  writeJson(PRODUCTS_FILE, products);

  // Generate WhatsApp Direct Order Message Text
  const itemsText = items.map(i => `• ${i.title} (${i.finish || 'Standard'}) x${i.quantity} = ${(i.price * i.quantity).toFixed(1)} DT`).join('%0A');
  const waMessage = `Bonjour Sticoeur ! ❤️🇹🇳%0AJe souhaite confirmer ma commande *%23${orderId}* :%0A%0A*Articles:*%0A${itemsText}%0A%0A*Sous-total:* ${subtotal.toFixed(1)} DT%0A*Livraison:* ${shipping === 0 ? 'GRATUITE' : '7.0 DT'}%0A*Total à payer:* *${total.toFixed(1)} DT (Paiement à la livraison)*%0A%0A*Coordonnées:*%0A👤 Nom: ${customer.fullName}%0A📞 Tél: ${customer.phone}%0A📍 Gouvernorat: ${customer.governorate}%0A🏠 Adresse: ${customer.city || ''} ${customer.address || ''}%0A${customer.notes ? '📝 Note: ' + customer.notes : ''}`;

  res.status(201).json({
    order: newOrder,
    whatsappUrl: `https://wa.me/21654000000?text=${waMessage}`
  });
});

// Admin Get Orders
app.get('/api/orders', (req, res) => {
  const orders = readJson(ORDERS_FILE);
  res.json(orders);
});

// Admin Update Order Status
app.patch('/api/orders/:id/status', (req, res) => {
  const { status } = req.body;
  const orders = readJson(ORDERS_FILE);
  const order = orders.find(o => o.id === req.params.id);

  if (!order) {
    return res.status(404).json({ error: 'Commande introuvable' });
  }

  const statusLabels = {
    'nouveau': 'Nouvelle Commande',
    'en_cours': 'En préparation',
    'expedie': 'Expédiée',
    'livre': 'Livrée & Payée',
    'annule': 'Annulée'
  };

  order.status = status;
  order.statusLabel = statusLabels[status] || status;
  writeJson(ORDERS_FILE, orders);

  res.json(order);
});

// 4. Custom Sticker Requests
app.post('/api/custom-requests', (req, res) => {
  const { name, phone, email, quantity, size, finish, details } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Veuillez préciser votre nom et numéro de téléphone' });
  }

  const customRequests = readJson(CUSTOM_REQUESTS_FILE);
  const newRequest = {
    id: `CUST-${Math.floor(100 + Math.random() * 900)}`,
    createdAt: new Date().toISOString(),
    name: name.trim(),
    phone: phone.trim(),
    email: email ? email.trim() : '',
    quantity: parseInt(quantity, 10) || 50,
    size: size || '6 x 6 cm',
    finish: finish || 'Holographique',
    details: details || '',
    status: 'Nouveau devis'
  };

  customRequests.unshift(newRequest);
  writeJson(CUSTOM_REQUESTS_FILE, customRequests);

  res.status(201).json({
    message: 'Demande de devis reçue ! Notre équipe vous contactera sur WhatsApp sous 24h.',
    request: newRequest
  });
});

app.get('/api/custom-requests', (req, res) => {
  const customRequests = readJson(CUSTOM_REQUESTS_FILE);
  res.json(customRequests);
});

// 5. Analytics & Dashboard Stats
app.get('/api/analytics', (req, res) => {
  const orders = readJson(ORDERS_FILE);
  const products = readJson(PRODUCTS_FILE);

  const totalRevenue = orders
    .filter(o => o.status !== 'annule')
    .reduce((sum, o) => sum + (o.total || 0), 0);

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'nouveau' || o.status === 'en_cours').length;
  const deliveredOrders = orders.filter(o => o.status === 'livre').length;

  const governorateStats = {};
  orders.forEach(o => {
    const gov = o.customer?.governorate || 'Autre';
    governorateStats[gov] = (governorateStats[gov] || 0) + 1;
  });

  const lowStock = products.filter(p => p.stock <= 25);

  res.json({
    totalRevenue: Math.round(totalRevenue * 10) / 10,
    totalOrders,
    pendingOrders,
    deliveredOrders,
    governorateStats,
    lowStockCount: lowStock.length,
    lowStockProducts: lowStock.map(p => ({ id: p.id, title: p.title, stock: p.stock }))
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'sticoeur', country: 'Tunisia 🇹🇳', time: new Date() });
});

// Serve frontend production build statically if available
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Sticoeur API Server running on http://localhost:${PORT}`);
});
