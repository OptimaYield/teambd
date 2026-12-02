// BANIk AI — Supabase Client & Fixed OAuth / Magic Link Auth
const SUPABASE_URL = 'https://ghepuzkwqjgldjththtg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_fKRYSDc8hKDJR-N6VbMKXw_oNHudYV6';

export const supabase = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

export const authService = {
  async getSession() {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) console.warn('Session error:', error.message);
      return data?.session || null;
    } catch {
      return null;
    }
  },

  onAuthStateChange(callback) {
    if (!supabase) return { data: { subscription: { unsubscribe() {} } } };
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(event, session);
    });
  },

  async signInWithGoogle() {
    if (!supabase) throw new Error('Auth service not ready');
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
        queryParams: { access_type: 'offline', prompt: 'select_account' }
      }
    });
    if (error) throw error;
  },

  async signInWithEmail(email) {
    if (!supabase) throw new Error('Auth service not ready');
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin }
    });
    if (error) throw error;
  },

  async updateUser(metadata) {
    if (!supabase) return null;
    const { data, error } = await supabase.auth.updateUser({ data: metadata });
    if (error) throw error;
    return data.user;
  },

  async signOut(scope = 'local') {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut({ scope });
    if (error) throw error;
  }
};
