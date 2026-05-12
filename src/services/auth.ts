import { supabase } from '../lib/supabase';

export async function logUserActivity(userId: string, email: string) {
  try {
    const { error } = await supabase.from('login_logs').insert([
      {
        user_id: userId,
        email: email,
        login_time: new Date().toISOString(),
        device_info: navigator.userAgent,
        ip_address: null, // Client-side can't easily get IP without service
      },
    ]);
    if (error) console.error('Error logging activity:', error);
  } catch (err) {
    console.error('Logging failed:', err);
  }
}

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) return null;
  return data;
}
