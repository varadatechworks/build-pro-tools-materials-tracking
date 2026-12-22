# Hillkraft Procurement Control

**SANORA TECH** procurement and material tracking workspace for Hillkraft.

## Frontend application

The React + TypeScript application is in [apps/web](./apps/web). It includes:

- Secure sign-in against the configured API.
- Management overview with PO, delivery, vendor, item and invoice KPIs.
- Sitewise, itemwise and vendorwise drill-down dashboards.
- Purchase order register, PO detail and sequential Project Manager / Management approval actions.
- Purchase order creation with item lines, rates, tax and approver assignment.
- Delivery / GRN entry with separate vendor DC, physically received, accepted and rejected quantities.
- Site receipt verification with an explicit physical-check confirmation.
- Invoice register view, including linked PO, supplier, invoice value and posted payments.
- Responsive layout for desktop, tablet and mobile.

## Run the frontend

```bash
cd apps/web
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_URL` to the deployed API base URL (default: `http://localhost:4000/api`).

## API contract

The frontend expects authenticated endpoints for login, overview, projects, vendors, items, users, purchase orders, deliveries and invoices. PO creation/approval and delivery submission/site verification use POST workflow endpoints. The invoice screen is currently read-only; invoice intake, matching, approval and payment posting require finance API endpoints.

## Important release notes

This branch contains the frontend application source. The frontend has been syntax-checked, but a full dependency install, production build, browser QA and live API integration test have not been completed in this environment. Do not treat this branch as a production deployment until those checks and the backend/API deployment are complete.

The original HTML prototype and business requirements document remain available in the repository.
