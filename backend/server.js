// server.js
const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes/ToDoRoutes');
const cors = require('cors');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Add middleware to parse JSON request bodies
app.use(cors()); // Enable CORS for cross-origin requests

mongoose
  .connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB...'))
  .catch((error) => console.error(error));

app.use(routes);

app.listen(PORT, () => {
  console.log(`Listening on port: ${PORT}`);
});
