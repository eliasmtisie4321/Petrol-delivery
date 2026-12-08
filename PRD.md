# HoodToHood — Product Requirements Document (PRD)

**Product name:** HoodToHood  
**Product category:** On-demand fuel delivery and dispatch platform  
**Primary service:** Mobile petrol and diesel delivery  
**Secondary service:** Screened mechanic/service enquiries  
**Document status:** Draft for product-owner review  
**Target market:** South Africa (initial launch area and operating coverage to be confirmed)  
**Related document:** `IMPLEMENTATION_PLAN.md`

---

## 1. Product Overview

HoodToHood is a mobile-first platform that connects customers who need fuel with approved mobile fuel-delivery partners. Customers use the application to request petrol or diesel at an eligible delivery location, receive an itemised quotation, confirm the request, and follow the delivery status.

Approved delivery partners use a separate operational experience to review requests assigned to them, accept or decline requests, update dispatch progress, and submit fulfilment evidence. Administrators manage partner onboarding and approval, service areas, operational issues, and audit records.

The product also includes a secondary mechanic-finder and service-enquiry feature. Customers can search for screened mechanics by vehicle issue and service area, then submit an enquiry. This feature is not an emergency roadside rescue service and does not guarantee a booking.

**Core product principle:** HoodToHood is primarily a fuel-delivery and dispatch platform. Fuel ordering, partner fulfilment, and reliable order tracking take priority over secondary features.

## 2. Problem Statement

Customers who need fuel may have difficulty accessing a convenient delivery service, especially when a vehicle is parked at a home, workplace, commercial site, or other eligible location. A delivery operation also needs a reliable way to capture customer requests, check service coverage, calculate a quotation, allocate work to an approved partner, and communicate fulfilment progress.

Without a coordinated digital workflow:
- Customers may not know whether their location is serviceable.
- Fuel type, volume, delivery details, and contact information may be captured inconsistently.
- Customers may not receive a clear itemised quotation before confirming.
- Dispatch partners may receive requests without a controlled assignment workflow.
- Customers may have limited visibility into whether a request is pending, accepted, being prepared, on the way, or delivered.
- Administrators may lack a consistent process for checking partner documentation and reviewing operational actions.

HoodToHood aims to bring these steps into one controlled platform.

## 3. Product Goals

### 3.1 Primary goals

1. Enable customers to create fuel delivery requests using a clear mobile-first workflow.
2. Validate fuel type, requested volume, delivery address, service coverage, and delivery timing.
3. Provide an itemised quotation calculated by trusted backend logic.
4. Require explicit customer confirmation before creating a confirmed order.
5. Allow only approved delivery partners to accept and fulfil assigned requests.
6. Provide a traceable order lifecycle from request submission through verified delivery.
7. Protect customer, partner, and administrator data through role-based access controls.
8. Give administrators tools to approve partners, manage service areas, and review operational activity.

### 3.2 Secondary goals

1. Allow customers to manage their contact information and registered vehicles.
2. Allow customers to submit support cases linked to their account or an order.
3. Provide a screened mechanic directory and service-enquiry workflow.
4. Provide operational reporting and notifications as the platform matures.

### 3.3 Non-goals for the initial core release

Unless separately approved by the product owner, the first core release does not require:
- Guaranteed live GPS tracking of delivery vehicles.
- An emergency roadside rescue service.
- Automatic approval of delivery partners.
- Public self-registration for partner or administrator accounts.
- A full mechanic booking, payment, and job-management marketplace.
- A particular payment provider or payment collection model before the commercial process is confirmed.
- Hardcoded fuel prices, delivery fees, service areas, or operational availability.

## 4. Target Users and Roles

### 4.1 Customer

A person or business representative who requests fuel delivery.

Needs:
- Create and access an account.
- Enter fuel request details.
- Check whether delivery is available at the selected location.
- Review and confirm a quotation.
- Track order progress.
- Manage contact details and vehicles.
- Contact support when an issue occurs.

