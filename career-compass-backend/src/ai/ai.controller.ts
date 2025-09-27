import { Body, Controller, HttpCode, Post, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AiService } from './ai.service';

type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private ai: AiService) {}

  @Post('chat')
  @HttpCode(200)
  async chat(@Body() body: { messages: ChatMessage[] }, @Res({ passthrough: false }) res: Response) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    (res as any).flushHeaders?.();

    try {
      const stream = await this.ai.chat(body?.messages ?? [], true);
      for await (const part of stream as any) {
        const text = part?.message?.content ?? '';
        res.write(`data: ${JSON.stringify({ token: text })}\n\n`);
      }
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    } catch (e: any) {
      res.write(`event: error\ndata: ${JSON.stringify({ message: e?.message ?? 'stream error' })}\n\n`);
    } finally {
      res.end();
    }
  }
}
