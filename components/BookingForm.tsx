"use client";

import { useState } from "react";
import { createBooking } from "@/lib/api";
import type { Therapist } from "@/types";
import { useLang } from "./LanguageProvider";

export function BookingForm({ therapists, defaultTherapistId }: {
  therapists: Therapist[];
  defaultTherapistId?: string;
}) {
  const { t } = useLang();
  const [therapistId, setTherapistId] = useState(defaultTherapistId || therapists[0]?.id || "");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [service, setService] = useState("Body massage 60min");
  const [scheduledAt, setScheduledAt] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await createBooking({
        therapistId,
        customerName,
        customerPhone,
        service,
        scheduledAt: scheduledAt ? new Date(scheduledAt).toISOString() : new Date().toISOString(),
        address,
        notes: notes || undefined,
      });
      setStatus("ok");
      setCustomerName("");
      setCustomerPhone("");
      setNotes("");
    } catch (err) {
      setStatus("err");
      setError(err instanceof Error ? err.message : "Error");
    }
  }

  return (
    <form className="form-card" onSubmit={onSubmit} id="book">
      <h2 style={{ marginTop: 0 }}>{t("book.title")}</h2>
      <label>Therapist</label>
      <select value={therapistId} onChange={(e) => setTherapistId(e.target.value)} required>
        {therapists.map((th) => (
          <option key={th.id} value={th.id}>
            {th.name} · {th.category}
          </option>
        ))}
      </select>
      <label>Name</label>
      <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
      <label>Phone</label>
      <input value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} required />
      <label>Service</label>
      <input value={service} onChange={(e) => setService(e.target.value)} required />
      <label>Date & time</label>
      <input type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} required />
      <label>Address</label>
      <input value={address} onChange={(e) => setAddress(e.target.value)} required />
      <label>Notes</label>
      <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
      {status === "ok" && <p className="ok">{t("book.success")}</p>}
      {status === "err" && <p className="error">{error}</p>}
      <button className="btn" type="submit" disabled={status === "loading"} style={{ marginTop: "0.75rem", width: "100%" }}>
        {status === "loading" ? "..." : t("book.submit")}
      </button>
    </form>
  );
}
