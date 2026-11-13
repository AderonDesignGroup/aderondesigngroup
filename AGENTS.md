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

## Project rules

- Site content (projects, services, team, process, FAQ) lives as typed data in `src/lib/*.ts`; pages render from it — edit data, not page markup, to change content.
- Public form writes (inquiries, feedback) go through `src/lib/inquiry.functions.ts` server functions using the admin client loaded inside handlers; tables have RLS with no public policies, so the browser never writes directly.
- Inquiry uploads use a server-issued signed upload URL into the private `project-uploads` bucket; validation rules live in `src/lib/inquiry.schema.ts`, shared by browser and server.
- Consultation booking reads free/busy and creates events with Meet links on the owner's Google Calendar via the connector gateway (`src/lib/booking.functions.ts`); slot rules live in `src/lib/booking.ts` and the server re-checks availability before booking.
- Absolute URLs (canonical, og:image, sitemap) use `SITE_ORIGIN` in `src/lib/site.ts`; update it when a custom domain is connected.
- Portfolio drawings are pre-cropped images (title blocks, seals, client details removed) served as lovable-assets pointers; never publish raw uploaded PDFs.
