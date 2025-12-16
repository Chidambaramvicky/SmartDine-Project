const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

/* =======================
   MIDDLEWARE
======================= */
app.use(helmet());
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

/* =======================
   DATABASE
======================= */
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => {
    console.error('❌ MongoDB connection failed');
    console.error(err.message);
    process.exit(1);
  });

/* =======================
   ROUTES
======================= */
app.use('/api/auth', require('./routes/auth'));
app.use('/api/restaurants', require('./routes/restaurants'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/reservations', require('./routes/reservations'));
app.use('/api/user', require('./routes/user'));
app.use('/api/payment', require('./routes/payment'));

/* =======================
   🤖 CHATBOT API
======================= */
app.use('/api/aichat', require('./routes/aichat'));


/* =======================
   HEALTH CHECK
======================= */
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

/* =======================
   SERVER
======================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
