# Sag uns! Web App - Project Guidelines

## Project Overview
- **Name:** Sag uns! - Das Kartenspiel
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Database:** Supabase (optional)
- **AI Integration:** GROQ API (optional)
- **Language:** TypeScript

## Project Completed ✅

The complete "Sag uns!" game application has been scaffolded and is ready for development.

### What's Included:
- ✅ Full Next.js 14 project with App Router
- ✅ TypeScript configuration
- ✅ Tailwind CSS with custom theme
- ✅ 7 reusable React components
- ✅ Game logic and state management
- ✅ Supabase integration (optional)
- ✅ GROQ API integration (optional)
- ✅ 20+ pre-loaded game questions
- ✅ Complete documentation
- ✅ Development task configuration

## Quick Start

```bash
# Install dependencies (already done)
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

## Project Structure

```
app/                    # Next.js App Router
├── layout.tsx         # Root layout with metadata
├── page.tsx           # Main game page (client component)
└── globals.css        # Global styles

components/           # Reusable React components
├── SetupScreen.tsx   # Initial setup/join screen
├── StatusBar.tsx     # Room code & player count
├── TurnInfo.tsx      # Current turn indicator
├── QuestionCard.tsx  # Main question display
├── AnsweringList.tsx # List of votes
├── VotingGrid.tsx    # Voting buttons
└── Toast.tsx         # Notifications

hooks/               # Custom React hooks
└── useGameLogic.ts  # Game state management

lib/                 # Business logic & utilities
├── supabase.ts      # Supabase client
├── groq.ts          # GROQ API integration
├── gameApi.ts       # Supabase game API
├── questions.ts     # Pre-loaded questions
├── types.ts         # TypeScript interfaces
└── supabase-setup.ts # Database setup guide

Config Files:
├── tailwind.config.ts    # Tailwind CSS config
├── tsconfig.json         # TypeScript config
├── next.config.js        # Next.js config
├── postcss.config.js     # PostCSS config
└── .env.local            # Environment variables
```

## Key Features

### 1. Offline Game Mode
- Works completely offline with 20+ pre-loaded questions
- No backend required for basic gameplay
- Perfect for testing and development

### 2. Multiplayer Mode (requires Supabase)
- Real-time room synchronization
- 4-digit access codes
- Multi-player vote tracking
- Turn-based gameplay

### 3. AI Question Generation (requires GROQ)
- Dynamic questions via GROQ API
- Auto-generates 8 sub-questions
- Fallback to pre-loaded questions

### 4. Modern UI/UX
- Responsive design (mobile-first)
- Smooth animations and transitions
- Accessible color scheme
- Touch-optimized

## Environment Setup

### Create `.env.local` file:

```env
# Supabase (Optional - for multiplayer)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...

# GROQ API (Optional - for AI questions)
NEXT_PUBLIC_GROQ_API_KEY=gsk_...
```

### Supabase Setup (Optional)

See `SETUP.md` for complete instructions:
1. Create Supabase project
2. Run SQL from `lib/supabase-setup.ts`
3. Enable Realtime for `rooms` table
4. Add credentials to `.env.local`

### GROQ API Setup (Optional)

1. Visit [console.groq.com](https://console.groq.com)
2. Create API key
3. Add to `.env.local`

## Development

### Commands

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Create production build
npm start        # Run production server
npm run lint     # Run TypeScript type checker
```

### Available Tasks in VS Code

Press `Ctrl+Shift+B` to see available tasks:
- Start Development Server
- Build Project
- Run Linter

### Component Development Tips

All components are in `components/` with:
- TypeScript props interfaces
- React best practices
- Tailwind CSS styling
- Proper accessibility

### Game Logic

Main logic in `app/page.tsx`:
- Room creation/joining
- Card drawing (local or GROQ)
- Vote tracking
- Turn management
- Real-time sync (Supabase optional)

Custom hook `hooks/useGameLogic.ts`:
- Centralizes game state
- Question deduplication
- Vote management

## Customization

### Add Questions
Edit `lib/questions.ts`:
```typescript
{
  q: "Your main question?",
  sub: ["Sub1?", "Sub2?", ..., "Sub8?"]
}
```

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#6c5ce7',
  accent: '#00b894',
  // ...
}
```

### Modify UI
All components in `components/` are independent and can be customized.

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
1. Set environment variables in dashboard
2. Run: `npm run build && npm start`

## Documentation Files

- **README.md** - Project overview
- **SETUP.md** - Complete setup guide
- **QUICKSTART.md** - Quick reference
- **.github/DEVELOPMENT.md** - Development guide
- **.env.example** - Environment template

## Testing

The game works in two modes:

1. **Local Mode** (Default)
   - No setup required
   - Uses pre-loaded questions
   - Multiple players on same device

2. **Multiplayer Mode** (Requires Supabase)
   - Real-time synchronization
   - Separate devices/browsers
   - Persistent room state

## Troubleshooting

### Build errors?
```bash
rm -rf node_modules package-lock.json .next
npm install
npm run build
```

### Styles not showing?
- Ensure Tailwind is installed: `npm list tailwindcss`
- Clear cache: `npm run build` with `--verbose`

### GROQ API not working?
- Check API key format in `.env.local`
- Verify at [console.groq.com](https://console.groq.com)
- App falls back to pre-loaded questions automatically

## Best Practices

1. Always test locally before deploying
2. Keep `.env.local` in `.gitignore` (already configured)
3. Use TypeScript for all new code
4. Test multiplayer with multiple browser windows
5. Monitor Supabase quotas in production
6. Add comments for complex game logic

## Next Steps

1. ✅ **Start Dev Server** - `npm run dev`
2. ⚙️ **Setup Supabase** (optional) - See SETUP.md
3. 🤖 **Add GROQ API** (optional) - See SETUP.md
4. 🎨 **Customize** - Edit components and config
5. 🚀 **Deploy** - To Vercel or your platform

---

**Project Status:** Ready for Development ✅

All files created, dependencies installed, and configuration complete.
Start with `npm run dev` and visit http://localhost:3000
