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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application rules
- Keep content pages in distinct public TanStack routes with a shared workspace shell; private actions require sign-in and database RLS rather than public route redirects.
- Use immutable document records and database RPCs for atomic issuer-owned revocation and server-computed verification outcomes, so client state cannot override integrity.
- Keep private originals in owner-prefixed Cloud storage paths; public verification exposes only one requested record's report, not file paths or owner IDs.
- Keep blockchain demo status explicit until confirmed contract receipts and network integration exist; serve the prepared Solidity source without fabricating transactions.
- Generate signup password suggestions with browser cryptographic randomness and assess guessability with zxcvbn; keep suggestions only in form state and never log or persist them.
- Back navigation follows an in-app page stack recorded by the workspace shell; the back arrow navigates to the recorded previous page (Dashboard when there is none) instead of calling browser history.
