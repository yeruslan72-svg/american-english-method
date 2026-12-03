# AEM_ACCOUNT_SYSTEM_PLAN.md
## American English Method — Learner Accounts & Subscription MVP

**Status:** Architecture proposal; no account or payment system is active.
**Date:** December 4, 2026
**Repository:** `yeruslan72-svg/american-english-method`

## 1. Decision

Keep the existing public AEM website and GitHub Pages as the public learning site. Do not migrate the site to Streamlit.

Build a separate learner-account layer only after the current website deployment and its source structure are confirmed. Streamlit is not required for authentication, subscriptions, or protected content.

The first release is a small account MVP, not a full learning management system.

## 2. Learner experience

### Public visitor
- Browse all existing public lessons and cultural pages.
- Read the method, sources, and project information.
- See a clear explanation of the EAGLE library.
- Register or sign in without paying.

### Registered free account
- Maintain a learner account.
- View account status and subscription information.
- Continue to use all public materials.
- See EAGLE catalogue descriptions, but not protected lesson files.

### Active EAGLE Membership account
- Access the protected EAGLE materials for the paid period.
- See the subscription start and expiry dates.
- Renew manually by choosing 1, 3, or 12 months.
- Retain free access after EAGLE membership expiry.

### Expired EAGLE Membership account
- EAGLE access is denied server-side.
- Public pages remain available.
- Account and past order records are retained only as long as necessary and under a published retention policy.

## 3. Subscription rules for the first release

| Plan | Access period | Renewal |
|---|---:|---|
| EAGLE — 1 Month | 1 calendar month | Manual |
| EAGLE — 3 Months | 3 calendar months | Manual |
| EAGLE — 12 Months | 12 calendar months | Manual |

Do not enable recurring automatic charges in the MVP. A successful renewal extends access from the later of the current expiry date or the confirmed payment date. Define calendar-month arithmetic and time zone explicitly in implementation tests.

Prices are intentionally not set in this architecture document.

## 4. Recommended technical shape

### Public website
- Keep the existing public AEM website and its content source unchanged.
- Add a clearly labelled link to the separate account area when that area is ready.
- Do not put private EAGLE files in the public GitHub repository or public website output.

### Authentication and account data

**Hosting decision is pending; do not connect a foreign hosted identity database to real Russian learners yet.**

The initial production design must use a Russian-hosted primary database for personal data collected from citizens of the Russian Federation, subject to legal review of the exact data flows and applicable exceptions. A foreign provider's EU region is not a substitute for this requirement. Any later transfer or remote access from abroad must be assessed separately under the applicable cross-border transfer rules.

Supabase remains a possible sandbox for synthetic test accounts only. Its currently listed project regions do not include Russia, and its Free plan may pause projects after one week of inactivity. Do not store real learner personal data there unless a qualified legal review confirms a compliant arrangement.

Evaluate a small Russian-hosted VPS with a lightweight application backend and PostgreSQL as the first production candidate. Timeweb Cloud is one candidate to compare; its managed PostgreSQL is a database service, not a complete authentication backend. Compare total monthly cost, backups, security updates, SMTP/email delivery, support, server location, data-processing terms, and ease of administration before choosing. Do not purchase or activate paid infrastructure without the owner's approval.

The account service should expose registration, sign-in, sign-out, email verification, password reset, and account endpoints over HTTPS. Prefer a maintained authentication library; do not invent password storage or cryptography. Store password hashes only through the chosen authentication framework's secure password-hashing implementation.

Minimum data model:
- `profiles`: internal user ID, display name (optional), created timestamp.
- `orders`: order ID, user ID, selected plan, amount/currency, payment status, provider reference, timestamps.
- `subscriptions`: user ID, plan, starts_at, expires_at, status.
- `admin_audit`: administrator, action, affected record, timestamp.

Use provider-generated user IDs. Do not store card numbers, CVV, passwords in application tables, or payment credentials.

### Protected content
Premium files must be kept outside the public GitHub Pages output and outside a publicly readable repository path.

A protected-content request must be checked by a trusted server-side function:
1. Validate the authenticated session.
2. Read the subscription record from the database.
3. Check that status is active and current time is before expires_at.
4. Return only the permitted content or a short-lived signed URL.
5. Deny by default if the database or authorization check fails.

