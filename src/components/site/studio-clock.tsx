"use client";

import { useEffect, useState } from "react";

export function StudioClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Harare",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={className ?? "font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground"}>
      ZW · ZA · {time ? `${time} CAT` : "CAT"}
    </span>
  );
}
