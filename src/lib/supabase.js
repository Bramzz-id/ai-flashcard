// Mengimpor fungsi createClient dari library resmi Supabase
import { createClient } from '@supabase/supabase-js';

// Mengambil URL dan Anon Key dari file .env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Membuat dan mengekspor instance koneksi Supabase agar bisa dipakai di semua file
export const supabase = createClient(supabaseUrl, supabaseAnonKey);