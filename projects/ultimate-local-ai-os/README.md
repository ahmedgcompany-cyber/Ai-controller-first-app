# 🤖 Ultimate Local AI OS - Full Stack Dashboard

A complete, production-ready dashboard system for managing and orchestrating local AI agents with a modern React interface and Express.js backend.

## ✨ Features

✅ **AI Agent Management**
- Register and manage multiple local AI agents
- Real-time agent status monitoring
- Capability tracking and visualization

✅ **Beautiful Dashboard**
- Modern React + Vite interface
- Real-time updates (auto-refresh every 5s)
- Responsive design (mobile-friendly)
- Agent statistics and metrics

✅ **Task Execution**
- Send tasks to agents directly from dashboard
- Real-time task result feedback
- Comprehensive error handling

✅ **Docker Ready**
- Full Docker Compose orchestration
- Hot-reload development with `docker compose watch`
- Multi-stage builds for production optimization
- Redis caching layer included

✅ **Easy Integration**
- Simple REST API for agent communication
- Support for Python Flask, Node.js, and any HTTP framework
- Agent auto-discovery and health checks

---

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose installed
- Node.js 20+ (for local development)
- Your favorite AI agent implementation

### Launch Dashboard (2 minutes)

```bash
cd ~/Documents/ultimate-local-ai-os

# Start with Docker Compose
docker compose up -d

# Or for hot-reload development
docker compose watch
```

Then open: **http://localhost:3000**

---

## 📊 Architecture

```
┌─────────────────────────────────────────┐
│         Browser (http://3000)           │
│   React Dashboard + Agent Management    │
└────────────┬────────────────────────────┘
             │ (HTTP)
             ▼
┌─────────────────────────────────────────┐
│    Express Backend (http://3001)        │
│    - Agent Registry                     │
│    - Task Orchestration                 │
│    - State Management                   │
└────────────┬────────────────────────────┘
             │ (HTTP)
             ▼
┌─────────────────────────────────────────┐
│        Redis (Port 6379)                │
│        Caching & State                  │
└─────────────────────────────────────────┘
             │ (HTTP)
             ▼
┌─────────────────────────────────────────┐
│    Your Local AI Agents                 │
│  (Python, Node.js, etc.)                │
│  Port 5000+ (configurable)              │
└─────────────────────────────────────────┘
```

---

## 🎮 Getting Started

### Step 1: Start Dashboard

```bash
docker compose up -d
```

### Step 2: Create a Sample Agent

**Option A: Python Flask**

```bash
python3 << 'EOF'
from flask import Flask, request, jsonify
import json

app = Flask(__name__)

@app.route('/execute', methods=['POST'])
def execute():
    data = request.json
    task = data.get('task', 'unknown')
    
    return jsonify({
        'success': True,
        'result': f'Executed: {task}',
        'timestamp': str(__import__('datetime').datetime.now())
    })

if __name__ == '__main__':
    app.run(port=5000)
EOF
```

**Option B: Node.js Express**

```bash
npm init -y
npm install express cors
node << 'EOF'
const express = require('express');
const app = express();
app.use(express.json());

app.post('/execute', (req, res) => {
  const { task } = req.body;
  res.json({
    success: true,
    result: `Executed: ${task}`,
    timestamp: new Date().toISOString()
  });
});

app.listen(5000, () => console.log('Agent running on 5000'));
EOF
```

### Step 3: Register Agent in Dashboard

1. Open http://localhost:3000
2. Click **"+ Register Agent"**
3. Fill in:
   - **ID**: `my-agent-001`
   - **Name**: `My First Agent`
   - **Endpoint**: `http://localhost:5000`
   - **Capabilities**: `task-execution, analysis`
4. Click **"Register Agent"**

### Step 4: Execute Tasks

1. Find your agent on the dashboard
2. Click **"Execute Task"**
3. Enter a task name (e.g., `test-task`)
4. See results in real-time

---

## 📁 Project Structure

```
ultimate-local-ai-os/
│
├── backend/                      # Express.js API Server
│   ├── src/
│   │   └── index.js             # Main API endpoints
│   ├── Dockerfile               # Backend container image
│   ├── package.json             # Dependencies
│   └── .gitignore
│
├── frontend/                     # React Dashboard
│   ├── src/
│   │   ├── Dashboard.jsx        # Main dashboard component
│   │   ├── AgentCard.jsx        # Agent display card
│   │   ├── AgentCard.css        # Agent card styling
│   │   ├── RegisterAgentModal.jsx  # Agent registration form
│   │   ├── RegisterAgentModal.css
│   │   ├── Dashboard.css        # Dashboard styling
│   │   ├── store.js             # Zustand state management
│   │   └── main.jsx             # React entry point
│   ├── index.html               # HTML template
│   ├── vite.config.js           # Vite configuration
│   ├── Dockerfile               # Frontend container image
│   ├── package.json             # Dependencies
│   └── .gitignore
│
├── docker-compose.yml           # Service orchestration
├── .dockerignore                # Build context exclusions
├── .env.example                 # Environment variables template
├── package.json                 # Root package management
│
├── QUICKSTART.md                # Quick start guide
├── SETUP.md                     # Detailed setup instructions
├── API.md                       # API documentation
└── sample-agent-*.sh            # Agent templates
```

