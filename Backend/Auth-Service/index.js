
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./auth.routes.js');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors({
  origin: "*"  // Allow all origins - you can restrict this in production
}));
app.use('/auth', authRoutes);

app.get('/', (req, res) => res.send('Auth Service OK'));

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || 'mongodb://mongo:27017/mlops';

mongoose.connect(MONGO)
  .then(() => {
    console.log('Auth connected to Mongo');
    app.listen(PORT, () => console.log(`Auth service running on ${PORT}`));
  })
  .catch(err => {
    console.error('Mongo connection error', err);
    process.exit(1);
  });
