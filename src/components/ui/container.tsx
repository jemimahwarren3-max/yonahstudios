import { type ReactNode } from "react";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto max-w-[1440px] px-[clamp(1.25rem,4vw,3.5rem)] ${className ?? ""}`}>
      {children}
    </div>
  );
}
