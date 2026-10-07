"use client";

import { useEffect } from "react";

import { reportClientError } from "@/lib/errors/report-error";

// Écoute les erreurs non rattrapées du navigateur (scripts, promesses) et les
// signale à /admin. Ne rend rien.
export function ErrorReporter() {
  useEffect(() => {
    const onError = (event: ErrorEvent) => reportClientError(event.error ?? event.message, "global");
    const onRejection = (event: PromiseRejectionEvent) => reportClientError(event.reason, "global");
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
  return null;
}