### 4.2 Delivery partner

An approved organisation or operator responsible for fulfilling assigned fuel delivery requests.

Needs:
- Secure partner access.
- View requests assigned to their organisation.
- Accept or decline eligible requests.
- Review delivery information required for fulfilment.
- Update dispatch status in the permitted order.
- Submit required completion evidence.

### 4.3 Administrator

An authorised HoodToHood operator responsible for platform and partner oversight.

Needs:
- Review partner applications and compliance information.
- Approve, reject, or suspend partners.
- Manage service areas and operational settings.
- Review orders and operational issues.
- Inspect an audit trail of privileged actions.

### 4.4 Support staff

A support user, if this role is enabled, who reviews customer support cases.

Needs:
- View cases assigned to them.
- Respond to customers.
- Update permitted case statuses.
- Avoid access to unrelated administrative or partner controls.

### 4.5 Mechanic/service provider

A screened service provider who may receive customer service enquiries.

Needs:
- Have a provider profile and screening status.
- Receive enquiries matching their service category and operating area.
- Respond to enquiries if provider response functionality is enabled.

## 5. Product Scope

### 5.1 Must-have scope

- Customer registration, sign-in, sign-out, and password recovery.
- Role-based access for customer, partner, and administrator.
- Customer home screen.
- Fuel request form for supported petrol and diesel grades.
- Quantity validation.
- Delivery address selection and manual address entry.
- Service-area eligibility validation.
- Customer contact mobile number.
- Delivery timing selection based on configured operational availability.
- Backend availability checks.
- Backend-generated itemised quotation.
- Quote review, modification, expiry handling, and explicit confirmation.
- Order reference and order record creation.
- Partner onboarding and administrator approval.
- Partner assigned-request dashboard.
- Accept/decline workflow.
- Order status lifecycle.
- Fulfilment evidence requirement before delivery completion.
- Customer order tracking and status history.
- Protected administrator console.
- Audit records for sensitive administrative and dispatch actions.
- Loading, empty, validation, error, offline, and success states.

### 5.2 Should-have scope

- Customer profile and contact-detail management.
- Customer vehicle management.
- Recent order activity and repeat-order draft.
- Customer support cases and case history.
- Customer and partner notifications.
- Operational service-area management tools.
- Basic operational reporting.

### 5.3 Could-have scope

- Screened mechanic search.
- Mechanic/service enquiry submission and provider responses.
- Live map tracking, if the operating model and provider integration support it.
- Advanced partner performance reporting.
- Additional payment and settlement automation after the payment model is approved.

## 6. Customer Experience and Screen Requirements

The following screen IDs map to the exported Stitch designs in `docs/designs/`. The IDs and filenames must remain consistent with Section 7.3 of the implementation plan.

| Screen ID | Filename | Screen | Purpose |
|---|---|---|---|
| S1 | `S1.png` | Sign in / Register | Customer authentication and account recovery |
| S2 | `S2.png` | Customer Home | Main entry point for ordering fuel and viewing activity |
| S3 | `S3.png` | Fuel Request Setup | Capture fuel, volume, delivery location, contact, and timing |
| S4 | `S4.png` | Quote & Confirmation | Review request details and itemised quotation |
| S5 | `S5.png` | Order Tracking | Show current status and chronological order history |
| S6 | `S6.png` | Account & Support | Manage profile and submit/review support cases |
| P1 | `P1.png` | Partner Dispatch | Partner request queue, dispatch status, and fulfilment evidence |
| A1 | `A1.png` | Admin Console | Partner approvals, operational controls, and audit history |
| M1 | `M1.png` | Mechanic Finder | Search screened providers and submit service enquiries |

### 6.1 S1 — Sign in and registration

The screen must:
- Provide customer Sign In and Register modes.
- Accept email and password for sign-in.
- Include a password visibility control.
- Provide a password recovery action.
- Validate required fields and show understandable errors.
- Display loading and success feedback.
- Explain that delivery partner accounts are created or approved by administrators.
- Prevent public customer registration from granting partner or administrator permissions.

