# HoodToHood — Implementation Plan

**Product:** HoodToHood  
**Product focus:** On-demand petrol and diesel delivery  
**Secondary feature:** Screened mechanic/service enquiries  
**Document purpose:** Source of truth for phase-by-phase AI-assisted implementation.

---

## 1. Start here

This document is the implementation instruction manual for HoodToHood. The agent must read this section, Section 2, the latest `docs/PRD.md`, and every available design file in `docs/designs/` before changing code.

### 1.1 Product goal

Build a mobile-first platform that lets customers request petrol or diesel delivery to an eligible location, receive and confirm a transparent quotation, and track fulfilment by an approved delivery partner. Administrators manage partner approval, service areas, operational issues, and audit records.

Fuel delivery is the core product. Mechanic discovery and service enquiries are secondary and must not delay or replace the core fuel-delivery journey.

### 1.2 First milestone

The first complete end-to-end milestone is:

1. A customer registers or signs in.
2. The customer creates a fuel request with a supported fuel type, positive quantity, valid delivery address, contact number, and delivery timing.
3. The backend validates coverage and availability and calculates an itemised quote.
4. The customer reviews and explicitly confirms the quote.
5. An approved delivery partner accepts the assigned request.
6. The partner moves the order through the permitted dispatch states.
7. The partner submits the required fulfilment evidence.
8. The order is marked delivered only after server-side validation.
9. The customer sees the verified delivery status and status history.

Do not treat a static screen, mock response, or frontend-only interaction as a completed workflow.

### 1.3 Repository source of truth

The expected repository layout is:

```text
hoodtohood/
├── IMPLEMENTATION_PLAN.md
├── .gitignore
├── .env.example
├── docs/
│   ├── PRD.md
│   └── designs/
│       ├── S1.png
│       ├── S2.png
│       ├── S3.png
│       ├── S4.png
│       ├── S5.png
│       ├── S6.png
│       ├── P1.png
│       ├── A1.png
│       └── M1.png
└── [application source folders created during Phase 2]
```

The current supplied reference screens are included in `docs/designs/` in this package. The latest approved PRD was not supplied with the screenshots or this request. Add the actual approved PRD as `docs/PRD.md` before starting the coding agent. Do not treat this implementation plan as a replacement for the PRD.

### 1.4 Required first action

Before writing code, inspect the repository and report:

- Which required files and design IDs are present or missing.
- The existing framework, package manager, scripts, database setup, and deployment configuration, if any.
- Whether the repository already contains working code that must be preserved.
- Any conflict between the PRD, implementation plan, designs, and existing code.

If a required source is missing or contradictory, stop and ask the owner. Do not silently invent a decision.

### 1.5 Build approach

Build one phase at a time. Use test-driven development (TDD): write or update the failing tests first, implement the smallest complete change, then run the full required checks. At the end of each phase, provide manual verification steps, report test results, commit using the phase commit message, and stop for approval.

The agent must not begin the next phase until the owner explicitly says: **Start Phase N**.

---

## 2. Rules for the agent

These rules are mandatory for every AI coding agent working in this repository.

1. **Read before coding.** Read `IMPLEMENTATION_PLAN.md`, `docs/PRD.md`, and all relevant files in `docs/designs/` before implementation.
2. **Follow the plan.** Implement the phases in order. Do not skip, combine, or silently reorder phases.
3. **TDD is mandatory.** Write failing tests for the intended behaviour before implementing it. Then implement and run the relevant tests.
4. **One phase at a time.** Do not start another phase until the owner explicitly types `Start Phase N`.
5. **Stop at phase boundaries.** At the end of each phase, summarise work, list manual checks, show test/check results, commit the phase, and wait.
6. **Do not guess.** If a requirement, business rule, design, provider, price, legal obligation, or acceptance criterion is unclear, add it to Section 18 and ask the owner.
7. **Do not invent integrations.** Do not claim that maps, GPS, SMS, email, payments, live tracking, or partner verification work unless the integration is implemented and tested.
8. **Do not invent production data.** Sample addresses, prices, phone numbers, partner names, licences, and order references in designs are illustrative only. Use clearly labelled development seed data.
9. **Do not weaken tests.** Never delete, skip, loosen, or rewrite a failing test merely to make CI pass. Explain the failure and fix the underlying issue.
10. **Do not bypass permissions.** Enforce customer, partner, and administrator access on the backend and database. Frontend hiding is not authorisation.
11. **Protect secrets.** Never commit `.env`, credentials, private keys, service-role keys, access tokens, or real customer data. Only safe placeholders belong in `.env.example`.
12. **Preserve existing work.** Inspect existing code and migrations before changing them. Do not replace working project structure or delete files without explaining why and receiving approval where the change is destructive.
13. **Keep scope controlled.** Do not add features that are not in the PRD or this plan. Record proposed extras in Section 18 instead.
14. **Use the exact screen IDs.** When a required design is missing, stop and tell the owner its ID from Section 7.3. Do not substitute another screen.
15. **Keep documentation current.** Update API documentation, setup instructions, migration notes, and tests when relevant.
16. **Run the full check.** At minimum run install/lockfile validation, lint, typecheck, unit/integration tests, and production build where configured.
17. **No false completion claims.** Distinguish implemented, tested, manually verified, mocked, and unfinished functionality.
18. **Owner approval controls progress.** The owner reviews each phase and decides whether the agent may proceed.

### 2.1 Required phase-end report

At the end of every phase, provide:

- Phase name and scope completed.
- Files and database migrations added or changed.
- Tests added first and what behaviour they cover.
- Commands run and their actual results.
- Manual checks the owner must perform.
- Known limitations and unresolved questions.
- Commit hash and commit message.
- Confirmation that the agent has stopped and is waiting for approval.

### 2.2 Required commit convention

Use the phase-specific commit message listed in the implementation phases. If the repository has an established commit convention, report the conflict and ask before changing the convention.

---

## 3. Product Overview

HoodToHood is a mobile-first fuel delivery platform that allows
customers to request petrol or diesel at a verified delivery location. A
customer selects a fuel grade and quantity, confirms a delivery address
and contact number, chooses an available delivery window, reviews a
quotation, and submits the request.

An authorised fuel-delivery partner receives assigned requests, accepts
or declines them, prepares the order, updates its delivery status, and
records evidence when the delivery is complete. Customers can follow the
order lifecycle from their account.

The platform also includes administration tools for approving delivery
partners, managing service areas, reviewing issues, and auditing
important actions. A mechanic-finder and service-enquiry workflow is
included as a secondary feature. It must not distract from or delay the
core fuel-delivery product.

### 3.1 Product priorities

  -----------------------------------------------------------------------
  Priority                Capability              Description
  ----------------------- ----------------------- -----------------------
  Must                    Customer access         Customer registration,
                                                  sign-in, password
                                                  reset, and account
                                                  management

  Must                    Fuel request            Petrol/diesel
                                                  selection, quantity,
                                                  delivery address,
                                                  contact number, and
                                                  timing

  Must                    Availability and        Validate service
                          quotation               coverage and dispatch
                                                  availability, then
                                                  calculate an itemised
                                                  quote

  Must                    Order confirmation      Let the customer review
                                                  and confirm the quoted
                                                  request

  Must                    Partner dispatch        Assign requests to
                                                  approved partners and
                                                  allow them to accept or
                                                  decline

  Must                    Order lifecycle         Record accepted,
                                                  preparing, on-the-way,
                                                  and delivered events

  Must                    Customer order tracking Show current status,
                                                  order summary, and
                                                  chronological status
                                                  history

  Must                    Admin controls          Approve/suspend
                                                  partners, manage
                                                  service areas, review
                                                  issues, and audit
                                                  changes

  Must                    Security and compliance Role-based access,
                          controls                partner verification,
                                                  protected customer
                                                  data, and auditable
                                                  dispatch actions

  Should                  Customer support        Submit and review
                                                  support cases linked to
                                                  an account or order

  Should                  Vehicle management      Save vehicles for
                                                  faster repeat orders

  Could                   Mechanic finder         Find screened mechanics
                                                  and submit a service
                                                  enquiry

  Could                   Operational             Notifications, live map
                          enhancements            tracking, reporting,
                                                  and partner performance
                                                  dashboards
  -----------------------------------------------------------------------

