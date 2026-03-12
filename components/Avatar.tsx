"use client";

import React, { useState } from "react";

interface AvatarProps {
  name: string;
  photoUrl: string | null;
  size?: number;
}

export default function Avatar({ name, photoUrl, size = 36 }: AvatarProps) {
  const [imgError, setImgError] = useState(false);

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const colors = [
    "bg-blue-400", "bg-purple-400", "bg-green-400",
    "bg-yellow-400", "bg-pink-400", "bg-indigo-400",
  ];
  const colorIndex = name.charCodeAt(0) % colors.length;
  const bgColor = colors[colorIndex];

  if (photoUrl && !imgError) {
    return (
      <img
        src={photoUrl}
        alt={name}
        width={size}
        height={size}
        className="rounded-full object-cover"
        style={{ width: size, height: size, minWidth: size }}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div
      className={`${bgColor} rounded-full flex items-center justify-center text-white font-semibold`}
      style={{ width: size, height: size, minWidth: size, fontSize: size * 0.35 }}
    >
      {initials}
    </div>
  );
}
