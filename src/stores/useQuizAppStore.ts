import { create } from "zustand";

interface QuizAppStore {
  isStartingPage: boolean;
  isLoading: boolean;
  startQuiz: (delayMs?: number) => void;
  resetQuiz: () => void;
}

let startTimerId: ReturnType<typeof setTimeout> | null = null;

export const useQuizAppStore = create<QuizAppStore>((set) => {
  return {
    isStartingPage: true,
    isLoading: false,
    startQuiz: (delayMs = 3000) => {
      if (startTimerId) {
        clearTimeout(startTimerId);
      }
      set({ isStartingPage: false, isLoading: true });

      startTimerId = setTimeout(() => {
        set({ isLoading: false });
        startTimerId = null;
      }, delayMs);
    },
    resetQuiz: () => {
      if (startTimerId) {
        clearTimeout(startTimerId);
        startTimerId = null;
      }
      set({ isStartingPage: true, isLoading: false });
    },
  };
});
