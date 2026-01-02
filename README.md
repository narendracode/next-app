# Next App

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) and structured following [Next.js best practices](https://nextjs.org/docs/app/getting-started/project-structure).

## Project Structure

```
src/
├── app/
│   ├── _components/          # Private UI components (excluded from routing)
│   │   ├── Button.tsx        # Reusable button component
│   │   └── index.ts
│   ├── _lib/                 # Private utilities (excluded from routing)
│   │   ├── constants.ts      # App-wide constants
│   │   ├── utils.ts          # Utility functions (cn, formatDate, etc.)
│   │   └── index.ts
│   ├── api/
│   │   └── health/
│   │       └── route.ts      # Health check API endpoint
│   ├── error.tsx             # Error boundary UI
│   ├── global-error.tsx      # Global error UI (catches root errors)
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with metadata
│   ├── loading.tsx           # Loading skeleton UI
│   ├── not-found.tsx         # Custom 404 page
│   ├── page.tsx              # Home page
│   ├── robots.ts             # Dynamic robots.txt generation
│   ├── sitemap.ts            # Dynamic sitemap.xml generation
│   └── template.tsx          # Re-rendered layout template
├── config/                   # Application configuration
│   ├── index.ts
│   └── site.ts               # Site-wide configuration
├── hooks/                    # Custom React hooks
│   ├── index.ts
│   └── useToggle.ts          # Toggle state hook
└── types/                    # TypeScript type definitions
    └── index.ts              # Shared types and interfaces
```

## Key Features

### Routing Files

| File | Purpose |
|------|---------|
| `layout.tsx` | Shared UI wrapper for routes |
| `page.tsx` | Unique UI for a route |
| `loading.tsx` | Loading UI (React Suspense) |
| `error.tsx` | Error UI (React Error Boundary) |
| `not-found.tsx` | 404 Not Found UI |
| `template.tsx` | Re-rendered layout |
| `route.ts` | API endpoint |

### Private Folders

Folders prefixed with `_` are excluded from the routing system:
- `_components/` - Shared UI components
- `_lib/` - Utility functions and constants

### Path Aliases

Configured in `tsconfig.json` for clean imports:

```typescript
import { Button } from "@/components";
import { cn, formatDate } from "@/lib";
import { useToggle } from "@/hooks";
import { User } from "@/types";
import { siteConfig } from "@/config";
```

### SEO

- **robots.ts** - Generates `robots.txt` for search engine crawlers
- **sitemap.ts** - Generates `sitemap.xml` for search engines
- **Metadata** - Comprehensive metadata in `layout.tsx` including Open Graph and Twitter cards

### Environment Variables

Copy `.env.example` to `.env.local` for local development:

```bash
cp .env.example .env.local
```

## Install Bun
Ref: https://bun.com
```
curl -fsSL https://bun.sh/install | bash
```

## Create next app
> In this case it is already created using the below set of commands, so no need to run those commands.
```
bun create next-app@latest next-app --yes
cd next-app
bun dev
```

## Getting Started

First, run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Docker

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/) installed on your machine
- Create `.env.production.sample` file with your production environment variables

### Build Docker Image

```bash
docker build -t next-app .
```

### Run Docker Container

```bash
docker run -p 3000:3000 next-app
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Run with Environment Variables

```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_BASE_URL=http://localhost:3000 \
  next-app
```

### Run in Detached Mode

```bash
# Start container in background
docker run -d -p 3000:3000 --name next-app-container next-app

# View logs
docker logs -f next-app-container

# Stop container
docker stop next-app-container

# Remove container
docker rm next-app-container
```

### Build for Production with Custom Tag

```bash
docker build -t next-app:production .
docker run -p 3000:3000 next-app:production
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Project Structure](https://nextjs.org/docs/app/getting-started/project-structure) - Next.js project organization best practices.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
