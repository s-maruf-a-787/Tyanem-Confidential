// src/store/filterStore.js
import { create } from 'zustand';

export const useFilterStore = create((set) => ({
    selectedMemberName: null,
    setSelectedMember: (name) => set({ selectedMemberName: name }),
    clearFilter: () => set({ selectedMemberName: null }),
}));