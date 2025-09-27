'use client';

import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Message } from '@/store/chatStore';

interface Props { message: Message; }

/**
 * Avoid hydration mismatches by:
 * - Using a client-only formatted time (computed after mount).
 * - Falling back to a preformatted string if provided in metadata.
 */
export default function ChatMessage({ message }: Props) {
  const isUser = message.role === 'user';

  // Prefer a server-stable time string if provided
  const preformatted = (message as any)?.metadata?.formattedTime as string | undefined;

  const [clientTime, setClientTime] = useState<string>(() => {
    // During SSR, return an empty string to avoid embedding a moving target
    return '';
  });

  useEffect(() => {
    try {
      const ts = message.timestamp instanceof Date
        ? message.timestamp
        : new Date(message.timestamp as any);
      setClientTime(format(ts, 'h:mm a'));
    } catch {
      setClientTime('');
    }
    // Only run on mount or when the message ID/timestamp changes
  }, [message.id, message.timestamp]);

  const timeToShow = preformatted ?? clientTime;

  return (
    <div className={`chat-row ${isUser ? 'end' : 'start'}`}>
      <div className={`avatar ${isUser ? 'avatar-user' : 'avatar-assistant'}`}>
        {isUser ? 'U' : 'A'}
      </div>

      <div className={`bubble ${isUser ? 'bubble-user' : 'bubble-assistant'}`}>
        <div className="bubble-content">
          {message.content}
        </div>

        <div className="bubble-meta">
          <span className="time">
            {/* Render nothing on the server to avoid SSR/client diff */}
            {timeToShow || ''}
          </span>
          {!isUser && message.metadata?.career && (
            <span className="tag tag-blue">{message.metadata.career}</span>
          )}
        </div>
      </div>
    </div>
  );
}