**Core product rule:** Fuel delivery is the primary service. Mechanic
assistance is secondary and must remain clearly separated from emergency
roadside rescue. The app must direct users to emergency services for
immediate safety emergencies.

------------------------------------------------------------------------

## 4. Users, Roles, and Permissions

The system must enforce permissions on the server and database. Hiding a
button in the frontend is not sufficient access control.

  -----------------------------------------------------------------------
  Role                    Main responsibilities   Access boundaries
  ----------------------- ----------------------- -----------------------
  Customer                Register, manage        Can access only their
                          profile and vehicles,   own profile, vehicles,
                          request fuel, review    orders, and support
                          quotes, track orders,   cases
                          and submit support      
                          cases                   

  Delivery partner        View assigned requests, Can access only
                          accept/decline eligible requests assigned to
                          requests, update        their approved partner
                          dispatch progress, and  organisation
                          submit fulfilment       
                          evidence                

  Partner manager         Manage partner staff    Limited to their own
  (optional)              and operational         partner organisation
                          availability            

  Administrator           Approve/suspend         Administrative actions
                          partners, manage        require explicit
                          service areas, review   permissions and must be
                          orders and issues, and  audited
                          inspect audit history   

  Mechanic/service        Receive relevant        Can access only
  provider                service enquiries and   enquiries routed to
                          respond to them         them, subject to
                                                  provider verification

  Support staff           Review and respond to   Cannot approve partners
  (optional)              customer support cases  or alter protected
                                                  dispatch records unless
                                                  separately authorised
  -----------------------------------------------------------------------

### 4.1 Authentication and account rules

-   Customers can register through the customer-facing registration
    flow.
-   Partner accounts are created or invited through an
    administrator-controlled process.
-   Partner access remains blocked until the partner organisation and
    required compliance information are approved.
-   Administrative access is restricted and must not be available
    through public customer registration.
-   Provide secure password reset through a verified contact channel.
-   Store passwords only through a trusted authentication provider or
    secure password hashing; never store plaintext passwords.
-   Apply session expiry, secure cookies/token handling, rate limits,
    and login abuse protection.
-   Verify email addresses and phone numbers where required by the
    chosen authentication and notification services.

------------------------------------------------------------------------

## 5. Application Screens and Functional Requirements

The supplied screenshots are the UI reference for the following screens.
They describe the intended experience and example states; they do not
prove that backend services, payment processing, mapping, or regulatory
approvals already exist.

### 5.1 Customer sign-in and registration

**Reference:** HoodToHood sign-in screen.

Requirements: - Display the HoodToHood brand and the description
"On-Demand Dispatch & Mobile Fuel Delivery". - Provide Sign In and
Register modes. - Sign-in fields: email address and password. - Include
password visibility toggle and "Forgot password?" action. - Validate
required fields and display clear inline errors. - Show loading,
validation error, offline, and success feedback. - Customer registration
is available from this screen. - Explain that partner accounts are
created or approved by administrators and that admin access is
restricted. - Display service/gateway health only when backed by a real
health check; do not show a hardcoded "active" status.

Acceptance criteria: - A valid customer can register, verify their
account where configured, and sign in. - Invalid credentials produce a
safe, understandable error without revealing whether an email exists. -
A customer cannot register as an administrator or self-approve as a
delivery partner. - Password reset requests use the verified recovery
channel.

### 5.2 Customer home

**Reference:** Customer home screen.

Requirements: - Header with brand, My Orders, and account navigation. -
A dispatch availability banner showing a real operational status and a
clearly labelled estimated dispatch time when data exists. - Primary
"Order Fuel" action. - A short explanation of mobile fuel delivery. - A
step indicator showing the fuel-order process. - A secondary "Find a
Mechanic" entry point. - Recent Activity with a link to all orders and a
repeat-order shortcut. - Safety information explaining that deliveries
follow the applicable safety procedures. - Bottom navigation: Order,
Orders, Vehicles, Account.

Acceptance criteria: - The home screen shows current availability from
backend data, not a hardcoded status. - Recent activity is limited to
the signed-in customer. - Re-ordering copies eligible previous order
details into a new draft; it never silently submits a new order. - The
mechanic feature remains visually secondary to fuel ordering.

### 5.3 Fuel request setup

**Reference:** Order Fuel --- Step 1 of 3.

Required fields: 1. Fuel type: Petrol or Diesel. 2. Quantity in litres;
must be greater than zero and within configured operational limits. 3.
Delivery address, selected by map/location or entered manually. 4.
Customer contact mobile number. 5. Delivery timing: next available
dispatch window or a supported scheduled window.

Requirements: - Clearly state that delivery is limited to configured
coverage areas. - Validate that the requested quantity and fuel type are
supported. - Request location permission only when the customer chooses
to use current location. - Allow manual address entry when location
permission is denied or unavailable. - Geocode and validate the address
where a mapping provider is integrated. - Confirm that the address falls
inside an active service area before proceeding. - Display the selected
address and a clear location-confirmation state. - For scheduled
delivery, show only slots returned as available by the dispatch
service. - Explain that checking availability temporarily reserves or
checks a dispatch window only if that reservation is actually
implemented. - Do not imply that a request is accepted merely because
availability was checked.

Acceptance criteria: - Quantity values of zero, negative values, invalid
text, and values outside configured limits are rejected. - The customer
cannot proceed without the required delivery details. - A location
outside an active service area receives a clear unavailable message. -
Manual address entry remains usable without GPS permission. - The
selected fuel, quantity, address, phone number, and timing are retained
when the customer returns to modify the draft.

### 5.4 Availability and quotation

**Reference:** Quote & Confirmation --- Step 3 of 3.

Requirements: - Generate a unique request tracking reference. -
Revalidate service-area eligibility and dispatch availability before
showing a final quote. - Show verified request details: fuel grade and
quantity, delivery destination, dispatch timing, and contact mobile. -
Display an itemised quotation with fuel subtotal, dispatch fee, taxes or
other applicable charges, and total payable. - Explain what is included
in the quotation. - Clearly state when payment is or is not collected at
this stage. - Allow the customer to modify the draft before
confirmation. - Set an expiry time for quotes if prices or dispatch
availability can change. - Recalculate the quote if the customer changes
fuel type, volume, destination, or timing. - Do not hardcode sample
prices from the reference image. Prices must come from configured,
auditable pricing data.

Acceptance criteria: - The quote total equals the sum of its line
items. - The backend, not the browser, calculates and validates the
final quote. - The customer sees a price-change or expired-quote warning
if the quote is no longer valid. - A request cannot be confirmed against
an expired or invalid quote. - The customer must explicitly confirm the
request.

### 5.5 Order tracking

**Reference:** Order status screen.

Requirements: - Display order reference, submission date/time, current
status, and latest verified update. - Provide a refresh action. - Show
an order summary: fuel item and volume, delivery location, and
authorised amount/quoted total as applicable. - Show a chronological
status history. - Support the defined lifecycle: - Pending - Accepted -
Preparing - On the way - Delivered - Declined - Cancelled (only where
policy and lifecycle rules permit) - Failed / Requires support (where
operationally needed) - Explain cancellation restrictions when a partner
has already accepted or departed. - Display the source and timestamp of
status updates. - Use push, SMS, email, or in-app notifications only
after the relevant integration is configured. - If live GPS tracking is
not available, show verified status updates and do not imply that a live
vehicle location is being tracked.

Acceptance criteria: - Customers can see only their own orders. - Every
status change creates a timestamped history event. - Invalid status
transitions are rejected by the backend. - Refresh retrieves current
server state. - A stale or offline screen is clearly identified and does
not present cached data as live.

### 5.6 Customer account and support

**Reference:** Account screen.

