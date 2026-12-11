import { create } from 'zustand';
import type { Agent, AgentStats } from '../types';
import { api } from '../lib/api';
import { DEMO_AGENTS, DEMO_AGENT_STATS } from '../lib/demo-data';

interface AgentStore {
  agents: Agent[];
  stats: AgentStats | null;
  selectedAgent: Agent | null;
  loading: boolean;
  fetchAgents: () => Promise<void>;
  fetchStats: () => Promise<void>;
  fetchAgent: (id: string) => Promise<void>;
  updateAgent: (agent: Partial<Agent> & { id: string }) => void;
}

export const useAgentStore = create<AgentStore>((set, get) => ({
  agents: [],
  stats: null,
  selectedAgent: null,
  loading: false,

  fetchAgents: async () => {
    set({ loading: true });
    try {
      const rawAgents = await api.agents.list();
      const apiList = Array.isArray(rawAgents) ? rawAgents : [];
      const agents = apiList.length > 0 ? apiList : DEMO_AGENTS;
      set({ agents, loading: false });
    } catch {
      set({ agents: DEMO_AGENTS, loading: false });
    }
  },

  fetchStats: async () => {
    try {
      const stats = await api.agents.stats();
      set({ stats: stats && stats.total > 0 ? stats : DEMO_AGENT_STATS });
    } catch {
      set({ stats: DEMO_AGENT_STATS });
    }
  },

  fetchAgent: async (id: string) => {
    try {
      const agent = await api.agents.get(id);
      set({ selectedAgent: agent });
    } catch (err) {
      console.error('Failed to fetch agent details:', err);
    }
  },

  updateAgent: (updated) => {
    set((state) => ({
      agents: state.agents.map((a) => (a.id === updated.id ? { ...a, ...updated } : a)),
      selectedAgent: state.selectedAgent?.id === updated.id ? { ...state.selectedAgent, ...updated } : state.selectedAgent,
    }));
  },
}));
