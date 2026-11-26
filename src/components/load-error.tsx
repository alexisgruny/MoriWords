"use client";

// Erreur de chargement visible (jamais ignorée en silence), avec un bouton
// pour relancer quand c'est possible.
export function LoadError({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="error-banner mb-4 flex flex-wrap items-center justify-between gap-3" role="alert">
      <span>{message}</span>
      {onRetry ? (
        <button type="button" onClick={onRetry} className="secondary-button">
          Réessayer
        </button>
      ) : null}
    </div>
  );
}
