export const DOMAINS = ['All', 'Inbound', 'Inventory', 'Outbound', 'Quality', 'Safety'] as const;
export type Domain = (typeof DOMAINS)[number];

export interface ChatRequest { question: string; sessionId?: string; domain?: Domain }
export interface Citation { sopId: string; title: string; sourceUri: string; excerpt: string }
export interface ChatResponse {
  answer: string; sessionId: string; citations: Citation[]; requestId: string;
  latencyMs: number; abstained: boolean;
}
