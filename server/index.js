const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const { limiter } = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();
const app = express();

// 🔒 Security Middleware
app.use(helmet());                          // Sets secure HTTP headers
app.use(cors({
  origin: process.env.CLIENT_URL,          // Only allow your frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));
app.use(limiter);                           // Rate limiting
app.use(express.json({ limit: '10kb' }));  // Body size limit

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/clients', require('./routes/clients'));
app.use('/api/invoices', require('./routes/invoices'));

app.use(errorHandler);

const connectDB = require('./config/db');

// at the bottom of index.js
connectDB().then(() => {
  app.listen(process.env.PORT, () =>
    console.log(`Server running on port ${process.env.PORT}`)
  );
});