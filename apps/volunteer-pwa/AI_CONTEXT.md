# App: Volunteer PWA

## Context
This is a mobile-first Progressive Web App (PWA) used by drivers to upload receipts and track mileage. It must handle flaky internet connections.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS (configured in `postcss.config.mjs`)
- **State/Sync:** (Planned) TanStack Query for offline syncing.

## AI Instructions
1. **Mobile First:** All UI elements must be touch-friendly.
2. **Client Components:** Most interactive pages will need `'use client'` at the top.
3. **Camera Access:** When building receipt upload features, prefer HTML5 file input with capture (`<input type="file" accept="image/*" capture="environment" />`).
