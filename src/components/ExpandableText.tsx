"use client";

import { useState } from "react";

export default function ExpandableText({
  text,
  maxLength = 90,
}: {
  text: string;
  maxLength?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const canExpand = text.length > maxLength;
  const visibleText =
    expanded || !canExpand ? text : `${text.slice(0, maxLength).trim()}...`;

  return (
    <div>
      <p className="text-base leading-relaxed text-base-content/80">
        {visibleText}
      </p>
      {canExpand && (
        <button
          className="link link-primary mt-2 text-sm font-semibold"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "See less" : "See more"}
        </button>
      )}
    </div>
  );
}
