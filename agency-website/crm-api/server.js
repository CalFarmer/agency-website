const express = require('express');
const mongodb = require('mongodb');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const app = express();

// Connect to MongoDB
require('dotenv').config();
const client = await mongodb.MongoClient(process.env.MONGODB_URI);

let db;
await client.connect();
  console.log('MongoDB connected successfully');
  db = client.db(process.env.MONGODB_DBNAME || 'crm');
}).catch(err => console.error('MongoDB connection error:', err));

// Middleware
app.use(morgan('combined'));
app.use(express.json());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  window: 60 * 1000, // 1 minute
  max: 100 // allow 100 requests per minute
});
app.use(limiter);

// Routes - Contacts
app.get('/api/contacts', async (req, res) => {
  try {
    const contacts = await db.collection('contacts').find({}).toArray();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/contacts', async (req, res) => {
  try {
    const contact = await db.collection('contacts').insertOne(req.body, { createdAt: new Date() });
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/contacts/:id', async (req, res) => {
  try {
    const contact = await db.collection('contacts').findOne({ _id: req.params.id });
    if (!contact) return res.status(404).json({ message: 'Not found' });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/contacts/:id', async (req, res) => {
  try {
    const contact = await db.collection('contacts').findOneAndUpdate({
      _id: req.params.id,
      $set: req.body,
      updatedAt: new Date()
    }, { new: true });
    if (!contact) return res.status(404).json({ message: 'Not found' });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/contacts/:id', async (req, res) => {
  try {
    const result = await db.collection('contacts').deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' });

app.listen(3000, () => console.log('Server running on port 3000'));