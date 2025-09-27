'use client';

import React from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="container auth">
      <div className="auth-shell">
        <aside className="auth-side card">
          <div className="brand">
            <div className="brand-badge">
              <svg className="brand-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <span className="brand-name">CareerCompass</span>
          </div>

          <h2 className="auth-side-title">Join for free</h2>
          <p className="auth-side-text">
            Create an account to generate custom roadmaps, chat with the AI coach, and track progress with clean dashboards.
          </p>

          <ul className="auth-points">
            <li>Personalized career plans</li>
            <li>AI chat tailored to goals</li>
            <li>Milestones and reminders</li>
          </ul>
        </aside>

        <div className="auth-card card">
          <h1 className="title">Create Account</h1>
          <p className="subtle">Start your career journey today</p>

          <form className="form" style={{ marginTop: 16 }}>
            <label className="label">Full Name</label>
            <input className="input" type="text" placeholder="Alex Johnson" />

            <label className="label">Email</label>
            <input className="input" type="email" placeholder="name@example.com" />

            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••" />

            <div className="auth-actions">
              <button className="btn btn-primary btn-lg" type="submit">Create Account</button>
              <Link href="/auth/login" className="btn btn-outline btn-lg">Sign In</Link>
            </div>
          </form>

          <div className="auth-footer">
            <p className="subtle">
              By continuing, you agree to our <a className="link" href="#">Terms</a> and <a className="link" href="#">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