Requirements: - Show customer profile and verification indicators. -
Allow customers to update permitted contact details. - Provide a secure
password reset action. - Provide a support form linked to an order
reference where possible. - Validate the issue description and enforce a
minimum useful length. - Show recent support cases with case reference,
linked order, status, summary, and date. - Support case statuses such as
Submitted, Under Review, Awaiting Customer, Resolved, and Closed. -
Avoid exposing internal notes or other customers' cases.

Acceptance criteria: - Customers can update only their own editable
profile fields. - Support cases are linked to the authenticated
customer. - The customer can see case status and public responses, but
not internal administrative notes. - Support submission failures are
recoverable without losing the entered description.

### 5.7 Partner dispatch dashboard

**Reference:** Partner Dispatch --- Partner Requests.

Requirements: - Display the verified partner identity,
licence/compliance summary, and current operational state. - Display
only requests assigned to the partner organisation. - Show request
reference, fuel type, volume, dispatch window, driver readiness
requirements, and delivery address. - Allow an eligible partner user to
accept or decline a pending request. - Enforce the rule that a declined
request cannot later be marked accepted unless a specifically authorised
reassignment workflow creates a new assignment. - Show active dispatch
orders and their lifecycle progression. - Allow status updates only in
the correct sequence. - Require fulfilment evidence before marking an
order Delivered. - Capture the evidence reference, meter slip/receipt
reference or other approved proof, completion note, and required
checklist confirmation. - Record who performed each action and when. -
Provide safeguards against duplicate acceptance, duplicate delivery
completion, and updates to unassigned requests.

Acceptance criteria: - A partner cannot view or act on another partner's
requests. - Only approved and active partners can accept requests. -
Concurrent acceptance attempts cannot assign the same request to
multiple partners. - An order cannot be marked Delivered without the
required evidence fields and checklist. - Every acceptance, decline,
status update, and completion action is auditable.

### 5.8 Administrator console

**Reference:** Admin Controls.

Requirements: - Provide protected administrator access. - Organise
administration into areas such as Approvals, Orders, Areas, and
Issues. - Show partner applications awaiting audit. - Display partner
licence information, hazardous-material handling category where
applicable, commercial liability insurance details, expiry dates, and
compliance assessment status. - Allow authorised administrators to
approve, reject, or suspend a partner. - Require a reason for rejection
or suspension. - Prevent unapproved partners from accepting live
requests. - Manage service areas and operational availability. - Review
orders, customer issues, partner issues, and support escalations. -
Maintain an append-only audit trail for privileged actions. - Record
actor identity, action, target record, timestamp, and relevant
before/after values. - Apply least-privilege permissions to
administrator roles.

Acceptance criteria: - Every administrative action is authorised on the
server. - Approval cannot be completed while required verification
information is missing or expired. - Suspended partners immediately lose
the ability to accept new requests. - Audit records cannot be edited or
deleted through ordinary application functions. - Administrators can
filter and inspect audit events.

### 5.9 Mechanic finder and service enquiry

**Reference:** Mechanic / roadside assistance screen.

This is a secondary, non-emergency service enquiry feature.

Requirements: - Allow a customer to select a vehicle issue category and
operating area. - Search screened providers by issue category, sector,
and service radius. - Display provider name, screening status,
specialisations, and service area. - Allow the customer to prepare and
submit an enquiry to a selected provider. - Capture issue description
and customer contact details. - Explain that submitting an enquiry is
not a confirmed booking. - Display enquiry status where provider
responses are supported. - Show a prominent safety notice directing
users to emergency services for immediate danger or life-threatening
situations. - Do not present the mechanic service as a replacement for
emergency response or guaranteed roadside rescue.

Acceptance criteria: - Only screened and active providers appear in
customer results. - Enquiries are routed only to the selected provider
or authorised provider group. - The customer is told clearly that an
enquiry does not guarantee availability or a booking. - Emergency
guidance remains visible and unambiguous.

------------------------------------------------------------------------

## 6. System State and Error Handling

The reference screens include a System State Simulator. This is useful
for development, QA, and demonstrations, but it must not become a
production control that lets users fabricate real order or service
states.

### 6.1 Required UI states

  -----------------------------------------------------------------------
  State                               Expected behaviour
  ----------------------------------- -----------------------------------
  Normal                              Display current valid data and
                                      allow permitted actions

  Empty                               Show a helpful empty state and the
                                      next available action

  Loading                             Show progress, disable duplicate
                                      submissions, and preserve entered
                                      data

  Validation error                    Identify the invalid field and
                                      explain how to correct it

  General error                       Explain that the action failed and
                                      provide a safe retry path

  Offline                             Clearly identify connectivity loss
                                      and avoid claiming that a write
                                      succeeded

  Success                             Confirm only after the server has
                                      acknowledged the action

  Price changed                       Show the updated quote and require
                                      customer review before confirmation

  Declined                            Explain the outcome and whether a
                                      new request or reassignment is
                                      possible

  Pending                             Show that the request is awaiting
                                      partner action

  Delivered                           Show verified completion details
                                      and evidence status
  -----------------------------------------------------------------------

### 6.2 Simulator rules

-   Place simulator controls behind a development/QA feature flag or a
    non-production environment.
-   Simulator actions must use mock data and must never mutate
    production orders.
-   Production status is always derived from backend records and
    authorised events.
-   Include tests for each major loading, empty, error, offline,
    success, and validation state.
-   Prevent repeated clicks from creating duplicate requests or support
    cases.

------------------------------------------------------------------------

## 7. Screen design inventory

The screenshots supplied for HoodToHood define the visual reference for the corresponding application screens. The IDs below are the source of truth for filenames and agent requests.

### 7.1 Design handling rules

- Keep exported reference files in `docs/designs/`.
- Preserve the exact filenames listed in Section 7.3.
- Do not rename, overwrite, or substitute a design without updating this section and receiving owner approval.
- The screenshots are visual references, not proof that the example data, prices, addresses, compliance claims, or integrations are real.
- Build responsive layouts that follow the reference hierarchy and interaction patterns while keeping accessibility, validation, and real backend state.
- If a screen is missing, unreadable, or materially different from the requirements, stop and ask the owner for that screen ID.

### 7.2 Screen groups

- **S screens:** Customer-facing fuel delivery and account journey.
- **P screens:** Delivery partner operations.
- **A screens:** Administrator operations.
- **M screens:** Mechanic/service enquiry feature.

### 7.3 Exact screen IDs and filenames

| Screen ID | Exact filename | Screen / purpose | Main requirements |
|---|---|---|---|
| S1 | `S1.png` | Customer sign-in and registration | Sign in, register, password reset, password visibility, account access notice, auth states |
| S2 | `S2.png` | Customer home | Dispatch availability, Order Fuel primary action, recent activity, mechanic entry point, safety notice, bottom navigation |
| S3 | `S3.png` | Fuel request setup | Petrol/diesel, litres, delivery address, current location/manual entry, phone, delivery timing, availability check |
| S4 | `S4.png` | Quote and confirmation | Request reference, verified request details, itemised quote, modify action, explicit confirmation |
| S5 | `S5.png` | Order tracking | Order reference, current status, order summary, status history, refresh, cancellation policy |
| S6 | `S6.png` | Customer account and support | Profile, contact details, password reset, support request, recent support cases |
| P1 | `P1.png` | Partner dispatch | Partner identity, assigned requests, accept/decline, active order lifecycle, fulfilment evidence |
| A1 | `A1.png` | Administrator console | Partner approvals, reject/suspend, compliance review, service areas, issues, audit trail |
| M1 | `M1.png` | Mechanic finder and service enquiry | Safety notice, issue category, area, screened providers, provider details, enquiry submission |

**Important:** The nine supplied screenshots have been copied into `docs/designs/` using these exact filenames. The implementation agent must refer to this table when requesting a missing design.

---

## 8. Suggested Technical Architecture

