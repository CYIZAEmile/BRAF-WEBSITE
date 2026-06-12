# BRAF Website

BRAF Website is a Vite, React, TypeScript, and Tailwind CSS application for BRAF Ltd. It presents the public landing page, guides visitors through a talent quiz, stores quiz enquiries in Supabase, and provides an authenticated admin dashboard for reviewing, deleting, and exporting submissions.

## Tech stack

- React 18 with TypeScript
- Vite for local development and production builds
- Tailwind CSS and shadcn/ui-style components
- Supabase for authentication and quiz enquiry storage
- Vitest and Testing Library for automated tests
- ESLint for static checks

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Environment variables

Create a `.env` file in the project root with these Vite variables:

```bash
VITE_SUPABASE_PROJECT_ID="your-project-id"
VITE_SUPABASE_URL="https://your-project-id.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="your-supabase-anon-key"
```

The browser client only uses the Supabase publishable/anonymous key. Do not add service-role keys or other server-only secrets to Vite environment variables because they are bundled into client-side code.

## Quality checks

Run the main checks before opening a pull request:

```bash
npm run lint
npm run test
npm run build
```

## Supabase notes

Database migrations live in `supabase/migrations`. The admin dashboard expects a `quiz_enquiries` table with each submitter's name, email, talent result, answers, and creation timestamp. Authentication and admin authorization are handled by the Supabase-backed auth hook in `src/hooks/useAuth.tsx`.

## Project structure

- `src/components` — public-page sections and shared UI components
- `src/pages` — route-level pages including the admin dashboard and login page
- `src/hooks` — reusable React hooks
- `src/integrations/supabase` — generated Supabase client and database types
- `src/lib` — utility modules used by pages, components, and tests
- `src/test` — test setup shared by Vitest suites
