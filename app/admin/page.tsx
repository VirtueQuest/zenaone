"use client";

import { useEffect, useState } from "react";
import type { Booking, Therapist } from "@/types";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const t = sessionStorage.getItem("zena-token");
    if (t) setToken(t);
  }, []);

  useEffect(() => {
    if (token) void load();
  }, [token]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Login failed");
      return;
    }
    sessionStorage.setItem("zena-token", data.token);
    setToken(data.token);
  }

  async function load() {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };
    const [tr, br] = await Promise.all([
      fetch("/api/therapists?all=1"),
      fetch("/api/bookings", { headers }),
    ]);
    const td = await tr.json();
    setTherapists(td.data || []);
    if (br.ok) {
      const bd = await br.json();
      setBookings(bd.data || []);
    }
  }

  async function addTherapist() {
    if (!token) return;
    setMsg("");
    const res = await fetch("/api/therapists", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: "New Therapist",
        category: "massage",
        rating: 5,
        reviews: 0,
        role: { en: "Therapist", zh: "技师", vi: "Kỹ thuật viên" },
        location: { en: "HCMC", zh: "胡志明市", vi: "TP.HCM" },
        image: "/placeholder-user.jpg",
      }),
    });
    if (res.ok) {
      setMsg("Therapist added");
      await load();
    } else {
      const d = await res.json();
      setError(d.error || "Failed");
    }
  }

  async function updateBookingStatus(id: string, status: Booking["status"]) {
    if (!token) return;
    await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    await load();
  }

  if (!token) {
    return (
      <div className="admin-layout">
        <form className="form-card" onSubmit={login}>
          <h1 style={{ marginTop: 0 }}>Admin login</h1>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="zena2026"
          />
          {error && <p className="error">{error}</p>}
          <button className="btn" type="submit" style={{ width: "100%", marginTop: "0.75rem" }}>
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <h1>Admin · Zena</h1>
      <p style={{ color: "var(--zena-muted)" }}>API-backed CMS · therapists & bookings</p>
      {msg && <p className="ok">{msg}</p>}
      {error && <p className="error">{error}</p>}
      <div className="admin-toolbar">
        <button className="btn" type="button" onClick={addTherapist}>
          Add therapist
        </button>
        <button className="btn btn-outline" type="button" onClick={() => load()}>
          Refresh
        </button>
        <button
          className="btn btn-outline"
          type="button"
          onClick={() => {
            sessionStorage.removeItem("zena-token");
            setToken(null);
          }}
        >
          Log out
        </button>
      </div>

      <h2>Therapists ({therapists.length})</h2>
      <div className="grid" style={{ marginBottom: "2rem" }}>
        {therapists.map((t) => (
          <div className="card" key={t.id}>
            <div className="card-body">
              <span className="badge">{t.category}</span>
              <h3>{t.name}</h3>
              <div className="card-meta">
                ★ {t.rating} · {t.reviews} · {t.id}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2>Bookings ({bookings.length})</h2>
      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Service</th>
            <th>Status</th>
            <th>When</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>
                {b.customerName}
                <br />
                <span style={{ color: "var(--zena-muted)" }}>{b.customerPhone}</span>
              </td>
              <td>{b.service}</td>
              <td>{b.status}</td>
              <td>{new Date(b.scheduledAt).toLocaleString()}</td>
              <td>
                <select
                  value={b.status}
                  onChange={(e) => updateBookingStatus(b.id, e.target.value as Booking["status"])}
                >
                  <option value="pending">pending</option>
                  <option value="confirmed">confirmed</option>
                  <option value="completed">completed</option>
                  <option value="cancelled">cancelled</option>
                </select>
              </td>
            </tr>
          ))}
          {bookings.length === 0 && (
            <tr>
              <td colSpan={5} style={{ color: "var(--zena-muted)" }}>
                No bookings yet — submit one from the homepage form
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
