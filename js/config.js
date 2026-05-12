// Supabase Account Configuration
const SUPABASE_URL = "https://kkqpvvgbxfaveowfwapq.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtrcXB2dmdieGZhdmVvd2Z3YXBxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNTYxMzAsImV4cCI6MjA5MzgzMjEzMH0.NWlEE_zKMmI2NcFEGYwX5ts3D5pnIxrPUGEoTIbQapY";

// Initialize Supabase Client with a unique name to avoid library collisions
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
window.supabaseClient = supabaseClient;
