'use client';

import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="hero-wrap">
      <section className="container hero">
        <div className="hero-badge">
          <svg className="hero-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>

        <h1 className="hero-title">
          Your AI <span className="text-gradient">Career Coach</span>
        </h1>

        <p className="hero-subtitle">
          Get personalized career guidance, create actionable roadmaps, and accelerate your professional
          growth with AI-powered insights.
        </p>

        <div className="hero-cta">
          <Link href="/auth/register" className="btn btn-primary">Get Started Free</Link>
          <Link href="/auth/login" className="btn btn-outline">Sign In</Link>
        </div>
      </section>

      <section className="container features">
        <div className="feature">
          <div className="feature-emoji">💬</div>
          <h3 className="feature-title">AI-Powered Guidance</h3>
          <p className="feature-text">
            Chat with our AI career counselor for personalized advice and insights.
          </p>
        </div>

        <div className="feature">
          <div className="feature-emoji">🗺️</div>
          <h3 className="feature-title">Custom Roadmaps</h3>
          <p className="feature-text">
            Get step-by-step career plans tailored to your goals and timeline.
          </p>
        </div>

        <div className="feature">
          <div className="feature-emoji">📈</div>
          <h3 className="feature-title">Track Progress</h3>
          <p className="feature-text">
            Monitor your journey with milestone tracking and progress analytics.
          </p>
        </div>
      </section>
    </div>
  );
}
