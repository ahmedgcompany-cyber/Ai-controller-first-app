# Ultimate Local AI OS - Quick Start Guide

## 🚀 Launch Your Dashboard

### Option 1: Docker Compose (Recommended)

```bash
cd ultimate-local-ai-os

# Start all services
docker compose up -d

# Watch for hot-reload during development
docker compose watch
```

Dashboard: http://localhost:3000
Backend API: http://localhost:3001

### Option 2: Local Development

```bash
cd ultimate-local-ai-os

# Install dependencies
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# Start both services
npm run dev
```

## 🤖 Register Your First AI Agent

### Quick Test: Use Sample Agent

**Python Flask:**
```bash
# Terminal 1: Start the sample agent
python sample-agent-python.py
```

**Node.js Express:**
```bash
# Terminal 1: Start the sample agent
node sample-agent-nodejs.js
```

### Register in Dashboard

1. Open http://localhost:3000
2. Click "+ Register Agent"
3. Fill in the form:
   - **Agent ID**: `sample-agent-001`
   - **Agent Name**: `Sample AI Agent`
   - **Endpoint URL**: `http://localhost:5000`
   - **Capabilities**: `task-execution, data-processing, text-analysis, logging`
4. Click "Register Agent"

## 📊 Dashboard Features

- **Agent List**: View all registered agents with status
- **Execute Tasks**: Send tasks to agents and see results
- **Agent Status**: Activate/deactivate agents
- **Capabilities**: View what each agent can do
- **Real-time Updates**: Auto-refreshes every 5 seconds

## 🔌 Connect Your Own AI Agents

### Step 1: Create an Agent Endpoint

Your agent needs to expose 2 endpoints:

**POST /execute** - Receives tasks
```json
{
  "task": "your-task-name",
  "params": { "key": "value" }
}
```

**Response:**
```json
{
  "success": true,
  "result": "task output"
}
```

### Step 2: Register in Dashboard

Use the "+ Register Agent" button with:
- Your agent's port/endpoint
- Unique ID
- Display name
- List of capabilities

### Step 3: Execute Tasks

Click "Execute Task" on agent card → enter task name → see results in real-time

## 📁 Project Structure

```
ultimate-local-ai-os/
├── backend/                 # Express.js API
│   ├── src/index.js        # Agent management API
│   ├── Dockerfile          # Backend container
│   └── package.json
├── frontend/               # React dashboard
│   ├── src/
│   │   ├── Dashboard.jsx   # Main UI
│   │   ├── AgentCard.jsx   # Agent component
│   │   ├── store.js        # State management
│   │   └── ...
│   ├── Dockerfile          # Frontend container
│   └── package.json
├── docker-compose.yml      # Service orchestration
└── sample-agent-*.sh       # Agent templates
```

## 🛠️ Useful Commands

```bash
# Start services
docker compose up -d

# View logs
docker compose logs -f backend
docker compose logs -f frontend

# Stop services
docker compose down

# Rebuild images
docker compose build --no-cache

# Watch for changes (hot-reload)
docker compose watch

# Run tests
npm run test
```

## 🔌 API Endpoints

Base URL: `http://localhost:3001/api`

**Agents**
- `POST /agents/register` - Register agent
- `GET /agents` - List agents
- `GET /agents/:id` - Get agent details
- `PATCH /agents/:id/status` - Update status
- `DELETE /agents/:id` - Remove agent

**Execution**
- `POST /agents/:id/execute` - Run task on agent
- `GET /agents/:id/capabilities` - View capabilities

## 🚨 Troubleshooting

**Dashboard won't connect to API:**
- Check if backend is running: `docker ps`
- Verify VITE_API_URL in frontend environment
- Check browser console for CORS errors

**Agent not responding:**
- Verify endpoint URL is correct
- Check agent logs for errors
- Ensure agent `/execute` endpoint is implemented

**Port already in use:**
- Backend (3001): `lsof -i :3001`
- Frontend (3000): `lsof -i :3000`

## 📚 Examples

### Using Docker Compose for Agent

Create `agent-docker-compose.yml`:
```yaml
version: '3.8'
services:
  agent:
    image: python:3.11-slim
    ports:
      - "5000:5000"
    volumes:
      - ./agent.py:/app/agent.py
    working_dir: /app
    command: pip install flask && python agent.py
    networks:
      - ai-network

networks:
  ai-network:
    external: true
    name: ultimate-local-ai-os_ai-network
```

Run: `docker compose -f agent-docker-compose.yml up`

## 🎯 Next Steps

1. ✅ Start dashboard: `docker compose up -d`
2. ✅ Create sample agent
3. ✅ Register agent in dashboard
4. ✅ Execute test task
5. ✅ Build your custom agents

## 📞 Support

For issues or questions:
- Check logs: `docker compose logs`
- Review sample agents for implementation examples
- Verify network connectivity between services

---

**Happy coding with Ultimate Local AI OS!** 🎉
