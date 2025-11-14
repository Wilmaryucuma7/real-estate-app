# Real Estate App

Modern, responsive real estate application for browsing property listings, viewing details (gallery and transaction traces), and exploring property owners. Server-side rendering (SSR) with attention to accessibility and performance.

Tech stack: Next.js 16 (App Router), TypeScript, Tailwind CSS, React (Server & Client components), Jest + React Testing Library.

Production run (build then start):

```bash
pnpm build
pnpm start
```

Environment variables:

Create a `.env.local` file in the project root and set the backend API base URL. Example:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Deployment: This project is intended to be deployed on Vercel.

Project structure (high-level):

```
real-estate-app/
├── app/                  # Next.js App Router pages and layouts
├── components/           # Reusable UI and domain components
├── lib/                  # API clients, types, config, and utils
├── public/               # Static assets
├── globals.css           # Global styles
├── README.md             # Project README
├── package.json
└── tsconfig.json
```

Running tests (unit):

```bash
pnpm test
```

For full project details and development commands, see the repository.
