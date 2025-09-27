'use client';

import React, { useRef, useEffect } from 'react';
import { useChatStore } from '@/store/chatStore';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';

export default function ChatInterface() {
  const {
    messages,
    isLoading,
    addMessage,
    setLoading,
    setCurrentCareer
  } = useChatStore();

  const endRef = useRef<HTMLDivElement>(null);
  const scrollDown = () => endRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => { scrollDown(); }, [messages]);

  const handleSendMessage = (content: string) => {
    const now = new Date(); // single source of truth for timestamp
    addMessage({ content, role: 'user', /* metadata */ } as any);
    // Ensure user message carries a stable timestamp in the store implementation
    // or addMessage should internally assign Date once.

    setLoading(true);

    setTimeout(() => {
      setCurrentCareer('Career Guidance');
      const serverSnapshotTime = new Date(); // mock server time
      addMessage({
        content:
          "Here's a polished response. Ask for 'software engineer' or 'police officer' to see tailored content.",
        role: 'assistant',
        metadata: {
          career: 'Career Guidance',
          // Provide a preformatted string to be the same between SSR and client if this were server-rendered
          formattedTime: '—' // optional; can be set by real API
        }
      } as any);
      setLoading(false);
    }, 900);
  };

  return (
    <div className="chat-wrap container">
      <header className="chat-header card">
        <div>
          <h2 className="title">AI Career Coach</h2>
          <p className="subtle">Ask anything about careers, skills, or learning paths</p>
        </div>
        <div className={`status ${isLoading ? 'busy' : 'ready'}`} />
      </header>

      <section className="chat-board card">
        <div className="messages">
          {messages.map((m) => (
            <ChatMessage key={m.id} message={m} />
          ))}

          {isLoading && (
            <div className="thinking">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              <span className="thinking-text">Thinking…</span>
            </div>
          )}

          <div ref={endRef} />
        </div>
      </section>

      <footer className="chat-footer card">
        <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
      </footer>
    </div>
  );
}
