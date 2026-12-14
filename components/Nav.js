"use client"
import { useEffect, useRef, useState } from "react"
import { nav } from "@/data/content"
import { prepareTypingSound, playTypingSound } from "@/lib/typingSound"

function NavIcon({ label }) {
  const value = label.toLowerCase()
  let shape

  if (value.includes("terminal")) {
    shape = <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3m6 0h4" /></>
  } else if (value.includes("work") || value.includes("web")) {
    shape = <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></>
  } else if (value.includes("skill")) {
    shape = <><path d="m12 3 1.6 5.1L19 10l-5.4 1.8L12 17l-1.7-5.2L5 10l5.3-1.9L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></>
  } else if (value.includes("about")) {
    shape = <><circle cx="12" cy="8" r="3.5" /><path d="M5 21v-1.5a7 7 0 0 1 14 0V21H5Z" /></>
  } else if (value.includes("experience")) {
    shape = <><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M8 3v4m8-4v4M4 10h16M8 14h3m-3 3h7" /></>
  } else if (value.includes("cert")) {
    shape = <><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1 7 4.5-2.5 4.5 2.5-1-7" /><path d="m10 9 1.3 1.3L14.5 7" /></>
  } else if (value.includes("education")) {
    shape = <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" /></>
  } else if (value.includes("cad")) {
    shape = <><path d="M4 5.5 12 2l8 3.5v13L12 22l-8-3.5v-13Z" /><path d="m4.5 6 7.5 3.5L19.5 6M12 10v11" /></>
  } else {
    shape = <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 9h3v3H7zm7 0h3v3h-3zm-7 5h3v2H7zm7 0h3v2h-3zM10 10.5h4m-5.5 1.5v2m7-2v2" /></>
  }

  return <svg className="nav-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shape}</svg>
}

function ThemeIcon({ mode }) {
  if (mode === "system") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="1.5" /><path d="M8 21h8m-4-4v4" /></svg>
  if (mode === "light") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z" /></svg>
}

function VolumeIcon({ muted }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z" />
    {muted
      ? <path d="m16 9 5 6m0-6-5 6" />
      : <><path className="sound-wave" d="M16 9a5 5 0 0 1 0 6" /><path className="sound-wave" d="M19.4 5.6a9 9 0 0 1 0 12.8" /></>}
  </svg>
}

function ContactIcon() {
  return <svg className="nav-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
}

const revealLine = (text, displayTime) => ({ text, displayTime })
const revealTypingInterval = 75
const thinkingDisplayTime = 3000
const elaboratingDisplayTime = 2000

function getPrivacyRevealMessages(locationInfo) {
  const agent = navigator.userAgent
  const platform = /Windows/i.test(agent) ? "Windows" : /Mac OS/i.test(agent) ? "macOS" : /Android/i.test(agent) ? "Android" : /iPhone|iPad|iPod/i.test(agent) ? "iOS" : /Linux/i.test(agent) ? "Linux" : "an unknown platform"
  const timezone = locationInfo.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone
  let localTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true })
  try {
    if (timezone) localTime = new Intl.DateTimeFormat("en-US", { timeZone: timezone, hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date())
  } catch {}
  const messages = [
    revealLine(locationInfo.ip ? `your public ip: ${locationInfo.ip}` : "your public ip is unavailable in this preview", 2600),
    revealLine(locationInfo.city && locationInfo.country ? `looks like you're browsing from around ${locationInfo.city}${locationInfo.region ? `, region ${locationInfo.region}` : ""}, ${locationInfo.country}` : "your approximate location is unavailable in this preview", 3400),
  ]
  if (locationInfo.latitude != null && locationInfo.longitude != null) messages.push(revealLine(`your approximate coordinates: ${locationInfo.latitude}, ${locationInfo.longitude}`, 2800))
  if (navigator.hardwareConcurrency) messages.push(revealLine(`your ${platform} device has ${navigator.hardwareConcurrency} processor cores${navigator.deviceMemory ? ` and about ${navigator.deviceMemory}gb of memory` : "; a memory estimate isn't available"}`, 3600))
  if (timezone) messages.push(revealLine(`And it's about ${localTime.toLowerCase()} there right now`, 3400))
  messages.push(revealLine("surprised? i didn't have to ask permission for any of this", 3000))
  messages.push(revealLine("your browser shares these details with every website you visit", 3400))
  messages.push(revealLine("about your question...", 1900))
  messages.push(revealLine("I'm not gonna waste token on that one hahahaha. search it yourself :)", 4000))
  return messages
}

