# Hillkraft Procurement Control — Web

## Local development

1. Install Node.js 20 or later.
2. Run `npm install` in this directory.
3. Copy `.env.example` to `.env`.
4. Set `VITE_API_URL` to the API base URL.
5. Run `npm run dev` and open the Vite URL printed in the terminal.

## Build

Run `npm run build` for the strict TypeScript check and Vite production build.

## Connected workflow scope

The web application consumes the authenticated Hillkraft API. Dashboard and registers are read from the API; PO creation and two-stage approval, delivery capture and site verification call the corresponding workflow endpoints. Invoice capture, invoice matching and payment posting are not yet exposed by the current API contract.