The following stack carries forward the previously discussed HoodToHood
direction. Exact vendors and deployment services can be selected during
the foundation phase.

  -----------------------------------------------------------------------
  Layer                   Proposed technology     Responsibility
  ----------------------- ----------------------- -----------------------
  Customer and partner    React, TypeScript,      Responsive mobile-first
  frontend                Tailwind CSS            user interfaces

  Admin frontend          React, TypeScript,      Protected operational
                          Tailwind CSS            and administration
                                                  screens

  Backend API             Node.js and Express     Authentication
                                                  integration, business
                                                  rules, dispatch,
                                                  pricing, and workflows

  Database                PostgreSQL              Users, partners,
                                                  service areas, quotes,
                                                  orders, status events,
                                                  and audit records

  Mapping                 Google Maps or Mapbox   Address search,
                                                  geocoding, distance
                                                  calculations, and maps

  Real-time updates       WebSockets or a managed Order status and
                          real-time service       dispatch updates

  Notifications           Email/SMS/push provider Customer and partner
                          selected during         notifications
                          implementation          

  Payments                South African payment   Secure payment
                          gateway selected after  authorisation and
                          payment-flow            reconciliation if
                          requirements are        online payment is
                          confirmed               enabled

  Hosting                 Managed application     Production deployment,
                          hosting and managed     secrets, backups, and
                          PostgreSQL              monitoring

  Testing                 Unit, API/integration,  Verify business rules
                          and browser end-to-end  and complete user
                          tests                   journeys
  -----------------------------------------------------------------------

### 8.1 Architecture principles

-   Keep business rules in the backend, not only in frontend components.
-   Use a documented API contract and validate all incoming data.
-   Separate customer, partner, and administrator permissions.
-   Use database transactions for quote confirmation, partner
    acceptance, and delivery completion.
-   Use idempotency keys for operations that may be retried.
-   Store money as integer minor units (for example, cents) with an
    explicit currency code.
-   Store timestamps in UTC and display them in the user's local
    timezone.
-   Keep secrets and privileged keys on the server; never expose them in
    frontend bundles.
-   Use structured logs, health checks, backups, and error monitoring.
-   Design integrations behind service interfaces so mapping, messaging,
    and payment providers can be changed without rewriting core business
    logic.

------------------------------------------------------------------------

### 8.2 Required project structure

Use the following monorepo structure as the target structure for HoodToHood. Create folders as their corresponding phase begins; do not create empty placeholder files merely to make the tree look complete. If the repository already has a working equivalent, inspect it and preserve it rather than duplicating folders.

```text
hoodtohood/
├── client/                         # React customer, partner and admin web app
│   ├── public/                     # Static public assets
│   ├── src/
│   │   ├── app/                    # App bootstrap, providers and global setup
│   │   ├── assets/                 # Imported images, icons and fonts
│   │   ├── components/
│   │   │   ├── ui/                 # Reusable buttons, inputs, dialogs, badges
│   │   │   ├── layout/             # Headers, navigation, page shells
│   │   │   └── feedback/           # Loading, empty, error and offline states
│   │   ├── features/
│   │   │   ├── auth/               # Sign in, registration, password reset
│   │   │   ├── customer-home/      # Customer dashboard and recent activity
│   │   │   ├── fuel-orders/        # Fuel request form, quote and confirmation
│   │   │   ├── order-tracking/     # Order status, history and receipts
│   │   │   ├── vehicles/           # Customer vehicle management
│   │   │   ├── account/            # Profile and contact information
│   │   │   ├── support/            # Support requests and case history
│   │   │   ├── partner/            # Partner queue and dispatch screens
│   │   │   ├── admin/              # Admin console and approval screens
│   │   │   └── mechanics/          # Mechanic search and service enquiries
│   │   ├── hooks/                  # Shared React hooks
│   │   ├── lib/                    # Frontend utilities and configuration
│   │   ├── routes/                 # Route definitions and route guards
│   │   ├── services/               # Typed API client and frontend integrations
│   │   ├── state/                  # Shared client state, only when needed
│   │   ├── styles/                 # Global styles and Tailwind entry point
│   │   ├── types/                  # Shared frontend TypeScript types
│   │   └── tests/                  # Test setup and cross-feature tests
│   ├── .env.example                # Safe client environment variable examples
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts              # If Vite is selected
│
├── server/                         # Node.js + Express API
│   ├── src/
│   │   ├── app.ts                  # Express app configuration
│   │   ├── server.ts               # HTTP server startup
│   │   ├── config/                 # Environment parsing and app config
│   │   ├── middleware/             # Auth, role checks, validation, errors
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── customers/
│   │   │   ├── vehicles/
│   │   │   ├── fuel-products/
│   │   │   ├── service-areas/
│   │   │   ├── availability/
│   │   │   ├── pricing/
│   │   │   ├── quotes/
│   │   │   ├── orders/
│   │   │   ├── dispatch/
│   │   │   ├── partners/
│   │   │   ├── fulfilment/
│   │   │   ├── support/
│   │   │   ├── mechanics/
│   │   │   ├── notifications/
│   │   │   ├── payments/           # Only after payment flow is approved
│   │   │   └── admin/
│   │   ├── integrations/           # Maps, email, SMS, payments adapters
│   │   ├── database/               # DB client, repositories and transactions
│   │   ├── jobs/                   # Background jobs, if required
│   │   ├── utils/                  # Server-only shared utilities
│   │   └── types/                  # Server TypeScript types
│   ├── tests/
│   │   ├── unit/
│   │   ├── integration/
│   │   └── fixtures/
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── database/
│   ├── migrations/                 # Ordered, version-controlled migrations
│   ├── seeds/
│   │   ├── development/            # Clearly fake local development data
│   │   └── test/                   # Deterministic automated-test data
│   ├── schema/                     # Optional schema snapshots or diagrams
│   └── README.md                   # Migration and database setup instructions
│
├── docs/
│   ├── PRD.md                      # Latest owner-approved product requirements
│   ├── IMPLEMENTATION_PLAN.md      # Optional copy; root file is authoritative
│   ├── designs/
│   │   ├── S1.png
│   │   ├── S2.png
│   │   ├── S3.png
│   │   ├── S4.png
│   │   ├── S5.png
│   │   ├── S6.png
│   │   ├── P1.png
│   │   ├── A1.png
│   │   └── M1.png
│   ├── API.md                      # API routes, payloads and error formats
│   ├── DATA_MODEL.md               # Tables, relationships and constraints
│   ├── TEST_PLAN.md                # Test cases and manual verification
│   ├── OPERATIONS.md               # Deployment, support and incident runbook
│   └── decisions/                  # Approved architecture/product decisions
│
├── tests/
│   └── e2e/                        # Browser-based full user journey tests
│
├── .github/
│   └── workflows/
│       └── ci.yml                  # Lint, typecheck, tests and build
│
├── .gitignore
├── .env.example                    # Safe root-level environment template
├── package.json                    # Root scripts/workspaces if monorepo is used
├── package-lock.json               # Or the selected package manager lockfile
├── README.md
└── IMPLEMENTATION_PLAN.md          # Required authoritative plan at repository root
```

#### 8.2.1 Folder ownership

| Location | What belongs there | What must not go there |
|---|---|---|
| `client/src/features/` | User-facing screens and feature-specific components | Database credentials or server business rules |
| `client/src/components/ui/` | Reusable presentation components | Feature-specific API/database logic |
| `client/src/services/` | Typed calls to the backend | Privileged service keys or direct database admin access |
| `server/src/modules/` | Backend business rules, controllers, schemas and services | React components or browser-only code |
| `server/src/middleware/` | Authentication, authorisation, validation and error handling | UI state |
| `server/src/integrations/` | Provider adapters behind stable interfaces | Hardcoded secrets |
| `database/migrations/` | Ordered schema changes | Manual production-only changes that are not committed |
| `database/seeds/` | Fake, repeatable development/test data | Real customer or partner personal information |
| `docs/designs/` | Approved exported Stitch screens | Unapproved replacement designs |
| `tests/` | Automated browser end-to-end journeys | Production credentials or real personal data |
| `.github/workflows/` | CI automation | Secrets written directly into workflow files |

