export interface RuntimeConfig { apiUrl: string; region: string; userPoolId: string; userPoolClientId: string }
export interface Citation { sopId: string; title: string; sourceUri: string; excerpt: string }
export interface ChatResult { answer: string; sessionId: string; citations: Citation[]; requestId: string; latencyMs: number; abstained: boolean }
export interface Message { role: 'user' | 'assistant'; text: string; result?: ChatResult }
