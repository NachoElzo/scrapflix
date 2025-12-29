"use client";
import React, { useState } from "react";
// @ts-ignore
import "../styles/login.css";

export default function Login({ show, onClose }: { show: boolean; onClose: () => void }) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  if (!show) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-title">Login</div>
        <form className="login-form" onSubmit={e => { e.preventDefault(); /* handle login */ }}>
          <label className="login-label">
            User:
            <input
              className="login-input"
              type="text"
              value={user}
              onChange={e => setUser(e.target.value)}
              required
            />
          </label>
          <label className="login-label">
            Password:
            <input
              className="login-input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </label>
          <div className="modal-actions">
            <button className="modal-btn modal-ok" type="submit">Login</button>
            <button className="modal-btn modal-cancel" type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
