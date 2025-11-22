# DZD Profit Engine

An operator-focused Next.js platform for launching and scaling Algerian dinar revenue streams. The app delivers interactive profit simulations, a validated opportunity library, daily execution playbooks, and an investor-ready dashboard.

## Features
- Profit engine simulator that models six-month DZD revenue trajectories across multiple streams (digital products, affiliate storefronts, retainers).
- High-yield opportunity cards with startup costs, demand metrics, and recommended automation stacks.
- 30-day execution playbook to ship market research, conversion assets, and distribution loops on schedule.
- Operator dashboard with daily profit tracking, reinvestment guidance, and experimentation pipeline.
- Tailwind CSS design system with neon gradients optimised for dark mode.

## Tech Stack
- [Next.js 14 App Router](https://nextjs.org/docs/app/building-your-application/routing)
- TypeScript, Tailwind CSS
- Recharts for interactive visualisation

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` for the public landing experience and `http://localhost:3000/dashboard` for the operator cockpit.

## Quality
- `npm run lint` – lint with ESLint (no warnings allowed)

## Deployment

Ready for instant deployment to Vercel. Configure the production domain to `https://agentic-dcc49638.vercel.app` and run:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-dcc49638
```
