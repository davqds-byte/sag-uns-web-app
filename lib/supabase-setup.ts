/*
  SETUP GUIDE - SAG UNS! Supabase Configuration
  
  This file provides guidance on setting up Supabase for the multiplayer game.
*/

// CREATE THESE TABLES IN SUPABASE:

// Table: rooms
/*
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

CREATE INDEX idx_rooms_code ON rooms(code);
*/

// Table: game_logs (optional, for analytics)
/*
CREATE TABLE public.game_logs (
  id BIGSERIAL PRIMARY KEY,
  room_code VARCHAR(4) NOT NULL REFERENCES rooms(code),
  player_name VARCHAR(12) NOT NULL,
  action VARCHAR(50) NOT NULL,
  action_data JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_game_logs_room_code ON game_logs(room_code);
*/

// SUPABASE REALTIME SETUP:
// 1. Go to Database > Replication
// 2. Enable realtime for 'rooms' table
// 3. Toggle all columns to be published

// ENVIRONMENT VARIABLES:
// Add to .env.local:
// NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
// NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

// RLS (Row Level Security) Policies (optional):
/*
-- Allow any user to read rooms
CREATE POLICY "Allow read all rooms" ON public.rooms
  FOR SELECT USING (TRUE);

-- Allow any user to insert into rooms
CREATE POLICY "Allow insert rooms" ON public.rooms
  FOR INSERT WITH CHECK (TRUE);

-- Allow updates to rooms
CREATE POLICY "Allow update rooms" ON public.rooms
  FOR UPDATE USING (TRUE);
*/

export const SUPABASE_SETUP = {
  tables: {
    rooms: {
      description: 'Main game room data',
      columns: [
        'id',
        'code',
        'created_by',
        'players',
        'current_turn_index',
        'current_card',
        'voted_subs',
        'active_sub_reply',
        'created_at',
        'updated_at',
        'is_active',
      ],
    },
    game_logs: {
      description: 'Optional: Track game events for analytics',
      columns: ['id', 'room_code', 'player_name', 'action', 'action_data', 'created_at'],
    },
  },
  realtimeEnabled: true,
  rlsEnabled: false, // Set to true for production
}
