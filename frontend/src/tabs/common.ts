import type { Series } from "../chart";

/** Axis range: last `hours`, but start at the first point when history is shorter. */
export function chartRange(series: Series[], hours: number): [number, number] {
  const end = Date.now();
  const rangeStart = end - hours * 3600 * 1000;
  const first = Math.min(...series.map((s) => s.points[0]?.[0] ?? Infinity));
  return [isFinite(first) ? Math.max(rangeStart, first) : rangeStart, end];
}

/** Submit handler wrapper: prevent navigation, run, reset the form on success. */
export function onSubmit(fn: (form: HTMLFormElement) => Promise<boolean>) {
  return async (ev: Event) => {
    ev.preventDefault();
    const form = ev.target as HTMLFormElement;
    const button = form.querySelector("button[type=submit]") as HTMLButtonElement | null;
    if (button) button.disabled = true;
    try {
      if (await fn(form)) form.reset();
    } finally {
      if (button) button.disabled = false;
    }
  };
}