Enable database row-level security. Never put a database service-role key, payment secret, or other privileged credential in browser JavaScript or a public GitHub repository.

## 5. Payment workflow — not enabled yet

The first payment flow should be manual or provider-hosted, depending on a later verified payment-provider review.

Proposed sequence:
1. Learner signs in and selects a plan.
2. The system creates an order with status `pending`.
3. Learner pays using a legally and technically approved method.
4. Payment confirmation is verified against a provider notification or reconciled by an administrator.
5. Only after verified confirmation is the subscription activated.
6. The system records the payment reference and entitlement dates.
7. The learner receives a receipt/confirmation through the legally appropriate process.

Never activate access solely because the browser redirects to a “success” page. Never trust a client-side flag or screenshot as authoritative payment confirmation.

No public bank-card details, informal “donations” in exchange for EAGLE access, or automatic recurring charges in the MVP.

## 6. Legal and privacy gates

Before accepting money, obtain written clarification for the exact business model:
- sale of access for a fixed period to a digital library that may be updated;
- whether the chosen NPD/self-employment treatment is available for this contractual structure;
- correct receipt/cheque procedure and payment classification;
- whether the actual content and service constitute educational activity requiring a particular legal form or licence;
- consumer information, digital-content delivery, withdrawal/refund terms, and complaint handling;
- personal-data operator obligations, privacy notice, consent where required, data minimisation, retention, deletion, and any cross-border transfers.

Do not assume that describing the product as “materials” rather than a “course” changes its legal nature. Do not launch paid access to EU/EEA customers until cross-border tax, consumer-law, privacy, and payment-provider requirements have been checked.

The site must accurately identify the seller and provide contact and purchase terms before checkout.

## 7. Security and operational requirements

- HTTPS only.
- Email verification and secure password reset through the authentication provider.
- Server-side authorization on every EAGLE-content request.
- Database row-level security and least-privilege access.
- Admin access protected separately; no shared admin password.
- Secrets stored only in provider secret settings.
- Rate limits for sign-in and sensitive endpoints.
- Minimal personal data; do not collect passport, bank-card, or unnecessary profile details.
- Backups and a documented account-support process.
- Tests for active, expired, pending, refunded, and cancelled orders.
- No sensitive personal information in application logs.

## 8. Implementation stages

### Stage 0 — Confirm the current website
- Identify the actual deployed website source and GitHub Pages workflow.
- Confirm current public routes and navigation.
- Do not alter lesson content or replace the current site.

**Exit:** current production source and deployment path are known.

### Stage 1 — Non-payment account prototype
- Create a separate account-area prototype.
- Add registration, sign-in, sign-out, and password reset.
- Add a simple account page.
- Use test accounts only; no payments and no real EAGLE files.

**Exit:** authentication works and security rules are tested.

### Stage 2 — Subscription entitlement prototype
- Add plans and subscription dates.
- Use administrator-created test entitlements.
- Test access expiry and denial.
- Store sample Premium content in private storage.

**Exit:** protected content cannot be accessed without an active entitlement.

### Stage 3 — Legal and payment readiness
- Resolve legal classification, tax, receipts, privacy and consumer terms.
- Verify a payment provider accepts the seller and target customers.
- Implement payment confirmation and refund/cancellation handling.

**Exit:** all legal and provider checks are satisfied.

### Stage 4 — Limited launch
- Invite a small test group.
- Monitor support requests, payment reconciliation, and access errors.
- Expand only after the process is reliable.

## 9. Explicit non-goals

The first release does not include:
- Streamlit migration;
- automatic recurring billing;
- AI tutor or automated grading;
- public storage of paid files;
- EU/EEA paid sales before legal review;
- a mobile app;
- certificates or claims of official accreditation.

## 10. Acceptance criteria

The account MVP is ready for a limited launch only when:
1. The existing public website remains available and unchanged.
2. Learners can register, sign in, and recover access.
3. Subscription status is checked server-side for every protected resource.
4. Expired and unpaid accounts cannot retrieve Premium files.
5. Payment status cannot be forged from the browser.
6. Admin actions are authenticated and auditable.
7. Privacy, seller, offer, refund, and legal information is published.
8. Payment acceptance and receipt issuance have been verified for the seller's actual circumstances.

**Guiding principle:** public learning stays open; paid access is granted only after verified payment and server-side authorization.