#### 8.2.2 Architecture boundaries

- The browser calls the HoodToHood API; business-critical operations are not implemented only in React.
- The API validates identity, role, ownership, request data, and business rules before reading or changing protected records.
- Database access is performed through server-side repositories or a documented data-access layer.
- The frontend must never contain database service-role keys, payment secrets, private API keys, or privileged credentials.
- External providers are accessed through adapters in `server/src/integrations/`; feature modules must not be tightly coupled to one provider's SDK.
- Keep customer, partner, and administrator route groups separate and protect both the frontend routes and backend endpoints.
- Keep tests close to the feature where practical, while retaining shared test setup in the designated test folders.
- If a technology choice changes the exact file names (for example `.ts` versus `.js`, or Vite versus another frontend build tool), update the tree and README after owner approval. Do not change the product requirements.

#### 8.2.3 Required root files

| File | Purpose |
|---|---|
| `IMPLEMENTATION_PLAN.md` | The agent's authoritative build instructions |
| `README.md` | Project overview, prerequisites, setup, scripts and deployment notes |
| `.gitignore` | Excludes `.env`, dependencies, build output, logs and local files |
| `.env.example` | Names and safe placeholders for required environment variables |
| `package.json` | Scripts and dependency/workspace definitions |
| Lockfile | Reproducible dependency installation |
| `docs/PRD.md` | Latest approved product requirements |
| `docs/designs/` | Exported Stitch screen references named using Section 7.3 |

The `.gitignore` must include `.env` and all real environment files. The repository may include `.env.example` only when it contains placeholders and no secrets. Never commit real credentials.


## 9. Initial Data Model

The following is a proposed logical model. Final columns, constraints,
and indexes should be agreed during Phase 2 and documented in database
migrations.

  -----------------------------------------------------------------------
  Entity                              Important fields / relationships
  ----------------------------------- -----------------------------------
  users                               id, auth_provider_id, email, phone,
                                      display_name, account_status,
                                      created_at

  user_roles                          user_id, role, organisation_id
                                      (nullable where appropriate)

  customer_profiles                   user_id, verification_status,
                                      contact_preferences

  vehicles                            id, customer_id, make, model,
                                      registration_number, colour, active

  partners                            id, legal_name, trading_name,
                                      status, contact_details

  partner_users                       partner_id, user_id, partner_role,
                                      active

  partner_compliance_documents        id, partner_id, document_type,
                                      reference, issued_at, expires_at,
                                      review_status

  service_areas                       id, name, boundary/geospatial
                                      definition, active

  fuel_products                       id, fuel_type, grade, active,
                                      operational_limits

  pricing_rules                       id, fuel_product_id,
                                      service_area_id, unit_price,
                                      dispatch_fee, effective_from,
                                      effective_to, active

  availability_windows                id, service_area_id, start_at,
                                      end_at, capacity, reserved_count,
                                      status

  fuel_requests                       id, customer_id, reference,
                                      fuel_product_id, quantity_litres,
                                      address, coordinates, phone,
                                      timing, status

  quotes                              id, fuel_request_id, currency,
                                      fuel_subtotal, dispatch_fee,
                                      tax_amount, total_amount,
                                      expires_at, status

  quote_items                         id, quote_id, description,
                                      quantity, unit_price, line_total

  partner_assignments                 id, fuel_request_id, partner_id,
                                      assigned_at, accepted_at,
                                      declined_at, status

  orders                              id, fuel_request_id, quote_id,
                                      customer_id, partner_id,
                                      order_reference, status,
                                      confirmed_at

  order_status_events                 id, order_id, previous_status,
                                      new_status, actor_user_id, note,
                                      occurred_at

  fulfilment_evidence                 id, order_id, partner_user_id,
                                      evidence_type, evidence_reference,
                                      completion_note, submitted_at

  support_cases                       id, customer_id, order_id,
                                      case_reference, description,
                                      status, created_at

  support_case_messages               id, support_case_id,
                                      sender_user_id, message,
                                      visibility, created_at

  mechanic_providers                  id, name, screening_status,
                                      specialisations, service_area,
                                      active

  service_enquiries                   id, customer_id, provider_id,
                                      vehicle_id, category, area,
                                      description, status, created_at

  notifications                       id, recipient_user_id, channel,
                                      template, delivery_status, sent_at

  audit_logs                          id, actor_user_id, action,
                                      entity_type, entity_id,
                                      before_data, after_data, created_at
  -----------------------------------------------------------------------

### 9.1 Data integrity rules

-   Use foreign keys for relationships and database constraints for
    valid values.
-   A request reference and order reference must be unique.
-   Quantity must be positive and comply with configured limits.
-   Quote totals must be calculated and validated by trusted backend
    logic.
-   A partner assignment must reference an approved partner.
-   A customer can read only their own private records.
-   A partner can read only requests and orders assigned to their
    organisation.
-   A delivered order must have the required fulfilment evidence.
-   Audit events for privileged actions must be append-only for
    application roles.
-   Define retention and deletion policies for personal information and
    operational evidence.

------------------------------------------------------------------------

## 10. Core Business Workflows

### 10.1 Fuel request lifecycle

1.  Customer signs in.
2.  Customer opens Order Fuel.
3.  Customer selects petrol or diesel and enters the required litres.
4.  Customer selects or enters a delivery address and contact number.
5.  System validates service-area coverage and delivery timing.
6.  Backend checks dispatch capacity and calculates a quote.
7.  Customer reviews the itemised quote.
8.  Customer confirms the request.
9.  Backend creates the order and makes it available for eligible
    partner assignment.
10. An approved partner accepts or declines the assigned request.
11. Partner prepares the order and updates the status.
12. Partner marks the order On the way when dispatch begins.
13. Partner records required fulfilment evidence.
14. Backend records Delivered and notifies the customer.
15. Customer can view the completed order and submit support feedback if
    needed.

### 10.2 Partner assignment rules

-   Only active, approved partners within the configured service area
    are eligible.
-   Assignment must be atomic to prevent two partners accepting the same
    request.
-   A request can have only one active assignment unless an explicit
    reassignment workflow is used.
-   Declined assignments must be retained for audit and operational
    reporting.
-   A declined request cannot be silently changed to accepted.
-   Reassignment must revoke the previous assignment and create a new
    auditable assignment event.
-   Partner capacity and availability must be checked before assignment.

### 10.3 Pricing rules

-   Calculate fuel subtotal from the approved price for the selected
    grade, quantity, and effective pricing period.
-   Calculate dispatch fees using configured service-area and
    operational rules.
-   Include applicable taxes and other disclosed charges.
-   Store a quote snapshot so later price changes do not silently alter
    an already confirmed order.
-   Define how price changes, quote expiry, refunds, cancellations, and
    payment collection work before enabling real transactions.
-   The example dollar amounts and US contact details in the screenshots
    are illustrative UI content, not production South African pricing or
    customer data.
-   Use South African Rand (ZAR) and South African phone-number
    formatting in the South African release.

### 10.4 Payment decision

The supplied quote screen says that no payment is collected at quote
review and that payment is confirmed upon driver assignment. This is a
UI/business-flow reference, not enough information to define the final
payment integration.

Before implementation, confirm: - Whether customers pay online, at
delivery, or through an approved business account. - Whether payment is
authorised at request confirmation or captured at a later stage. - How
failed payments, cancellations, refunds, and disputes are handled. -
Whether partner fuel purchases and customer charges are settled
separately. - Which South African payment provider and reconciliation
process will be used.

Do not display "paid", "authorised", or "payment confirmed" unless the
payment service has returned the corresponding verified result.

------------------------------------------------------------------------

## 11. Security, Safety, Privacy, and Compliance

Fuel delivery involves physical operations and potentially regulated
hazardous materials. The software must support safe operations, but a
software checklist is not proof of legal compliance or certification.

### 11.1 Security requirements

-   Enforce role-based access control in API handlers and database
    policies.
