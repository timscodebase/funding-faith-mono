# Package: @funding-faith/business-logic

## Purpose
This package holds the "Single Source of Truth" for data validation. It is imported by both the Backend (to validate API requests) and the Frontend (to validate forms).

## Tech Stack
- **Validation:** Zod
- **Type Inference:** Zod `z.infer<>`

## AI Instructions
1. Always export the Zod schema constant (e.g., `CreateExpenseSchema`).
2. Always export the inferred TypeScript type (e.g., `type CreateExpenseInput`).
3. Do not include React code or Backend code here—only pure TypeScript/Zod logic.

## Example Pattern
```typescript
import { z } from 'zod';

export const UserSchema = z.object({
  email: z.string().email(),
});

export type User = z.infer<typeof UserSchema>;
```

---

### 4. Donor Portal App
**File:** `apps/donor-portal/AI_CONTEXT.md`

```markdown
# App: Donor Portal

## Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** CSS Modules / Tailwind (transitioning to Tailwind)
- **Auth:** Supabase Auth Helpers

## Architecture
- `app/`: Contains routes (`page.tsx`, `layout.tsx`).
- `components/`: Local UI components.
- `public/`: Static assets.

## AI Instructions
1. This is a Server-Side Rendering (SSR) heavy app. Prefer Server Components (`async function Page()`) where possible.
2. Use `import { db } from '@funding-faith/db'` directly in Server Components to fetch data.
3. Use `import { Button } from '@funding-faith/ui'` for UI elements.
