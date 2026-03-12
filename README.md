# Patient Directory

A Next.js application for browsing 1000 patient records with search, filter, sort, and pagination.

## Tech Stack
- **Next.js 15** (App Router)
- **TypeScript** (strict mode)
- **TailwindCSS** for styling
- **No external UI libraries** for core functionality (custom table, pagination, filters)

## Project Structure

```
patient-directory/
├── app/
│   ├── api/patients/route.ts   ← API endpoint (serves MOCK_DATA.json)
│   ├── page.tsx                ← Main page (all features)
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── TableView.tsx           ← Row-based table
│   ├── CardView.tsx            ← Card grid layout
│   ├── Pagination.tsx          ← Custom pagination
│   ├── MedicalBadge.tsx        ← Colored issue badge
│   └── Avatar.tsx              ← Photo/initials fallback
├── hooks/
│   └── useDebounce.ts          ← Debounced search (400ms)
├── types/
│   └── index.ts                ← TypeScript interfaces
└── data/
    └── MOCK_DATA.json          ← Source data (1000 patients)
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

## Features

| Feature | Details |
|---|---|
| **Table View** | ID, Name+Avatar, Age, Medical Issue badge, Address, Phone, Email |
| **Card View** | Grid layout with all patient info |
| **Search** | Debounced search across name, issue, email, address |
| **Filter** | By Medical Issue + Age Range |
| **Sort** | By ID, Name, Age, Medical Issue (asc/desc) |
| **Pagination** | 10 per page, smart page number display |
| **Error Handling** | Loading state, error state with retry |
| **N/A Display** | Missing data shown in red as N/A |

## API Endpoint

```
GET /api/patients

Query params:
  page          (default: 1)
  limit         (default: 10)
  search        (string)
  medicalIssue  (string)
  ageRange      (0-18 | 19-35 | 36-60 | 61-80 | 81+)
  sortField     (patient_id | patient_name | age | medical_issue)
  sortOrder     (asc | desc)
```

## Architectural Decisions

- **API Route** reads `data/MOCK_DATA.json` and caches in memory after first read
- **Debounced search** at 400ms to reduce unnecessary API calls
- **Client Components** used for interactivity; layout is a Server Component
- **Custom pagination** without any library, with ellipsis for large page counts
- **Avatar fallback** shows colored initials when photo URL fails to load
