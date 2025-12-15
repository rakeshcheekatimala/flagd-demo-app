# flagd Feature Flags Demo

A clean, fullstack JavaScript application demonstrating the power of [flagd.dev](https://flagd.dev/) - an open-source, OpenFeature-compliant feature flag evaluation engine.

## 🎯 What is flagd?

**flagd** is a feature flag evaluation engine that enables:

- ✅ **Real-time flag modifications** - Change flags without code deployments
- ✅ **Multiple flag types** - Boolean, string, number, and JSON flags
- ✅ **User targeting** - Enable features for specific users or user segments
- ✅ **Progressive rollouts** - Gradually roll out features to percentage of users
- ✅ **Context-aware evaluation** - Flags respond to user attributes (role, ID, etc.)
- ✅ **OpenFeature compliant** - Works with standard OpenFeature SDKs

## 🏗️ Architecture

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐
│   React UI  │──────│  Express API │──────│    flagd    │
│  (Port 5173)│      │  (Port 3001) │      │  (Port 8013)│
└─────────────┘      └──────────────┘      └─────────────┘
       │                     │                     │
       │                     │                     │
       └─────────────────────┴─────────────────────┘
                    OpenFeature SDK
```

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **flagd binary** - Download from [flagd releases](https://github.com/open-feature/flagd/releases)

## 🚀 Quick Start

### Step 1: Install flagd

Download and install the flagd binary:

**macOS/Linux:**
```bash
curl -LO https://github.com/open-feature/flagd/releases/latest/download/flagd_darwin_amd64
chmod +x flagd_darwin_amd64
sudo mv flagd_darwin_amd64 /usr/local/bin/flagd
```

**Or using Homebrew (macOS):**
```bash
brew install flagd
```

**Windows:**
Download from [GitHub releases](https://github.com/open-feature/flagd/releases) and add to PATH.

Verify installation:
```bash
flagd --version
```

### Step 2: Start flagd Service

In the project root directory, start flagd with the configuration file:

```bash
flagd start --uri file://$(pwd)/flagd-config/flags.json --port 8013
```

You should see:
```
Starting flagd...
Flagd started successfully on port 8013
```

**Keep this terminal window open** - flagd needs to keep running.

### Step 3: Start the Backend Server

Open a new terminal window and navigate to the backend directory:

```bash
cd backend
npm install
npm start
```

The backend server will start on `http://localhost:3001`.

### Step 4: Start the Frontend Application

Open another terminal window and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`.

### Step 5: Open the Demo

Open your browser and navigate to:
```
http://localhost:5173
```

## 🎮 Demo Features

### 1. User Switching

Click on different user buttons to see how flags behave differently for:
- **admin-user** - Gets admin-specific flags
- **premium-user-123** - Gets premium features
- **regular-user-456** - Standard user experience
- **regular-user-789** - Another regular user (for percentage rollout testing)

### 2. Feature Flags Demonstrated

#### `new-checkout-flow` (Boolean + User Targeting)
- **Admin users**: Enabled
- **Other users**: Disabled
- **Demo**: Shows different checkout UI flows

#### `premium-features` (Boolean + Role-Based)
- **Premium users**: Enabled
- **Regular users**: Disabled
- **Demo**: Displays premium vs standard feature lists

#### `experimental-ui` (Boolean + Percentage Rollout)
- **30% of users**: Enabled (based on targeting key)
- **70% of users**: Disabled
- **Demo**: Shows experimental vs standard UI design

#### `personalized-banner` (String + Context-Aware)
- **Admin**: "Admin Dashboard - System Status: All Good"
- **Premium users**: "Welcome back, Premium Member!"
- **Regular users**: "Welcome! Check out our new features."
- **Demo**: Displays personalized welcome message

### 3. Real-Time Updates

The demo automatically refreshes flags every 2 seconds. To test real-time updates:

1. Keep the demo running in your browser
2. Edit `flagd-config/flags.json` (change a flag value or targeting rule)
3. Save the file
4. Watch the UI update automatically within 2 seconds!

**Example**: Change `new-checkout-flow` defaultVariant from `"off"` to `"on"` and see it update.

## 🧪 Testing Scenarios

### Scenario 1: User Targeting
1. Select "admin-user" → See `new-checkout-flow` enabled
2. Select "regular-user-456" → See `new-checkout-flow` disabled

### Scenario 2: Percentage Rollout
1. Select "regular-user-456" → Note `experimental-ui` status
2. Select "regular-user-789" → Compare `experimental-ui` status
3. Try multiple regular users - approximately 30% should have it enabled

### Scenario 3: Real-Time Flag Changes
1. Open `flagd-config/flags.json` in an editor
2. Change `premium-features` targeting to enable for all users:
   ```json
   "targeting": {
     "if": [
       true,
       "enabled",
       "disabled"
     ]
   }
   ```
3. Save the file
4. Watch the UI update automatically

### Scenario 4: Role-Based Features
1. Select "premium-user-123" → See premium features enabled
2. Select "regular-user-456" → See premium features disabled
3. Notice the personalized banner changes based on role

## 📁 Project Structure

```
flagd-fullstack/
├── backend/                 # Express API server
│   ├── src/
│   │   └── server.js       # OpenFeature integration
│   └── package.json
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── App.jsx         # Main app component
│   │   ├── components/     # React components
│   │   └── styles/         # CSS styles
│   └── package.json
├── flagd-config/
│   └── flags.json         # flagd flag definitions
└── README.md              # This file
```

## 🔧 Configuration

### Flag Definitions (`flagd-config/flags.json`)

Flags are defined using JSON with flagd's schema. Each flag can have:
- **State**: ENABLED or DISABLED
- **Variants**: Different values the flag can return
- **Default Variant**: Fallback value
- **Targeting**: Rules for determining which variant to return

See the [flagd documentation](https://flagd.dev/reference/flag-definitions/) for advanced targeting options.

### Backend Configuration

The backend connects to flagd on `localhost:8013` by default. To change this, edit `backend/src/server.js`:

```javascript
const provider = new FlagdProvider({ 
  host: 'your-flagd-host', 
  port: your-port 
});
```

## 🎓 Why This Matters (Engineering Manager Perspective)

### 1. **Safe Deployments**
- Deploy code with features disabled
- Enable features gradually after deployment
- No need for multiple deployments

### 2. **Risk Mitigation**
- Instantly disable features if issues arise
- No code changes or deployments required
- Reduce incident response time

### 3. **A/B Testing**
- Test features with subsets of users
- Measure impact before full rollout
- Make data-driven decisions

### 4. **Personalization**
- Target features to specific user segments
- Enable premium features for paying customers
- Customize experience based on user attributes

### 5. **Operational Control**
- Product managers can control feature rollouts
- Engineering doesn't need to be involved for flag changes
- Faster iteration cycles

### 6. **Progressive Rollouts**
- Start with 10% of users
- Gradually increase to 50%, then 100%
- Monitor metrics at each stage

## 🐛 Troubleshooting

### flagd not starting
- Ensure the binary is in your PATH
- Check that port 8013 is not already in use
- Verify `flagd-config/flags.json` exists and is valid JSON

### Backend can't connect to flagd
- Ensure flagd is running on port 8013
- Check firewall settings
- Verify `localhost:8013` is accessible

### Frontend can't connect to backend
- Ensure backend is running on port 3001
- Check browser console for CORS errors
- Verify API_BASE_URL in `frontend/src/App.jsx`

### Flags not updating
- Ensure flagd is monitoring the flags.json file
- Check that the file path is correct
- Verify JSON syntax is valid

### Port conflicts
- Backend: Change port in `backend/src/server.js`
- Frontend: Change port in `frontend/vite.config.js`
- flagd: Use `--port` flag when starting

## 📚 Learn More

- [flagd Documentation](https://flagd.dev/)
- [OpenFeature Specification](https://openfeature.dev/)
- [flagd GitHub Repository](https://github.com/open-feature/flagd)

## 🎯 Next Steps

After exploring this demo, you can:

1. **Add more flags** - Create new flags in `flags.json`
2. **Customize targeting** - Experiment with different targeting rules
3. **Integrate into your app** - Use OpenFeature SDKs in your own projects
4. **Deploy flagd** - Run flagd as a service in your infrastructure
5. **Explore advanced features** - String comparison, semantic versioning, fractional operations

## 📝 License

MIT

---

**Built with ❤️ to demonstrate the power of feature flags**



# Change this to understand

```
 "experimental-ui": {
      "state": "ENABLED",
      "variants": {
        "on": false, // make this on/ off to understand
        "off": false
      },

```

## 📸 Demo Screenshots

### Before Changes
![Before Changes](./BeforeChanges.png)

### After Changes
![After Changes](./AfterChanges.png)

