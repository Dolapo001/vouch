import { reportError } from "@/lib/report-error";

// Errors outside React's boundaries (event handlers, timers, promises).
window.addEventListener("error", (e) => reportError(e.error ?? e.message, "window"));
window.addEventListener("unhandledrejection", (e) => reportError(e.reason, "promise"));
