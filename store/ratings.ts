import { defineStore } from 'pinia';
import { fetchAverageRatings } from '~/queries/rate';

interface Rating {
  classKey: string;
  average_rating: number;
}

interface RatingsState {
  averageRatings: Rating[];
}

export const useRatingsStore = defineStore('ratings', {
  state: (): RatingsState => ({
    averageRatings: [],
  }),
  actions: {
    async loadAverageRatings() {
      if (this.averageRatings.length === 0) { // Only fetch if not already loaded
        try {
          const response = await fetchAverageRatings();
          this.averageRatings = response.data;
        } catch (error) {
          console.error("Failed to load average ratings:", error);
        }
      }
    },
  },
  getters: {
    getRatingByClassId: (state) => (classId: string) => {
      return state.averageRatings.find(rating => rating.classKey === classId)?.average_rating || null;
    },
  },
});