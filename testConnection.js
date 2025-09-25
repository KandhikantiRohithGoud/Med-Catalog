const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Successfully connected to MongoDB Atlas');
  mongoose.connection.close(); // Close after test
})
.catch((err) => {
  console.error('❌ Connection failed:', err.message);
});