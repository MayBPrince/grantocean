import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StartupProfile, OpportunityAction, Opportunity } from '@/types';
import { sampleOpportunities } from '@/data/opportunities';

interface AppState {
  // Profile
  profile: StartupProfile | null;
  setProfile: (profile: StartupProfile) => void;
  updateProfile: (updates: Partial<StartupProfile>) => void;
  clearProfile: () => void;

  // Opportunities
  opportunities: Opportunity[];
  addOpportunity: (opportunity: Opportunity) => void;
  updateOpportunity: (id: string, updates: Partial<Opportunity>) => void;
  deleteOpportunity: (id: string) => void;

  // Discovery
  discoveredOpportunities: Opportunity[];
  setDiscoveredOpportunities: (opportunities: Opportunity[]) => void;
  clearDiscoveredOpportunities: () => void;

  // Actions
  actions: OpportunityAction[];
  addAction: (action: OpportunityAction) => void;
  getActionsForOpportunity: (opportunityId: string) => OpportunityAction[];

  // UI State
  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (value: boolean) => void;

  // Admin
  isAdmin: boolean;
  setIsAdmin: (value: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Profile
      profile: null,
      setProfile: (profile) => set({ profile }),
      updateProfile: (updates) => set((state) => ({
        profile: state.profile ? { ...state.profile, ...updates, updatedAt: new Date().toISOString() } : null
      })),
      clearProfile: () => set({ profile: null, hasCompletedOnboarding: false }),

      // Opportunities
      opportunities: sampleOpportunities,
      addOpportunity: (opportunity) => set((state) => ({
        opportunities: [...state.opportunities, opportunity]
      })),
      updateOpportunity: (id, updates) => set((state) => ({
        opportunities: state.opportunities.map(o =>
          o.id === id ? { ...o, ...updates } : o
        )
      })),
      deleteOpportunity: (id) => set((state) => ({
        opportunities: state.opportunities.filter(o => o.id !== id)
      })),

      // Discovery
      discoveredOpportunities: [],
      setDiscoveredOpportunities: (discoveredOpportunities) => set({ discoveredOpportunities }),
      clearDiscoveredOpportunities: () => set({ discoveredOpportunities: [] }),

      // Actions
      actions: [],
      addAction: (action) => set((state) => ({
        actions: [...state.actions, action]
      })),
      getActionsForOpportunity: (opportunityId) => {
        return get().actions.filter(a => a.opportunityId === opportunityId);
      },

      // UI State
      hasCompletedOnboarding: false,
      setHasCompletedOnboarding: (value) => set({ hasCompletedOnboarding: value }),

      // Admin
      isAdmin: false,
      setIsAdmin: (value) => set({ isAdmin: value }),
    }),
    {
      name: 'grant-ocean-storage',
    }
  )
);
