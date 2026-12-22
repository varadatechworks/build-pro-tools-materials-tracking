# Business Requirements Document (BRD)

**Sanora Tech | Hillkraft Procurement, Material Receipt & Vendor Performance Platform**  
Version 1.0 | 22 December 2026 | Status: Draft for stakeholder validation

> Product branding: Sanora Tech. Customer/workspace: Hillkraft. This document defines requirements; it does not represent a production implementation.

## 1. Document purpose and vision

This BRD defines the business, functional, reporting, security and operational requirements for a multi-site procurement control platform branded by Sanora Tech and configured for Hillkraft. Hillkraft remains the customer/workspace and legal business context; Sanora Tech is the software/product brand.

Vision: create one reliable source of truth from purchase requisition and purchase order through vendor dispatch, site receipt, invoice verification, payment and material stock visibility. The system must expose differences early, assign responsibility and preserve an auditable evidence trail.

Primary outcomes: reduce material leakage and unrecorded shortages; prevent payment against unsupported or duplicate invoices; improve site-level material availability; measure vendor performance objectively; and give management period-based operational and financial visibility.


## 2. Business context and operating assumptions

Hillkraft operates multiple construction projects/sites and procures materials from multiple vendors. Purchase orders may be raised centrally by the purchase team or by authorised site engineers.

Each project is associated with a selectable legal entity. Legal entity configuration controls the buyer name, registered address, GSTIN, document footer, payment details and statutory identifiers used on PO and related documents.

The solution must support 10+ sites and approximately 6–15 initial users, with a design that scales beyond these numbers.

Users need online operation and resilient offline capture at sites with intermittent connectivity. Offline data must be clearly marked pending sync; the system must not imply that approvals, live balances or server-side reconciliation have completed when they have not.

Every PO requires both Project Manager approval and Management approval, irrespective of PO value. A creator cannot approve their own PO where segregation of duties applies.


## 3. Scope

In scope: project/site and legal entity setup; vendor and material masters; purchase requisitions (recommended); PO creation, revision, approval and dispatch; vendor DC/dispatch registration; site receipt and GRN; item-wise acceptance/rejection; stock location assignment; vendor invoices received by email, WhatsApp or physical copy; PO/DC/GRN/invoice reconciliation; payment and outstanding tracking; four dashboards; alerts; reports; audit trail; offline-first site capture; document/photo storage; role-based access; exports.

Recommended supporting scope: purchase budget/commitment tracking, material returns, inter-store transfers, site consumption/issue records, vendor claims/credit notes, invoice duplicate detection, and controlled PO amendments.

Out of scope for the initial release unless separately approved: full accounting/general ledger, payroll, HR, project scheduling, detailed BOQ estimation, e-tendering, statutory e-invoicing/GST filing, bank payment initiation, and full construction ERP modules. Integrations can be added through later phases.


## 4. Stakeholders and user roles

Management/Owner: enterprise-wide dashboard, approvals, exception escalation, vendor performance, commitment and cash exposure, audit visibility.

Purchase Manager/Central Purchase: create and manage requisitions/POs, vendor comparison, PO amendments, follow dispatch and resolve procurement exceptions.

Project Manager: review project need, approve/reject PO, monitor site receipt, review variances and approve defined exception resolutions.

Site Engineer/Site In-charge: receive deliveries against PO, verify item and quantity, record shortages/excess/damage, capture photos, sign/attach DC, create GRN and allocate accepted stock to store/floor/warehouse.

Storekeeper: record inward/outward, bin/store location, transfers, returns and stock counts where enabled.

Accounts: register vendor invoices from email/WhatsApp/physical copy, verify tax and arithmetic, match invoice lines to PO and GRN, identify duplicates, track due dates and payment entries.

System Administrator: manage users, roles, legal entities, sites, approval matrix, masters, numbering, configuration and integrations.

Vendor (optional later phase): secure limited portal to view issued POs, upload DC/invoice, acknowledge order and respond to discrepancies. Vendor access must not expose other vendors or sites.


## 5. Core process and lifecycle

5.1 Demand and PO: authorised user selects project, site, legal entity, vendor, delivery location, required date, currency/tax treatment, material lines, quantities, UOM, negotiated rate, taxes, freight and terms. The system validates budget/duplicate references and routes the PO to Project Manager and then Management. PO is issued only after both approvals.

5.2 PO revision: any change to vendor, material, quantity, rate, tax, delivery date, site or terms creates a revision with reason and approval. The original approved version remains visible. Material changes invalidate prior approval as configured and require reapproval.

