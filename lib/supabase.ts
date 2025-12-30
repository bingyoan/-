import { createClient } from '@supabase/supabase-js';

// Helper to safely access process.env without crashing in strict ESM environments if process is undefined
const getEnv = (key: string) => {
  try {
    return process.env[key];
  } catch (e) {
    return undefined;
  }
};

// 1. Try Next.js env var
// 2. Try Create React App env var
// 3. Fallback to the provided keys directly to ensure the app works immediately
const supabaseUrl =
  getEnv('NEXT_PUBLIC_SUPABASE_URL') ||
  getEnv('REACT_APP_SUPABASE_URL') ||
  '';

const supabaseAnonKey =
  getEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY') ||
  getEnv('REACT_APP_SUPABASE_ANON_KEY') ||
  '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('CRITICAL: Supabase environment variables are missing.');
}

// Create client with explicit strings to avoid "supabaseUrl is required" error
export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || ''
);

// 取得總用戶數
export async function getTotalUsers(): Promise<number> {
  const { data, error } = await supabase
    .from('total_users')
    .select('count')
    .eq('id', 1)
    .single();

  if (error) {
    console.error('Error fetching total users:', error);
    return 0;
  }

  return data?.count || 0;
}

// 增加總用戶數
export async function incrementTotalUsers(): Promise<number> {
  const currentCount = await getTotalUsers();
  const newCount = currentCount + 1;

  const { error } = await supabase
    .from('total_users')
    .update({ count: newCount, updated_at: new Date().toISOString() })
    .eq('id', 1);

  if (error) {
    console.error('Error incrementing total users:', error);
    return currentCount;
  }

  return newCount;
}

// 取得各國用戶統計
export async function getUserStats(): Promise<Array<{
  country_code: string;
  country_name: string;
  user_count: number;
}>> {
  const { data, error } = await supabase
    .from('user_stats')
    .select('country_code, country_name, user_count')
    .order('user_count', { ascending: false });

  if (error) {
    console.error('Error fetching user stats:', error);
    return [];
  }

  return data || [];
}