### 6.2 S2 — Customer home

The screen must:
- Provide navigation to My Orders and Account.
- Display a real dispatch availability state when backend data is available.
- Provide a prominent Order Fuel action.
- Display recent customer activity.
- Provide access to the mechanic feature as a secondary action.
- Display relevant delivery safety information.
- Provide navigation to Order, Orders, Vehicles, and Account.
- Avoid showing fabricated availability or dispatch estimates.

### 6.3 S3 — Fuel request setup

The screen must capture:
- Fuel type and supported grade.
- Quantity in litres.
- Delivery address.
- Customer contact mobile number.
- Delivery timing.

The screen must also:
- Support manual address entry.
- Offer current-location selection only after the customer chooses it and grants permission.
- Validate service-area coverage.
- Validate quantity against configured limits.
- Show available delivery windows returned by the backend.
- Preserve draft information when the customer goes back to modify details.
- Clearly identify validation and availability failures.

### 6.4 S4 — Quote and confirmation

The screen must:
- Display a unique request reference.
- Summarise fuel type, quantity, delivery address, dispatch timing, and contact details.
- Display an itemised quotation.
- Display the total payable and currency.
- Explain whether payment is collected at this step.
- Allow the customer to modify request details.
- Require explicit customer confirmation.
- Warn the customer if a quote has expired or the price has changed.

The frontend must not calculate or override the authoritative quote total.

### 6.5 S5 — Order tracking

The screen must:
- Display the order reference and submission time.
- Display the latest verified order status.
- Display the order summary.
- Display chronological status history with timestamps.
- Allow the customer to refresh order status.
- Explain cancellation restrictions where applicable.
- Clearly distinguish verified status updates from live GPS tracking.
- Display a clear error or stale-data state when current status cannot be retrieved.

### 6.6 S6 — Account and support

The screen must:
- Display customer profile information.
- Allow permitted contact details to be updated.
- Provide a secure password reset action.
- Allow a customer to submit a support case.
- Link a support case to an order where applicable.
- Display recent support cases and their statuses.
- Keep internal support notes hidden from customers.

### 6.7 P1 — Partner dispatch

The screen must:
- Display the authenticated partner organisation and verification status.
- Display only requests assigned to that partner.
- Show request reference, fuel type, quantity, dispatch window, and delivery information needed for fulfilment.
- Allow eligible users to accept or decline pending requests.
- Display active dispatch orders.
- Support the permitted order lifecycle.
- Require fulfilment evidence before marking an order delivered.
- Record the actor and timestamp for each operational action.
- Prevent a partner from changing requests assigned to another organisation.

### 6.8 A1 — Admin console

The screen must:
- Be accessible only to authorised administrators.
- Display partner applications awaiting review.
- Show required partner documentation and review status.
- Allow authorised administrators to approve, reject, or suspend partners.
- Require a reason for rejection or suspension.
- Provide access to orders, service areas, and issues.
- Display an audit trail of privileged actions.
- Prevent unapproved or suspended partners from accepting new requests.

### 6.9 M1 — Mechanic finder

The screen must:
- Display a clear notice that the feature is not an emergency rescue service.
- Allow customers to select a vehicle issue category and operating area.
- Display screened providers matching the selected filters.
- Show provider specialisations and service area.
- Allow customers to submit a service enquiry.
- Explain that an enquiry is not a confirmed booking.
- Direct users to emergency services for immediate danger or life-threatening situations.

## 7. Functional Requirements

### FR-01 — Authentication

- The system shall allow customers to register and sign in.
- The system shall provide secure sign-out and password recovery.
- The system shall associate authenticated users with explicit roles.
- Partner and administrator access shall be provisioned through controlled processes.
- The system shall prevent users from assigning privileged roles to themselves.

### FR-02 — Customer profile and vehicles

