"use client";

import { useEffect, useState } from "react";
import { masterclass, formatSession } from "@/data/masterclass";

const START = new Date(masterclass.start).getTime();

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    [Math.floor(s / 86400), "Days"],
    [Math.floor((s % 86400) / 3600), "Hours"],
    [Math.floor((s % 3600) / 60), "Min"],
    [s % 60, "Sec"],
  ] as const;
}

/** The visitor's own time for the session, or null on the server / same zone as the host. */
export function useLocalSessionTime(): string | null {
  const [local, setLocal] = useState<string | null>(null);
  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const host = formatSession(new Date(START), masterclass.timeZone);
    const mine = formatSession(new Date(START), zone, true);
    // Only show it when it differs from the host's wall-clock time.
    setLocal(formatSession(new Date(START), zone) === host ? null : mine);
  }, []);
  return local;
}

export default function SessionClock({ center = false }: { center?: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  const local = useLocalSessionTime();

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const started = now !== null && now >= START;

  return (
    <div className={`rounded-sm border border-[var(--gold)]/40 bg-black/35 p-4 backdrop-blur-sm sm:p-5 ${center ? "text-center" : ""}`}>
      <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--gold)]">
        Live on {masterclass.platform} · {masterclass.durationMinutes} minutes
      </p>
      <p className="mt-2 font-heading text-base font-semibold uppercase tracking-wide text-[var(--text-primary)] sm:text-xl">
        {formatSession(new Date(START), masterclass.timeZone)} · {masterclass.timeZoneLabel}
      </p>
      {local && (
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Your time: <span className="text-[var(--text-primary)]">{local}</span>
        </p>
      )}
      {started ? (
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          This session has started. Register and we&apos;ll tell you about the next one.
        </p>
      ) : (
        <div className={`mt-4 grid max-w-xs grid-cols-4 gap-2 ${center ? "mx-auto" : ""}`} role="timer" aria-label="Time left before the masterclass starts">
          {parts(now === null ? START - START : START - now).map(([v, label]) => (
            <div key={label} className="rounded-sm border border-white/10 bg-white/5 px-1 py-2 text-center">
              <span className="block font-heading text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                {now === null ? "--" : String(v).padStart(2, "0")}
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">{label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
