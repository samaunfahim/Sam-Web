# V2 development build
1. Create a Supabase project. Run schema.sql then v2.sql in SQL editor.
2. Create an admin user in Authentication, then insert that user's UUID into public.admin_allowlist using the SQL editor.
3. Copy .env.example to .env.local and enter actual credentials. Never expose the service role key or commit .env.local.
4. Run npm install, npm run build, npm run dev. Test anonymous access, non-admin access, admin access and registration before deployment.
5. Deploy source to Vercel with the same environment variables. Configure a domain only after purchase/verification.
6. Run scripts/inventory.py locally against the original spreadsheet directory to inventory nonempty rows (including headers). Raw spreadsheets/PDF are intentionally excluded from deployable source. Review consent, duplicate identities, source ownership and field mappings before importing. Legacy table is a staging design, not a completed import.

Limitations: no live database tested; no automatic payments, blood matching, finance workflows, membership activation, audit trail or migration executed. Public registration requires rate limiting/bot protection before launch. Existing stock photos and unverified content require editorial review. Admin UI currently handles application review only. Do not publish until security and content checks pass.
