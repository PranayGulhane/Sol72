# Project Understanding — Sol72 / TechForge

## What Is This?

A **Next.js 15 company website + admin dashboard** for "TechForge," a software development and AI services company. It was originally built on Replit as a pnpm monorepo.

---

## Tech Stack

| Layer        | Technology                                      |
|--------------|-------------------------------------------------|
| Framework    | Next.js 15 (App Router), React 19               |
| Language     | TypeScript                                      |
| Styling      | Tailwind CSS v4, tw-animate-css                 |
| UI Components | Radix UI primitives + shadcn/ui                |
| Animations   | Framer Motion                                   |
| Forms        | React Hook Form + Zod validation                |
| State        | TanStack React Query                            |
| Database     | PostgreSQL + Drizzle ORM                        |
| AI Chatbot   | Groq SDK (Llama 3.3 70B)                        |
| Icons        | Lucide React, React Icons                       |
| Charts       | Recharts                                        |
| Date formatting | date-fns                                     |
| Routing (legacy SPA) | Wouter                                 |

---

## Project Structure

```
Sol72/
├── app/                        # Next.js App Router
│   ├── layout.tsx              # Root layout (React Query + Tooltip providers)
│   ├── page.tsx                # Home page
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── contact/page.tsx
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   └── [id]/page.tsx       # Blog detail
│   ├── admin/
│   │   ├── page.tsx            # Admin dashboard
│   │   ├── contacts/page.tsx
│   │   ├── leads/page.tsx
│   │   ├── quotes/page.tsx
│   │   └── blog/page.tsx
│   └── api/
│       ├── chat/route.ts       # AI chatbot endpoint
│       ├── contacts/route.ts
│       ├── leads/route.ts
│       ├── quotes/route.ts
│       ├── blog/route.ts
│       ├── blog/[id]/route.ts
│       ├── blog/admin/route.ts
│       └── admin/stats/route.ts
│
├── src/
│   └── components/
│       ├── layout/
│       │   ├── AppLayout.tsx   # Navbar + Footer + ChatbotWidget wrapper
│       │   ├── AdminLayout.tsx # Admin auth + sidebar
│       │   ├── Navbar.tsx
│       │   └── Footer.tsx
│       ├── pages/              # Page-level components
│       │   ├── HomePage.tsx
│       │   ├── AboutPage.tsx
│       │   ├── ServicesPage.tsx
│       │   ├── ContactPage.tsx
│       │   ├── BlogListingPage.tsx
│       │   ├── BlogDetailPage.tsx
│       │   └── admin/
│       │       ├── AdminDashboardPage.tsx
│       │       ├── AdminContactsPage.tsx
│       │       ├── AdminLeadsPage.tsx
│       │       ├── AdminQuotesPage.tsx
│       │       └── AdminBlogPage.tsx
│       ├── ChatbotWidget.tsx   # Floating AI chat widget
│       └── ui/                 # 70+ shadcn/ui components
│
├── packages/
│   └── db/                     # @workspace/db package (created during setup)
│       ├── index.ts            # Schema + Drizzle instance
│       ├── package.json
│       └── drizzle.config.ts
│
├── public/                     # Static assets (images)
├── .env.local                  # Environment variables
├── pnpm-workspace.yaml         # Workspace + catalog config
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Database Schema

### `contacts` table
Stores contact form submissions from the Contact page.

| Column     | Type      | Notes           |
|------------|-----------|-----------------|
| id         | serial    | Primary key     |
| name       | text      | Required        |
| email      | text      | Required        |
| company    | text      | Optional        |
| service    | text      | Optional        |
| message    | text      | Required        |
| created_at | timestamp | Auto            |

### `quotes` table
Stores quote requests from the Contact page.

| Column       | Type      | Notes           |
|--------------|-----------|-----------------|
| id           | serial    | Primary key     |
| name         | text      | Required        |
| email        | text      | Required        |
| company      | text      | Optional        |
| project_type | text      | Required        |
| budget       | text      | Optional        |
| timeline     | text      | Optional        |
| description  | text      | Required        |
| created_at   | timestamp | Auto            |

### `leads` table
Stores leads captured automatically by the AI chatbot.

| Column              | Type      | Notes           |
|---------------------|-----------|-----------------|
| id                  | serial    | Primary key     |
| name                | text      | Required        |
| email               | text      | Required        |
| company             | text      | Optional        |
| service             | text      | Optional        |
| project_description | text      | Optional        |
| budget              | text      | Optional        |
| timeline            | text      | Optional        |
| created_at          | timestamp | Auto            |

### `blog_posts` table

| Column      | Type      | Notes                  |
|-------------|-----------|------------------------|
| id          | serial    | Primary key            |
| title       | text      | Required               |
| slug        | text      | Required, unique       |
| excerpt     | text      | Optional               |
| content     | text      | Required               |
| cover_image | text      | Optional               |
| category    | text      | Optional               |
| published   | boolean   | Default false          |
| created_at  | timestamp | Auto                   |

---

## How Each Feature Works

### Public Website
- Static marketing pages (Home, About, Services)
- Contact page has **two forms**: a contact inquiry and a quote request
- Blog lists only published posts; detail page fetches by ID

### AI Chatbot Widget
- Floating button on every page (bottom-right)
- Powered by Groq's Llama 3.3 70B model
- Configured as a sales assistant for TechForge services
- Automatically extracts lead data (name, email, project details) from the conversation and saves to the `leads` table
- Requires `GROQ_API_KEY` in `.env.local`

### Admin Panel
- Protected by a simple client-side password check (`admin123`)
- Auth stored in `localStorage` — no backend session
- Dashboard shows stats: total contacts, quotes, leads, blog posts
- Manage pages for each data type with full CRUD for blog posts

---

## API Routes

| Route                  | Methods     | Purpose                        |
|------------------------|-------------|--------------------------------|
| `/api/contacts`        | GET, POST   | Contact form submissions       |
| `/api/quotes`          | GET, POST   | Quote requests                 |
| `/api/leads`           | GET         | Chatbot-captured leads         |
| `/api/chat`            | POST        | AI chatbot messages            |
| `/api/blog`            | GET, POST   | Public blog (published only)   |
| `/api/blog/admin`      | GET         | All blog posts (admin)         |
| `/api/blog/[id]`       | GET, PATCH, DELETE | Blog CRUD by ID         |
| `/api/admin/stats`     | GET         | Dashboard counts               |

---

## Environment Variables

| Variable              | Required | Purpose                        |
|-----------------------|----------|--------------------------------|
| `DATABASE_URL`        | Yes      | PostgreSQL connection string   |
| `GROQ_API_KEY`        | Yes      | AI chatbot (Groq Llama 3.3)    |
| `BASE_PATH`           | No       | Base path if hosted on subpath |
| `NEXT_PUBLIC_API_URL` | No       | Public API URL override        |

---

## Known Issues / Notes

- **Admin auth is not secure** — password `admin123` is hardcoded in `AdminLayout.tsx` and stored in `localStorage`. Fine for internal use, not for production.
- **`pnpm dev` fails on Windows** — the dev script uses `$PORT` which doesn't expand in Windows bash. Use `node_modules/.bin/next dev --port 3000` directly.
- **Legacy SPA routing** — there are page components under `src/pages/` (using Wouter router) alongside the Next.js App Router pages. The Wouter routes are unused leftovers from the original Replit build.
- **API routes fail without DB** — all forms and admin pages return errors until PostgreSQL is running and schema is pushed.