- The system shall allow customers to view and update permitted profile fields.
- The system shall allow customers to create, view, update, and remove their own vehicle records.
- The system shall prevent one customer from accessing another customer's profile or vehicles.

### FR-03 — Fuel request

- The system shall allow a customer to select a supported fuel type and grade.
- The system shall require a positive quantity within configured limits.
- The system shall require a delivery address and contact mobile number.
- The system shall validate the delivery address against configured service coverage.
- The system shall offer only supported delivery timing options.
- The system shall save a request draft before final confirmation.

### FR-04 — Availability

- The system shall check whether the selected service area and requested delivery window are eligible.
- The system shall use current backend operational data for availability.
- The system shall not represent a request as accepted merely because availability was checked.
- The system shall handle unavailable capacity with a clear customer message.

### FR-05 — Pricing and quotation

- The system shall calculate fuel subtotal, dispatch fee, applicable taxes, and total.
- The system shall use configured pricing rules and effective dates.
- The system shall create a quote snapshot associated with the request.
- The system shall apply a configurable quote expiry.
- The system shall require the customer to review a changed or expired quote.
- The system shall store monetary values using an exact representation such as integer minor units and an explicit currency code.
- The system shall use ZAR for the South African release unless the product owner approves otherwise.

### FR-06 — Order confirmation

- The system shall create a confirmed order only after explicit customer confirmation.
- The system shall generate a unique order reference.
- The system shall prevent duplicate order creation from repeated submissions.
- The system shall retain the quote and request details used for confirmation.

### FR-07 — Partner approval and assignment

- The system shall allow administrators to review partner applications.
- The system shall track partner verification and compliance-document status.
- Only approved and active partners shall be eligible for dispatch.
- The system shall assign requests to eligible partners according to configured operational rules.
- The system shall prevent concurrent acceptance from assigning the same request to multiple partners.
- Declined assignments shall be retained for audit.
- Reassignment shall be an explicit, auditable workflow.

### FR-08 — Dispatch lifecycle

The initial dispatch lifecycle shall support these states:

1. Pending
2. Accepted
3. Preparing
4. On the way
5. Delivered

The system may also support Declined, Cancelled, Failed, or Requires Support states when their transition rules are approved.

- The backend shall validate every state transition.
- Each state change shall record actor, timestamp, previous state, and new state.
- A partner shall not update an order that is not assigned to their organisation.
- An order shall not be marked Delivered until required fulfilment evidence is submitted and validated.

### FR-09 — Fulfilment evidence

- The system shall require an approved evidence reference or evidence record before delivery completion.
- The system shall capture the partner user who submitted the evidence.
- The system shall capture the completion timestamp and any required completion note.
- The system shall prevent duplicate completion events.
- The evidence requirements must be confirmed with the operating partners before production launch.

### FR-10 — Order tracking

- The system shall allow customers to view only their own orders.
- The system shall display current persisted status and chronological history.
- The system shall provide a refresh mechanism.
- The system shall distinguish status-based tracking from live location tracking.
- The system shall show appropriate stale, offline, and error states.

### FR-11 — Support

- The system shall allow customers to submit support cases.
- The system shall associate each case with the authenticated customer.
- The system shall optionally associate a case with an order.
- The system shall provide case references and statuses.
- The system shall protect internal support notes from customer access.

### FR-12 — Administration and audit

- The system shall restrict admin functions to authorised roles.
- The system shall support partner approval, rejection, and suspension.
- The system shall support service-area management.
- The system shall support operational order and issue review.
- The system shall record privileged actions in an append-only audit history.
- Audit events shall identify the actor, action, target, and timestamp.

### FR-13 — Mechanic enquiries

- The system shall display only active screened providers.
- The system shall filter providers by issue category and operating area.
- The system shall allow customers to submit an enquiry to a selected provider.
- The system shall clearly state that an enquiry does not guarantee availability or booking.
- The system shall not describe this feature as emergency rescue.

### FR-14 — Notifications

