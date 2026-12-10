# Terminal Privacy Reveal Design

## Goal

Turn the existing terminal prompt into a playful privacy reveal without changing its current visual design.

## Approved approach

Keep the existing full-screen black/white terminal, binary entrance, “Ask Anything” prompt placement, typography, input, and close behavior. When a visitor submits a non-empty question, replace the prompt with the recorded privacy-reveal wording, rendered in the same canvas style. Read browser and device hints locally, then request the visitor's IP and coarse geolocation from Vercel request headers through a same-origin, uncached route. Use the Vercel timezone to show approximate local time.

Do not request precise geolocation, call an external lookup service, persist visitor details, or add an AI response. Vercel does not provide ISP/provider data in these headers, so do not fabricate that part of the reference. The question itself is never sent to the route.

## Alternatives considered

- Vercel request headers for IP and coarse location: chosen after approval; avoids a separate geolocation provider.
- Third-party IP/ISP lookup: rejected because it would disclose visitor IP to another provider and ISP is not provided by Vercel's headers.
- Keep the overlay as a visual-only binary animation: rejected because it does not reproduce the privacy-reveal interaction shown in the reference.

## Constraints

- Preserve existing design and interaction styling.
- Keep keyboard submission and Escape-to-close behavior.
- Respect reduced-motion preferences already supported by the entrance.
- Mark the location route response private and no-store; persist no visitor data and add no dependencies.
