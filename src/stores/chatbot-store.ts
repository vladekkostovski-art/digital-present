import { create } from "zustand";
import type { ChatMessage } from "@/types";

interface ChatbotState {
  open: boolean;
  messages: ChatMessage[];
  toggle: () => void;
  setOpen: (v: boolean) => void;
  push: (m: ChatMessage) => void;
  reset: () => void;
}

export const useChatbotStore = create<ChatbotState>((set) => ({
  open: false,
  messages: [],
  toggle: () => set((s) => ({ open: !s.open })),
  setOpen: (v) => set({ open: v }),
  push: (m) => set((s) => ({ messages: [...s.messages, m] })),
  reset: () => set({ messages: [] }),
}));
