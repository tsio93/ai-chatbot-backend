require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const chatRoute = require('./routes/chat');
app.use('/api/chat', chatRoute);

app.get('/', (req, res) => {
  res.send('✅ Chatbot API is running!');
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
