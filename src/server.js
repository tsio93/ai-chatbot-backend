const app = require('./app');

const PORT = process.env.PORT || 4000;

// Debug output to verify everything
console.log('🧪 Loaded PORT from .env:', process.env.PORT);
console.log('✅ Final PORT used:', PORT);

app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
