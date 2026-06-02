# MadarX 1.0

AI Operating System Foundation - Phase 1

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL connection string:
```
DATABASE_URL="postgresql://user:password@localhost:5432/madarx?schema=public"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

3. Run Prisma migrations:
```bash
npx prisma migrate dev --name init
```

4. Generate Prisma client:
```bash
npx prisma generate
```

5. Run development server:
```bash
npm run dev
```

## Features

### Authentication
- Sign Up
- Sign In
- Logout
- Protected Routes
- User Sessions

### Database
- PostgreSQL
- Prisma ORM
- User Model
- Project Model
- Conversation Model
- Message Model

### Dashboard
- Professional black and white design
- Sidebar navigation
- User profile section
- Settings page

### Navigation
- Dashboard
- Chat
- Projects
- Files
- Memory
- Settings

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── logout/
│   │   │   ├── me/
│   │   │   └── signup/
│   │   ├── projects/
│   │   ├── conversations/
│   │   └── messages/
│   ├── dashboard/
│   ├── chat/
│   ├── projects/
│   ├── files/
│   ├── memory/
│   ├── settings/
│   ├── login/
│   ├── signup/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Sidebar.tsx
│   └── DashboardLayout.tsx
├── lib/
│   ├── auth.ts
│   └── prisma.ts
├── services/
│   ├── projectService.ts
│   ├── conversationService.ts
│   └── messageService.ts
└── middleware.ts
```

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- bcryptjs
