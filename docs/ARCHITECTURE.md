# Architecture: SPJT Kendaraan ASN

```mermaid
flowchart LR
  PUB[Public] -->|read-only| NX
  ADM[Admin] -->|login| NX[Next.js 14<br/>App Router · Tailwind]
  NX -->|middleware: session check| NX
  NX -->|anon key + JWT| SB[Supabase API]
  NX -->|API route, service_role on server| SB
  SB --> DB[(PostgreSQL<br/>opd · kendaraan · transaksi<br/>compliance views · opsen trigger)]
  DB -->|RLS| SB
  NX -->|API route| DOCX[SPJT letter .docx]
  XL[Excel master/transaksi] -->|upload| NX
```

| Layer | Folder |
|---|---|
| Pages (frontend) | `app/`, `components/` |
| Server API (import, export, letter generation) | `app/api/` |
| Data access and helpers | `lib/` |
| Database: schema, views, triggers, RLS, demo seed | `supabase/` |
| Route protection | `middleware.ts` |
