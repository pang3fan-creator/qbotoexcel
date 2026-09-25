/**
 * Loads something at most once, and lets a failure be retried.
 *
 * The header fetches its menu module on the first sign of intent, and every further
 * pointerenter, focus or touchstart calls `start` again. The in-flight promise is what
 * keeps those from firing a second request; clearing it on rejection is what keeps one
 * failed fetch from leaving the control inert for the rest of the session.
 */
export function createOnceLoader<T>(load: () => Promise<T>) {
  let inFlight: Promise<T> | null = null
  return {
    /**
     * Starts the load, or returns `null` when one is already in flight or has already
     * succeeded — in which case the caller already has or will get the result.
     */
    start(): Promise<T> | null {
      if (inFlight) return null
      const attempt = load()
      inFlight = attempt
      attempt.catch(() => {
        // Only clear the slot if this attempt is still the current one, so a slow failure
        // cannot wipe out the promise a later retry put there.
        if (inFlight === attempt) inFlight = null
      })
      return attempt
    },
  }
}
