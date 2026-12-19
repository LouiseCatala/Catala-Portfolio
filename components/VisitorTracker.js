"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

const notificationKey = "portfolio-visitor-notification"
const sessionKey = "portfolio-visitor-session"
const pendingExpiry = 15000

function createSessionId() {
  if (crypto.randomUUID) return crypto.randomUUID()
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return [...bytes].map(value => value.toString(16).padStart(2, "0")).join("")
}

export default function VisitorTracker() {
  const pathname = usePathname()
  const requestInFlight = useRef(false)

  useEffect(() => {
    if (!pathname || requestInFlight.current) return

    let sessionId
    let existing
    try {
      existing = JSON.parse(sessionStorage.getItem(notificationKey) || "null")
      if (existing?.status === "sent") return
      if (existing?.status === "pending" && Date.now() - existing.startedAt < pendingExpiry) return

      sessionId = sessionStorage.getItem(sessionKey)
      if (!sessionId) {
        sessionId = createSessionId()
        sessionStorage.setItem(sessionKey, sessionId)
      }
      sessionStorage.setItem(notificationKey, JSON.stringify({ status: "pending", startedAt: Date.now() }))
    } catch {
      return
    }

    requestInFlight.current = true
    fetch("/api/visitor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, page: pathname, source: document.referrer.slice(0, 1000) }),
      keepalive: true,
    })
      .then(response => {
        if (!response.ok) throw new Error("Notification request failed")
        sessionStorage.setItem(notificationKey, JSON.stringify({ status: "sent" }))
      })
      .catch(() => {
        try { sessionStorage.removeItem(notificationKey) } catch {}
      })
      .finally(() => { requestInFlight.current = false })
  }, [pathname])

  return null
}