---

## 🔌 API Reference

### Register Agent

```bash
curl -X POST http://localhost:3001/api/agents/register \
  -H "Content-Type: application/json" \
  -d '{
    "id": "agent-1",
    "name": "My Agent",
    "endpoint": "http://localhost:5000",
    "capabilities": ["task-exec", "analysis"]
  }'
```

### List All Agents

```bash
curl http://localhost:3001/api/agents
```

### Execute Task

```bash
curl -X POST http://localhost:3001/api/agents/agent-1/execute \
  -H "Content-Type: application/json" \
  -d '{
    "task": "my-task",
    "params": {"key": "value"}
  }'
```

### Update Status

```bash
curl -X PATCH http://localhost:3001/api/agents/agent-1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "inactive"}'
```

Full API docs: See `API.md`

---

## 🛠️ Development

### Local Development (No Docker)

```bash
# Terminal 1: Backend
cd backend
npm install
npm run dev

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Redis: localhost:6379

### Docker Development with Hot-Reload

```bash
docker compose watch
```

Changes to `backend/src` and `frontend/src` sync instantly.

### Build for Production

```bash
docker compose build
docker compose up -d
```

---

## 🐍 Python Agent Template

```python
from flask import Flask, request, jsonify

app = Flask(__name__)

CAPABILITIES = ["code-gen", "debugging", "analysis"]

@app.route('/execute', methods=['POST'])
def execute_task():
    data = request.json
    task = data.get('task')
    params = data.get('params', {})
    
    # Your AI logic here
    result = process_task(task, params)
    
    return jsonify({
        'success': True,
        'result': result
    })

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'healthy',
        'capabilities': CAPABILITIES
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
```

---

## 🟩 Node.js Agent Template

```javascript
const express = require('express');
const app = express();

app.use(express.json());

const CAPABILITIES = ['code-gen', 'debugging', 'analysis'];

app.post('/execute', (req, res) => {
  const { task, params = {} } = req.body;
  
  // Your AI logic here
  const result = processTask(task, params);
  
  res.json({
    success: true,
    result: result
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    capabilities: CAPABILITIES
  });
});

app.listen(5000, () => {
  console.log('Agent running on port 5000');
});
```

---

## 🚨 Troubleshooting

### Dashboard Not Loading

**Problem**: http://localhost:3000 shows blank page

**Solution**:
```bash
docker ps  # Check if frontend is running
docker logs ai-dashboard-frontend
```

### Backend Not Responding

**Problem**: Error connecting to API

**Solution**:
```bash
docker logs ai-dashboard-backend
# Check if backend is running
curl http://localhost:3001/health
```

### Agent Not Connecting

**Problem**: "Agent not responding" error

**Solutions**:
- Verify agent endpoint is correct: `http://localhost:5000`
- Check agent is running: `curl http://localhost:5000/health`
- Ensure `/execute` endpoint is implemented
- Check agent logs for errors
- Verify network: agents must reach dashboard container network

### Port Already in Use

**Problem**: Port 3000 or 3001 already in use

**Solution**:
```bash
# Find what's using the port
# Windows
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F
```

---

## 🔧 Useful Commands

```bash
# Start services
docker compose up -d

# View logs
docker compose logs -f
docker logs ai-dashboard-backend
docker logs ai-dashboard-frontend

# Stop services
docker compose stop
docker compose down

# Rebuild images
docker compose build --no-cache

# Hot-reload development
docker compose watch

# Run backend only
docker compose up backend redis

# Execute bash in container
docker exec -it ai-dashboard-backend bash
```

---

## 📈 Dashboard Statistics

The dashboard shows:
- **Total Agents**: Number of registered agents
- **Active Agents**: Agents with status = "active"
- **Total Capabilities**: Sum of all agent capabilities

Real-time updates every 5 seconds.

---

## 🎯 Features Coming Soon

- ✨ WebSocket support for real-time updates
- 🔐 Authentication & API keys
- 📊 Agent performance metrics
- 🪵 Task logging & history
- 🔄 Agent health checks & auto-recovery
- 📝 Task templates & workflows
- 🌐 Multi-region deployment

---

## 📚 Documentation

- **QUICKSTART.md** - 5-minute setup guide
- **SETUP.md** - Detailed configuration
- **API.md** - Complete API reference
- **sample-agent-*.sh** - Agent examples

---

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

MIT - Feel free to use in your projects

---

## 💡 Support

For issues:
1. Check logs: `docker compose logs`
2. Review examples in `sample-agent-*.sh`
3. Read API documentation in `API.md`
4. Verify network connectivity

---

## 🎉 Next Steps

1. ✅ Start dashboard: `docker compose up -d`
2. ✅ Create your first agent
3. ✅ Register agent in dashboard
4. ✅ Execute your first task
5. ✅ Build amazing AI applications!

**Happy coding!** 🚀
