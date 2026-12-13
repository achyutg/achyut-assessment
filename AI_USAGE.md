# AI Usage Notes

## Tools & Models Used
- **Model**: VS Code + AI Assistant (planning, architecture review, and code generation)
- **Rules File**: `.cursorrules` committed in the repository root to enforce strict boundary separation.

## Plan / Spec
1. Define clean TypeScript interfaces (`CatalogProvider`, `EmailProvider`) first.
2. Build Express routes with Zod validation and Vitest integration tests against mocked providers.
3. Build React SPA consuming only internal `/api/*` endpoints.
4. Package with Docker Compose + Mailpit for zero-config local review.

## Key Prompts & Moments
1. *Adapter Architecture Prompt*: Directed the AI to isolate Fake Store API field normalization inside `FakeStoreAdapter` so domain types remain independent of third-party schemas.
2. *Test Suite Generation*: Instructed the AI to generate Supertest + Vitest tests using mocked adapters to verify acceptance criteria without external network calls.
3. *Docker & Mailpit Setup*: Prompted for a multi-container Compose file that lets reviewers inspect sent emails locally.

## AI Mistakes and Missteps & How I Caught It
- **Unencoded Category URLs**: The AI initially interpolated category names directly into `/products/category/${category}`. Fake Store API includes categories with spaces and apostrophes (`men's clothing`, `women's clothing`), which broke routing. I caught this during testing and enforced `encodeURIComponent()` on both frontend links and backend upstream requests.

## Time Spent (~2.5 Hours Total)
- **Planning & Architecture**: 30 mins
- **Backend & Tests**: 60 mins
- **Frontend & Styling**: 45 mins
- **Dockerizing & Documentation**: 15 mins
