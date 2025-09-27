'use client';

import React from 'react';

export default function LoginPage() {
  return (
    <div className="container auth">
      <div className="card auth-card">
        <h1 className="title">Sign In</h1>
        <form className="form">
          <label className="label">Email</label>
          <input className="input" type="email" placeholder="name@example.com" />
          <label className="label">Password</label>
          <input className="input" type="password" placeholder="••••••••" />
          <button className="btn btn-primary btn-lg" type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
}
