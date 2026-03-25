# AI Dashboard - API Documentation

## Base URL

```
http://localhost:3001/api
```

## Health Check

### GET /health

Check if the backend is running.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-03-21T07:30:00Z"
}
```

---

## Agent Management

### Register Agent

**POST /agents/register**

Register a new AI agent.

**Request Body:**
```json
{
  "id": "agent-001",
  "name": "Code Generator",
  "endpoint": "http://localhost:5000",
  "capabilities": ["code-generation", "debugging"],
  "status": "active"
}
```

**Response:**
```json
{
  "success": true,
  "agent": {
    "id": "agent-001",
    "name": "Code Generator",
    "endpoint": "http://localhost:5000",
    "capabilities": ["code-generation", "debugging"],
    "status": "active",
    "registeredAt": "2026-03-21T07:30:00Z",
    "lastPing": "2026-03-21T07:30:00Z"
  }
}
```

**Error Response:**
```json
{
  "error": "Missing required fields"
}
```

---

### List All Agents

**GET /agents**

Retrieve all registered agents.

**Response:**
```json
{
  "agents": [
    {
      "id": "agent-001",
      "name": "Code Generator",
      "endpoint": "http://localhost:5000",
      "capabilities": ["code-generation", "debugging"],
      "status": "active",
      "registeredAt": "2026-03-21T07:30:00Z",
      "lastPing": "2026-03-21T07:30:00Z"
    }
  ]
}
```

---

### Get Agent Details

**GET /agents/:id**

Retrieve information about a specific agent.

**Parameters:**
- `id` (string, required): Agent ID

**Response:**
```json
{
  "agent": {
    "id": "agent-001",
    "name": "Code Generator",
    "endpoint": "http://localhost:5000",
    "capabilities": ["code-generation", "debugging"],
    "status": "active",
    "registeredAt": "2026-03-21T07:30:00Z",
    "lastPing": "2026-03-21T07:30:00Z"
  }
}
```

**Error Response:**
```json
{
  "error": "Agent not found"
}
```

---

### Update Agent Status

**PATCH /agents/:id/status**

Update the status of an agent (active/inactive).

**Parameters:**
- `id` (string, required): Agent ID

**Request Body:**
```json
{
  "status": "inactive"
}
```

**Response:**
```json
{
  "success": true,
  "agent": {
    "id": "agent-001",
    "name": "Code Generator",
    "endpoint": "http://localhost:5000",
    "capabilities": ["code-generation", "debugging"],
    "status": "inactive",
    "registeredAt": "2026-03-21T07:30:00Z",
    "lastPing": "2026-03-21T07:30:01Z"
  }
}
```

---

### Remove Agent

**DELETE /agents/:id**

Unregister an agent.

**Parameters:**
- `id` (string, required): Agent ID

**Response:**
```json
{
  "success": true
}
```

**Error Response:**
```json
{
  "error": "Agent not found"
}
```

---

## Task Execution

### Execute Task on Agent

**POST /agents/:id/execute**

Send a task to an agent for execution.

**Parameters:**
- `id` (string, required): Agent ID

**Request Body:**
```json
{
  "task": "generate-code",
  "params": {
    "language": "javascript",
    "description": "fibonacci function"
  }
}
```

**Response:**
```json
{
  "success": true,
  "result": {
    "code": "function fibonacci(n) { ... }",
    "language": "javascript"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Agent not found"
}
```

---

### Get Agent Capabilities

**GET /agents/:id/capabilities**

List all capabilities of an agent.

**Parameters:**
- `id` (string, required): Agent ID

**Response:**
```json
{
  "capabilities": [
    "code-generation",
    "debugging",
    "refactoring"
  ]
}
```

**Error Response:**
```json
{
  "error": "Agent not found"
}
```

---

## Status Codes

- `200` - Success
- `400` - Bad Request (missing/invalid parameters)
- `404` - Not Found (agent not found)
- `500` - Internal Server Error (agent execution failed)

---

## Example Workflows

### Workflow 1: Register and Execute

```bash
# 1. Register agent
curl -X POST http://localhost:3001/api/agents/register \
  -H "Content-Type: application/json" \
  -d '{
    "id": "code-gen-1",
    "name": "Code Generator",
    "endpoint": "http://localhost:5000",
    "capabilities": ["code-generation"]
  }'

# 2. List agents
curl http://localhost:3001/api/agents

# 3. Execute task
curl -X POST http://localhost:3001/api/agents/code-gen-1/execute \
  -H "Content-Type: application/json" \
  -d '{
    "task": "generate-code",
    "params": {"language": "python"}
  }'

# 4. Update status
curl -X PATCH http://localhost:3001/api/agents/code-gen-1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "inactive"}'

# 5. Remove agent
curl -X DELETE http://localhost:3001/api/agents/code-gen-1
```

### Workflow 2: Monitoring

```bash
# Check backend health
curl http://localhost:3001/health

# List active agents
curl http://localhost:3001/api/agents | grep '"status": "active"'

# Get agent capabilities
curl http://localhost:3001/api/agents/code-gen-1/capabilities
```

---

## Agent Implementation Requirements

Your AI agent must implement these endpoints:

### Required: POST /execute

Accept tasks from the dashboard.

**Request:**
```json
{
  "task": "task-name",
  "params": {}
}
```

**Response:**
```json
{
  "success": true,
  "result": "output"
}
```

### Optional: GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "healthy"
}
```

---

## Rate Limiting

Currently no rate limiting. For production, consider implementing:
- Request throttling per agent
- Task queue management
- Timeout handling

---

## Authentication

Currently no authentication. For production, add:
- API key validation
- JWT tokens
- Agent verification

---

## WebSocket Support (Future)

Plan to add WebSocket support for:
- Real-time task status updates
- Live agent status streams
- Bidirectional communication

