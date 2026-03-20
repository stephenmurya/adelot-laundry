"use client";

import { useEffect, useState } from "react";

type OpenStatus = {
  label: string;
  detail: string;
  accentClass: string;
};

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function getOpenStatus(now: Date): OpenStatus {
  const parts = timeFormatter.formatToParts(now);
  const weekday = parts.find((part) => part.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
  const minute = Number(
    parts.find((part) => part.type === "minute")?.value ?? "0",
  );
  const currentMinutes = hour * 60 + minute;

  const schedule: Record<string, { open: number; close: number } | null> = {
    Mon: { open: 8 * 60, close: 17 * 60 + 30 },
    Tue: { open: 8 * 60, close: 17 * 60 + 30 },
    Wed: { open: 8 * 60, close: 17 * 60 + 30 },
    Thu: { open: 8 * 60, close: 17 * 60 + 30 },
    Fri: { open: 8 * 60, close: 17 * 60 + 30 },
    Sat: { open: 7 * 60 + 30, close: 17 * 60 + 30 },
    Sun: null,
  };

  const today = schedule[weekday] ?? null;

  if (today && currentMinutes >= today.open && currentMinutes < today.close) {
    return {
      label: "We are Open",
      detail: "Open now in Lagos",
      accentClass:
        "border-emerald-200 bg-emerald-50 text-emerald-700 ring-emerald-100",
    };
  }

  return {
    label: "Closed for now",
    detail: weekday === "Sun" ? "Opens Monday, 8:00 AM" : "Check today's pickup plan",
    accentClass: "border-slate-200 bg-white text-slate-700 ring-slate-100",
  };
}

export function OpenStatusBadge() {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const updateStatus = () => {
      setStatus(getOpenStatus(new Date()));
    };

    updateStatus();
    const interval = window.setInterval(updateStatus, 60_000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-medium shadow-sm ring-4 ${
        status?.accentClass ??
        "border-slate-200 bg-white text-slate-600 ring-slate-100"
      }`}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-current" />
      <span>
        <span className="block">{status?.label ?? "Checking hours..."}</span>
        <span className="block text-xs font-normal text-current/80">
          {status?.detail ?? "Agege, Lagos"}
        </span>
      </span>
    </div>
  );
}
