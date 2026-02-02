# Pakistan Innovation & Technology Parks Network (PITPN)

A frontend-only SaaS web portal for a national digital ecosystem that unites technology parks, companies, startups, and investors across Pakistan.

## Stack

- **React 19** + **TypeScript** + **Vite 7**
- **Tailwind CSS v4** (dark theme, glassmorphism, gradients)
- **React Router 7**

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Structure

- **Public**: Home, Technology Parks, Companies, About
- **Dashboard**: Overview, Parks, Companies, Investors, Admin (role-based views)
- **Design**: Dark SaaS, glassmorphism cards, subtle gradients, responsive layout
- **Data**: Mock data in `src/data/mock.ts` (no backend)

## User roles (UI only)

- Public visitors
- Registered companies
- Technology parks
- Investors
- Admin

All flows are demonstrated with mock data and reusable components.
