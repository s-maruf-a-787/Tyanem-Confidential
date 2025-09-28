// src/store/completeTaskStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCompleteTaskStore = create(
    persist(
        (set) => ({
            completedTaskIds: [],
            toggleTaskCompletion: (taskId) =>
                set((state) => {
                    const isCompleted = state.completedTaskIds.includes(taskId);
                    if (isCompleted) {
                        // If already completed, remove it
                        return { completedTaskIds: state.completedTaskIds.filter(id => id !== taskId) };
                    } else {
                        // If not completed, add it
                        return { completedTaskIds: [...state.completedTaskIds, taskId] };
                    }
                }),
        }),
        {
            name: 'completed-tasks-storage', // name of the item in localStorage
        }
    )
);