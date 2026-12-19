# Arsitektur — SPJT Kendaraan ASN

```mermaid
flowchart LR
  PUB[Publik] -->|read-only| NX
  ADM[Admin] -->|login| NX[Next.js 14<br/>App Router · Tailwind]
  NX -->|middleware: cek sesi| NX
  NX -->|anon key + JWT| SB[Supabase API]
  NX -->|API route, service_role di server| SB
  SB --> DB[(PostgreSQL<br/>opd · kendaraan · transaksi<br/>view kepatuhan · trigger opsen)]
  DB -->|RLS| SB
  NX -->|API route| DOCX[Surat SPJT .docx]
  XL[Excel master/transaksi] -->|upload| NX
```

| Lapisan | Folder |
|---|---|
| Halaman (frontend) | `app/`, `components/` |
| API server (impor, ekspor, generate surat) | `app/api/` |
| Akses data & helper | `lib/` |
| Database: skema, view, trigger, RLS, seed demo | `supabase/` |
| Proteksi rute | `middleware.ts` |
