"use client"

import Image from "next/image"
import { useState } from "react"

type ProfileAvatarProps = {
  name: string
  /** Drop a replacement at public/profile.jpg to override the placeholder. */
  src?: string
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

export function ProfileAvatar({ name, src = "/profile.webp" }: ProfileAvatarProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="avatar">
      <span className="avatar-fallback" aria-hidden="true">
        {initialsOf(name)}
      </span>
      {!failed && (
        <Image
          src={src}
          alt={`Portrait of ${name}`}
          width={160}
          height={160}
          priority
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
