from flask import Flask, request, jsonify
import datetime
import sys

app = Flask(__name__)

CAPABILITIES = [
    'task-execution',
    'data-processing',
    'text-analysis'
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
        
        print(f"[{datetime.datetime.now()}] Executing task: {task}")
        
        # Simple task processing
        if task == 'test':
            result = {
                'success': True,
                'message': 'Test task executed successfully',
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
        print(f"[ERROR] {str(e)}")
        return jsonify({
            'success': False,
            'error': str(e),
            'timestamp': datetime.datetime.now().isoformat()
        }), 500

@app.route('/info', methods=['GET'])
def info():
    """Get agent information"""
    return jsonify({
        'name': 'Sample Local AI Agent',
        'version': '1.0.0',
        'capabilities': CAPABILITIES,
        'endpoints': [
            '/health',
            '/execute',
            '/info'
        ]
    })

if __name__ == '__main__':
    print("\n" + "="*60)
    print("SAMPLE AI AGENT STARTED")
    print("="*60)
    print(f"Agent running on http://localhost:5000")
    print(f"\nTo register in dashboard:")
    print(f"  ID: sample-agent-001")
    print(f"  Name: Sample AI Agent")
    print(f"  Endpoint: http://localhost:5000")
    print(f"  Capabilities: task-execution, data-processing, text-analysis")
    print(f"\nDashboard URL: http://localhost:8080")
    print("="*60 + "\n")
    
    app.run(host='0.0.0.0', port=5000, debug=False)
