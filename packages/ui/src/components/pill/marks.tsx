import type { ReactElement } from "react";

export type Status = "neutral" | "success" | "failure" | "waiting";

/** What assistive technology reads for each status, unless the builder words it. */
export const STATUS_LABELS: Record<Status, string> = {
  neutral: "No status",
  success: "Succeeded",
  failure: "Failed",
  waiting: "Waiting",
};

/** One shape per status, so no status is told by color alone: a dot, a tick, a cross, a clock. */
export const STATUS_SHAPES: Record<Status, ReactElement> = {
  neutral: <circle cx="8" cy="8" r="2.5" fill="currentColor" />,
  success: <path d="M3 8.5l3.2 3.2L13 4.8" />,
  failure: <path d="M4 4l8 8M12 4l-8 8" />,
  waiting: (
    <>
      <circle cx="8" cy="8" r="5.5" />
      <path d="M8 5v3.2l2 1.3" />
    </>
  ),
};
