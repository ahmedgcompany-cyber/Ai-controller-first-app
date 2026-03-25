import React from 'react';
import './AgentCard.css';

export function AgentCard({ agent, onExecute, onRemove, onStatusChange }) {
  const handleExecute = () => {
    const task = prompt('Enter task:', 'test');
    if (task) {
      onExecute(agent.id, task);
    }
  };

  return (
    <div className="agent-card">
      <div className="agent-header">
        <h3>{agent.name}</h3>
        <span className={`status status-${agent.status}`}>{agent.status}</span>
      </div>

      <div className="agent-info">
        <p>
          <strong>ID:</strong> {agent.id}
        </p>
        <p>
          <strong>Endpoint:</strong> {agent.endpoint}
        </p>
        <p>
          <strong>Registered:</strong> {new Date(agent.registeredAt).toLocaleString()}
        </p>
      </div>

      <div className="agent-capabilities">
        <strong>Capabilities:</strong>
        {agent.capabilities.length > 0 ? (
          <ul>
            {agent.capabilities.map((cap, i) => (
              <li key={i}>{cap}</li>
            ))}
          </ul>
        ) : (
          <p className="empty">No capabilities listed</p>
        )}
      </div>

      <div className="agent-actions">
        <button onClick={handleExecute} className="btn btn-primary">
          Execute Task
        </button>
        <button
          onClick={() =>
            onStatusChange(
              agent.id,
              agent.status === 'active' ? 'inactive' : 'active'
            )
          }
          className="btn btn-secondary"
        >
          {agent.status === 'active' ? 'Deactivate' : 'Activate'}
        </button>
        <button onClick={() => onRemove(agent.id)} className="btn btn-danger">
          Remove
        </button>
      </div>
    </div>
  );
}
