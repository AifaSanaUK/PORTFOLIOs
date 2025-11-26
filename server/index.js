require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection (optional - only needed for contact messages)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000 // Fail fast if MongoDB is not available
})
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log('MongoDB not available, running without database:', err.message));

// Routes
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
    res.send('Portfolio API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
