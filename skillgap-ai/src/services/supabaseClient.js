import { createClient } from '@supabase/supabase-js';

// TODO: Replace these with your actual Supabase project URL and anon key
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://qagfojixvjczghrehoko.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFhZ2Zvaml4dmpjemdocmVob2tvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU3NDcxODIsImV4cCI6MjA5MTMyMzE4Mn0.pLT9jGItYmDC0SPm7Vs2yjwEVTXcJeuVDvKIHLk4PwE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
