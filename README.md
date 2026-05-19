# AdLift CRM v2

A clean, modern CRM system built with React, Vite, and Supabase. Designed for managing client submissions, leads, cold calling, and advertising specialists with a clean separation of data.

## Features

- **Dashboard**: Overview of all CRM metrics and recent activity
- **Client Submissions**: Google Form/Sheet import with exact field mapping
- **Lead Management**: Manage cold-calling leads, CSV imports, and manual entries
- **Cold Calling**: Track daily stats and manage outbound leads
- **Advertising Specialists**: Manage and assign specialists to submissions
- **Imports/Exports**: Separate import flows for client submissions and leads
- **Settings**: Configure Supabase connection and view schema

## Architecture

AdLift CRM v2 uses a clean, separated architecture with dedicated Supabase tables:

- **client_submissions**: Google Form responses only
- **leads**: Cold calling, CSV imports, manual leads
- **freelancers**: Advertising specialists only
- **cold_call_stats**: Daily cold calling metrics

These tables are completely separate and do not mix data.

## Tech Stack

- React 19
- Vite 8
- Supabase (PostgreSQL database)
- React Router 6
- Modern CSS with CSS variables

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account and project created

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up Supabase:
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to the SQL Editor in your Supabase dashboard
   - Run the schema from `supabase/schema.sql`
   - Copy your Supabase URL and anon key from Project Settings > API

3. Configure environment variables:
   Create a `.env.local` file in the root directory:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

## Google Form Import

The Client Submissions page imports Google Form responses with exact field mapping:

**Expected CSV columns:**
- Full Name
- Email Address
- Phone Number
- Are you currently working with buyer clients?
- How are you currently generating buyer leads?
- Are you open to receiving pre-qualified buyer appointments?
- Preferred Client Type

Each answer maps to a dedicated database column - no parsing, no notes hacks.

## Cold Calling CSV Import

The Cold Calling page imports CSV files with these columns:
- Full Name
- Email
- Phone
- City
- State

These imports go to the `leads` table with source marked as `cold_call`.

## Data Separation

**Critical**: Client Submissions and Leads are completely separate systems:

- Client Submissions use the `client_submissions` table
- Leads use the `leads` table
- They never mix or overlap
- Google Form imports only go to client_submissions
- Cold calling imports only go to leads

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment

See [NETLIFY_DEPLOYMENT.md](NETLIFY_DEPLOYMENT.md) for detailed Netlify deployment instructions.

## Project Structure

```
adlift-crm-v2/
├── src/
│   ├── components/
│   │   ├── layout/          # Sidebar, Header, Layout
│   │   ├── ui/              # Reusable UI components
│   │   └── shared/          # Shared components
│   ├── pages/               # Page components
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Supabase client
│   ├── App.jsx              # Main app with routing
│   └── main.jsx             # Entry point
├── supabase/
│   └── schema.sql           # Database schema
├── package.json
└── vite.config.js
```

## License

MIT
