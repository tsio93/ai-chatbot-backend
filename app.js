const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const chatRoute = require('./routes/chat');
app.use('/api/chat', chatRoute); // ✅ Mounts /api/chat endpoint

app.get('/', (req, res) => {
  res.send('✅ Chatbot API is running!');
});

module.exports = app;
