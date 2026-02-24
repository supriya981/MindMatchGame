import { createClient } from '@supabase/supabase-js';

// These will be replaced by the user or preset if I can create a temporary project.
// For now, I'll use placeholders. The user should provide these or I'll ask.
// Actually, since I need to make it "ready", I'll set up the structure.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase credentials missing. Database features will not work.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
