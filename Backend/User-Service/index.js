require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./user.routes.js');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors({
  origin: "*"  // Allow all origins - you can restrict this in production
}));

app.use('/user', userRoutes);
app.get('/', (req, res) => res.send('User Service OK'));

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || 'mongodb://mongo:27017/mlops';

mongoose.connect(MONGO)
  .then(() => {
    console.log('User connected to Mongo');
    app.listen(PORT, () => console.log(`User service running on ${PORT}`));
  })
  .catch(err => {
    console.error('Mongo connection error', err);
    process.exit(1);
  });
