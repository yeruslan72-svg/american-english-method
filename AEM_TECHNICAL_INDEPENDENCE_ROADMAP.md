# AEM TECHNICAL INDEPENDENCE ROADMAP
## American English Method — Portable Infrastructure & Operational Resilience

**Version:** 1.0  
**Prepared:** December 4, 2026  
**Repository:** `yeruslan72-svg/american-english-method`  
**Status:** Architecture roadmap; no infrastructure migration or purchase is authorised by this document.

---

## 1. Purpose

This roadmap turns the AEM Independence Charter into a practical, low-cost sequence of technical improvements.

The goal is not to eliminate every external supplier. That is neither realistic nor necessary. The goal is to ensure that no single hosting company, code platform, database vendor, identity provider, payment processor, or country-specific service can permanently take the project, its content, or its learner relationships away from the owner.

AEM should remain portable, recoverable, understandable, and manageable by its owner.

## 2. Current verified baseline

The repository currently has the following technical shape:

| Area | Current state | Independence implication |
|---|---|---|
| Website framework | Astro 5 | Static output is portable to many hosts |
| Website output | Static | Public pages can be served by many compatible providers |
| Source repository | GitHub, public repository | Keep a separate independent backup |
| Deployment | GitHub Actions to GitHub Pages | Convenient, but currently a single publishing route |
| Base URL | GitHub Pages project path | A future custom domain will simplify provider migration |
| Database | None in the current website package | No production learner database dependency yet |
| Authentication | Not implemented | Choose a portable, replaceable identity design later |
| Payments | Not implemented | No payment-provider lock-in |
| Protected EAGLE storage | Not implemented | Keep future paid files out of public site output and repository |
| Dependencies | Astro, TypeScript, marked and check tooling | Keep dependency list lean and lock versions |

The public website is currently a static Astro site. The account and payment system is a separate future service, not part of the current static deployment.

## 3. Target architecture

Use a modular architecture with clear boundaries:

1. **Public website:** Astro static site containing public lessons, culture pages, navigation, and public project information.
2. **Account application:** a separately deployable backend and account interface for registration, sessions, password recovery, and account settings.
3. **Primary database:** PostgreSQL or another documented, exportable relational database, selected only after legal, location, cost, backup, and operational checks.
4. **Protected EAGLE storage:** private object/file storage or protected server-side delivery, never the public website directory.
5. **Payment adapter:** a replaceable integration layer; the account system should store order and entitlement records without depending on one processor's internal data model.
6. **Email delivery:** a replaceable transactional email service, with a documented fallback and domain authentication.
7. **Independent backups:** copies outside the primary GitHub account and outside the production server.

The public site should continue to work if the account service is temporarily unavailable. The account service should be replaceable without rewriting public lessons.

## 4. Provider-neutral design rules

- Keep source code, lesson content, media rights records, and configuration in documented formats.
- Keep secrets out of Git, static assets, browser JavaScript, and public build output.
- Use environment variables or the selected host's secret manager for server credentials.
- Keep production data exports in documented formats such as SQL dumps and CSV/JSON where appropriate.
- Use standard PostgreSQL tools if PostgreSQL is selected.
- Avoid proprietary database features unless there is a documented migration path.
- Keep payment-provider identifiers in adapter fields; do not make them the primary internal order IDs.
- Use a project-controlled domain when financially practical; keep DNS access under the owner's control.
- Maintain a written inventory of providers, accounts, renewal dates, data locations, and recovery steps.
- Do not use a provider merely because it is popular. Evaluate legal availability, service terms, jurisdiction, support, cost, export, and recovery.

## 5. Data protection and jurisdiction gate

Before production registration is opened, document:

- what personal data is collected and why;
- the legal entity/person acting as data controller or operator;
- the primary and backup data locations;
- who can access the data, including support and infrastructure personnel;
- whether data is transferred or remotely accessed across borders;
- retention, deletion, incident response, and learner-request procedures;
- applicable localisation, privacy, consumer, tax, and electronic-commerce obligations.

For Russian citizens' personal data, assess Russian localisation requirements and the exact data flow before selecting production infrastructure. For people in the EU/EEA, assess GDPR territorial scope and international-transfer rules before offering accounts or paid services. These questions require jurisdiction-specific legal review; this roadmap is not a legal opinion.

Do not use a foreign-region test database for real learner personal data merely because it is easy to configure. Synthetic test accounts only until the review is complete.

## 6. Backup and recovery policy

### Minimum backup layers

- **Source code:** GitHub plus an independent local or second-provider mirror.
- **Lesson content:** source files plus a periodic archive outside the source-code provider.
- **Database:** scheduled encrypted backups, with access restricted to the owner and authorised administrators.
- **Private EAGLE files:** a separate backup from the public website build.
- **Configuration:** documented, secret-free deployment configuration; secrets stored separately and recoverable through controlled account procedures.

### Initial recovery targets

These are proposed targets to test, not guarantees:

| Item | Initial target |
|---|---|
| Public website source | Restore from independent mirror within 1 working day |
| Public site deployment | Rebuild from source and documented instructions |
| Account database | Daily backup before public launch; test restore at least quarterly |
| EAGLE private files | Backup after every major content release and at least weekly |
| Credentials | Owner-controlled recovery method; no secrets stored in repository |