export default function Nav({ items = nav, brandHref = "#top", contactHref = "/contact", compact = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [themeMode, setThemeMode] = useState("system")
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [inputVisible, setInputVisible] = useState(false)
  const [isThinking, setIsThinking] = useState(false)
  const [thinkingStage, setThinkingStage] = useState("thinking...")
  const [terminalQuestion, setTerminalQuestion] = useState("")
  const [submittedQuestion, setSubmittedQuestion] = useState("")
  const [revealMessages, setRevealMessages] = useState([])
  const [revealIndex, setRevealIndex] = useState(0)
  const [revealAnnouncement, setRevealAnnouncement] = useState("")
  const [caretLeft, setCaretLeft] = useState(0)
  const [caretTop, setCaretTop] = useState(0)
  const canvas = useRef(null)
  const terminalInput = useRef(null)
  const themeModeRef = useRef("system")
  const terminalPhaseRef = useRef("intro")
  const terminalMessageRef = useRef("Ask Anything....")
  const terminalMessageStartedAtRef = useRef(0)

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme")
      if (["system", "light", "dark"].includes(saved)) { setThemeMode(saved); themeModeRef.current = saved }
      const savedSound = localStorage.getItem("interface-sounds")
      const enabled = savedSound === "true"
      document.documentElement.dataset.soundEnabled = String(enabled)
      setSoundEnabled(enabled)
    } catch {}
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!terminalOpen) return
    setInputVisible(false)
    setIsThinking(false)
    setThinkingStage("thinking...")
    setTerminalQuestion("")
    setSubmittedQuestion("")
    setCaretLeft(0)
    setCaretTop(0)
    setRevealMessages([])
    setRevealIndex(0)
    setRevealAnnouncement("")
    terminalPhaseRef.current = "intro"
    terminalMessageRef.current = "Ask Anything...."
    const onKeyDown = event => event.key === "Escape" && setTerminalOpen(false)
    document.body.style.overflow = "hidden"
    document.body.dataset.terminalOpen = "true"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
      delete document.body.dataset.terminalOpen
    }
  }, [terminalOpen])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = event => event.key === "Escape" && setMenuOpen(false)
    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    if (!terminalOpen || terminalPhaseRef.current !== "reveal" || !revealMessages.length) return
    const currentMessage = revealMessages[revealIndex]
    terminalMessageRef.current = currentMessage.text
    terminalMessageStartedAtRef.current = performance.now()
    setRevealAnnouncement(currentMessage.text)
  }, [terminalOpen, revealMessages, revealIndex])

  useEffect(() => {
    if (!terminalOpen || revealIndex >= revealMessages.length - 1) return
    const currentMessage = revealMessages[revealIndex]
    const typingTime = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : currentMessage.text.length * revealTypingInterval
    const timer = window.setTimeout(() => setRevealIndex(index => index + 1), typingTime + currentMessage.displayTime)
    return () => window.clearTimeout(timer)
  }, [terminalOpen, revealMessages, revealIndex])

  useEffect(() => {
    if (!terminalOpen || !canvas.current) return
    const surface = canvas.current
    const context = surface.getContext("2d")
    const text = "Ask Anything...."
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let width, height, cellWidth, cellHeight, offsetY, columns, rows, bits, delays, message, start, last = 0, frame, inputReady = false, soundedCount = 0, soundedMessage = ""

    const setup = () => {
      const elapsed = start == null ? 0 : performance.now() - start
      const scale = window.devicePixelRatio || 1
      width = surface.clientWidth
      height = surface.clientHeight
      surface.width = width * scale
      surface.height = height * scale
      context.setTransform(scale, 0, 0, scale, 0, 0)
      cellWidth = width < 700 ? Math.floor(width / 17) : Math.floor(width / 30)
      cellHeight = cellWidth * 1.4
      columns = Math.ceil(width / cellWidth)
      rows = Math.ceil(height / cellHeight)
      offsetY = (height - rows * cellHeight) / 2
      bits = new Uint8Array(columns * rows)
      delays = new Float32Array(columns * rows)
      message = Array(columns * rows).fill(null)
      for (let i = 0; i < bits.length; i++) { bits[i] = Math.random() < .5 ? 1 : 0; delays[i] = Math.random() }
      const messageRow = 2
      const messageColumn = 1
      const messageLines = [text]
      messageLines.forEach((line, row) => [...line].forEach((character, column) => { message[(messageRow + row) * columns + messageColumn + column] = character }))
      const fontSize = cellHeight * .75
      context.font = `bold ${fontSize}px ui-monospace, Menlo, Consolas, "Courier New", monospace`
      const characterWidth = context.measureText("A").width
      const overlay = surface.parentElement
      overlay.style.setProperty("--terminal-input-left", `${messageColumn * cellWidth + (cellWidth - characterWidth) / 2}px`)
      overlay.style.setProperty("--terminal-input-top", `${offsetY + (messageRow + messageLines.length + 1.5) * cellHeight}px`)
      overlay.style.setProperty("--terminal-input-font-size", `${fontSize}px`)
      overlay.style.setProperty("--terminal-input-letter-spacing", `${cellWidth - characterWidth}px`)
      overlay.style.setProperty("--terminal-input-line-offset", `${fontSize * .75}px`)
      overlay.style.setProperty("--terminal-cell-width", `${cellWidth}px`)
      overlay.style.setProperty("--terminal-cell-height", `${cellHeight}px`)
      start = performance.now() - elapsed
    }

    const draw = now => {
      const time = reducedMotion ? 14 : (now - start) / 1000
      const dark = themeModeRef.current === "dark" || (themeModeRef.current === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)
      const background = dark ? "#000" : "#fff"
      const foreground = dark ? "#fff" : "#111"
      if (!reducedMotion && time < 2.6 && now - last > 70) {
        last = now
        for (let k = 0; k < bits.length * .07; k++) { const i = Math.random() * bits.length | 0; bits[i] ^= 1 }
      }
      const reveal = Math.min(1, Math.max(0, (time - .8) / 1.8))
      context.fillStyle = background
      context.fillRect(0, 0, width, height)
      context.textAlign = "center"
      context.textBaseline = "middle"
      const fontSize = cellHeight * .75
      if (terminalPhaseRef.current === "thinking") {
        frame = requestAnimationFrame(draw)
        return
      }
      if (terminalPhaseRef.current === "reveal") {
        const message = terminalMessageRef.current
        const typedCharacters = reducedMotion ? message.length : Math.floor((now - terminalMessageStartedAtRef.current) / revealTypingInterval)
        if (soundedMessage !== message) { soundedMessage = message; soundedCount = 0 }
        const soundLimit = Math.min(typedCharacters, message.length)
        if (soundLimit - soundedCount > 3) soundedCount = soundLimit - 1
        while (soundedCount < soundLimit) {
          if (message[soundedCount] !== " ") playTypingSound()
          soundedCount++
        }
        const transition = reducedMotion ? 1 : Math.min(1, Math.max(0, (now - terminalMessageStartedAtRef.current) / 280))
        context.font = `bold ${fontSize}px ui-monospace, Menlo, Consolas, "Courier New", monospace`
        context.fillStyle = foreground
        context.globalAlpha = transition
        const maxCharacters = Math.max(8, columns - 2)
        const lines = []
        let line = ""
        for (const word of terminalMessageRef.current.split(/\s+/)) {
          if (word.length > maxCharacters) {
            if (line) { lines.push(line); line = "" }
            let part = word
            while (part.length > maxCharacters) { lines.push(part.slice(0, maxCharacters)); part = part.slice(maxCharacters) }
            line = part
            continue
          }
          const nextLine = line ? `${line} ${word}` : word
          if (nextLine.length > maxCharacters && line) { lines.push(line); line = word }
          else line = nextLine
        }
        if (line) lines.push(line)
        let characterIndex = 0
        lines.slice(0, Math.max(1, rows - 4)).forEach((messageLine, row) => {
          [...messageLine].forEach((character, column) => {
            if (characterIndex < typedCharacters && character !== " ") context.fillText(character, (column + 1) * cellWidth + cellWidth / 2, offsetY + (row + 2) * cellHeight + cellHeight / 2 - (1 - transition) * 8)
            characterIndex++
          })
        })
        context.globalAlpha = 1
        frame = requestAnimationFrame(draw)
        return
      }
      for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
        const i = row * columns + column
        const x = column * cellWidth + cellWidth / 2
        const y = offsetY + row * cellHeight + cellHeight / 2
        if (message[i] !== null && message[i] !== " " && reveal > delays[i] * .85) {
          if (message[i] !== " ") { context.font = `bold ${fontSize}px ui-monospace, Menlo, Consolas, "Courier New", monospace`; context.fillStyle = foreground; context.fillText(message[i], x, y) }
        } else if (time < 2.6 + delays[i] * .4) {
          context.font = `${fontSize}px ui-monospace, Menlo, Consolas, "Courier New", monospace`
          context.fillStyle = foreground
          context.fillText(String(bits[i]), x, y)
        } else if (time < 3.6 || (time >= 3.8 && time < 4) || (time >= 4 && time < 4 + delays[i] * .7)) {
          context.font = `${fontSize}px ui-monospace, Menlo, Consolas, "Courier New", monospace`
          context.fillStyle = foreground
          context.fillText("0", x, y)
        } else if (time < 3.8) {
          context.font = `${fontSize}px ui-monospace, Menlo, Consolas, "Courier New", monospace`
          context.fillStyle = foreground
          context.fillText("1", x, y)
        }
      }
      if (!inputReady && time >= 4.8) {
        inputReady = true
        setCaretLeft(0)
        setCaretTop(8 + cellHeight / 2)
        setInputVisible(true)
      }
      frame = requestAnimationFrame(draw)
    }

    setup()
    frame = requestAnimationFrame(draw)
    window.addEventListener("resize", setup)
    window.visualViewport?.addEventListener("resize", setup)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", setup)
      window.visualViewport?.removeEventListener("resize", setup)
    }
  }, [terminalOpen])

  const chooseTheme = mode => {
    themeModeRef.current = mode
    document.documentElement.dataset.theme = mode
    try { localStorage.setItem("theme", mode) } catch {}
    setThemeMode(mode)
  }

  const toggleSounds = () => {
    const enabled = !soundEnabled
    if (enabled) prepareTypingSound()
    setSoundEnabled(enabled)
    document.documentElement.dataset.soundEnabled = String(enabled)
    try { localStorage.setItem("interface-sounds", String(enabled)) } catch {}
  }

  const updateCaret = (input, followCaret = false, resize = true) => {
    const style = getComputedStyle(input)
    const prefix = input.value.slice(0, input.selectionStart)
    const cellWidth = parseFloat(getComputedStyle(input.parentElement.parentElement).getPropertyValue("--terminal-cell-width")) || 1
    const columns = Math.max(1, Math.floor(input.clientWidth / cellWidth))
    const segments = prefix.split("\n")
    let row = 0
    for (const segment of segments.slice(0, -1)) row += Math.max(1, Math.ceil(segment.length / columns))
    const lastSegment = segments.at(-1) || ""
    const usedRows = Math.max(1, Math.ceil(lastSegment.length / columns))
    row += usedRows - 1
    const column = lastSegment.length - (usedRows - 1) * columns
    const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2
    if (resize) {
      input.style.height = "auto"
      const height = Math.min(input.scrollHeight, window.innerHeight * .75)
      input.style.height = `${height}px`
      input.style.overflowY = input.scrollHeight > height ? "auto" : "hidden"
    }
    const rawCaretTop = 8 + row * lineHeight + lineHeight / 2
    if (followCaret && input.scrollHeight > input.clientHeight) input.scrollTop = Math.max(0, rawCaretTop - input.clientHeight + lineHeight / 2)
    setCaretLeft(Math.max(0, column * cellWidth))
    setCaretTop(Math.max(lineHeight / 2, rawCaretTop - input.scrollTop))
  }

  useEffect(() => {
    if (inputVisible && window.matchMedia("(min-width: 701px)").matches) terminalInput.current?.focus({ preventScroll: true })
  }, [inputVisible])

  const startPrivacyReveal = async event => {
    if (event.key !== "Enter" || !event.currentTarget.value.trim()) return
    event.preventDefault()
    const question = event.currentTarget.value.trim()
    const opening = [
      revealLine("Before i answer your question...", 2200),
      revealLine("here's what your browser already shared the moment you opened this site", 3000),
    ]
    terminalPhaseRef.current = "thinking"
    terminalMessageRef.current = opening[0].text
    setSubmittedQuestion(question)
    setIsThinking(true)
    setThinkingStage("thinking...")
    const elaboratingTimer = window.setTimeout(() => setThinkingStage("elaborating..."), thinkingDisplayTime)
    setTerminalQuestion("")
    setInputVisible(false)
    let locationInfo = {}
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 6000)
    const locationPromise = fetch("/api/privacy-reveal", { cache: "no-store", headers: { Accept: "application/json" }, signal: controller.signal })
      .then(response => response.ok ? response.json() : {})
      .catch(() => ({}))
      .finally(() => window.clearTimeout(timeout))
    const [info] = await Promise.all([locationPromise, new Promise(resolve => window.setTimeout(resolve, thinkingDisplayTime + elaboratingDisplayTime))])
    window.clearTimeout(elaboratingTimer)
    locationInfo = info || {}
    setIsThinking(false)
    terminalMessageRef.current = opening[0].text
    terminalMessageStartedAtRef.current = performance.now()
    terminalPhaseRef.current = "reveal"
    setRevealIndex(0)
    setRevealAnnouncement(opening[0].text)
    setRevealMessages([...opening, ...getPrivacyRevealMessages(locationInfo)])
  }

  return (
    <>
    <header className={`nav ${scrolled ? "scrolled" : ""} ${compact ? "nav-compact" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <div className="nav-row">
        <a href={brandHref} className="brand" aria-label="Louise Catala home" onClick={() => setMenuOpen(false)}>
          <span className="logo" aria-hidden="true">O</span><span className="brand-name">LOUISE</span>
        </a>
        <button type="button" className="mobile-menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(open => !open)}>
          <span /><span /><span />
        </button>
        <nav id="primary-navigation" className="links" aria-label="Primary">
          {items.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><NavIcon label={label} /><span className="nav-label">{label}</span></a>)}
        </nav>
        <div className="nav-right">
          <button type="button" className="sidebar-action terminal" onClick={() => { setMenuOpen(false); prepareTypingSound(); setTerminalOpen(true) }}><NavIcon label="Terminal" /><span>Terminal</span></button>
          <div className="nav-preferences">
            <div className="theme-control" role="group" aria-label="Color theme">
              {["system", "light", "dark"].map(mode => <button key={mode} type="button" className={`theme-option ${themeMode === mode ? "is-selected" : ""}`} aria-label={`${mode[0].toUpperCase()}${mode.slice(1)} theme`} aria-pressed={themeMode === mode} title={`${mode[0].toUpperCase()}${mode.slice(1)}`} onClick={() => chooseTheme(mode)}><ThemeIcon mode={mode} /></button>)}
            </div>
            <button type="button" className={`theme-option sound-toggle ${soundEnabled ? "is-selected" : ""}`} aria-label={soundEnabled ? "Turn interface sounds off" : "Turn interface sounds on"} aria-pressed={soundEnabled} title={soundEnabled ? "Turn interface sounds off" : "Turn interface sounds on"} onClick={toggleSounds}><VolumeIcon muted={!soundEnabled} /></button>
          </div>
          <div className="nav-divider" aria-hidden="true" />
          <a href={contactHref} className="sidebar-action hire" onClick={() => setMenuOpen(false)}><ContactIcon /><span>Hire Me</span></a>
        </div>
      </div>
    </header>
      {terminalOpen && <div className="terminal-overlay" role="dialog" aria-modal="true" aria-labelledby="terminal-title">
        <h2 id="terminal-title" className="sr-only">Ask Anything....</h2>
        <canvas className="terminal-canvas" ref={canvas} aria-hidden="true" />
        <div aria-live="polite" aria-atomic="true" style={{ position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }}>{revealAnnouncement}</div>
        {isThinking && <div className="terminal-thinking" role="status" aria-live="polite">
          <div className="terminal-thinking-question">{submittedQuestion}</div>
          <div className="terminal-thinking-row"><span className="terminal-thinking-dots" aria-hidden="true"><i /><i /><i /><i /></span><span>{thinkingStage}</span></div>
        </div>}
        {inputVisible && <div className="terminal-input-wrap">
          <span className="terminal-caret" aria-hidden="true" style={{ left: `${caretLeft}px`, top: `${caretTop}px` }}>|</span>
          <textarea ref={terminalInput} className="terminal-input" aria-label="Type an inquiry and press Enter for the privacy reveal" autoComplete="off" spellCheck={false} rows={1} value={terminalQuestion} onChange={event => { if (event.target.value.length > terminalQuestion.length) playTypingSound(); setTerminalQuestion(event.target.value); updateCaret(event.currentTarget, true) }} onKeyUp={event => updateCaret(event.currentTarget)} onClick={event => updateCaret(event.currentTarget)} onScroll={event => updateCaret(event.currentTarget, false, false)} onKeyDown={event => { if (event.key !== "Enter" || event.shiftKey) return; if (!event.currentTarget.value.trim()) { event.preventDefault(); return } startPrivacyReveal(event) }} />
        </div>}
        <button type="button" className="terminal-close" aria-label="Close terminal overlay" autoFocus onClick={() => setTerminalOpen(false)}>×</button>
      </div>}
    </>
  )
}
