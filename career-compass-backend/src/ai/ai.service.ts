import { Injectable } from '@nestjs/common';
import ollama from 'ollama';

@Injectable()
export class AiService {
  async chat(messages: { role: 'system' | 'user' | 'assistant'; content: string }[], stream = true) {
    const model = process.env.OLLAMA_MODEL ?? 'llama3.1';
    const host = process.env.OLLAMA_HOST ?? 'http://127.0.0.1:11434';
    // ollama lib auto-reads OLLAMA_HOST env; setting here for clarity
    (global as any).process.env.OLLAMA_HOST = host;

    if (stream) {
      const response = await ollama.chat({
        model,
        messages,
        stream: true,
      });
      return response; // AsyncGenerator
    } else {
      const response = await ollama.chat({
        model,
        messages,
      });
      return response.message.content;
    }
  }
}
