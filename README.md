# City General Hospital – AI Department Navigator

A complete **AI MVP** that follows the “Build an AI MVP” workshop requirements.

## What this project includes

| Workshop Outcome | Implemented |
|------------------|-------------|
| **Designed** – Chat UI with Empty / Loading / Streaming / Error / Success states | ✅ |
| **Connected** – Next.js API route that calls OpenAI safely on the server | ✅ |
| **Smart** – Symptom-based department recommendations + rich system prompt | ✅ |
| **Live** – Ready for Vercel + optional Supabase | ✅ |

### Architecture (matches workshop rule)
```
Browser  →  Next.js /api/chat  →  OpenAI
                ↓
           (optional Supabase)
```
The browser **never** talks to OpenAI directly. The API key stays on the server.

---

## Quick Start

### 1. Install dependencies
```bash
cd hospital-ai-chatbot
npm install
```

### 2. Add your OpenAI key
```bash
cp .env.example .env.local
```
Then edit `.env.local` and put your real key:
```
OPENAI_API_KEY=sk-your-real-key
OPENAI_MODEL=gpt-4o-mini
```

### 3. Run locally
```bash
npm run dev
```
Open http://localhost:3000

---

## Deploy to Vercel (15 minutes)

1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import the repo
3. Add the same environment variables (`OPENAI_API_KEY`, `OPENAI_MODEL`)
4. Click **Deploy**
5. Open the live URL on your phone and test

**Before sharing the link**
- [ ] Row Level Security is on (if you add Supabase)
- [ ] No secret keys in client code
- [ ] Spend limit is set in your OpenAI account
- [ ] Consider adding a simple rate limit later

---

## Project Structure

```
src/
├── app/
│   ├── api/chat/route.ts   ← Streaming OpenAI route (server-only)
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   └── Chat.tsx            ← Full chat UI with 5 states
└── lib/
    ├── departments.ts      ← Hospital knowledge base + recommendations
    └── system-prompt.ts    ← Role, tone, limits, department data
```

---

## Smart Feature

When a user describes symptoms (“chest pain”, “child has fever”, “toothache”), the assistant recommends the most relevant department using the tagged knowledge base + the LLM.

You can later upgrade this to:
- Voice input (MediaRecorder → Whisper → chat route)
- Real vector embeddings in Supabase pgvector

---

## Optional: Add Supabase (chat history)

1. Create a free project at supabase.com
2. Run this SQL:

```sql
create table conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users,
  title text,
  created_at timestamptz default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations(id) on delete cascade,
  role text check (role in ('user', 'assistant')),
  content text,
  created_at timestamptz default now()
);

-- Enable RLS
alter table conversations enable row level security;
alter table messages enable row level security;

create policy "Users can manage own conversations"
  on conversations for all using (auth.uid() = user_id);

create policy "Users can manage own messages"
  on messages for all using (
    conversation_id in (
      select id from conversations where user_id = auth.uid()
    )
  );
```

3. Add the keys to `.env.local` and Vercel.

---

## Customizing for a real hospital

Edit `src/lib/departments.ts` with real floors, phone numbers and directions.  
The system prompt automatically uses the updated data.

---

Built to match the 2.5-hour AI MVP workshop stack and outcomes.
