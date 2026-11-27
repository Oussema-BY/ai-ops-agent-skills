export type ToolStatus = 'success' | 'error';

export interface ToolCall {
  toolName: string;
  input?: unknown;
}

export interface ToolResultOutput {
  status: ToolStatus;
  raison?: string;
  actionCorrective?: string;
  [key: string]: unknown;
}

export interface ToolResult {
  toolName: string;
  output: ToolResultOutput;
}

export interface Step {
  stepNumber: number;
  toolCalls: ToolCall[];
  toolResults: ToolResult[];
}

export interface Usage {
  totalTokens: number;
}

export interface ChatResponse {
  text: string;
  steps: Step[];
  usage: Usage;
}

export type MessageRole = 'user' | 'assistant';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  isError?: boolean;
}