-   Validate and sanitise all user input on the server.
-   Apply rate limits to login, password reset, quote, order, and
    support endpoints.
-   Protect against common web risks including injection, cross-site
    scripting, cross-site request forgery where applicable, and insecure
    direct object references.
-   Use HTTPS in every deployed environment.
-   Encrypt sensitive data in transit and protect secrets at rest.
-   Restrict administrative actions and require audit reasons for
    sensitive changes.
-   Avoid logging passwords, access tokens, full payment details, or
    unnecessary personal information.
-   Use dependency scanning and keep packages patched.
-   Test access boundaries with users from different customer and
    partner accounts.

### 11.2 South African privacy and operational compliance

-   Design personal-information handling around the Protection of
    Personal Information Act (POPIA), including purpose limitation,
    access controls, retention, and appropriate consent/notice.
-   Confirm applicable fuel transport, storage, handling, licensing,
    insurance, and hazardous-material requirements with qualified South
    African legal and operational specialists before launch.
-   Verify partner licences, insurance, staff authorisations, and
    required safety documentation through an administrator review
    process.
-   Track expiry dates and suspend or restrict partners when mandatory
    documents expire.
-   Define safe delivery procedures and incident escalation with the
    actual operating partners.
-   Do not claim NFPA, HAZMAT, insurance, or other certification unless
    it has been independently verified and is applicable to the South
    African operating model.
-   Provide clear emergency guidance for immediate danger; mechanic
    enquiries are not emergency response.

------------------------------------------------------------------------

## 12. Implementation Phases

**Build starts at Phase 1. There is no Phase 0.** The AI coding agent must begin with Phase 1 and continue in numerical order through Phase 10. Do not skip, merge, rename, or start a later phase early. The owner must approve each phase by explicitly saying `Start Phase N` before the agent begins it.

| Phase | Name | Main outcome |
|---|---|---|
| 1 | Project foundation | Repository setup, frontend/backend foundation, database connection, CI and deployment health check |
| 2 | Authentication, roles, and database foundation | Customer sign-in, roles, protected routes and database access controls |
| 3 | Customer home, profile, and vehicles | Customer dashboard, account and vehicle management |
| 4 | Fuel request setup and service-area validation | Valid fuel request draft with address and coverage checks |
| 5 | Availability, pricing, quote, and customer confirmation | Backend-calculated quote and confirmed order |
| 6 | Partner onboarding and dispatch dashboard | Approved partners can accept/decline assigned requests and manage dispatch |
| 7 | Fulfilment evidence, order tracking, and notifications | Verified delivery completion and customer tracking |
| 8 | Admin operations, service areas, and audit | Protected admin console, approvals, service areas and audit trail |
| 9 | Support cases and mechanic enquiries | Customer support and secondary screened-mechanic enquiry workflow |
| 10 | Payments, operational reporting, and production readiness | Approved payment workflow, reporting, monitoring and launch readiness |

Each phase must follow a test-driven workflow and finish with a working,
deployable increment. Do not build all screens first and postpone the backend rules until the end.

### Phase 1 --- Project foundation

**Goal:** Establish a reliable codebase, development workflow, and
deployment pipeline.

Tasks: - Confirm the correct HoodToHood repository and preserve the
existing product documentation. - Create or update `README.md`,
`docs/PRD.md`, and this `IMPLEMENTATION_PLAN.md`. - Scaffold the React +
TypeScript + Tailwind frontend. - Scaffold the Node.js + Express API. -
Configure PostgreSQL connection and migration tooling. - Configure
environment variables and safe example environment files. - Add linting,
formatting, type checking, and automated tests. - Configure CI to run
install, lint, typecheck, tests, and production build on every pull
request. - Configure development, preview, and production
environments. - Add a basic health endpoint and deployment smoke test.

Deliverables: - Running frontend and backend. - Database connectivity
and first migration. - CI passing on pull requests. - Deployed
foundation with environment-specific configuration.

Exit criteria: - A clean checkout can be installed and run using
documented commands. - CI passes lint, typecheck, tests, and build. - No
secrets are committed to Git. - The deployed application reports its
real service health.

### Phase 2 --- Authentication, roles, and database foundation

**Goal:** Securely establish customer, partner, and administrator
identities.

Tasks: - Implement authentication provider integration. - Build customer
registration, sign-in, sign-out, and password reset. - Implement role
and organisation membership records. - Add protected customer, partner,
and admin route guards. - Add initial users, roles, partner, and profile
migrations. - Implement server-side authorisation middleware. - Add
audit logging foundations. - Add database access policies and tests for
cross-account access denial.

Deliverables: - Working customer authentication. - Restricted partner
and administrator access. - Role-aware navigation and protected API
routes.

Exit criteria: - Customer A cannot access Customer B's data. - A
customer cannot access partner or admin endpoints. - An unapproved
partner cannot enter dispatch operations. - Authentication and
authorisation tests pass.

### Phase 3 --- Customer home, profile, and vehicles

**Goal:** Build the customer-facing foundation shown in the screenshots.

Tasks: - Implement the mobile-first app shell and bottom navigation. -
Build the customer home screen. - Build profile and contact-detail
management. - Build vehicle list, add, edit, and remove flows. - Add
recent activity and empty states. - Add loading, offline, validation,
and error states. - Ensure all customer data is scoped to the signed-in
user.

Deliverables: - Responsive customer home. - Account and vehicle
management. - Recent activity structure.

Exit criteria: - Customer can manage their own profile and vehicles. -
Navigation works on mobile and desktop breakpoints. - UI states are
covered by component and browser tests.

### Phase 4 --- Fuel request setup and service-area validation

**Goal:** Allow customers to create a valid fuel request draft.

Tasks: - Build fuel type selection for supported petrol and diesel
grades. - Add quantity input with configurable limits. - Add address
search and manual address entry. - Integrate the selected
mapping/geocoding provider. - Add optional current-location selection
with permission handling. - Configure service-area boundaries. -
Validate service coverage and delivery timing. - Persist request drafts
safely. - Add duplicate-submit protection.

Deliverables: - Functional fuel request setup. - Service-area
validation. - Draft persistence and validation feedback.

Exit criteria: - Valid requests can be prepared. - Invalid quantities
and unsupported locations are rejected. - Manual address entry works
without GPS permission. - API and end-to-end tests cover the full setup
flow.

### Phase 5 --- Availability, pricing, quote, and customer confirmation

**Goal:** Provide a trustworthy quote and create a confirmed fuel order.

Tasks: - Implement fuel product and pricing configuration. - Implement
service-area dispatch fees and applicable tax rules. - Build
availability and capacity checks. - Create quote snapshots with
expiry. - Build the quote and confirmation screen. - Add modify-order
flow and quote recalculation. - Implement atomic order creation after
explicit customer confirmation. - Record the request and order
references. - Add tests for changed prices, expired quotes, capacity
limits, and repeated submissions.

Deliverables: - Backend-calculated itemised quotation. - Customer
confirmation flow. - Persisted confirmed order.

Exit criteria: - Frontend cannot override price calculations. - Quote
totals are consistent and auditable. - Expired or changed quotes require
customer review. - Duplicate confirmation cannot create duplicate
orders.

### Phase 6 --- Partner onboarding and dispatch dashboard

**Goal:** Allow verified partners to fulfil customer orders.

Tasks: - Build partner application and document submission workflow. -
Build administrator review and approval process. - Track compliance
document types and expiry dates. - Build partner dashboard and assigned
request list. - Implement accept/decline actions and atomic
assignment. - Build active dispatch order view. - Implement status
transitions: Accepted, Preparing, On the way. - Restrict all partner
actions to the partner's own assignments. - Add operational audit
events.

Deliverables: - Partner onboarding and approval. - Partner request
queue. - Secure accept/decline and dispatch updates.

Exit criteria: - Unapproved or suspended partners cannot accept
requests. - Concurrent accept attempts cannot double-assign an order. -
Partner users cannot access another partner's orders. - All dispatch
actions are recorded with actor and timestamp.

