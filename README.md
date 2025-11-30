💸 NextJS Money Transfer App

A secure, modern money-transfer web application built with Next.js (App Router), TypeScript, and React (TSX).
This project demonstrates production-ready patterns: server-side API routes, environment-based secrets, input validation, idempotent transfers, audit logging, and a clean responsive UI.

🚀 Features

Send money between users (pseudo-transfer flow)

Server-side transfer processing (no secret keys in the browser)

Idempotency token support for safe retries

Input validation and sanitization (amount, currency, recipient)

Transaction status & basic activity feed

Role scaffolding (payer / payee / admin)

Extensible for real payment provider integrations (Stripe, Plaid, bank APIs)

Typesafe with shared TypeScript types between client & server

Ready for deployment to Vercel



🛠️ Tech Stack

Next.js (App Router) — server components + API routes

TypeScript — full type-safety across client and server

React (TSX) — UI components

CSS Modules / Tailwind — styling options (your choice)

Any payment provider — (Stripe, Plaid, bank API) via lib/payments.ts




📜 License

MIT © 2025 hamzadev