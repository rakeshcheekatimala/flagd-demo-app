const express = require('express');
const cors = require('cors');
const { OpenFeature } = require('@openfeature/js-sdk');
const { FlagdProvider } = require('@openfeature/flagd-provider');

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenFeature with flagd provider
const provider = new FlagdProvider({ 
  host: 'localhost', 
  port: 8013 
});

OpenFeature.setProvider(provider);
const client = OpenFeature.getClient();

// Demo users with different roles and IDs
const demoUsers = {
  'admin-user': {
    userId: 'admin-user',
    role: 'admin',
    targetingKey: 'admin-user'
  },
  'premium-user-123': {
    userId: 'premium-user-123',
    role: 'premium',
    targetingKey: 'premium-user-123'
  },
  'regular-user-456': {
    userId: 'regular-user-456',
    role: 'user',
    targetingKey: 'regular-user-456'
  },
  'regular-user-789': {
    userId: 'regular-user-789',
    role: 'user',
    targetingKey: 'regular-user-789'
  }
};

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'flagd-demo-backend' });
});

// Get all flags for a specific user
app.get('/api/flags/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const user = demoUsers[userId] || {
      userId: userId,
      role: 'user',
      targetingKey: userId
    };

    const context = {
      targetingKey: user.targetingKey,
      userId: user.userId,
      role: user.role
    };

    // Evaluate all flags
    const flags = {
      'new-checkout-flow': await client.getBooleanValue('new-checkout-flow', false, context),
      'premium-features': await client.getBooleanValue('premium-features', false, context),
      'experimental-ui': await client.getBooleanValue('experimental-ui', false, context),
      'personalized-banner': await client.getStringValue('personalized-banner', 'Welcome!', context)
    };

    res.json({
      userId: user.userId,
      role: user.role,
      flags
    });
  } catch (error) {
    console.error('Error evaluating flags:', error);
    res.status(500).json({ error: 'Failed to evaluate flags', message: error.message });
  }
});

// Get list of available demo users
app.get('/api/users', (req, res) => {
  res.json({
    users: Object.keys(demoUsers).map(key => ({
      id: key,
      role: demoUsers[key].role
    }))
  });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Backend server running at http://localhost:${port}`);
  console.log(`📡 Connected to flagd at localhost:8013`);
});

