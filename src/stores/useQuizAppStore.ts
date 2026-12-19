import { create } from "zustand";

interface QuizAppStore {
  isStartingPage: boolean;
}

export const useQuizAppStore = create<QuizAppStore>((set) => {
  return {
    isStartingPage: true,
    setStartingPage: () => set,
  };
});
