'use client';

import React from 'react';

export default function ProfilePage() {
  return (
    <div className="container" style={{ marginTop: 24 }}>
      <div className="card">
        <h1 className="title">Profile</h1>
        <p className="subtle">Manage your account and career preferences</p>
        <form className="form" style={{ marginTop: 16 }}>
          <label className="label">Name</label>
          <input className="input" type="text" placeholder="Full name" />
          <label className="label">Location</label>
          <input className="input" type="text" placeholder="City, Country" />
          <button className="btn btn-primary" type="submit">Save Changes</button>
        </form>
      </div>
    </div>
  );
}
