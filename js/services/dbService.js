// BANIk AI — Supabase Cloud Database Sync Service
import { supabase } from '../config/supabaseClient.js';

export const dbService = {
  async loadUserData(userId) {
    if (!supabase || !userId) return null;
    try {
      const [chatsRes, projRes, artRes, stateRes] = await Promise.all([
        supabase.from('banik_chats').select('*').eq('user_id', userId).order('updated_at', { ascending: false }),
        supabase.from('banik_projects').select('*').eq('user_id', userId),
        supabase.from('banik_artifacts').select('*').eq('user_id', userId),
        supabase.from('banik_user_state').select('*').eq('user_id', userId).maybeSingle()
      ]);

      return {
        chats: (chatsRes.data || []).map((c) => ({
          id: c.id, title: c.title, messages: c.messages || [],
          starred: Boolean(c.starred), projectId: c.project_id, updatedAt: c.updated_at || Date.now()
        })),
        projects: (projRes.data || []).map((p) => ({
          id: p.id, name: p.name, instructions: p.instructions || '', updatedAt: p.updated_at || 'Saved'
        })),
        artifacts: (artRes.data || []).map((a) => ({
          id: a.id, title: a.title, type: a.type, content: a.content || '', createdAt: a.created_at || 'Saved'
        })),
        state: stateRes.data || null
      };
    } catch (e) {
      console.warn('Cloud load skipped:', e.message);
      return null;
    }
  },

  async syncAll(userId, workspace, settings) {
    if (!supabase || !userId) return;
    try {
      if (workspace.chats.length) {
        const rows = workspace.chats.map((c) => ({
          id: c.id, user_id: userId, title: c.title, messages: c.messages || [],
          starred: Boolean(c.starred), project_id: c.projectId || null, updated_at: c.updatedAt || Date.now()
        }));
        await supabase.from('banik_chats').upsert(rows, { onConflict: 'id' });
      }
      if (workspace.projects.length) {
        const rows = workspace.projects.map((p) => ({
          id: p.id, user_id: userId, name: p.name, instructions: p.instructions || '', updated_at: p.updatedAt || 'Just now'
        }));
        await supabase.from('banik_projects').upsert(rows, { onConflict: 'id' });
      }
      if (workspace.artifacts.length) {
        const rows = workspace.artifacts.map((a) => ({
          id: a.id, user_id: userId, title: a.title, type: a.type || 'Docs', content: a.content || '', created_at: a.createdAt || 'Just now'
        }));
        await supabase.from('banik_artifacts').upsert(rows, { onConflict: 'id' });
      }
      await supabase.from('banik_user_state').upsert({
        user_id: userId,
        settings,
        memories: workspace.memories || [],
        installed_plugins: workspace.installedPlugins || []
      }, { onConflict: 'user_id' });
    } catch (e) {
      console.warn('Cloud sync error:', e.message);
    }
  }
};