A backup is not considered reliable until a restore test has succeeded.

## 7. Phased implementation

### Phase 0 — Document and inventory (now; no spending)

- Preserve the existing Astro site and current GitHub Pages deployment.
- Keep this roadmap and the Independence Charter in the repository.
- Inventory public routes, build steps, external image/audio sources, and deployment settings.
- Identify all files that are original AEM work versus third-party material.
- Record current repository and account ownership/recovery arrangements.
- Do not introduce a database, authentication vendor, or payment provider yet.

**Exit criteria:** owner can identify the source, build, publish, and recover the public site.

### Phase 1 — Independent source and content backup (low or no cost)

- Create an independent mirror of the Git repository under owner control, or a verified local bare clone plus an offline copy.
- Export the source repository periodically.
- Keep a separate archive of lesson content and rights/source records.
- Write a short restore guide and test a clean build from the backup.
- Keep GitHub Pages as the current publisher while the fallback is tested.

**Exit criteria:** AEM can be rebuilt without relying on the original GitHub Actions run history.

### Phase 2 — Domain and hosting portability (only when affordable)

- Select a project-controlled domain only after comparing renewal price, transfer policy, DNS controls, and registrar terms.
- Keep DNS records documented and exportable.
- Test deployment of the same static Astro build to a second compatible host.
- Do not switch production traffic until the alternate deployment is verified.
- Keep a rollback path to the current site during any migration.

**Exit criteria:** the public site can be served from a second provider without content changes.

### Phase 3 — Account-service prototype (synthetic data only)

- Build a separate account application using a maintained authentication framework.
- Use test identities only.
- Implement registration, email verification, sign-in, sign-out, password reset, and account deletion workflow.
- Use a portable database schema and documented migrations.
- Add server-side access checks and deny access by default.
- Do not expose private EAGLE files or accept payments in this phase.

**Exit criteria:** authentication and authorisation tests pass; database export and restore are demonstrated.

### Phase 4 — Production data and protected library readiness

- Complete legal and privacy review for the actual operator and target markets.
- Select primary database and private storage based on jurisdiction, terms, support, backups, total cost, and portability.
- Publish privacy notice and account terms before collecting real learner data.
- Implement data minimisation, retention, deletion, access logging, and incident response.
- Test active, expired, refunded, and cancelled entitlement states.
- Test that public URLs cannot retrieve private EAGLE files.

**Exit criteria:** documented legal and technical controls are approved before real registration.

### Phase 5 — Payment integration and limited launch

- Verify seller eligibility and customer-country coverage with the payment provider.
- Use a provider-hosted payment flow where suitable, so AEM does not handle card data.
- Verify payment status server-side before granting membership.
- Keep internal order IDs and entitlement rules independent of the processor.
- Test refunds, chargebacks, cancellations, reconciliation, and receipts.
- Start with a small, clearly defined customer group and expand only after operational review.

**Exit criteria:** a complete test purchase, entitlement, expiry, refund, and support workflow is demonstrated.

## 8. Provider selection scorecard

Score each candidate from 1 (poor) to 5 (strong). Do not select a provider based only on price.

| Criterion | What to verify |
|---|---|
| Legal availability | Can the owner lawfully register, pay, and use the service? |
| Data location | Where are primary data, backups, logs, and support access located? |
| Exportability | Can data and files be exported in standard formats? |
| Portability | Can the application run elsewhere without a full rewrite? |
| Backup and restore | Are backups available, and can a restore be tested? |
| Security | MFA, access controls, updates, encryption, incident notices |
| Reliability | Published service status, support response, recovery options |
| Total cost | Setup, monthly use, traffic, storage, email, backups, taxes, renewal |
| Owner control | Can the owner retain administrator access and recover the account? |
| Exit terms | Can the service be cancelled and data retrieved before deletion? |

Re-check service terms and legal availability before any production commitment. Do not rely on an old comparison or marketing page.

## 9. What AEM will not do

- It will not put passwords, API secrets, service-role keys, or payment credentials in the public repository.
- It will not store paid EAGLE files in the public Astro output.
- It will not rely on client-side JavaScript alone to authorise paid access.
- It will not collect real learner data in an unreviewed test environment.
- It will not assume that a server in another country removes the owner's legal obligations.
- It will not purchase infrastructure or a domain without the owner's approval.
- It will not migrate the public site until a tested fallback and rollback plan exist.
- It will not confuse technical independence with immunity from applicable law.

## 10. Immediate next actions

1. Confirm the current public website and deployment are healthy.
2. Create and verify an independent repository backup.
3. Add a concise restore guide for the Astro site.
4. Audit the current site for third-party services and external assets.
5. Keep account registration, private storage, and payments disabled until their separate readiness gates are met.

---

## Guiding principle

**AEM must be portable by design, recoverable in practice, and controlled by its owner. No single supplier should become the only place where the project can exist.**

**Build independence in stages. Preserve what already works. Spend only when a verified need justifies it.**
