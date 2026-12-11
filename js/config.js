// Replace with your Supabase Project URL and Anon Key
window.SUPABASE_URL = '';
window.SUPABASE_ANON_KEY = '';

window.supabaseClient =
  window.SUPABASE_URL && window.SUPABASE_ANON_KEY && window.supabase
    ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY)
    : null;
