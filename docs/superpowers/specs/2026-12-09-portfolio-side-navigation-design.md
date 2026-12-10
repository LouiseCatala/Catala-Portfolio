# Portfolio Side Navigation

## Intent

Move the portfolio's horizontal top navigation into a vertical left-side navigation so visitors can reach the main sections without a wide header.

## Chosen approach

- **Desktop:** a fixed, full-width sidebar with the Louise mark, labeled links for Work, Skills, About, Experience, Certifications, and Education, plus the theme toggle and Hire Me action.
- **Mobile:** a narrower fixed left rail that remains visible while scrolling. Keep the same destinations recognizable with icons and small text labels rather than icons alone.
- **Shared routes:** apply the same responsive navigation treatment wherever the shared `Nav` is used, while preserving each route's existing items and destinations.
- Keep the main content readable beside the rail, and preserve keyboard access, visible focus, theme switching, and the Hire Me destination.

## Alternatives considered

1. Full labeled sidebar at every width: clear, but consumes too much room on phones.
2. Icon-only rail at every width: compact, but hides the meaning of unfamiliar icons.
3. **Chosen hybrid:** full labels on desktop; compact icon rail with small labels on mobile. This follows the selected desktop and mobile references while keeping the mobile navigation identifiable.

## Out of scope

- Changing page content, colors, typography, animations, or project presentation beyond what is needed to fit the sidebar.
- Implementing the Ask Anything privacy reveal; that remains a separate feature discussion.

## Verification

Check desktop and mobile layouts, confirm the rail stays fixed while scrolling, test every navigation destination and keyboard focus path, and check for horizontal overflow at narrow widths.

## Approval gate

Do not change the site code until the user approves this design.
