import { useState } from "react"
import type { Frame } from "../data/projects"
import { publicAsset } from "../utils/publicAsset"

type ArchiveImageProps = {
  frame: Frame
  className?: string
  priority?: boolean
}

export default function ArchiveImage({ frame, className = "", priority = false }: ArchiveImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <div role="img" aria-label={frame.caption} className={`grid place-items-center bg-accent p-5 text-center text-white ${className}`}>{frame.caption}</div>
  }

  return <img src={publicAsset(frame.src ?? `archive/${frame.id}.webp`)} alt={frame.caption} onError={() => setFailed(true)} loading={priority ? "eager" : "lazy"} decoding="async" className={className} />
}
