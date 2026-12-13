/* =====================================================
   Cliente de base de datos para Cartas (Supabase + respaldo local)
===================================================== */
(function () {
  const LOCAL_KEY = 'pareja-web-cartas';
  const cfg = window.SUPABASE_CONFIG || {};
  const hasConfig = Boolean(cfg.url && cfg.url.trim() && cfg.anonKey && cfg.anonKey.trim());
  const client =
    hasConfig && window.supabase && typeof window.supabase.createClient === 'function'
      ? window.supabase.createClient(cfg.url.trim(), cfg.anonKey.trim())
      : null;

  function normalizeLetter(raw) {
    return {
      id: raw.id || `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      sender: (raw.sender || 'iker').toLowerCase(),
      recipient: (raw.recipient || 'liss').toLowerCase(),
      month: raw.month || '',
      title: raw.title || '',
      content: raw.content ?? raw.text ?? '',
      is_read: Boolean(raw.is_read),
      created_at: raw.created_at || new Date().toISOString()
    };
  }

  function readLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.map(normalizeLetter) : [];
    } catch (e) {
      return [];
    }
  }

  function writeLocal(letters) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(letters));
  }

  window.LettersDB = {
    isCloudEnabled() {
      return Boolean(client);
    },

    async fetchLetters() {
      if (!client) {
        return readLocal().sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      }

      const { data, error } = await client
        .from('letters')
        .select('id, sender, recipient, month, title, content, is_read, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return (data || []).map(normalizeLetter);
    },

    async sendLetter({ sender, recipient, month, title, content }) {
      const payload = {
        sender: sender.toLowerCase(),
        recipient: recipient.toLowerCase(),
        month: month.trim(),
        title: title.trim(),
        content: content.trim(),
        is_read: false
      };

      if (!client) {
        const created = normalizeLetter({
          ...payload,
          id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          created_at: new Date().toISOString()
        });
        const letters = readLocal();
        letters.unshift(created);
        writeLocal(letters);
        return created;
      }

      const { data, error } = await client
        .from('letters')
        .insert([payload])
        .select('id, sender, recipient, month, title, content, is_read, created_at')
        .single();

      if (error) throw error;
      return normalizeLetter(data);
    },

    async markAsRead(id) {
      if (!client) {
        const letters = readLocal();
        const target = letters.find((item) => item.id === id);
        if (target && !target.is_read) {
          target.is_read = true;
          writeLocal(letters);
        }
        return;
      }

      const { error } = await client
        .from('letters')
        .update({ is_read: true })
        .eq('id', id);

      if (error) throw error;
    },

    async deleteLetter(id) {
      if (!client) {
        const letters = readLocal().filter((item) => item.id !== id);
        writeLocal(letters);
        return;
      }

      const { error } = await client
        .from('letters')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },

    subscribe({ onInsert, onUpdate, onDelete, onSync }) {
      if (!client) {
        const onStorage = (e) => {
          if (e.key === LOCAL_KEY && onSync) {
            onSync(readLocal().sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
          }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
      }

      const channel = client
        .channel('public:letters')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'letters' },
          (payload) => onInsert && onInsert(normalizeLetter(payload.new))
        )
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'letters' },
          (payload) => onUpdate && onUpdate(normalizeLetter(payload.new))
        )
        .on(
          'postgres_changes',
          { event: 'DELETE', schema: 'public', table: 'letters' },
          (payload) => onDelete && onDelete(payload.old?.id)
        )
        .subscribe();

      return () => {
        client.removeChannel(channel);
      };
    }
  };
})();
