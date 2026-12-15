<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Routing: the login page lives in `src/routes/index.tsx` (TanStack Router is fixed; no `src/pages`). Why: file-based routing is the only router here.
- Auth UI: pages compose `AuthLayout` + `AuthCard` + inputs from `src/components/auth`; brand pieces live in `src/components/brand`. Why: sign-up and recovery pages reuse the same shell.
- Auth actions: forms take optional handler props (`onSubmit`, `onGoogle`, ...) and, without them, only show an "unavailable" notice. Never send credentials, store them, or fake a successful sign-in. Why: real auth arrives in a dedicated integration step.
- Logo: `SentinelMark` masks the original JPEG in `src/assets/brand`; never redraw the eye or swap it for an icon. Why: the brand geometry must stay exact.
- Design tokens: colors (oklch), fonts, radii, spacing and motion are variables in `src/styles.css`; components use them, never hard-coded colors (Google's logo colors excepted). Why: one source for the dark theme.
- Validation rules live in `src/lib/auth-validation.ts` with tests in `src/test`. Why: shared by all auth forms.