### Phase 7 --- Fulfilment evidence, order tracking, and notifications

**Goal:** Complete the order lifecycle and give customers reliable
status information.

Tasks: - Build customer order details and tracking screen. - Build
chronological order status history. - Implement fulfilment evidence
capture and validation. - Require evidence before Delivered status. -
Add real-time updates using WebSockets or the selected managed
service. - Add refresh and stale/offline indicators. - Integrate the
selected notification channels. - Add delivery completion receipt or
summary. - Test reconnects, delayed events, duplicate events, and
notification failures.

Deliverables: - Complete order lifecycle. - Customer status tracking. -
Partner fulfilment evidence. - Notification events.

Exit criteria: - Only valid status transitions are accepted. - Delivered
requires valid fulfilment evidence. - Customer tracking reflects
persisted server state. - Realtime disconnects do not corrupt order
state.

### Phase 8 --- Admin operations, service areas, and audit

**Goal:** Give authorised staff the controls needed to operate the
platform.

Tasks: - Build protected admin console. - Build partner approvals and
suspension controls. - Build service-area management. - Build order and
issue review. - Add audit-trail search and filters. - Add expiry
warnings for partner documents. - Add administrative reason fields and
confirmation for sensitive actions. - Test permission boundaries for
each admin capability.

Deliverables: - Admin console. - Partner approval workflow. -
Service-area and issue management. - Searchable audit history.

Exit criteria: - Every admin action is authorised and audited. - Expired
or suspended partner records affect dispatch eligibility. - Admin-only
data is not exposed to customers or partners.

### Phase 9 --- Support cases and mechanic enquiries

**Goal:** Add support and the secondary screened-mechanic workflow.

Tasks: - Build customer support request form. - Link cases to customer
and optional order reference. - Build case status and response
workflow. - Build mechanic/provider records and screening status. -
Build issue category and operating-area filters. - Build screened
provider results. - Build service-enquiry submission and provider
response flow. - Add emergency disclaimer and safety guidance. - Keep
mechanic discovery separate from the primary fuel-order journey.

Deliverables: - Customer support and case history. - Screened mechanic
search. - Service enquiry workflow.

Exit criteria: - Customers can access only their own support cases and
enquiries. - Only active screened providers are discoverable. - Enquiry
submission is not represented as a confirmed booking. - Emergency
guidance is visible.

### Phase 10 --- Payments, operational reporting, and production readiness

**Goal:** Complete agreed commercial integrations and prepare for a
controlled launch.

Tasks: - Confirm payment collection and settlement requirements. -
Integrate the selected South African payment gateway if online payments
are in scope. - Implement payment status, reconciliation, refunds, and
failure handling as agreed. - Add operational reports for order volume,
fulfilment time, cancellations, partner performance, and support
cases. - Add structured monitoring, alerting, backups, and restore
testing. - Complete security review and dependency checks. - Complete
POPIA and operational compliance review with qualified specialists. -
Run user acceptance testing with customers and delivery partners. -
Prepare production runbook and support process. - Launch gradually in a
defined service area.

Deliverables: - Agreed payment workflow (or documented non-online
payment workflow). - Operational reporting. - Production monitoring and
backups. - User acceptance sign-off and launch checklist.

Exit criteria: - Critical user journeys pass end-to-end tests. -
Security and permission tests pass. - Backup restoration has been
tested. - Operational partners and service coverage are verified. -
Production support and incident procedures are documented.

------------------------------------------------------------------------

## 13. Testing Strategy

Testing must be added with each phase, not postponed until the end.

  -----------------------------------------------------------------------
  Test level                          What to test
  ----------------------------------- -----------------------------------
  Unit tests                          Price calculations, quantity
                                      validation, service-area checks,
                                      status transition rules, quote
                                      expiry

  API integration tests               Authentication, authorisation,
                                      request creation, quote creation,
                                      partner assignment, evidence
                                      submission

  Database tests                      Constraints, transactions, role
                                      boundaries, data ownership, audit
                                      append-only behaviour

  Component tests                     Forms, validation messages,
                                      loading/empty/error states,
                                      navigation

  End-to-end tests                    Register → sign in → request fuel →
                                      quote → confirm → partner accept →
                                      prepare → on the way → delivered

  Security tests                      IDOR, role escalation,
                                      cross-customer access,
                                      cross-partner access, rate limits,
                                      secret exposure

  Resilience tests                    Offline behaviour, reconnect,
                                      retry, duplicate submission,
                                      delayed notification, service
                                      failure

  User acceptance tests               Customer usability, partner
                                      dispatch workflow, administrator
                                      approval workflow
  -----------------------------------------------------------------------

### 13.1 Minimum end-to-end scenarios

1.  Customer registers and signs in.
2.  Customer requests petrol in a supported area.
3.  Customer attempts to request zero litres and receives validation.
4.  Customer enters an unsupported delivery address and receives an
    unavailable message.
5.  Customer receives a quote and modifies the quantity; the quote
    recalculates.
6.  Customer confirms an order and sees its reference.
7.  Two partner users attempt to accept the same request; only one
    succeeds.
8.  Unapproved partner attempts to accept a request and is blocked.
9.  Partner attempts to mark an order delivered without evidence and is
    blocked.
10. Partner submits evidence and completes the order.
11. Customer sees the delivered status and chronological history.
12. Customer attempts to access another customer's order and is denied.
13. Partner attempts to access another partner's assignment and is
    denied.
14. Administrator approves a partner and the action appears in the audit
    log.
15. Administrator suspends a partner and the partner can no longer
    accept new requests.
16. Customer submits a support case and sees it in Recent Support Cases.
17. Customer submits a mechanic enquiry and is told that it is not a
    confirmed booking.
18. Offline and retry behaviour does not create duplicate orders.

------------------------------------------------------------------------

## 14. CI/CD and Development Workflow

Every pull request must run:

1.  Dependency installation using the lockfile.
2.  Lint.
3.  Typecheck.
4.  Unit and integration tests.
5.  Production build.
6.  Any required migration or schema checks.

Development rules: - Work in small, reviewable feature branches. - Keep
pull requests focused on one phase or issue. - Add or update tests with
every business-rule change. - Do not commit `.env` files, credentials,
private customer data, or production exports. - Review database
migrations before applying them to production. - Use preview deployments
for pull-request verification. - Keep the production branch protected
and require CI checks before merging. - Deploy each completed phase to a
test environment and verify it before starting the next phase. -
Maintain a changelog or release notes for operationally important
changes.

The authoritative repository tree and folder responsibilities are defined in **Section 8.2**. Keep the repository aligned with that structure, while preserving existing working files and documenting any approved deviation.

This is a suggested structure; adapt it to the existing repository
rather than duplicating or replacing working project structure without
review.

------------------------------------------------------------------------

## 15. Definition of Done

A feature or phase is complete only when:

-   The behaviour matches the agreed product requirements and relevant
    reference screen.
-   Responsive layouts work on supported mobile and desktop sizes.
-   Loading, empty, validation, error, offline, and success states are
    handled.
-   Backend validation and authorisation are implemented where required.
-   Database migrations and constraints are included where required.
-   Unit, integration, and relevant end-to-end tests pass.
-   Lint, typecheck, and production build pass.
-   No secrets or sensitive user data are exposed.
-   The feature is deployed to the agreed test environment.
-   The README or relevant documentation is updated.
-   Known limitations and follow-up work are recorded.

------------------------------------------------------------------------

## 16. Open Decisions to Confirm Before the Relevant Phase

These items are intentionally not invented by this plan. Confirm them
with the product owner and operating partners before implementation:

1.  Initial South African launch area and exact service-area boundaries.
2.  Which authorised fuel suppliers and delivery partners will fulfil
    requests.
3.  Supported fuel grades and minimum/maximum litres per request.
4.  Pricing source, price update frequency, delivery fee model, and
    quote expiry duration.
5.  Whether payment is online, on delivery, or through an approved
    account.
