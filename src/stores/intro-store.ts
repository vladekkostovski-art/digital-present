import { create } from "zustand";

interface IntroState {
  /** Intro finished (or skipped) — hero may reveal, nav logo may appear. */
  done: boolean;
  /** Intro is actively playing. */
  playing: boolean;
  setPlaying: (v: boolean) => void;
  finish: () => void;
}

export const useIntroStore = create<IntroState>((set) => ({
  done: false,
  playing: false,
  setPlaying: (v) => set({ playing: v }),
  finish: () => set({ done: true, playing: false }),
}));
