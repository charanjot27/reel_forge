import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // Category selection
  selectedCategory: null,
  selectedSubcategory: null,
  intentText: '',

  setCategory: (category) => set({ selectedCategory: category, selectedSubcategory: null }),
  setSubcategory: (subcategory) => set({ selectedSubcategory: subcategory }),
  setIntentText: (text) => set({ intentText: text }),

  // Reel results
  reelResults: [],
  isSearching: false,
  setReelResults: (results) => set({ reelResults: results }),
  setIsSearching: (val) => set({ isSearching: val }),

  // Saved reels
  savedReels: [],
  saveReel: (reel) =>
    set((state) => ({
      savedReels: state.savedReels.some((r) => r.id === reel.id)
        ? state.savedReels
        : [...state.savedReels, reel],
    })),
  unsaveReel: (reelId) =>
    set((state) => ({
      savedReels: state.savedReels.filter((r) => r.id !== reelId),
    })),

  // Scripts
  generatedScripts: [],
  setGeneratedScripts: (scripts) => set({ generatedScripts: scripts }),

  // Reset flow
  resetFlow: () =>
    set({
      selectedCategory: null,
      selectedSubcategory: null,
      intentText: '',
      reelResults: [],
      generatedScripts: [],
    }),
}));
