# Architectural Decisions & Assumptions

## Assumptions Made
1. **"Top Rated" Selection**: Fake Store API does not expose an admin `featured` flag. I assumed "top rated" is determined by sorting products descending by `rating.rate` (top 5 on the Home page; top 2 per Category page).
2. **Search Behavior**: Fake Store API has no search endpoint. Search is implemented in `CatalogService` as case-insensitive substring matching across `title`, `description`, and `category` triggered upon submitting the search form.
3. **Email Provider**: Used SMTP with a local Mailpit container in Docker Compose so reviewers can submit enquiries and verify email delivery at `http://localhost:8025` without configuring third-party credentials.

## Requirements Dropped or Simplified
- **Admin UI & Database Persistence**: Omitted persistent storage for enquiries and an admin toggle for featured products to stay within the 2–3 hour time-box and focus on core customer journeys.

## How This Design Supports Growth Beyond PoC
- **Why I used interfaces for API**: Replacing Fake Store API with Shopify, Pimcore, or PostgreSQL only requires writing a new class implementing `CatalogProvider`.
- **Why I used interfaces for Email**: Replacing local SMTP with AWS SES or SendGrid requires implementing a new `EmailProvider` adapter.
- **AWS Compatibility**: Both services are stateless containers suitable for AWS ECS/Fargate behind an Application Load Balancer, using AWS Secrets Manager for configuration.

## What I Would Do Next With Another Day
1. Add Redis caching in `CatalogService` to avoid hitting upstream APIs on every request.
2. Persist enquiries to PostgreSQL and process emails asynchronously via a queue (e.g., AWS SQS).
3. Add Playwright end-to-end tests covering search and enquiry submission.
