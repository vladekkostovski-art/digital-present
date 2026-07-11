export interface PortfolioProject {
  key: string;
  industry: string;
  hue: [string, string];
}

export interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
}

export interface ChatAction {
  key: string;
  label: string;
}

export type ContactStep = 0 | 1 | 2;

export interface ContactPayload {
  projectType: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message?: string;
  preferredTime?: string;
  locale: string;
}
