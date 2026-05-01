const express = require('express');
const userRoutes = require('./routes/userroute');

const app = express();

app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to User API',
    endpoints: {
      'GET /api/users': 'Get all users',
      'GET /api/users/:id': 'Get user by ID',
      'POST /api/users': 'Create a new user',
      'PUT /api/users/:id': 'Update a user',
      'DELETE /api/users/:id': 'Delete a user'
    }
  });
});

app.use('/api/users', userRoutes);

module.exports = app;
