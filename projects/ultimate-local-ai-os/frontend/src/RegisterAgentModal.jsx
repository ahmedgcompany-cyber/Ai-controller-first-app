import React, { useState } from 'react';
import './RegisterAgentModal.css';

export function RegisterAgentModal({ isOpen, onClose, onRegister, loading }) {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    endpoint: '',
    capabilities: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const agent = {
      id: formData.id,
      name: formData.name,
      endpoint: formData.endpoint,
      capabilities: formData.capabilities
        .split(',')
        .map((c) => c.trim())
        .filter((c) => c),
    };

    try {
      await onRegister(agent);
      setFormData({ id: '', name: '', endpoint: '', capabilities: '' });
      onClose();
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Register New AI Agent</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label htmlFor="id">Agent ID</label>
            <input
              id="id"
              type="text"
              name="id"
              value={formData.id}
              onChange={handleChange}
              placeholder="e.g., agent-001"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="name">Agent Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Code Generator"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="endpoint">Endpoint URL</label>
            <input
              id="endpoint"
              type="url"
              name="endpoint"
              value={formData.endpoint}
              onChange={handleChange}
              placeholder="e.g., http://localhost:5000"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="capabilities">Capabilities (comma-separated)</label>
            <input
              id="capabilities"
              type="text"
              name="capabilities"
              value={formData.capabilities}
              onChange={handleChange}
              placeholder="e.g., code-generation, debugging, refactoring"
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Registering...' : 'Register Agent'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
