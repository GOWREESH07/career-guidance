'use client';

import './globals.css';
import React from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="app-body">
        <nav className="nav">
          <div className="container nav-inner">
            <div className="brand">
              <div className="brand-badge">
                <svg className="brand-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <span className="brand-name">CareerCompass</span>
            </div>
            <div className="nav-actions">
              <a href="/dashboard" className="nav-link">Dashboard</a>
              <a href="/chat" className="nav-link">AI Chat</a>
              <a href="/profile" className="nav-link">Profile</a>
            </div>
          </div>
        </nav>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
