# Jobblr 💼

> A job board platform for candidates and employers.

![alt text](image.png)
![alt text](image-1.png)

## 🚀 Getting Started

```
pnpm install
```
```
pnpm dev
```


## 📁 Project Structure
```
src/
├── assets/
├── components/
│   └── ui/               # shadcn/ui components
├── hooks/
│   ├── mutation/         # React Query mutations
│   └── query/            # React Query queries
│       ├── company/
│       ├── jobs/
│       └── users/
├── lib/                  # Axios, query client, schemas, utils
├── pages/
│   ├── admin/            # Admin dashboard, jobs, users
│   ├── auth/             # Login, Register
│   ├── dashboard/        # Candidate & Employer dashboards
│   ├── jobs/             # Job listings & detail
│   ├── user/profile/     # Profile view & edit
│   └── _components/      # Shared UI (Navbar, etc.)
├── stores/               # Zustand stores
├── App.tsx
├── main.tsx
└── router.tsx
```

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite |
| Routing | React Router v7 |
| Styling | Tailwind CSS v4 + shadcn/ui |
| State Management | Zustand |
| Server State | TanStack Query v5 |
| Forms | React Hook Form + Zod |
| HTTP Client | Axios |
| Icons | Lucide React |
| Notifications | Sonner |
| Theming | next-themes |
| Linting/Formatting | ESLint + Prettier + Husky |