5.3 Vendor dispatch/DC: dispatch/DC is registered independently of receipt. Capture vendor DC number/date, vehicle, transporter, dispatch date, expected arrival, item lines and quantities, e-way bill where applicable, and DC scan/photo. Multiple DCs and partial deliveries are allowed against one PO.

5.4 Site receipt/GRN: site in-charge opens a due/expected delivery or scans PO/DC QR. The app displays ordered and previously received quantities. User records actual delivered, accepted, rejected, shortage, excess and damaged quantities per line, with reason, notes and evidence. GRN is a Hillkraft/site receipt record and is distinct from vendor DC.

5.5 Invoice intake: Accounts records source channel (Email, WhatsApp, Physical copy, or other configured channel), received date, vendor, invoice number/date, taxable value, tax, freight/charges, total, due date, attachment and related PO/site. Invoice may arrive before or after goods; status remains independent.

5.6 Reconciliation: compare PO ordered/rate, DC dispatched, GRN received/accepted/rejected, and invoice billed quantity/rate/value. Generate line-level and document-level variances. Do not auto-match solely on vendor name or approximate value. Suggested matches require user confirmation.

5.7 Payment: record due date, approved payable, payment reference/date/mode, amount, withholding/retention/deduction, debit/credit note and balance. Support multiple part-payments and advance payments. Payment release should be blocked or flagged by unresolved critical discrepancies according to configurable policy.

5.8 Closure: PO can close only when configured conditions are met (e.g., fully received or cancelled balance, invoice disposition complete, claims resolved, and payment status known). Allow authorised partial/administrative closure with reason and audit.


## 6. Information architecture and navigation

Primary navigation: Overview Dashboard; Sitewise Dashboard; Itemwise Dashboard; Vendorwise Dashboard; Purchase Requisitions; Purchase Orders; DC & Dispatch; Site Receipts / GRN; Vendor Invoices; Reconciliation & Exceptions; Payments; Inventory / Transfers; Projects & Sites; Vendors; Materials; Reports; Administration / Audit.

All dashboards share a consistent period selector: Today, Last 7 days, Last 30 days, This month, Previous month, This quarter, This financial year, Previous financial year, All time and Custom date range. Display the selected date basis and timezone. Default date basis should be configurable per dashboard (document date, transaction date, receipt date, invoice date or payment date).

Dashboard tiles are interactive. Clicking a tile opens a filtered list; clicking a PO/DC/GRN/invoice number opens its full detail page or side panel. Breadcrumbs and back navigation preserve filters and drill-down context.


## 7. Overview dashboard requirements

Show KPI tiles for PO count and approved PO value; pending PO approvals; DC count and dispatch value/quantity; GRN count and accepted material value/quantity; pending receipt quantity/value; invoice count and invoice value; invoices awaiting verification; payable/outstanding amount; overdue invoices; payments made; unresolved variance count and value.

Show status summaries: PO approval pipeline; delivery/receipt completion; invoice matching status; payment ageing; open exceptions by severity; site/vendor risk indicators.

Provide period-over-period comparison where meaningful, with clear indication of whether the comparison is against the previous equal period. Avoid misleading comparisons when the selected period is incomplete.

Each tile must display a numeric count, quantity or currency value, label, selected period context and drill-down action. Currency tiles must show currency and whether values are tax-inclusive or tax-exclusive.


## 8. Sitewise dashboard requirements

Display one tile per site/project-site combination. Each tile must show site name and key counts/values beneath it: PO count and approved PO value; DC count and dispatch quantity/value; GRN/receipt count and accepted quantity/value; invoice count and invoice value; pending receipts; unresolved variances; outstanding payment exposure where site allocation is available.

Clicking a site tile opens a site workspace with tabs/lists for Purchase Orders, DCs/Dispatches, GRNs/Site Receipts, Invoices, Exceptions, Payments and Stock. Default list is configurable; recommended landing view is PO list.

Clicking a PO number opens PO detail with header, legal entity, vendor, site, delivery schedule, approval history, revision history and line items. Each line shows ordered, dispatched, received, accepted, rejected, invoiced and balance quantities, rate and value.

Site filters: project, site, store/floor/warehouse, legal entity, vendor, material category, status, date range and responsible site in-charge.

Site tiles and lists must respect role-based access. Site users see assigned sites; management and authorised purchase/accounts roles may see multiple sites.


