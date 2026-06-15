import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import api from '../../services/api';

const emptyForm = { title: '', description: '', emoji: '📦', categories: '', tags: '', imageUrl: '' };

export default function AdminBlueprints() {
  const navigate = useNavigate();
  const [blueprints, setBlueprints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'create' | { blueprint }
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchBlueprints(); }, []);

  const fetchBlueprints = async () => {
    setLoading(true);
    const res = await api.get('/blueprints').finally(() => setLoading(false));
    setBlueprints(res?.data?.blueprints || []);
  };

  const openCreate = () => { setForm(emptyForm); setModal('create'); };
  const openEdit = (bp) => {
    setForm({ ...bp, categories: bp.categories.join(', '), tags: (bp.tags || []).join(', ') });
    setModal(bp);
  };

  const handleSave = async () => {
    setSaving(true);
    const payload = {
      ...form,
      categories: form.categories.split(',').map((s) => s.trim()).filter(Boolean),
      tags: form.tags.split(',').map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (modal === 'create') {
        await api.post('/admin/blueprints', payload);
      } else {
        await api.put(`/admin/blueprints/${modal._id}`, payload);
      }
      fetchBlueprints();
      setModal(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Deactivate this blueprint?')) return;
    await api.delete(`/admin/blueprints/${id}`);
    fetchBlueprints();
  };

  return (
    <div className="page-no-nav" style={{ padding: '20px 16px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <button className="btn-icon" onClick={() => navigate('/admin')}><ArrowLeft size={20} /></button>
        <h1 style={{ fontSize: '20px', fontWeight: 800, flex: 1 }}>Blueprints</h1>
        <button className="btn-icon" onClick={openCreate} style={{ background: 'rgba(124,58,237,0.2)', borderColor: 'var(--accent-primary-light)' }}>
          <Plus size={20} color="var(--accent-secondary)" />
        </button>
      </div>

      {loading ? (
        [...Array(3)].map((_, i) => <div key={i} className="skeleton" style={{ height: '80px', borderRadius: 'var(--radius-md)', marginBottom: '10px' }} />)
      ) : (
        blueprints.map((bp, i) => (
          <motion.div key={bp._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
            className="glass-card" style={{ padding: '14px', marginBottom: '10px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span style={{ fontSize: '32px' }}>{bp.emoji}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '15px', fontWeight: 600 }}>{bp.title}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{bp.categories?.length} categories</p>
            </div>
            <button className="btn-icon" style={{ width: '36px', height: '36px' }} onClick={() => openEdit(bp)}><Pencil size={14} /></button>
            <button className="btn-icon" style={{ width: '36px', height: '36px' }} onClick={() => handleDelete(bp._id)}><Trash2 size={14} color="#ef4444" /></button>
          </motion.div>
        ))
      )}

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setModal(null)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 60, backdropFilter: 'blur(4px)' }} />
            <motion.div initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 80 }}
              style={{
                position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
                width: '100%', maxWidth: '430px',
                background: 'var(--bg-elevated)',
                borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
                borderTop: '1px solid var(--glass-border-bright)',
                padding: '24px 20px 40px', zIndex: 70,
                maxHeight: '85dvh', overflowY: 'auto',
              }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 700 }}>{modal === 'create' ? 'New Blueprint' : 'Edit Blueprint'}</h2>
                <button className="btn-icon" onClick={() => setModal(null)}><X size={18} /></button>
              </div>
              {[
                { key: 'emoji', label: 'Emoji', placeholder: '🎬' },
                { key: 'title', label: 'Title', placeholder: 'Movie Night' },
                { key: 'description', label: 'Description', placeholder: 'A fun evening at home...' },
                { key: 'categories', label: 'Categories (comma-separated)', placeholder: 'Popcorn, Soft Drink, Chips' },
                { key: 'tags', label: 'Tags (comma-separated)', placeholder: 'fun, home, night' },
                { key: 'imageUrl', label: 'Image URL (optional)', placeholder: 'https://...' },
              ].map(({ key, label, placeholder }) => (
                <div key={key} style={{ marginBottom: '12px' }}>
                  <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>{label}</label>
                  <input className="input" placeholder={placeholder} value={form[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} />
                </div>
              ))}
              <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ marginTop: '8px' }}>
                {saving ? 'Saving...' : <><Check size={16} /> Save Blueprint</>}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
