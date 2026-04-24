"use client";

import React from "react";

interface DiagonalDividerProps {
  bold?: boolean;
}

/**
 * THE SIGNATURE DIVIDER — Diagonal red stripe motif.
 * Appears 4-6× throughout the page between major sections.
 * bold=true for high-emphasis transitions, default is subtle.
 */
export default function SectionDivider({ bold = false }: DiagonalDividerProps) {
  return (
    <div
      className={bold ? "diagonal-stripe-bold" : "diagonal-stripe"}
      aria-hidden="true"
    />
  );
}