## 9. Itemwise dashboard requirements

Display visual item tiles using a consistent material icon or actual item photograph where available. Examples: cement bag, TMT steel/rebar, sand, aggregate/jelly, bricks/blocks, ready-mix concrete, plumbing, electrical, paint, tiles, doors/windows and consumables. Use material master image/icon; never use an image that implies an incorrect grade or product.

Each item tile displays item name/specification/grade, UOM, ordered quantity, dispatched quantity, received quantity, accepted quantity, rejected/damaged quantity, pending quantity, invoiced quantity, total PO value, invoiced value and average/latest rate as appropriate.

Clicking an item tile opens item detail with PO list and invoice list, plus DC and GRN transactions, site-wise distribution, vendor-wise sourcing, rate history and quantity/value trend for the selected period.

Item identity must use a controlled material code and specification (e.g., TMT grade/diameter, cement type/brand/grade, sand type, aggregate size). Similar descriptions must not silently merge into one item.

Support multiple UOMs only with controlled conversion rules. Preserve original transaction UOM and show converted base quantity where configured.


## 10. Vendorwise dashboard requirements

Display one tile per vendor with vendor name, vendor code, active/inactive status and period KPIs: PO count/value; DC count and dispatch value/quantity; GRN count and accepted quantity/value; invoice count/value; paid amount; outstanding/overdue amount; open discrepancy count/value; delivery performance and vendor score.

Clicking a vendor tile opens a vendor workspace with separate PO, DC/Dispatch, GRN, Invoice, Payment, Exceptions and Performance tabs. Each document list is filterable and sortable.

Clicking any PO, DC, GRN or invoice number opens the full document detail, linked documents, line-level matching, attachments, comments, approvals and audit history.

Vendor performance score must be transparent and configurable. Suggested dimensions: on-time delivery, quantity accuracy, quality/rejection rate, price/rate compliance, invoice accuracy, response/closure time and documentation completeness. Display metric definitions and sample size; do not rank vendors on insufficient data.

Vendor master should include legal name, trade name, GSTIN, PAN where lawfully required, address, contacts, bank details with restricted access, payment terms, material categories, rating/status, documents and duplicate-vendor checks.


## 11. Site in-charge material acceptance interface

Provide a mobile-first, low-friction receiving screen designed for use at the gate/store with gloves/poor connectivity. Search by PO/DC/vendor/site, scan QR/barcode where available, or open expected deliveries.

Show PO line, specification, ordered quantity, already received quantity, balance, expected delivery and prior receipts. User enters actual delivered quantity and disposition per line: Accepted, Partially Accepted, Rejected, Damaged, Short, Excess, Not Delivered or On Hold.

Require reason codes and remarks for any non-standard disposition. Require photo evidence for damage/quality rejection where practical. Allow multiple photos, signed DC image/PDF, delivery challan number, vehicle/driver details, weighbridge slip and optional GPS/location stamp subject to privacy and device permissions.

Support over-delivery and under-delivery without silently changing the PO. Excess quantity must be blocked or marked pending approval against tolerance policy. Shortage remains open as balance to deliver, cancelled balance or vendor claim.

GRN must capture received by, date/time, site, store/floor/warehouse, source PO/DC, quantities, UOM, condition, quality check result, remarks and attachment references. Accepted stock is posted only after GRN submission/required approval.

Allow offline draft receipt with unique local ID and device timestamp. Show Pending Sync / Synced / Sync Failed. Do not finalise server-side stock or approval state until sync succeeds. Prevent duplicate GRN creation through idempotency keys and duplicate detection.

Provide acknowledgement/signature capture by site receiver and optionally transporter/vendor representative. Signature is evidence of acknowledgement, not automatic acceptance of quality or full quantity.


## 12. PO–DC–GRN–Invoice reconciliation and exception engine

Reconcile at document and line level across four independent records: PO (ordered/contracted), DC (vendor says dispatched), GRN (site says delivered/accepted/rejected), Invoice (vendor bills). Payments are a fifth financial settlement layer.

Reconciliation exception categories: DC-declared item/quantity differs from physical GRN receipt; wrong item, brand, grade, colour or specification supplied; damaged/rejected/quality failure; accepted quantity differs from billed quantity; invoice line not supported by an approved PO/GRN; PO vs invoice line rate/value/tax/freight variance; duplicate invoice/DC; wrong site/legal entity; and other confirmed source-document mismatches. A PO line that has not yet been dispatched or received, by itself, is not a reconciliation exception.