6.  Cancellation, refund, failed-delivery, and reassignment policies.
7.  Whether the first release needs live GPS tracking or verified status
    updates only.
8.  Which mapping, SMS, email, push-notification, and payment providers
    will be used.
9.  Required partner licences, insurance, safety documents, and
    verification process.
10. Whether mechanic enquiries are included in the first public release
    or delivered after the core fuel workflow.
11. Customer and operational data retention periods.
12. Expected support hours and incident escalation process.

------------------------------------------------------------------------

## 17. Recommended Build Order

Build the product in this order:

1.  Foundation and CI.
2.  Authentication and role permissions.
3.  Customer home, profile, and vehicles.
4.  Fuel request setup and service-area validation.
5.  Availability, pricing, quotation, and confirmation.
6.  Partner approval and dispatch.
7.  Fulfilment evidence and customer tracking.
8.  Admin operations and audit.
9.  Support and mechanic enquiries.
10. Payments (once the commercial flow is confirmed), reporting, and
    production readiness.

**The first complete milestone is the end-to-end fuel delivery
journey:** a customer submits a valid request, receives and confirms a
quote, an approved partner accepts it, the partner completes the
delivery with evidence, and the customer sees the verified delivered
status. All secondary features follow this core workflow.

## 18. Questions, blockers, and owner decisions

The agent must use this section as the single place to record missing information, contradictions, and decisions that require the owner's input. The agent must not guess answers.

### 18.1 How to raise a question

For each unresolved item, record:

- **ID:** QHTH-001, QHTH-002, and so on.
- **Phase affected:** The phase that cannot safely proceed.
- **Question:** One clear question for the owner.
- **Why it matters:** The implementation or product decision affected.
- **Options (if useful):** Viable choices, without selecting one on the owner's behalf.
- **Status:** Open, answered, or deferred.
- **Owner decision:** Record the answer once provided.

If a question blocks the current phase, stop that work and ask the owner. Continue only with tasks that do not depend on the missing decision.

### 18.2 Initial questions known before implementation

| ID | Phase affected | Question / missing input | Why it matters | Status |
|---|---|---|---|---|
| QHTH-001 | Phase 1 | Where is the GitHub repository, and does it already contain application code? | The agent must preserve existing work and inspect the correct repository. | Answered |
| QHTH-002 | Phase 1 | What is the latest approved HoodToHood PRD? | The mentor's workflow requires `docs/PRD.md`; the PRD was not included with the supplied screenshots. | Answered |
| QHTH-003 | Phase 1 | Which framework, database, hosting provider, and package manager have already been selected, if any? | Avoid replacing existing technical decisions or scaffolding. | Answered |
| QHTH-004 | Phase 4 | Which South African launch area and service-area boundaries should be enabled first? | Address eligibility and dispatch coverage depend on real operating areas. | Open |
| QHTH-005 | Phase 4–5 | Which fuel grades and minimum/maximum order volumes are supported? | Validation, pricing, and partner fulfilment depend on these limits. | Open |
| QHTH-006 | Phase 5 | What is the approved pricing source, delivery-fee model, quote expiry, and tax treatment? | The screenshots contain illustrative prices and must not be treated as production pricing. | Open |
| QHTH-007 | Phase 5 / 9 | When and how does the customer pay: online, on delivery, or through an approved account? | Payment states and integrations cannot be safely inferred from the quote screen. | Open |
| QHTH-008 | Phase 6 | Which delivery partners and compliance documents are required for launch? | Partner approval and dispatch eligibility require real operational rules. | Open |
| QHTH-009 | Phase 7 | Is live GPS tracking required for the first release, or are verified status updates sufficient? | The tracking screen must not imply live location tracking if it is not implemented. | Open |
| QHTH-010 | Phase 1–9 | Which mapping, messaging, notification, and payment providers are approved? | External integrations require credentials, configuration, and provider-specific implementation. | Open |
| QHTH-011 | Phase 9 | Is mechanic enquiry part of the first release or a later release? | This is a secondary feature and should not delay the core fuel-delivery milestone. | Open |
| QHTH-012 | Phase 1 | What deployment environments and production domain should be used? | Deployment and environment configuration must match the owner's setup. | Partly answered (production domain open) |
| QHTH-013 | Phase 10 (before any real personal data) | Which hosting region is approved for production personal data under POPIA s72? Supabase has no African region; dev/preview use London with fake data only. | Cross-border transfer of customer personal information needs a lawful basis and specialist review. | Open |
| QHTH-014 | Phase 7 | Which real-time mechanism should order updates use, given that Vercel serverless functions cannot hold WebSocket connections? | Determines the Phase 7 architecture: a managed real-time service, polling, or a separate long-running host. | Open |
| QHTH-015 | Phase 2 | Which authentication provider should HoodToHood use? Options: (a) Supabase Auth: hosted email/password, verification and reset emails, JWTs the Express API verifies; same vendor as the database. (b) Own auth in the Express API: Argon2id password hashes in our database, server-side sessions in httpOnly cookies, plus an email provider for verification/reset. (c) Another hosted provider (for example Clerk or Auth0): adds a vendor and its data region. | ADR 0001 deferred this to Phase 2. It decides the users table design, session handling, password-reset email delivery (also QHTH-010), and where personal data is processed (also QHTH-013). | Answered |

### 18.3 Decision log

Do not remove answered questions. Change their status to Answered and record the owner's decision. Deferred decisions must include the phase by which they must be resolved.

| Date | Question ID | Owner decision | Recorded by |
|---|---|---|---|
| 2026-12-08 | QHTH-001 | Repository is `github.com/eliasmtisie4321/Petrol-delivery`, with no prior application code. Development moved to `C:\dev\Petrol-delivery` because the original drive is FAT32 and cannot hold npm workspace symlinks. | Claude (Phase 1) |
| 2026-12-08 | QHTH-002 | The supplied `PRD.md` (draft) is the working PRD; moved to `docs/PRD.md`. | Claude (Phase 1) |
| 2026-12-08 | — (§7.3) | Stitch exports mapped to plan IDs: s1→S1, s2→S2, s3→S3, s4→S4, s6_order_details→S5, s7_profile_and_help→S6, s8→P1, s9→A1, s10→M1. Originals kept in `Stitch designs/`. | Claude (Phase 1) |
| 2026-12-08 | QHTH-003 | npm workspaces; Vite + React + TS + Tailwind; Express + TS; node-pg-migrate (SQL); Vitest/Supertest; ESLint/Prettier; GitHub Actions. Database: Supabase Postgres used as plain Postgres behind the API. See `docs/decisions/0001-phase-1-stack.md`. | Claude (Phase 1) |
| 2026-12-08 | QHTH-012 | Hosting: Vercel for client and API (serverless). Dev/preview database: Supabase project `hoodtohood-dev`, eu-west-2 (London), fake data only. Production project and domain to be decided before launch. | Claude (Phase 1) |
| 2026-12-09 | — (Phase 1) | Owner asked Claude to finish Phase 1 unattended ("do everything… make what's best"). Claude created least-privilege database roles `hoodtohood_migrator` (migrations) and `hoodtohood_api` (API runtime) instead of using `postgres`, added `MIGRATION_DATABASE_URL`, and pinned Vercel functions to `lhr1` (London) next to the database. See `docs/decisions/0002-database-roles-and-region.md`. Pending owner review. | Claude (Phase 1) |
| 2026-12-09 | QHTH-015 | Use **Supabase Auth** for customer email/password authentication, verification and password reset. The Express API will verify Supabase access tokens (JWTs) and enforce role/ownership permissions using database-backed records; do not trust client-supplied roles or user-editable metadata. Keep partner/admin accounts invite- or admin-provisioned, never self-selectable at public registration. Reassess the POPIA/data-region implications under QHTH-013 before real personal data or production launch. | ChatGPT (owner-delegated decision) |

### 18.4 Scope change requests

Any feature request not already included in the PRD or implementation plan must be recorded here before implementation. The agent must explain the impact on scope, dependencies, tests, and delivery phases, then wait for owner approval.
