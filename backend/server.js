const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jobsRouter = require('./routes/jobs');
const mongoose = require('mongoose');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const MONGO_URI = process.env.MONGODB_URI || '';

if (MONGO_URI) {
  mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.log('MongoDB Error:', err.message));
} else {
  console.log('⚠️ Using in-memory data (no MongoDB connection)');
}

app.use('/jobs', jobsRouter);

app.get('/', (req, res) => res.send('Job Board API Running'));

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