- The system should notify relevant customers and partners of important request and order events.
- Notification channels may include in-app, email, SMS, or push notifications.
- A channel shall only be shown as active when its provider integration is configured and tested.
- Notification delivery failure shall not silently change the underlying order status.

### FR-15 — System states

All major screens shall support appropriate:
- Normal state.
- Loading state.
- Empty state.
- Validation error state.
- General error state.
- Offline or connection-lost state.
- Success state.
- Relevant business states such as pending, declined, delivered, and price changed.

Any state simulator used for QA must be disabled or isolated from production business records.

## 8. Business Rules

1. Customer registration does not grant partner or administrator access.
2. Partner accounts must be created or approved through an administrator-controlled process.
3. Only active, approved partners may accept eligible delivery requests.
4. Customers may access only their own private records.
5. Partners may access only requests assigned to their organisation.
6. An order cannot be confirmed without a valid quote and explicit customer confirmation.
7. An expired or changed quote must be reviewed by the customer before confirmation.
8. A request cannot be accepted by more than one partner at the same time.
9. A declined assignment cannot silently become accepted.
10. A delivered order must have the required fulfilment evidence.
11. Order status transitions must follow backend-enforced rules.
12. Important dispatch and administrative actions must be auditable.
13. An enquiry to a mechanic is not a confirmed booking.
14. The mechanic feature is not an emergency service.
15. Example prices, phone numbers, addresses, partner names, and licence details in design references are not production data.

## 9. Non-Functional Requirements

### 9.1 Usability and accessibility

- The application must be mobile-first and responsive.
- Forms must have clear labels, validation messages, and understandable errors.
- Important actions must be visually distinct.
- Interactive controls must be keyboard accessible.
- Text and controls must maintain readable contrast and practical touch-target sizes.
- The application should preserve entered form data after recoverable errors.

### 9.2 Performance

- Common customer screens should load efficiently on typical mobile connections.
- Long-running operations must display progress feedback.
- Lists should support pagination or an equivalent strategy as data grows.
- Expensive external requests should be handled with appropriate timeouts and error handling.
- Performance targets must be measured and agreed before production launch.

### 9.3 Reliability

- Failed network requests must not be shown as successful actions.
- Retried create/confirm actions must not create duplicate orders.
- Important order changes must be persisted transactionally.
- The system must provide health checks and operational logging.
- Database backups and restoration procedures must be established before production launch.

### 9.4 Security and privacy

- All deployed environments must use HTTPS.
- Authentication and authorisation must be enforced on the server.
- Database policies must prevent cross-customer and cross-partner data access.
- Secrets must be kept out of source control and frontend bundles.
- Sensitive information must not be written to application logs unnecessarily.
- Access to privileged administrative operations must be restricted and audited.
- Personal information handling must be reviewed against applicable South African privacy requirements, including POPIA.
- Retention, deletion, consent, and customer-notice requirements must be confirmed before production launch.

### 9.5 Maintainability

- The application must use TypeScript where the selected stack supports it.
- Business rules must be separated from presentation components.
- API contracts and database migrations must be version-controlled.
- The codebase must have automated lint, typecheck, test, and build checks.
- External services must be accessed through replaceable integration adapters.
- Setup and deployment steps must be documented.

## 10. Data Requirements

The initial data model is expected to include the following entities. Exact fields, relationships, indexes, and retention policies must be finalised in database migrations.

