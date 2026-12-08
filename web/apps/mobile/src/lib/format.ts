import { strings } from "../strings"

/** Turns a byte count into short readable units, like "3.2 MB". */
export function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`

  const units = ["KB", "MB", "GB", "TB"]
  let value = bytes / 1024
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit++
  }

  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`
}

/** Formats bytes per second using the same binary units as file sizes. */
export function formatSpeed(bytesPerSecond: number): string {
  return strings.speedPerSecond(formatSize(bytesPerSecond))
}

/** Formats rounded-up seconds remaining as a short time-left sentence. */
export function formatEta(seconds: number): string {
  const remaining = Math.max(0, Math.ceil(seconds))
  if (remaining < 60) return strings.secondsLeft(remaining)
  if (remaining < 3600) return strings.minutesLeft(Math.floor(remaining / 60))

  return strings.hoursMinutesLeft(
    Math.floor(remaining / 3600),
    Math.floor((remaining % 3600) / 60)
  )
}
