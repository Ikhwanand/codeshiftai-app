/**
 * API Service for CodeShift AI
 */

import axios from "axios";

// API Base URL - adjust for production
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Types
export interface CodeConversionRequest {
  source_code: string;
  source_language: string;
  target_language: string;
  preserve_comments?: boolean;
}

export interface CodeConversionResponse {
  converted_code: string;
  source_language: string;
  target_language: string;
  success: boolean;
  error?: string;
}

export interface HealthResponse {
  status: string;
  version: string;
  model: string;
}

/**
 * Convert code from one language to another
 */
export async function convertCode(
  request: CodeConversionRequest,
): Promise<CodeConversionResponse> {
  const response = await api.post<CodeConversionResponse>(
    "/api/convert",
    request,
  );
  return response.data;
}

/**
 * Convert code with streaming response
 * Returns an EventSource for Server-Sent Events
 */
export function convertCodeStream(
  request: CodeConversionRequest,
  onChunk: (content: string) => void,
  onComplete: () => void,
  onError: (error: string) => void,
): () => void {
  // Create AbortController for cleanup
  const controller = new AbortController();

  // Use fetch for SSE with POST
  fetch(`${API_BASE_URL}/api/convert/stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
    signal: controller.signal,
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("No response body");
      }

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) {
          onComplete();
          break;
        }

        buffer += decoder.decode(value, { stream: true });

        // Process SSE events
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));

              if (data.content) {
                onChunk(data.content);
              }

              if (data.done) {
                onComplete();
                return;
              }

              if (data.error) {
                onError(data.error);
                return;
              }
            } catch (e) {
              console.error("Failed to parse SSE data:", e);
            }
          }
        }
      }
    })
    .catch((error) => {
      if (error.name !== "AbortError") {
        onError(error.message);
      }
    });

  // Return cleanup function
  return () => controller.abort();
}

/**
 * Check API health status
 */
export async function checkHealth(): Promise<HealthResponse> {
  const response = await api.get<HealthResponse>("/health");
  return response.data;
}

export default api;
