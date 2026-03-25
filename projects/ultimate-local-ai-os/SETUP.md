# Ultimate Local AI OS - Full Stack Dashboard

Complete full-stack system for managing local AI agents with a modern web dashboard.

## Architecture

```
ultimate-local-ai-os/
├── backend/                 # Express.js server
│   ├── src/
│   │   └── index.js        # Main API server
│   ├── Dockerfile
│   └── package.json
├── frontend/               # React + Vite dashboard
│   ├── src/
│   │   ├── Dashboard.jsx   # Main dashboard component
│   │   ├── AgentCard.jsx   # Agent display card
│   │   ├── RegisterAgentModal.jsx  # Registration form
│   │   ├── store.js        # State management (Zustand)
│   │   └── main.jsx        # Entry point
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml      # Full stack orchestration
└── .dockerignore
```

## Services

- **Backend** (Port 3001): Express.js API for agent management
  - Agent registration and lifecycle management
  - Task execution on connected agents
  - Agent status tracking and monitoring

- **Frontend** (Port 3000): React dashboard
  - Real-time agent status display
  - Agent registration interface
  - Task execution and monitoring
  - Capability management

- **Redis** (Port 6379): Caching and state management

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local development)

### Development

```bash
cd ultimate-local-ai-os

# Option 1: Docker Compose
docker compose up --watch

# Option 2: Local development
npm install
npm run dev
```

### Production Build

```bash
docker compose build
docker compose up -d
```

## API Endpoints

### Agent Management
- `POST /api/agents/register` - Register new AI agent
- `GET /api/agents` - List all agents
- `GET /api/agents/:id` - Get agent details
- `PATCH /api/agents/:id/status` - Update agent status
- `DELETE /api/agents/:id` - Remove agent

### Task Execution
- `POST /api/agents/:id/execute` - Execute task on agent
- `GET /api/agents/:id/capabilities` - List agent capabilities

## Registering Local AI Agents

1. Click "+ Register Agent" in dashboard
2. Fill in:
   - **Agent ID**: Unique identifier
   - **Agent Name**: Display name
   - **Endpoint URL**: http://your-agent:port
   - **Capabilities**: Comma-separated list of capabilities

### Example Agent Registration
```json
{
  "id": "agent-001",
  "name": "Code Generator",
  "endpoint": "http://localhost:5000",
  "capabilities": ["code-generation", "debugging", "refactoring"]
}
```

## Connecting Your Local AI Agents

### Python Flask Agent Example
```python
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/execute', methods=['POST'])
def execute_task():
    data = request.json
    task = data.get('task')
    params = data.get('params', {})
    
    # Your AI logic here
    result = f"Executed: {task}"
    
    return jsonify({
        'success': True,
        'result': result
    })

if __name__ == '__main__':
    app.run(port=5000)
```

### Node.js Express Agent Example
```javascript
const express = require('express');
const app = express();

app.use(express.json());

app.post('/execute', (req, res) => {
  const { task, params } = req.body;
  
  // Your AI logic here
  const result = `Executed: ${task}`;
  
  res.json({
    success: true,
    result
  });
});

app.listen(5000, () => console.log('Agent running on port 5000'));
```

## Dashboard Features

- **Real-time Monitoring**: Live agent status updates
- **Agent Management**: Register, activate, deactivate agents
- **Task Execution**: Send tasks to agents and monitor results
- **Capability Tracking**: View agent capabilities at a glance
- **Statistics**: Dashboard shows agent count, status distribution, total capabilities

## Environment Variables

Backend (.env):
```
NODE_ENV=development
PORT=3001
AGENT_HOST=localhost
REDIS_HOST=redis
REDIS_PORT=6379
```

Frontend (.env):
```
VITE_API_URL=http://localhost:3001
```

## Docker Compose Watch Mode

Hot-reload development with file sync:
```bash
docker compose watch
```

Changes to backend/src and frontend/src sync instantly to containers.

## Troubleshooting

### Backend connection error
- Ensure backend is running: `docker ps`
- Check logs: `docker logs ai-dashboard-backend`

### Frontend can't reach API
- Verify VITE_API_URL environment variable
- Check CORS settings in backend

### Agent not responding
- Verify agent endpoint is correct
- Check agent logs for errors
- Ensure agent container can reach dashboard network

## License

MIT
