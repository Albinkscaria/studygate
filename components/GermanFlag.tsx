"use client";
import React from "react";

export function GermanFlag({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 6"
      className={`flag-svg ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="9" height="2" y="0" fill="#000000" />
      <rect width="9" height="2" y="2" fill="#DD0000" />
      <rect width="9" height="2" y="4" fill="#FFCC00" />
    </svg>
  );
}