| Entity | Purpose |
|---|---|
| Users | Authentication-linked user identity and account status |
| User roles | Customer, partner, administrator, and optional support role assignments |
| Customer profiles | Customer contact and profile details |
| Vehicles | Vehicles registered by customers |
| Partners | Delivery partner organisations and status |
| Partner users | Users belonging to a partner organisation |
| Partner compliance documents | Verification documents and expiry/review status |
| Service areas | Geographic areas in which delivery may be offered |
| Fuel products | Supported fuel types and grades |
| Pricing rules | Effective fuel prices, dispatch fees, and related pricing configuration |
| Availability windows | Configured delivery windows and capacity |
| Fuel requests | Customer request details and draft/request state |
| Quotes | Price snapshot, line items, total, currency, and expiry |
| Partner assignments | Partner allocation, acceptance, and decline records |
| Orders | Confirmed customer orders and current status |
| Order status events | Chronological order lifecycle history |
| Fulfilment evidence | Proof/reference and completion details |
| Support cases | Customer support records |
| Support messages | Customer-visible and internal case communications |
| Mechanic providers | Screened service-provider profiles |
| Service enquiries | Customer enquiries sent to providers |
| Notifications | Notification attempts and delivery status |
| Audit logs | Append-only record of privileged and operational actions |

## 11. External Integrations and Dependencies

The following integrations may be required. Their providers must be selected and approved; this PRD does not assume that any provider is already connected.

| Integration | Purpose | Decision status |
|---|---|---|
| Mapping/geocoding | Address search, address validation, service-area checks | Provider to confirm |
| Location services | Optional current-location selection | Browser/device permission required |
| Email | Account recovery and transactional messages | Provider to confirm |
| SMS | Delivery and account notifications | Provider to confirm |
| Push notifications | Mobile/browser delivery updates | Scope/provider to confirm |
| Real-time updates | Refresh or stream order status | Implementation approach to confirm |
| Payment gateway | Online payment, authorisation, refunds, and reconciliation if required | Payment model/provider to confirm |
| Monitoring | Error reporting, logs, and uptime monitoring | Provider to confirm |

The product must remain usable when optional integrations are unavailable, with clear fallback behaviour. For example, manual address entry must remain possible when location permission is denied.

## 12. Analytics and Success Measures

The product should capture privacy-conscious operational metrics that help assess whether the service works.

Suggested measures:
- Number of customer registrations.
- Number of fuel requests started and submitted.
- Percentage of requests that pass service-area validation.
- Quote generation success rate.
- Quote-to-confirmation conversion rate.
- Partner acceptance rate.
- Time from request confirmation to partner acceptance.
- Time from acceptance to delivery completion.
- Delivery completion rate.
- Cancellation and failed-delivery rate.
- Support cases per completed order.
- Partner compliance-document expiry and review status.

Numeric targets must be agreed after the initial operating area, partner capacity, and baseline data are known. Do not invent performance targets.

## 13. Acceptance Criteria for the Core End-to-End Journey

The core fuel-delivery journey is accepted when all of the following are demonstrated in a test environment:

1. A customer can register and sign in.
2. The customer can select a supported fuel type and enter a valid quantity.
3. The customer can enter a delivery address manually, with optional location selection where configured.
4. The system rejects invalid quantities and locations outside the configured service area.
5. The system checks delivery availability.
6. The backend calculates an itemised quotation.
7. The customer can review and modify the request.
8. The customer explicitly confirms a valid quote.
9. The system creates one order with a unique reference.
10. An approved partner can see the assigned request.
11. Only one eligible partner can accept the request.
12. The partner can update the order through valid lifecycle states.
13. The system blocks delivery completion when required evidence is missing.
14. The partner can submit evidence and complete the order.
15. The customer can see the delivered status and chronological status history.
16. A customer cannot access another customer's order.
17. A partner cannot access another partner's assigned request.
18. An unapproved partner cannot accept a request.
19. Important status and administrative actions are recorded.
20. Automated tests pass and the journey is manually verified.

## 14. Testing Requirements

Testing must be delivered alongside implementation.

### 14.1 Unit tests

Cover:
- Quantity and fuel-grade validation.
- Service-area eligibility.
- Pricing calculations.
- Quote expiry.
- Order status transition rules.
- Partner eligibility.
- Fulfilment evidence validation.

### 14.2 API and integration tests

Cover:
- Registration and authentication.
- Role and ownership checks.
- Fuel request creation.
- Availability checks.
- Quote generation and confirmation.
- Atomic partner assignment.
- Dispatch status updates.
- Evidence submission.
- Support case creation.
- Administrative approval and suspension.

