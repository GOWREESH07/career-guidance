'use client';

import React from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="container" style={{ paddingTop: 16, paddingBottom: 24 }}>
      {/* Header */}
      <section className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <h1 className="title">Dashboard</h1>
            <p className="subtle">Overview of goals, progress, and quick actions</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link href="/chat" className="btn btn-primary btn-md">Open AI Chat</Link>
            <Link href="/profile" className="btn btn-outline btn-md">Edit Profile</Link>
          </div>
        </div>
      </section>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        {/* Left column */}
        <div style={{ display: 'grid', gap: 16 }}>
          {/* Quick stats */}
          <section className="card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 12 }}>
              <div className="stat">
                <div className="subtle">Active Goals</div>
                <div className="title" style={{ fontSize: 20, marginTop: 6 }}>2</div>
              </div>
              <div className="stat">
                <div className="subtle">Completed</div>
                <div className="title" style={{ fontSize: 20, marginTop: 6 }}>5</div>
              </div>
              <div className="stat">
                <div className="subtle">Profile Complete</div>
                <div className="title" style={{ fontSize: 20, marginTop: 6 }}>75%</div>
              </div>
            </div>
          </section>

          {/* Goals list */}
          <section className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 className="title" style={{ fontSize: 18 }}>Your Career Goals</h3>
              <Link href="/chat" className="btn btn-primary btn-sm">Create New</Link>
            </div>

            <div style={{ marginTop: 12, display: 'grid', gap: 12 }}>
              <div className="goal">
                <div className="goal-header">
                  <div className="goal-title">Become a Software Engineer</div>
                  <span className="tag tag-blue">active</span>
                </div>
                <p className="subtle" style={{ marginTop: 6 }}>
                  Build strong foundations in data structures, algorithms, and system design.
                </p>
                <div className="progress"><div className="progress-fill" style={{ width: '45%' }} /></div>
                <div className="goal-meta">
                  <span className="subtle">Progress: 45%</span>
                  <Link href="/chat" className="btn btn-outline btn-sm">Open Plan</Link>
                </div>
              </div>

              <div className="goal">
                <div className="goal-header">
                  <div className="goal-title">Cloud Certification (AZ-900)</div>
                  <span className="tag" style={{ background: '#dcfce7', color: '#166534' }}>paused</span>
                </div>
                <p className="subtle" style={{ marginTop: 6 }}>
                  Complete AZ‑900 fundamentals and practice with mock exams.
                </p>
                <div className="progress"><div className="progress-fill" style={{ width: '70%', background: '#10b981' }} /></div>
                <div className="goal-meta">
                  <span className="subtle">Progress: 70%</span>
                  <button className="btn btn-outline btn-sm">Resume</button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right column */}
        <aside className="card">
          <h3 className="title" style={{ fontSize: 18 }}>Quick Actions</h3>
          <div style={{ display: 'grid', gap: 10, marginTop: 10 }}>
            <Link href="/chat" className="btn btn-primary btn-md">Ask AI for a roadmap</Link>
            <Link href="/profile" className="btn btn-outline btn-md">Update profile</Link>
            <a className="btn btn-outline btn-md" href="#">Export progress</a>
          </div>

          <h4 className="title" style={{ fontSize: 16, marginTop: 16 }}>Recommended</h4>
          <ul className="recos">
            <li><a className="link" href="#">Algorithms crash course</a></li>
            <li><a className="link" href="#">Top 10 interview questions</a></li>
            <li><a className="link" href="#">Git and GitHub essentials</a></li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
