# Sag uns! Project Guidelines

## Project Structure

```
sag-uns-web-app/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main game page (client component)
│   └── globals.css             # Global styles
├── components/
│   ├── SetupScreen.tsx         # Initial setup/join screen
│   ├── StatusBar.tsx           # Room code & player count
│   ├── TurnInfo.tsx            # Current turn indicator
│   ├── QuestionCard.tsx        # Main question display
│   ├── AnsweringList.tsx       # List of votes for active player
│   ├── VotingGrid.tsx          # Voting buttons for other players
│   └── Toast.tsx               # Toast notifications
├── hooks/
│   └── useGameLogic.ts         # Game state management hook
├── lib/
│   ├── supabase.ts             # Supabase client initialization
│   ├── types.ts                # TypeScript interfaces
│   ├── questions.ts            # Pre-loaded question database
│   ├── groq.ts                 # GROQ API integration
│   ├── gameApi.ts              # Supabase game API functions
│   └── supabase-setup.ts       # Database setup instructions
├── .env.local                  # Environment variables (secret)
├── .env.example                # Example environment variables
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies
└── README.md                   # Project documentation
```

## Key Features

### 1. Local Game Mode
- Works completely offline with 20+ pre-loaded questions
- No Supabase setup required for basic gameplay
- Perfect for testing and development

### 2. Multiplayer Mode (requires Supabase)
- Real-time room synchronization
- Multiple players per room with 4-digit codes
- Vote tracking and results display
- Turn-based gameplay

### 3. Question Generation (requires GROQ API)
- Dynamic question generation via GROQ API
- Fallback to pre-loaded questions
- JSON-based sub-questions format

### 4. Modern UI/UX
- Responsive design (mobile-first)
- Smooth animations and transitions
- Accessible color scheme
- Touch-optimized controls

## Development Tips

### Adding Questions
Edit `lib/questions.ts` and add entries to `allQuestions` array:
```typescript
{
  q: "Main question here?",
  sub: ["Sub1?", "Sub2?", ..., "Sub8?"]
}
```

### Customizing Colors
Modify `tailwind.config.ts` theme.colors section:
```typescript
colors: {
  primary: '#6c5ce7',
  accent: '#00b894',
  // ... etc
}
```

### Changing Fonts
Next.js is configured to use 'Poppins' from Google Fonts.
Change in `app/layout.tsx`:
```typescript
const poppins = Poppins({ weight: ['400', '500', '600', '700'] })
```

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
1. Set environment variables in platform dashboard
2. Run: `npm run build && npm start`

## Troubleshooting

**Build errors?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Styles not loading?**
```bash
npm install -D tailwindcss postcss autoprefixer
npm run dev
```

**GROQ API not working?**
- Verify API key in `.env.local`
- Check API rate limits at console.groq.com
- Game will fallback to pre-loaded questions automatically

## Best Practices

1. Always test locally before deploying
2. Keep `.env.local` out of version control (.gitignore)
3. Use meaningful component prop names
4. Add comments for complex game logic
5. Test multiplayer with multiple browser windows
6. Monitor Supabase usage for production apps
