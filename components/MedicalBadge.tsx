"use client";

import React from "react";

const ISSUE_COLORS: Record<string, { bg: string; text: string }> = {
  fever:             { bg: "bg-yellow-100",  text: "text-yellow-700" },
  headache:          { bg: "bg-orange-100",  text: "text-orange-700" },
  "sore throat":     { bg: "bg-lime-100",    text: "text-lime-700"   },
  "sprained ankle":  { bg: "bg-teal-100",    text: "text-teal-700"   },
  rash:              { bg: "bg-pink-100",    text: "text-pink-600"   },
  "ear infection":   { bg: "bg-cyan-100",    text: "text-cyan-700"   },
  sinusitis:         { bg: "bg-purple-100",  text: "text-purple-700" },
  "allergic reaction": { bg: "bg-red-100",   text: "text-red-600"    },
};

const DEFAULT_COLOR = { bg: "bg-gray-100", text: "text-gray-600" };

interface MedicalBadgeProps {
  issue: string;
}

export default function MedicalBadge({ issue }: MedicalBadgeProps) {
  const key = issue.toLowerCase();
  const colors = ISSUE_COLORS[key] || DEFAULT_COLOR;
  const label = issue.charAt(0).toUpperCase() + issue.slice(1);

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize ${colors.bg} ${colors.text}`}
    >
      {label}
    </span>
  );
}
