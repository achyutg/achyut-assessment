# Custom Product Catalogue (PoC)

A full-stack product catalogue built with **React (TypeScript)** and **Node.js / Express (TypeScript)**, designed with strict adapter boundaries so the product data source, UI, and email provider can evolve independently beyond the proof of concept.

## Tech Stack Choice & Rationale
- **Client**: React + Vite + TypeScript + Tailwind CSS — Fast SPA experience with strict typing and component reusability as the brand's visual identity matures.
- **Backend**: Node.js + Express + TypeScript — Lightweight BFF (Backend-for-Frontend) that decouples the client from upstream catalog APIs and handles validation and email dispatch.
- **Infrastructure**: Docker Compose + Mailpit — Single-command local setup with zero external paid accounts required; ready to deploy to AWS ECS/Fargate.

## Quick Start (Under 2 Minutes)

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Start all services via Docker Compose:
   ```bash
   docker compose up --build
   ```
3. Open the application:
   - **Frontend**: http://localhost:5173
   - **Backend API**: http://localhost:4000/api/health
   - **Sales Email Inbox (Mailpit UI)**: http://localhost:8025

## Running Without Docker (Local Node.js)
1. Start backend:
   ```bash
   cd server && npm install && npm run dev
   ```
2. Start frontend (new terminal):
   ```bash
   cd client && npm install && npm run dev
   ```

## Running Tests
```bash
cd server
npm install
npm test
npm run dev
```
