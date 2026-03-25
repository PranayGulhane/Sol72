# Local Development Setup

## Prerequisites

Install these before starting:

- **Node.js v18+** — https://nodejs.org
- **pnpm** — `npm install -g pnpm`
- **Git** — https://git-scm.com
- **PostgreSQL** — https://www.postgresql.org/download/windows (Windows installer)
- **Groq API key** — free at https://console.groq.com → API Keys

---

## Step 1 — Clone the Repository

```bash
git clone <your-repo-url>
cd Sol72
```

---

## Step 2 — Install Dependencies

```bash
pnpm install
```

---

## Step 3 — Create the Database

Open **SQL Shell (psql)** from the Start menu, press Enter through the prompts, enter your password, then run:

```sql
CREATE DATABASE solution72;
```

> If your PostgreSQL password contains special characters, encode them in the URL:
> `@` → `%40`, `#` → `%23`, `%` → `%25`

---

## Step 4 — Environment Variables

Create a `.env.local` file in the project root:

```
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/solution72
GROQ_API_KEY=your_groq_api_key_here
```

Replace `your_password` with your PostgreSQL password and `your_groq_api_key_here` with your key from https://console.groq.com.

---

## Step 5 — Push Database Schema

Creates all 4 tables (blog_posts, contacts, quotes, leads):

```bash
pnpm --filter @workspace/db run db:push
```

---

## Step 6 — Start the Dev Server

```bash
pnpm dev
```

App runs at: http://localhost:3000

---

## Pages

| Page        | URL                             |
|-------------|---------------------------------|
| Home        | http://localhost:3000           |
| About       | http://localhost:3000/about     |
| Services    | http://localhost:3000/services  |
| Contact     | http://localhost:3000/contact   |
| Blog        | http://localhost:3000/blog      |
| Admin Panel | http://localhost:3000/admin     |

**Admin password:** `admin123`

---

## Useful Commands

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Push DB schema (run after any schema changes)
pnpm --filter @workspace/db run db:push

# Open Drizzle Studio — visual database browser
pnpm --filter @workspace/db run db:studio

# Type check
pnpm typecheck
```

---

## Project Structure

```
app/                  # Next.js App Router pages and API routes
src/
  components/
    layout/           # Navbar, Footer, AppLayout, AdminLayout
    pages/            # Page-level components
    ui/               # shadcn/ui component library
  hooks/              # Custom React hooks
  lib/                # Utilities
packages/
  db/                 # Drizzle ORM schema and database instance
.env.local            # Environment variables (git-ignored, create manually)
```

---

## Troubleshooting

**`db:push` fails with "Invalid URL"**
Your DATABASE_URL has special characters in the password. Encode them — replace `@` with `%40`.

**Chatbot not working**
Make sure `GROQ_API_KEY` is set in `.env.local`. Get a free key at https://console.groq.com.

**Port 3000 already in use**
Change the port in `package.json` dev script: `"dev": "next dev --port 3001"`
