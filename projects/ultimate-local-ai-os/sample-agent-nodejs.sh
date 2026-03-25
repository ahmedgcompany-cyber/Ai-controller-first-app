#!/bin/bash

# Sample Local AI Agent - Node.js Express
# This is an example agent that you can run locally

npm init -y

npm install express cors

cat > agent.js << 'EOF'
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const CAPABILITIES = [
  'task-execution',
  'data-processing',
  'text-analysis',
  'logging'
];

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    capabilities: CAPABILITIES
  });
});

app.post('/execute', (req, res) => {
  try {
    const { task, params = {} } = req.body;

    let result;

    if (task === 'test') {
      result = {
        success: true,
        message: 'Task executed successfully',
        task_type: task,
        timestamp: new Date().toISOString()
      };
    } else if (task.startsWith('echo:')) {
      const message = task.substring(5);
      result = {
        success: true,
        message: `Echo: ${message}`,
        timestamp: new Date().toISOString()
      };
    } else {
      result = {
        success: true,
        message: `Executed task: ${task}`,
        params,
        timestamp: new Date().toISOString()
      };
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

app.get('/info', (req, res) => {
  res.json({
    name: 'Local AI Agent (Node.js Express)',
    version: '1.0.0',
    capabilities: CAPABILITIES,
    endpoints: ['/health', '/execute', '/info']
  });
});

app.listen(PORT, () => {
  console.log(`\nAI Agent running on port ${PORT}`);
  console.log('\nRegister this agent in the dashboard:');
  console.log('  ID: sample-agent-001');
  console.log('  Name: Sample AI Agent');
  console.log('  Endpoint: http://localhost:5000');
  console.log('  Capabilities: task-execution, data-processing, text-analysis, logging\n');
});
EOF

echo "Agent created! Run with: node agent.js"
echo "Then register in dashboard at http://localhost:3000"
