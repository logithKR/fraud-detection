import { create } from 'zustand';
import { ChatMessage, TraceStep } from '../types';

interface SessionState {
  activeSessionId: string;
  messages: ChatMessage[];
  streamingSteps: TraceStep[];
  isStreaming: boolean;
  streamingStatusText: string;
  isTracePanelOpen: boolean;
  setActiveSessionId: (id: string) => void;
  setMessages: (messages: ChatMessage[]) => void;
  addMessage: (msg: ChatMessage) => void;
  setStreamingSteps: (steps: TraceStep[]) => void;
  addStreamingStep: (step: TraceStep) => void;
  setIsStreaming: (val: boolean) => void;
  setStreamingStatusText: (text: string) => void;
  toggleTracePanel: () => void;
  setTracePanelOpen: (open: boolean) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  activeSessionId: 'sess_' + Math.random().toString(36).substring(2, 9),
  messages: [],
  streamingSteps: [],
  isStreaming: false,
  streamingStatusText: 'Agent Idle',
  isTracePanelOpen: false,
  setActiveSessionId: (activeSessionId) => set({ activeSessionId, messages: [], streamingSteps: [] }),
  setMessages: (messages) => set({ messages }),
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  setStreamingSteps: (streamingSteps) => set({ streamingSteps }),
  addStreamingStep: (step) => set((state) => {
    // Replace existing step with same step number or append
    const idx = state.streamingSteps.findIndex(s => s.step === step.step);
    if (idx >= 0) {
      const updated = [...state.streamingSteps];
      updated[idx] = step;
      return { streamingSteps: updated };
    }
    return { streamingSteps: [...state.streamingSteps, step] };
  }),
  setIsStreaming: (isStreaming) => set({ isStreaming }),
  setStreamingStatusText: (streamingStatusText) => set({ streamingStatusText }),
  toggleTracePanel: () => set((state) => ({ isTracePanelOpen: !state.isTracePanelOpen })),
  setTracePanelOpen: (isTracePanelOpen) => set({ isTracePanelOpen })
}));
