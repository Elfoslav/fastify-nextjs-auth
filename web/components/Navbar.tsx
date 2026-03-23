'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type User = { email: string };

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch('/api/me', { credentials: 'include' });
        if (!response.ok) {
          setUser(null);
          setLoading(false);
          return;
        }
        const payload = await response.json();
        setUser({ email: payload.user.email });
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="nav-left">
          <Link href="/" className="brand">Fastify Auth</Link>
          <nav className="nav">
            <Link href="/register">Register</Link>
            <Link href="/login">Login</Link>
            <Link href="/logout">Logout</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/settings">Settings</Link>
            <Link href="/secret">Secret</Link>
            <Link href="/client">Client Fetch</Link>
            <Link href="/client-projects">Client Projects</Link>
            <Link href="/client-redirect">Client Redirect</Link>
            <Link href="/client-public">Client Public</Link>
          </nav>
        </div>
        <div className="nav-right">
          {loading ? (
            <span className="nav-status">Checking session...</span>
          ) : user ? (
            <div className="user-info">
              <span>{user.email}</span>
              <Link className="logout" href="/logout">Logout</Link>
            </div>
          ) : (
            <span className="nav-status">Not signed in</span>
          )}
        </div>
      </div>
    </header>
  );
}
