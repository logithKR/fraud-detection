import { TraceStep } from '../types';

export async function streamAgentRun(
  sessionId: string,
  prompt: string,
  onStep: (step: TraceStep) => void,
  onFinal: (data: any) => void,
  onError: (err: any) => void
) {
  try {
    const response = await fetch('/api/agent/run', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ session_id: sessionId, prompt }),
    });

    if (!response.ok) {
      throw new Error(`Agent run failed: ${response.statusText}`);
    }

    const reader = response.body?.getReader();
    if (!reader) throw new Error('ReadableStream not supported');

    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n\n');
      buffer = lines.pop() || '';

      for (const block of lines) {
        const eventMatch = block.match(/event:\s*(\w+)/);
        const dataMatch = block.match(/data:\s*(.+)/);

        if (dataMatch) {
          const eventType = eventMatch ? eventMatch[1] : 'step';
          try {
            const dataJson = JSON.parse(dataMatch[1]);
            if (eventType === 'final') {
              onFinal(dataJson);
            } else {
              onStep(dataJson);
            }
          } catch (e) {
            console.warn('Failed to parse SSE JSON payload', e);
          }
        }
      }
    }
  } catch (error) {
    onError(error);
  }
}
