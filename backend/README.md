# Backend API

Express server that integrates with flagd via OpenFeature SDK.

## Endpoints

- `GET /api/health` - Health check
- `GET /api/users` - List available demo users
- `GET /api/flags/:userId` - Get all flag values for a specific user

## Running

```bash
npm install
npm start
```

Server runs on port 3001.

