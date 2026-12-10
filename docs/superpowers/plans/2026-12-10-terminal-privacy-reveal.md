# Terminal Privacy Reveal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add the recorded IP and coarse-location privacy reveal to the existing terminal without changing its design.

**Architecture:** Keep the existing canvas entrance and input. On Enter, request IP and coarse location from a same-origin, no-store Vercel route, combine them with browser-local details, and display the timed sequence through the same canvas text renderer. Do not persist values or send the question.

**Tech Stack:** Next.js, React, browser APIs, existing canvas renderer.

**Spec:** `docs/superpowers/specs/2026-12-10-terminal-privacy-reveal-design.md`

## Global Constraints

- Preserve the existing terminal design, theme behavior, binary entrance, and close behavior.
- Read IP and coarse location from Vercel request headers; don't call an external lookup service.
- Do not request precise geolocation, persist visitor data, or send the visitor's question.
- Add no dependencies.

## Review Focus

- Enter submits only non-empty questions and does not restart the entrance.
- Optional browser APIs are handled when unavailable.
- Reveal remains legible at narrow viewport sizes and follows current theme colors.
- Escape closes the overlay and the mouse tour remains paused while it is open.

## Tasks

- [x] Add the recorded wording, browser-local metadata, and Enter handling to `components/Nav.js`.
- [x] Add a dynamic same-origin route that returns Vercel IP/geo headers with private no-store caching.
- [x] Render each reveal message in the existing canvas typography and placement, preserving the current design.
- [x] Confirm there are no external lookups or persistent writes in the reveal path; the question must not be sent.
- [x] Inspect the final diff and confirm the reveal path contains no network lookup or persistence.
- [ ] Run the production build. It could not write `.next/trace` (`EPERM`); the `.next` path also denies read access, so it could not be diagnosed safely here. A direct SWC syntax transform and `git diff --check` passed.
