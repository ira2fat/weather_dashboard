require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const widgetRoutes = require('./routes/widgets');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true
}));

app.use(express.json());

app.use('/widgets', widgetRoutes);

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
  console.log('Connected to Database');
  app.listen(PORT, () => {
    console.log(`running at http://localhost:${PORT}`);
  });
})
.catch(err => console.error('Database connection error:', err));
