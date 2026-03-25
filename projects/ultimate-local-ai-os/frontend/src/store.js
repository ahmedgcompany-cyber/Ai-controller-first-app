import create from 'zustand';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const useAgentStore = create((set, get) => ({
  agents: [],
  loading: false,
  error: null,

  fetchAgents: async () => {
    set({ loading: true });
    try {
      const response = await axios.get(`${API_URL}/api/agents`);
      set({ agents: response.data.agents, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  registerAgent: async (agent) => {
    try {
      const response = await axios.post(`${API_URL}/api/agents/register`, agent);
      const newAgent = response.data.agent;
      set((state) => ({ agents: [...state.agents, newAgent] }));
      return newAgent;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  executeTask: async (agentId, task, params) => {
    try {
      const response = await axios.post(`${API_URL}/api/agents/${agentId}/execute`, {
        task,
        params,
      });
      return response.data.result;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  updateAgentStatus: async (agentId, status) => {
    try {
      const response = await axios.patch(`${API_URL}/api/agents/${agentId}/status`, {
        status,
      });
      set((state) => ({
        agents: state.agents.map((a) =>
          a.id === agentId ? response.data.agent : a
        ),
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  removeAgent: async (agentId) => {
    try {
      await axios.delete(`${API_URL}/api/agents/${agentId}`);
      set((state) => ({
        agents: state.agents.filter((a) => a.id !== agentId),
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
}));