### 14.3 End-to-end tests

Cover:
- Customer registration and sign-in.
- Fuel request through quote and confirmation.
- Partner acceptance and dispatch.
- Delivery completion with evidence.
- Customer tracking.
- Permission denial for unauthorised customer and partner access.
- Admin partner approval.
- Support request submission.
- Mechanic enquiry submission when that feature is enabled.

### 14.4 Manual QA

At the end of every implementation phase, the coding agent must provide manual checks for the owner to perform. The agent must not claim manual verification has happened unless the owner or an authorised tester has performed it.

## 15. Release and Delivery Strategy

- Build and release in the ten phases defined in `IMPLEMENTATION_PLAN.md`.
- Each phase must end with a working increment.
- Use a development or preview environment before production.
- Require CI checks on every pull request.
- Protect the production branch.
- Review database migrations before applying them to production.
- Keep production secrets in the hosting provider's secure environment configuration.
- Run user acceptance testing with customers and delivery partners before public launch.
- Launch initially in a confirmed service area with verified operational partners.
- Expand service coverage only after operational readiness is confirmed.

## 16. Risks and Mitigations

| Risk | Potential impact | Mitigation |
|---|---|---|
| Service-area rules are not defined | Customers may request delivery where fulfilment is impossible | Confirm launch geography and configure service boundaries before enabling requests |
| Fuel prices or fees are inaccurate | Incorrect quotations and customer disputes | Use approved pricing data, effective dates, quote snapshots, and audit records |
| Partner verification is incomplete | Unsafe or unauthorised fulfilment | Require administrator review and expiry tracking before dispatch access |
| Duplicate partner acceptance | Conflicting assignments | Use database transactions and atomic assignment logic |
| Missing delivery evidence | Disputes about completion | Require evidence before Delivered status |
| Payment model is undecided | Incorrect payment states or failed reconciliation | Confirm commercial workflow before implementing payment integration |
| Location provider is unavailable | Customer cannot use GPS address selection | Support manual address entry and clear fallback states |
| Notifications fail | Customer or partner may miss an update | Keep order state authoritative in the database and record notification failures |
| Mechanic feature expands scope | Core fuel delivery is delayed | Keep it secondary and implement after the core workflow |
| Personal information is exposed | Privacy and trust impact | Enforce least privilege, secure storage, access testing, and privacy review |

## 17. Open Product Decisions

These questions require product-owner or operating-partner decisions. The development team must not invent answers.

1. What exact South African area will be supported at launch?
2. Which fuel suppliers and delivery partners will fulfil requests?
3. Which fuel grades are supported?
4. What are the minimum and maximum litres per request?
5. What is the approved source of fuel prices?
6. How are delivery fees calculated?
7. What taxes and other charges must appear in quotations?
8. How long does a quote remain valid?
9. Is payment online, on delivery, or through an approved account?
10. What are the cancellation, refund, failed-delivery, and reassignment policies?
11. Are live GPS tracking and driver location sharing required for the first release?
12. Which mapping, email, SMS, push, and payment providers are approved?
13. Which partner licences, insurance, safety documents, and verification checks are required?
14. Is the mechanic feature part of the first public release or a later release?
15. What customer and operational data retention periods apply?
16. What are the support hours and incident escalation process?
17. Which deployment provider and production domain will be used?

## 18. Relationship to the Implementation Plan

This PRD defines **what HoodToHood must do and why**. `IMPLEMENTATION_PLAN.md` defines **how the application will be built phase by phase**.

The implementation plan is the execution guide for the AI coding agent. The PRD and approved product-owner decisions are the source of product requirements. If the agent finds a conflict between this PRD, the implementation plan, the Stitch designs, or existing code, it must stop and ask the owner rather than silently choosing one.

The first build phase is **Phase 1 — Project foundation**. The agent must continue through Phase 10 in order and wait for the owner's explicit approval before starting each next phase.
