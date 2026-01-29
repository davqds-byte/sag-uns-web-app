# Configuration Guide - Sag uns!

## 1. Supabase Setup

### Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Get your `SUPABASE_URL` and `SUPABASE_ANON_KEY`

### Create Database Tables

Execute these SQL commands in Supabase SQL Editor:

```sql
-- Create rooms table
CREATE TABLE public.rooms (
  id BIGSERIAL PRIMARY KEY,
  code VARCHAR(4) UNIQUE NOT NULL,
  created_by VARCHAR(12) NOT NULL,
  players TEXT[] DEFAULT '{}',
  current_turn_index INT DEFAULT 0,
  current_card JSONB,
  voted_subs JSONB DEFAULT '{}',
  active_sub_reply INT DEFAULT -1,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE
);

-- Create index for faster lookups
CREATE INDEX idx_rooms_code ON rooms(code);

-- Enable realtime (in Supabase dashboard: Database > Replication)
```

### Enable Realtime
1. Go to **Database** > **Replication**
2. Enable realtime for the `rooms` table
3. Toggle all columns to be published

## 2. GROQ API Setup

### Get GROQ API Key
1. Go to [console.groq.com](https://console.groq.com)
2. Sign up or log in
3. Create an API key
4. Copy the key to `.env.local`

### Available Models
- `mixtral-8x7b-32768` - Fast, high-quality generations
- `gemma-7b-it` - Lightweight alternative
- `llama2-70b-4096` - Most capable model

## 3. Environment Variables

Update `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...

# GROQ API
NEXT_PUBLIC_GROQ_API_KEY=gsk_...
```

## 4. Running the Application

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 5. Features

### Offline Mode
The game works completely offline with built-in questions. Just don't use the GROQ generation feature.

### Multiplayer
Multiple players can connect via the 4-digit room code. Real-time synchronization requires Supabase setup.

### Question Generation
- Uses GROQ API to generate dynamic questions
- Falls back to pre-defined questions if API is unavailable
- Questions are cached locally to avoid duplicate generations

## 6. Deployment

### Vercel
```bash
git push origin main
```
Add environment variables in Vercel dashboard.

### Other Platforms
Set the same environment variables on your hosting platform.

## 7. Customization

### Change Question Bank
Edit `lib/questions.ts` to add your own questions.

### Modify Styling
Adjust colors in `tailwind.config.ts`.

### Add New Features
- Create new components in `components/`
- Update game logic in `app/page.tsx`