Each exception must include severity (Critical/High/Medium/Low), affected vendor/site/PO/document/line, quantity/value impact, detection rule, owner, due date, status, root cause, vendor response, internal decision, financial adjustment/claim, evidence and closure approver.

Provide configurable tolerances by material/category/vendor/project/legal entity: quantity tolerance, rate tolerance, value tolerance, delivery grace period, tax tolerance and mandatory evidence. Defaults should be conservative and require explicit admin configuration.

Auto-generated flags are recommendations, not silent financial edits. Users must confirm a match or exception resolution. Maintain original source values and record every override with reason and approver.

Exception workflow: Open → Assigned → Under Review → Vendor Response Pending (optional) → Approved for Resolution / Disputed / Waived → Closed. Critical exceptions may block invoice approval/payment pending authorised override.




## 12A. Procurement reconciliation alert drill-down (mandatory interaction)

The Procurement Reconciliation Alerts tile and every alert card are interactive. Clicking the tile opens a complete exception register for the selected dashboard period; clicking an individual alert opens a discrepancy detail view. The detail view must never stop at a generic message such as “quantity mismatch”. It must identify the exact PO, vendor, site, material line, DC, GRN and invoice references available for that exception.

Each discrepancy detail must show: (a) discrepancy category and severity; (b) affected vendor, site, PO and line item/material code; (c) source documents and clickable document numbers; (d) expected/source value; (e) actual/observed value; (f) absolute and percentage difference where meaningful; (g) UOM and applicable PO rate; (h) estimated quantity and financial impact; (i) date/delay context; (j) evidence/attachments; and (k) recommended next action. Missing documents must be explicitly labelled “Not available” rather than assumed.

The comparison panel must identify the stage where a confirmed mismatch occurs: vendor DC vs site GRN (DC-declared quantity compared with physically counted quantity); ordered item/specification vs actual item/brand/grade/colour received; GRN accepted/rejected quantity vs invoice billed quantity; and PO line vs invoice line rate/value/tax where line-level data exists. For each affected line, display PO item/specification, DC quantity, physical received quantity, accepted/rejected quantity, actual supplied item/brand/variant, invoice billed quantity and value impact where source data exists. Do not raise an exception merely because the vendor has not yet dispatched an order balance or has not yet submitted an invoice.

Users must be able to open the original PO, DC, GRN and invoice from the discrepancy detail. The exception record must support assignment, owner, due date, comments, vendor response, evidence upload, resolution code, financial adjustment/claim, waiver reason and closure approval. Closing an alert must not edit the underlying PO/DC/GRN/invoice; corrections are made through controlled amendments, credit/debit notes, returns or adjustment transactions with full audit history.

The alert register must support filters for selected period, legal entity, project/site, vendor, material, discrepancy category, severity, status and owner. Summary tiles show open count and estimated value impact. Clicking a summary tile applies the corresponding filter.

## 12B. Delivery & invoice pending queue (separate from reconciliation)

Maintain a separate operational follow-up area for POs and PO lines awaiting dispatch, DC, site receipt, balance delivery or vendor invoice. These are workflow statuses, not reconciliation failures. A newly created PO with no DC, no GRN and no invoice must appear only in this queue; it must never be shown as a reconciliation discrepancy.

Track line-level ordered quantity, dispatched/DC quantity, physically received quantity, remaining delivery balance, expected delivery date, vendor, site and follow-up owner. Track invoice not received, invoice captured awaiting Accounts verification, and invoice awaiting PO matching as separate statuses. Partial deliveries and multiple invoices are supported; do not compare a partial invoice total to the full PO total as a mismatch without line allocation and tax/charge context.

Promote a case to reconciliation only when there is evidence of an actual difference. Examples: DC says 60 litres but the site physically counts 50; paint and brush are both on the PO/DC but only paint arrives; the PO specifies Asian Paints but the site records Berger; or Ivory was ordered but White was supplied. If an entire PO has not arrived, show delivery pending only. If some PO lines have arrived but another ordered line is omitted or missing from the shipment, raise an item-level missing-receipt exception alongside the remaining delivery follow-up.

The pending queue must have its own register, filters, due-date ageing, vendor/site drill-down and clear action owner. It must not inflate reconciliation exception counts or exception value totals.

## 13. Invoice and accounts controls

