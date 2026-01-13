# SafeDep Package Viewer

SafeDep Package Viewer is a Next.js 16 app that renders a public package scan report using SafeDep Insights and Malysis data. It mirrors the provided Figma layout and displays vulnerabilities, versions, licenses, and scorecard metadata for a given package URL.

Data is fetched server-side via Next.js Server Actions, then rendered in a single report page with shadcn Tabs + Tables.

## Requirements

- Node.js 18+
- SafeDep Tenant ID and API Key (from https://app.safedep.io)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local`:
   ```env
   SAFEDEP_TENANT_ID=your-tenant-id
   SAFEDEP_API_KEY=your-api-key
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Example URL

```
http://localhost:3000/p/npm/express/4.10.5
```

## Route Format

```
/p/{ecosystem}/{name}/{version}
```

## Notes

- Uses Next.js Server Actions to keep API keys server-only.
- Insights data is fetched in `app/actions/getPackageData.ts`.
- Malysis data (SHA256 + confidence) is fetched in `app/actions/getMalysisData.ts`.
- UI components are in `components/` and match the supplied Figma layout.

## Screenshots

![Screenshot 485](docs/screenshots/Screenshot%20(485).png)
![Screenshot 486](docs/screenshots/Screenshot%20(486).png)
![Screenshot 487](docs/screenshots/Screenshot%20(487).png)
![Screenshot 488](docs/screenshots/Screenshot%20(488).png)
![Screenshot 489](docs/screenshots/Screenshot%20(489).png)

## Troubleshooting

- If you get 401/403, confirm SAFEDEP_TENANT_ID and SAFEDEP_API_KEY in `.env.local` and restart `npm run dev`.
- Some packages may not have Insights/Malysis data; the UI shows a friendly empty state.
