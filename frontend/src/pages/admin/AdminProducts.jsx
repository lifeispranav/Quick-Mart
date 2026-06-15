import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Plus, Pencil, Trash2, X, Check, Search } from 'lucide-react';
import api from '../../services/api';

const emptyForm = { name: '', description: '', category: '', price: '', rating: '4.0', availabilityScore: '0.8', deliverySpeedMinutes: '30', brand: '', imageUrl: '' };

export default function AdminProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchProducts(); }, [search]);

  const fetchProducts = async () => {
    setLoading(true);
    const res = await api.get('/products', { params: { category: search || undefined, limit: 50 } }).finally(() => setLoading(false));
    setProducts(res?.data?.products || []);
  };

  const openCreate = () => { setForm(emptyForm); setModal('create'); };
  const openEdit = (p) => {
    setForm({ ...p, price: String(p.price), rating: String(p.rating), availabilityScore: String(p.availabilityScore), deliverySpeedMinutes: String(p.deliverySpeedMinutes) });
    setModal(p);
  };

  const handleSave = async () => {
    setSaving(true);
    const payload = { ...form, price: Number(form.price), rating: Number(form.rating), availabilityScore: Number(form.availabilityScore), deliverySpeedMinutes: Number(form.deliverySpeedMinutes) };
    try {
      if (modal === 'create') {
        await api.post('/admin/products', payload);
      } else {
        await api.put(`/admin/products/${modal._id}`, payload);
      }
      fetchProducts();
      setModal(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Deactivate this product?')) return;
    await api.delete(`/admin/products/${id}`);
    fetchProducts();
  };

  return (
    <div className="page-no-nav" style={{ padding: '20px 16px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <button className="btn-icon" onClick={() => navigate('/admin')}><ArrowLeft size={20} /></button>
        <h1 style={{ fontSize: '20px', fontWeight: 800, flex: 1 }}>Products</h1>
        <button className="btn-icon" onClick={openCreate} style={{ background: 'rgba(124,58,237,0.2)', borderColor: 'var(--accent-primary-light)' }}>
          <Plus size={20} color="var(--accent-secondary)" />
        </button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: '16px' }}>
        <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
        <input className="input" placeholder="Search by category..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: '40px' }} />
      </div>

      {loading ? (
        [...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: '72px', borderRadius: 'var(--radius-md)', marginBottom: '10px' }} />)
      ) : (
        products.map((p, i) => (
          <motion.div key={p._id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
            className="glass-card" style={{ padding: '12px', marginBottom: '8px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-sm)', background: 'var(--glass-2)', overflow: 'hidden', flexShrink: 0 }}>
              {p.imageUrl && <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: '13px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{p.category} · ₹{p.price} · ⭐{p.rating}</p>
            </div>
            <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={() => openEdit(p)}><Pencil size={12} /></button>
            <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={() => handleDelete(p._id)}><Trash2 size={12} color="#ef4444" /></button>
          </motion.div>
        ))
      )}

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setModal(null)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 60 }} />
            <motion.div initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 80 }}
              style={{
                position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
                width: '100%', maxWidth: '430px',
                background: 'var(--bg-elevated)',
                borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
                borderTop: '1px solid var(--glass-border-bright)',
                padding: '24px 20px 40px', zIndex: 70,
                maxHeight: '90dvh', overflowY: 'auto',
              }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 700 }}>{modal === 'create' ? 'New Product' : 'Edit Product'}</h2>
                <button className="btn-icon" onClick={() => setModal(null)}><X size={18} /></button>
              </div>
              {[
                { key: 'name', label: 'Product Name', placeholder: 'Coca-Cola 750ml' },
                { key: 'category', label: 'Category', placeholder: 'Soft Drink' },
                { key: 'brand', label: 'Brand', placeholder: 'Coca-Cola' },
                { key: 'price', label: 'Price (₹)', placeholder: '45', type: 'number' },
                { key: 'rating', label: 'Rating (0-5)', placeholder: '4.5', type: 'number' },
                { key: 'availabilityScore', label: 'Availability (0-1)', placeholder: '0.9', type: 'number' },
                { key: 'deliverySpeedMinutes', label: 'Delivery Speed (min)', placeholder: '20', type: 'number' },
                { key: 'imageUrl', label: 'Image URL', placeholder: 'https://...' },
                { key: 'description', label: 'Description (optional)', placeholder: '...' },
              ].map(({ key, label, placeholder, type }) => (
                <div key={key} style={{ marginBottom: '10px' }}>
                  <label style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>{label}</label>
                  <input className="input" type={type || 'text'} placeholder={placeholder} value={form[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} style={{ minHeight: '44px' }} />
                </div>
              ))}
              <button className="btn-primary" onClick={handleSave} disabled={saving} style={{ marginTop: '12px' }}>
                {saving ? 'Saving...' : <><Check size={16} /> Save Product</>}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