Invoice intake supports Email, WhatsApp, Physical copy and Other. Capture received date/time, received by, source reference, original file, vendor invoice number/date, legal entity, site/project, PO references, taxable amount, tax breakdown, freight/other charges, total, due date and payment terms.

Detect potential duplicates using vendor GSTIN/vendor ID + normalized invoice number + financial year, with secondary checks on date/value/file fingerprint. Do not delete duplicate evidence; route to review.

Validate invoice arithmetic (line extensions, discount, taxable value, GST components, rounding, total), vendor identity and buyer legal entity. Tax rules must be configurable and reviewed by Hillkraft Accounts/tax advisors.

Invoice matching states: Not Matched, Suggested Match, Partially Matched, Matched with Variance, Disputed, Approved for Payment, Partially Paid, Paid, On Hold, Rejected/Credit Note Required.

Support multiple invoices per PO, one invoice covering multiple PO lines/POs where policy permits, partial invoices, advance invoices, freight invoices, debit/credit notes and retention/withholding. Preserve allocations to site/project and PO lines.

Invoice receipt must never imply goods receipt. Invoice approval must show the supporting GRN and any unreceived/invoiced-ahead quantity.


## 14. Payments and financial visibility

Track invoice gross amount, approved payable, deductions, retention, advances, debit/credit notes, TDS/withholding where applicable, paid amount, payment date/mode/reference, bank/UTR reference (restricted), balance and due/overdue ageing.

Support partial payments and multiple payments against one invoice; allocate payments to invoices and vendors without double counting. Show vendor ledger view and site/project cost exposure.

Payment status: Not Due, Due, Partially Paid, Paid, Overdue, On Hold, Disputed. Payment approval workflow and thresholds are configurable; do not assume bank integration or initiate payments in initial release.

Provide ageing buckets (e.g., current, 1–30, 31–60, 61–90, >90 days), overdue alerts and cash requirement forecast based on approved invoices and due dates.


## 15. Inventory, store and material movement

Maintain stock by legal entity → project → site → store/floor/warehouse → material/batch where applicable. Track accepted receipts, rejected/held quantities, issues/consumption, transfers, returns to vendor, site-to-site transfer and physical adjustments.

Only accepted quantities increase available stock. Rejected, damaged, quarantined or pending inspection quantities remain segregated and unavailable for issue until disposition.

Transfers require dispatch and receiving confirmation at destination. Record source/destination, material, quantity, UOM, sender, receiver, timestamps and evidence. Avoid treating an inter-site transfer as a vendor receipt.

Optional later-phase features: material requisition/issue to work fronts, daily consumption, wastage, minimum/maximum stock, reorder alerts, batch/heat/lot tracking and reconciliation with BOQ.


## 16. Notifications and escalation

Notify relevant users for PO approval pending, PO rejected/returned, delivery due/late, DC uploaded, GRN pending, quantity/quality variance, invoice received, duplicate invoice suspected, invoice mismatch, invoice due/overdue, exception approaching SLA and offline sync failure.

Channels: in-app notifications and email initially; WhatsApp/SMS integration can be evaluated separately subject to provider, consent, cost and template rules.

Every alert must link to the affected record, state the required action and avoid sending sensitive bank/tax details to broad audiences. Escalation recipients and SLA timers are configurable.


## 17. Search, reports and exports

Global search by PO number, DC number, GRN number, invoice number, vendor, material code/name, site, project and reference text.

Standard reports: PO register; PO approval ageing; site procurement summary; item movement and balance; vendor performance; DC vs GRN variance; PO vs invoice rate variance; unbilled receipts; invoices billed before receipt; pending GRNs; delayed deliveries; rejected/damaged materials; duplicate invoice review; outstanding and ageing; payment register; open exception register; stock by site/store; audit log.

Reports support selected period, legal entity, project/site, vendor, item/category, status and owner filters. Export to Excel/CSV/PDF with generated timestamp, filters, currency/UOM and user-visible report definitions.

Provide scheduled report delivery in a later phase if email integration is approved.


## 18. Security, roles, audit and data governance

Role-based access must apply to pages, records, actions, attachments, exports and APIs. Site users are limited to assigned sites; vendor users (if enabled) are restricted to their own records. Bank details and sensitive payment data are restricted to authorised accounts/management roles.

Audit every create/update/approve/reject/override/attach/download/export/close action with user, role, timestamp, device/session where available, before/after values and reason for material changes. No silent deletion of transactional records; use cancellation/void with reason and approval.

