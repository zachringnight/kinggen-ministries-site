import type { ReactNode } from "react";

/** Short fade between routes; disabled by the global reduced-motion rule. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="route-fade">{children}</div>;
}
