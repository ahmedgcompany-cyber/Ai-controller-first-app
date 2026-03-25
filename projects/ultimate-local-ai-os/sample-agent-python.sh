#!/bin/bash

# Sample Local AI Agent - Python Flask
# This is an example agent that you can run locally

pip install flask

cat > agent.py << 'EOF'
from flask import Flask, request, jsonify
import datetime
import json

app = Flask(__name__)

# Define agent capabilities
CAPABILITIES = [
    'task-execution',
    'data-processing',
    'text-analysis',
    'logging'
]

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.datetime.now().isoformat(),
        'capabilities': CAPABILITIES
    })

@app.route('/execute', methods=['POST'])
def execute_task():
    """Execute a task from the dashboard"""
    try:
        data = request.json
        task = data.get('task', '')
        params = data.get('params', {})
        
        # Process task based on type
        if task == 'test':
            result = {
                'success': True,
                'message': 'Task executed successfully',
                'task_type': task,
                'timestamp': datetime.datetime.now().isoformat()
            }
        elif task.startswith('echo:'):
            message = task.split(':', 1)[1]
            result = {
                'success': True,
                'message': f'Echo: {message}',
                'timestamp': datetime.datetime.now().isoformat()
            }
        else:
            result = {
                'success': True,
                'message': f'Executed task: {task}',
                'params': params,
                'timestamp': datetime.datetime.now().isoformat()
            }
        
        return jsonify(result), 200
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'timestamp': datetime.datetime.now().isoformat()
        }), 500

@app.route('/info', methods=['GET'])
def info():
    """Get agent information"""
    return jsonify({
        'name': 'Local AI Agent (Python Flask)',
        'version': '1.0.0',
        'capabilities': CAPABILITIES,
        'endpoints': [
            '/health',
            '/execute',
            '/info'
        ]
    })

if __name__ == '__main__':
    print("AI Agent starting on port 5000...")
    print("Register this agent in the dashboard:")
    print("  ID: sample-agent-001")
    print("  Name: Sample AI Agent")
    print("  Endpoint: http://localhost:5000")
    print("  Capabilities: task-execution, data-processing, text-analysis, logging")
    app.run(host='0.0.0.0', port=5000, debug=True)
EOF

echo "Agent created! Run with: python agent.py"
echo "Then register in dashboard at http://localhost:3000"