Use secure authentication, strong password/session controls, optional MFA, encryption in transit and at rest, secure file storage, backups, retention policy and least-privilege service credentials. Follow applicable Indian data protection and tax/document retention requirements as confirmed by Hillkraft.

Maintain master-data governance: unique codes, duplicate detection, controlled UOM conversions, inactive rather than deleted vendors/materials, legal entity validity and effective dates.


## 19. Offline-first and synchronization

Provide installable PWA experience for supported mobile/desktop browsers. Cache only permitted reference data and application shell. Store offline drafts and queued actions in encrypted/appropriately protected local storage where platform support permits.

Each offline transaction carries globally unique ID, device-created timestamp, user, site, local sequence and sync status. Server uses idempotent writes to prevent duplicate submissions.

Conflict handling: do not use last-write-wins for approvals, quantities, rates or stock. Flag conflicting edits for review; preserve both versions and require authorised resolution. Approval actions require online confirmation unless a separately approved secure offline approval design is implemented.

Display last successful sync time, queued count, failed items and retry action. Reports must show data freshness and must not be labelled live if based on stale local data.


## 20. Non-functional requirements

Responsive and mobile-first interface; accessible contrast, legible typography, large touch targets and keyboard navigation.

Performance targets to validate in testing: common dashboard first meaningful view within 3 seconds on typical broadband for normal data volumes; filtered list response within 2 seconds for indexed queries; large reports run asynchronously with progress indication.

Reliability: backups, monitoring, error logging, retry handling and documented recovery procedures. Availability target and RPO/RTO to be agreed before production.

Scalability: multiple legal entities, projects, sites, stores, vendors, materials, documents and concurrent users without redesign.

Localization: INR default, Indian date formats, configurable GST/tax fields, metric units and optional Kannada/English interface labels if required.


## 21. Data entities and key fields

Core entities: Legal Entity; User; Role/Permission; Project; Site; Store/Location; Vendor; Material/Category/UOM; Requisition; PO Header; PO Line; PO Approval; PO Revision; DC Header/Line; GRN Header/Line; Invoice Header/Line; Reconciliation Match; Exception; Payment; Stock Ledger; Transfer; Attachment; Comment; Notification; Audit Event.

Every transaction should carry immutable internal ID, human-readable number, legal entity, project/site context where relevant, created/updated by and timestamps, status, source references and version. PO lines must be separately identifiable so partial deliveries and invoices can be reconciled accurately.

Store source-document metadata, file hash/checksum where feasible, upload channel, uploaded by, upload time and original filename. Preserve original documents and any derived OCR data separately.


## 22. Key business rules

- **BR-01:** No PO is approved until both Project Manager and Management approvals are recorded.
- **BR-02:** Creator cannot self-approve where segregation of duties applies.
- **BR-03:** PO, DC, GRN, invoice and payment are independent records with independent statuses.
- **BR-04:** One PO may have multiple DCs, GRNs and invoices; partial deliveries and partial invoices are supported.
- **BR-05:** No received stock is posted from a vendor DC alone; only accepted GRN quantity updates available stock.
- **BR-06:** Rejected/damaged/held quantity is not available stock.
- **BR-07:** Invoice approval must reconcile against PO and receipt or explicitly record authorised variance.
- **BR-08:** Duplicate invoice detection is mandatory; suspected duplicates require review.
- **BR-09:** Any material PO amendment is versioned and follows configured reapproval rules.
- **BR-10:** Quantity/rate/value overrides require reason, user and approval trail.
- **BR-11:** Offline actions remain pending until server acknowledgement; no false success state.
- **BR-12:** No permanent deletion of posted financial or inventory transactions; use controlled reversal/void.
- **BR-13:** Every dashboard tile and report must use the same defined status and calculation logic.
- **BR-14:** Dashboard period and date basis must be visible and retained during drill-down.
- **BR-15:** Legal entity is selected at project level or transaction creation and cannot be silently changed after posting.

## 23. Acceptance criteria and UAT scenarios

Dashboard: select a date range and verify all four dashboards recalculate consistently; clicking a site/item/vendor tile opens correctly filtered records; clicking document number opens its full detail.

Site receipt: receive a PO in two partial deliveries; enter shortage on one line, damage on another and excess on a third; verify balance, exception, evidence and stock update are correct.

Document independence: upload a DC without GRN and verify no stock increase; upload invoice before delivery and verify invoice status does not mark receipt complete.

Reconciliation: compare PO 100 units at ₹X, DC 100, GRN accepted 92/rejected 3/short 5, invoice 100 at a different rate; verify quantity and rate variances are raised with correct value impact.

