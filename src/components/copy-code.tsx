"use client";

import { useState } from "react";

export function CopyCode() {
  const [message, setMessage] = useState("Copy code");

  return (
    <button
      type="button"
      className="min-h-11 text-sm font-bold text-foreground hover:text-ember"
      aria-live="polite"
      onBlur={() => setMessage("Copy code")}
      onClick={async (event) => {
        const code = event.currentTarget
          .closest("figure")
          ?.querySelector("code");
        if (!code?.textContent) return;
        try {
          await navigator.clipboard.writeText(code.textContent);
          setMessage("Copied");
        } catch {
          setMessage("Select and copy manually");
        }
      }}
    >
      {message}
    </button>
  );
}
