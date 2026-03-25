import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
app.use(cors());
app.use(express.json());

const agents = new Map();

// Helper function to resolve agent endpoint
// Convert localhost to host.docker.internal when called from inside Docker
function resolveEndpoint(endpoint) {
  if (endpoint.includes('localhost') || endpoint.includes('127.0.0.1')) {
    return endpoint.replace(/localhost|127\.0\.0\.1/g, 'host.docker.internal');
  }
  return endpoint;
}

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Register AI agent
app.post('/api/agents/register', (req, res) => {
  const { id, name, endpoint, capabilities, status = 'active' } = req.body;

  if (!id || !name || !endpoint) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const agent = {
    id,
    name,
    endpoint,
    capabilities: capabilities || [],
    status,
    registeredAt: new Date().toISOString(),
    lastPing: new Date().toISOString(),
  };

  agents.set(id, agent);
  console.log(`[REGISTER] Agent registered: ${id} at ${endpoint}`);
  res.json({ success: true, agent });
});

// Get all agents
app.get('/api/agents', (req, res) => {
  const agentList = Array.from(agents.values());
  res.json({ agents: agentList });
});

// Get agent by ID
app.get('/api/agents/:id', (req, res) => {
  const agent = agents.get(req.params.id);
  if (!agent) {
    return res.status(404).json({ error: 'Agent not found' });
  }
  res.json({ agent });
});

// Execute task on agent
app.post('/api/agents/:id/execute', async (req, res) => {
  const { id } = req.params;
  const { task, params = {} } = req.body;

  console.log(`[EXECUTE] Executing on ${id}: ${task}`);

  const agent = agents.get(id);
  if (!agent) {
    console.log(`[EXECUTE] Agent not found: ${id}`);
    return res.status(404).json({ error: 'Agent not found' });
  }

  try {
    const resolvedEndpoint = resolveEndpoint(agent.endpoint);
    const executeUrl = `${resolvedEndpoint}/execute`;
    
    console.log(`[EXECUTE] Calling: ${executeUrl}`);
    
    const response = await axios.post(executeUrl, {
      task,
      params,
    }, {
      timeout: 10000,
    });

    console.log(`[EXECUTE] Success`);
    res.json({ success: true, result: response.data });
  } catch (error) {
    console.log(`[EXECUTE] Error: ${error.message}`);
    res.status(500).json({
      success: false,
      error: error.message || 'Connection error',
    });
  }
});

// List agent capabilities
app.get('/api/agents/:id/capabilities', (req, res) => {
  const agent = agents.get(req.params.id);
  if (!agent) {
    return res.status(404).json({ error: 'Agent not found' });
  }
  res.json({ capabilities: agent.capabilities });
});

// Update agent status
app.patch('/api/agents/:id/status', (req, res) => {
  const { status } = req.body;
  const agent = agents.get(req.params.id);

  if (!agent) {
    return res.status(404).json({ error: 'Agent not found' });
  }

  agent.status = status;
  agent.lastPing = new Date().toISOString();
  agents.set(req.params.id, agent);

  console.log(`[STATUS] Agent ${id} → ${status}`);
  res.json({ success: true, agent });
});

// Remove agent
app.delete('/api/agents/:id', (req, res) => {
  const removed = agents.delete(req.params.id);
  if (!removed) {
    return res.status(404).json({ error: 'Agent not found' });
  }
  console.log(`[DELETE] Agent removed: ${req.params.id}`);
  res.json({ success: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`[STARTUP] AI Dashboard Backend running on port ${PORT}`);
  console.log(`[INFO] Ready to manage AI agents`);
});