Vendor drill-down: tile totals equal the sum of visible PO/DC/GRN/invoice/payment records for the selected period; each document opens correct detail and linked documents.

Duplicate invoice: upload same vendor invoice twice with normalized number variations; verify duplicate warning and no duplicate payable posting.

Approvals: verify PM and Management approvals are both mandatory, creator cannot self-approve, rejected PO can be revised and resubmitted with version history.

Offline: create receipt draft offline, reconnect, sync once, retry sync and verify no duplicate GRN; simulate conflicting quantity edit and verify it is flagged for resolution.

Security: site user cannot access unassigned site; purchase user cannot change approved invoice payment status without permission; bank details hidden from unauthorised roles.

Audit: verify changes, approvals, overrides, uploads, exports and closures are recorded with actor, time and before/after values.


## 24. Delivery roadmap and priorities

Phase 0 – Discovery and design: validate sample POs/DCs/invoices, legal entities, approval matrix, material master, UOMs, tax handling, site/store hierarchy, reports and exception tolerances. Produce clickable UX and data model.

Phase 1 – Core procurement: authentication/roles, legal entity/project/site/vendor/material masters, requisitions (if approved), PO creation/revision/dual approval, PO register and overview dashboard.

Phase 2 – Dispatch and site receipt: DC registration, mobile site receipt, GRN, photos/signatures, offline draft/sync, sitewise dashboard and itemwise dashboard.

Phase 3 – Accounts and reconciliation: invoice intake, duplicate detection, line matching, variance engine, vendorwise dashboard, exception workflow and payments/outstanding.

Phase 4 – Inventory and management intelligence: store-level stock, transfers/returns/issues, vendor scorecards, advanced reports, alerts and integrations.

Priority: P0 = release-blocking control; P1 = required for initial operational rollout; P2 = planned enhancement. P0 controls include dual PO approval, independent DC/GRN/invoice statuses, line-level receipt, audit trail, duplicate invoice check, role access and no stock posting from DC alone.


## 25. Open decisions requiring Hillkraft confirmation

Confirm exact legal entities and GSTIN/address/payment details; whether entity is selected on project or PO; and whether inter-entity procurement is permitted.

Confirm PO numbering format, DC/GRN/invoice numbering policy, mandatory fields and document templates.

Confirm whether purchase requisitions and budget/BOQ controls are part of first release.

Confirm approval substitutes/delegation, escalation SLAs, emergency procurement and PO amendment thresholds.

Confirm material categories, item codes/specifications, UOM conversions and whether batch/heat/lot tracking is needed for steel/cement.

Confirm acceptable quantity/rate/tax tolerances, freight allocation rules, invoice matching policy and which discrepancies block payment.

Confirm whether vendor portal, email inbox integration, WhatsApp Business integration, OCR, e-way bill capture or accounting integration are required.

Confirm offline device policy, supported browsers/devices, attachment size limits, signature/GPS policy and data retention.

Confirm payment approval matrix, retention/TDS/withholding rules and accounting source of truth.

Confirm reporting currency, financial year, period date basis and management KPI definitions.


## Appendix A. Dashboard tile and drill-down specification

Site tile: site name; PO count/value; DC count/dispatch qty; GRN count/accepted qty/value; invoice count/value; pending receipt qty; exception count/value; overdue payable. Click → site workspace. PO number → PO detail.

Item tile: image/icon; material code/name/spec; UOM; ordered/dispatched/received/accepted/rejected/pending quantity; PO value; invoice value; average/latest rate. Click → item workspace with PO/DC/GRN/invoice transactions and site/vendor/rate trends.

Vendor tile: vendor name/code; PO count/value; DC count/value; GRN accepted quantity/value; invoice count/value; paid/outstanding; overdue; exception count/value; performance score. Click → vendor workspace with PO/DC/GRN/invoice/payment lists. Document number → document detail.

All tile totals must reconcile to filtered list totals and carry a common period selector, legal entity/project filters, refresh timestamp and export option.


## Appendix B. Example discrepancy matrix

Delivery pending (not reconciliation): PO 100 bags cement, no DC and no site receipt → show 100 bags as awaiting dispatch / DC in the Delivery & Invoice Pending queue. Do not create a reconciliation exception.

DC vs GRN: DC 95 bags, site counts 93 → delivery shortage of 2; record evidence and vendor claim.

