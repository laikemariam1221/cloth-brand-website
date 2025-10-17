const express = require('express');
const cors = require('cors');

const app = express();
const mongoose = require('mongoose');

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from backend!' });
});

// Test endpoint to verify this exact server instance is running and receiving requests
app.get('/api/test-server', (req, res) => {
  res.json({ message: 'Test server: categories public endpoints enabled' });
});

// MongoDB connection
// load environment variables from .env if present (optional)
try {
  require('dotenv').config();
} catch (e) {
  // dotenv not installed - continue without .env support
  console.warn('dotenv not found - skipping .env load (install dotenv to enable).');
}

const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const { flushMemoryToDb } = require('./controllers/productController');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://laikemariam1221_db_user:YHFFJ5Rgvp093VQE@cluster0.mongodb.net/clothbrand?retryWrites=true&w=majority';

// Helper: try connecting with retries
async function connectWithRetry(uri, attempts = 5, delayMs = 3000) {
  for (let i = 1; i <= attempts; i++) {
    try {
      console.log(`MongoDB: connecting attempt ${i} to ${uri}`);
      await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
      console.log('MongoDB: connected');
      return;
    } catch (err) {
      console.error(`MongoDB: connect attempt ${i} failed:`, err.message || err);
      if (i < attempts) {
        console.log(`MongoDB: retrying in ${delayMs}ms...`);
        await new Promise((r) => setTimeout(r, delayMs));
      } else {
        throw err;
      }
    }
  }
}

// Connection event logging
mongoose.connection.on('connected', () => {
  console.log('Mongoose connection state: connected');
  // attempt to flush in-memory products to DB when connected
  try {
    flushMemoryToDb();
  } catch (err) {
    console.error('Error flushing memory store on connect:', err && err.message ? err.message : err);
  }
  // flush contact messages from file to DB if present
  try {
    const contactController = require('./controllers/contactController');
    if (contactController && typeof contactController.flushMessagesToDb === 'function') {
      contactController.flushMessagesToDb().catch((e) => console.error('Error flushing messages:', e && e.message ? e.message : e));
    }
  } catch (e) {
    console.error('Could not require contactController to flush messages:', e && e.message ? e.message : e);
  }
});
mongoose.connection.on('error', (err) => console.error('Mongoose connection error:', err && err.message ? err.message : err));
mongoose.connection.on('disconnected', () => console.warn('Mongoose connection state: disconnected'));

async function startServer() {
  try {
    console.log('Attempting to connect to MongoDB Atlas...');
    await connectWithRetry(MONGODB_URI, 4, 4000);
  } catch (err) {
    console.error('Could not connect to MongoDB Atlas at', MONGODB_URI);
    console.error('Error:', err.message || err);
    console.error('Common causes: invalid URI, network/IP whitelist, wrong credentials, or Atlas cluster paused.');
    // Try local fallback once
    const localUri = 'mongodb://localhost:27017/clothbrand';
    try {
      console.log('Attempting fallback to local MongoDB...');
      await connectWithRetry(localUri, 2, 2000);
    } catch (err2) {
      console.error('Fallback to local MongoDB failed. The API will still start but DB operations will fall back to in-memory store.');
      console.error(err2.message || err2);
    }
  }

  // Health endpoint to inspect DB connection state
  app.get('/api/health', (req, res) => {
    const dbConnected = mongoose.connection && mongoose.connection.readyState === 1;
    res.json({ ok: true, dbConnected });
  });

  // Mount routes
  app.use('/api/products', productRoutes);
  app.use('/api/auth', authRoutes);
  const categoryRoutes = require('./routes/categoryRoutes');
  app.use('/api/categories', categoryRoutes);
  const contactRoutes = require('./routes/contactRoutes');
  app.use('/api/contact', contactRoutes);
  // serve uploaded images
  const uploadsPath = require('path').join(__dirname, 'public', 'uploads');
  // ensure uploads directory exists
  try {
    const fs = require('fs');
    if (!fs.existsSync(uploadsPath)) {
      fs.mkdirSync(uploadsPath, { recursive: true });
      console.log('Created uploads directory at', uploadsPath);
    }
  } catch (err) {
    console.error('Could not ensure uploads directory exists:', err && err.message ? err.message : err);
  }
  app.use('/uploads', express.static(uploadsPath));
  // upload routes
  const uploadRoutes = require('./routes/uploadRoutes');
  app.use('/api/uploads', uploadRoutes);

  const server = app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
    const dbConnected = mongoose.connection && mongoose.connection.readyState === 1;
    console.log(`DB connected: ${dbConnected}`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Maybe another instance is running.`);
      console.error('On Windows you can free the port with:');
      console.error('  netstat -ano | findstr :5000');
      console.error('  taskkill /PID <pid> /F');
    } else {
      console.error('Server error:', err && err.message ? err.message : err);
    }
    process.exit(1);
  });
}

startServer();
