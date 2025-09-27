import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/Button';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSendMessage, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);

  const send = () => {
    const text = value.trim();
    if (!text || disabled) return;
    onSendMessage(text);
    setValue('');
    if (ref.current) {
      ref.current.style.height = 'auto';
    }
  };

  const autoGrow = () => {
    if (!ref.current) return;
    ref.current.style.height = 'auto';
    ref.current.style.height = Math.min(ref.current.scrollHeight, 160) + 'px';
  };

  return (
    <div className="chat-input">
      <div className="chat-input-field">
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => { setValue(e.target.value); autoGrow(); }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          className="textarea"
          rows={1}
          placeholder="Ask anything about careers, skills, or roadmaps…"
          disabled={disabled}
        />
        <div className="chat-input-tools">
          <button className="icon-btn" type="button" title="Emoji">😊</button>
          <button className="icon-btn" type="button" title="Attach">📎</button>
          <button className="icon-btn" type="button" title="Voice">🎤</button>
        </div>
      </div>
      <Button onClick={send} disabled={!value.trim() || disabled} className="send-btn">
        Send
      </Button>
    </div>
  );
}