GRN quality: 93 delivered, 90 accepted, 3 damaged → 90 increases available stock; 3 quarantined/rejected.

PO vs invoice rate: PO rate ₹400/unit, invoice rate ₹420/unit → ₹20/unit rate variance; calculate impact only on matched invoiced quantity and apply configured tolerance.

GRN vs invoice: accepted 90, invoice bills 95 → 5 units billed ahead/unreceived or otherwise unsupported; flag and hold/route per policy.

Delay: promised delivery date passed and balance remains open → late delivery alert, ageing and vendor score impact.

Duplicate invoice: same vendor + invoice number/financial year appears again → duplicate suspicion; block duplicate payable until reviewed.


## Appendix C. Glossary

PO: Purchase Order issued by Hillkraft to a vendor.

DC: Delivery Challan / dispatch document supplied by vendor.

GRN: Goods Receipt Note recorded by Hillkraft/site to evidence actual receipt and disposition.

Accepted quantity: quantity approved as conforming and eligible to enter available stock.

Rejected/held quantity: quantity not available for issue pending return, replacement or disposition.

Three-way match: PO, receipt and invoice comparison. This platform extends it to four-way operational reconciliation by separately comparing vendor DC/dispatch.

Variance/exception: a detected difference or missing control evidence requiring review and disposition.


## Document control

| Field | Value |
|---|---|
| Document | Business Requirements Document |
| Product | Sanora Tech Procurement Platform |
| Customer workspace | Hillkraft |
| Version | 1.0 |
| Date | 22 December 2026 |
| Status | Draft for stakeholder validation |
| Owner | Sanora Tech / Hillkraft stakeholders |

## 26. Dashboard design refinement — item movement first

The four dashboard views have distinct purposes. Workflow follow-ups and reconciliation exception queues belong only on Overview; they must not be repeated as generic tiles on Sitewise, Itemwise or Vendorwise.

### 26.1 Overview — management control

Overview may show consolidated PO value, invoice value, payment outstanding, PO count, DC/GRN count, delivery follow-ups, invoice follow-ups and confirmed reconciliation exceptions. Delivery pending and invoice pending are workflow statuses, not reconciliation failures. A newly created PO with no dispatch or receipt must not create a reconciliation alert.

### 26.2 Sitewise — material movement by project

Each site card shows the material lines relevant to that site. For every material, display ordered quantity and physical delivered quantity using the material's own unit (e.g. Cement: 200 Bags ordered / 150 Bags delivered). Clicking a site opens item-wise movement, PO list, linked DC/GRNs and invoices. Clicking a PO opens its full document trail.

### 26.3 Itemwise — cross-site material tracking

Each material card shows ordered quantity and physically delivered quantity in the selected period, retaining the unit of measure. Clicking a material opens all relevant POs, the sites to which the material was delivered, delivery records, invoices and payments. The material's PO line and linked documents must remain navigable.

### 26.4 Vendorwise — supplier delivery performance

Each vendor card shows item-wise quantities ordered and delivered, not a meaningless sum of different units. Clicking a vendor opens its materials, sites supplied, POs, DC/GRNs, invoices and payments. Vendor performance measures may later include on-time delivery, fulfilment and quality, using traceable source records.

### 26.5 Period and quantity rules

- Ordered quantity is aggregated from PO line items whose PO date falls within the selected period.
- Delivered quantity is aggregated from site-verified GRN physical receipt lines whose receipt date falls within the selected period, including receipts against older POs.
- Every quantity is grouped by material and unit. Do not sum Bags, Kg, Ltr, Cft or Nos into one operational quantity.
- The interface must label the two date bases clearly. Drill-down must expose PO date and GRN date so users can trace movements across period boundaries.
- The item drill-down must show PO number, site, vendor, item, ordered quantity, delivered quantity in period and relevant linked DC/GRN/invoice records.

### 26.6 Reconciliation versus workflow follow-up

Workflow follow-up examples: PO awaiting approval; approved PO awaiting dispatch; partial delivery with balance not yet dispatched; invoice not yet received; invoice awaiting Accounts review. These must be displayed as follow-up statuses, not reconciliation exceptions.

Reconciliation examples: vendor DC says 60 Ltr but site physically receives 50 Ltr; paint brush appears on the DC but is not physically received; wrong brand, colour or specification supplied; damaged/rejected quantity; PO versus invoice quantity/rate/value mismatch. Reconciliation alerts require a source document, expected value/specification, observed value/specification, difference and recommended action.