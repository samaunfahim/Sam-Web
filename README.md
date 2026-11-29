# Gontobbo Youth Organization — Digital Platform Starter

A bilingual (English/Bangla) Next.js starter for GYO's public website and organization-management workspace.

## Included in this first build

- Original GYO visual direction: GYO signature purple, soft lavender, warm gold and off-white.
- Responsive public homepage.
- English/Bangla language toggle.
- Organization, programme, impact, get-involved and transparency sections.
- 2 Takay Hashi and Red Soldiers flagship programme presentation.
- Additional campaign/initiative presentation.
- Initial admin workspace UI with navigation and dashboard.
- Supabase relational schema for profiles, roles, programmes, volunteers, members, campus units, campaigns, events, finance, reports, audit logs and Red Soldiers workflows.
- Environment-variable template.

## Important prototype limitations

This is a development starter, not a production-ready NGO management system.

- Admin dashboard is a visual prototype. It does not authenticate users or persist data.
- Newsletter, registration, finance, member, donor and campaign actions are not connected yet.
- Do not enter real personal, donor, health, financial or beneficiary information.
- Red Soldiers data requires restricted access, explicit consent, verification and careful retention policies.
- Sample impact numbers are intentionally omitted. Publish only verified GYO figures.
- Replace placeholder photographs, email, address, social links and programme copy with GYO-approved material.
- Confirm the legal relationship and public naming of Red Soldiers before publication.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000

Admin workspace prototype: http://localhost:3000/admin

## Supabase setup

1. Create a Supabase project owned by GYO.
2. Copy project URL and anon key into `.env.local`.
3. Review `supabase/schema.sql` with the authorized technical and governance team.
4. Apply schema to a development project first.
5. Implement role-aware RLS policies before connecting any real data.
6. Add authentication, invitation and account-recovery flows.
7. Add server-side validation and audit logging for privileged actions.

Never put the Supabase service-role key in browser code or a `NEXT_PUBLIC_` variable.

## Suggested implementation sequence

1. Confirm GYO's legal name, logo, brand guide, official contacts and domain.
2. Approve the public website copy and bilingual translations.
3. Build Supabase Auth and role/permission matrix.
4. Build volunteer/member applications and review workflow.
5. Build 2 Takay Hashi operations and payment reconciliation.
6. Build Red Soldiers with privacy-by-design and coordinator-mediated contact.
7. Build campaign, event, finance and reporting workflows.
8. Add audit logs, backups, security review and deployment.
9. Import verified historical records only after data-cleaning and consent review.

## Suggested roles

- Super Administrator
- Executive Director
- President / General Secretary (as approved by GYO governance)
- Department Head
- Programme Manager
- Finance Officer
- Campus Moderator
- Volunteer
- Public Visitor

Roles must be mapped to GYO's constitution, committee decisions and written delegations. Do not assume a job title automatically has financial or governance authority.

## Domain candidates

Check availability and legal eligibility before registration:
- gontobboyouth.org
- gontobboyouth.com
- gontobboyouth.org.bd
- gyo.org.bd

Prefer a domain registered in GYO's legal name, with organization-controlled registrar access, recovery email and two-factor authentication. Compare renewal prices, not only first-year promotional prices.
