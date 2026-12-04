# Launch Checklist

- [ ] Run `npm run check:placeholders -- --strict` and replace all `[...]` copy and placeholder media.
- [ ] Run `npm run check:env` in production environment (`OK` on all required keys).
- [ ] Apply Prisma migrations: `npx prisma generate && npx prisma migrate deploy`.
- [ ] Verify `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm audit --audit-level=high`, and `npm run test:all`.
- [ ] Run `npx lhci autorun` against production URL and confirm LCP < 2.5s.
- [ ] Manually test live Resend email delivery, Cloudflare Turnstile widget, Safari iOS, and screen-reader navigation.
