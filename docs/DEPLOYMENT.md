# Deployment Guide

## Hosting (Vercel + Cloudflare)
1. Connect the repository to Vercel (`main` -> Production, PRs -> Preview).
2. Configure environment variables from `.env.example` in Vercel Project Settings.
3. Point DNS through Cloudflare with SSL Full (Strict) and HSTS enabled.
4. Enable GitHub branch protection on `main` requiring the `CI` workflow (`lint`, `tsc`, `build`, `audit`, Vitest, Playwright).
5. Configure an external uptime monitor (e.g., UptimeRobot or Better Stack) against `/` and `/api/contact` health.
