import React, { useEffect, useState } from 'react';
import { useAgentStore } from './store';
import { AgentCard } from './AgentCard';
import { RegisterAgentModal } from './RegisterAgentModal';
import './Dashboard.css';

export function Dashboard() {
  const {
    agents,
    loading,
    error,
    fetchAgents,
    registerAgent,
    executeTask,
    updateAgentStatus,
    removeAgent,
  } = useAgentStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskResults, setTaskResults] = useState({});

  useEffect(() => {
    fetchAgents();
    const interval = setInterval(fetchAgents, 5000);
    return () => clearInterval(interval);
  }, [fetchAgents]);

  const handleExecuteTask = async (agentId, task) => {
    try {
      const result = await executeTask(agentId, task, {});
      setTaskResults((prev) => ({
        ...prev,
        [agentId]: { success: true, result, timestamp: new Date() },
      }));

      setTimeout(() => {
        setTaskResults((prev) => {
          const updated = { ...prev };
          delete updated[agentId];
          return updated;
        });
      }, 5000);
    } catch (err) {
      setTaskResults((prev) => ({
        ...prev,
        [agentId]: { success: false, error: err.message, timestamp: new Date() },
      }));
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>AI Agent Dashboard</h1>
          <p className="subtitle">Manage and execute your local AI agents</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
        >
          + Register Agent
        </button>
      </header>

      {error && (
        <div className="error-banner">
          <strong>Error:</strong> {error}
        </div>
      )}

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-number">{agents.length}</div>
          <div className="stat-label">Total Agents</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {agents.filter((a) => a.status === 'active').length}
          </div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {agents.reduce((sum, a) => sum + a.capabilities.length, 0)}
          </div>
          <div className="stat-label">Total Capabilities</div>
        </div>
      </div>

      <RegisterAgentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRegister={registerAgent}
        loading={loading}
      />

      <div className="agents-section">
        <h2>Active Agents</h2>
        {loading && agents.length === 0 ? (
          <div className="loading">Loading agents...</div>
        ) : agents.length === 0 ? (
          <div className="empty-state">
            <p>No agents registered yet.</p>
            <p>Click "Register Agent" to add your first local AI agent.</p>
          </div>
        ) : (
          <div className="agents-grid">
            {agents.map((agent) => (
              <div key={agent.id}>
                <AgentCard
                  agent={agent}
                  onExecute={handleExecuteTask}
                  onRemove={removeAgent}
                  onStatusChange={updateAgentStatus}
                />
                {taskResults[agent.id] && (
                  <div
                    className={`task-result ${
                      taskResults[agent.id].success ? 'success' : 'error'
                    }`}
                  >
                    {taskResults[agent.id].success
                      ? 'Task executed successfully'
                      : `Error: ${taskResults[agent.id].error}`}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
