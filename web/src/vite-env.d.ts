/// <reference types="vite/client" />

interface Window {
  // Pendo agent analytics, present only when the Pendo snippet is loaded.
  pendo?: {
    trackAgent?: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: object) => void;
  };
}
