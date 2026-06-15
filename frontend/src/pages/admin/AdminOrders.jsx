import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Package, ChevronRight, Loader2 } from 'lucide-react';
import api from '../../services/api';

const STATUS_COLORS = {
  processing: 'badge-amber',
  dispatched: 'badge-purple',
  out_for_delivery: 'badge-green',
  delivered: 'badge-green',
  failed: 'badge-red',
};

const PAYMENT_COLORS = {
  pending: 'badge-amber',
  paid: 'badge-green',
  cod: 'badge-orange',
  refunded: 'badge-purple',
};

export default function AdminOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  const [total, setTotal] = useState(0);

  useEffect(() => { fetchOrders(); }, [filterStatus]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = filterStatus ? { status: filterStatus } : {};
      const res = await api.get('/admin/orders', { params });
      setOrders(res.data.orders || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const statusFilters = ['', 'processing', 'dispatched', 'out_for_delivery', 'delivered', 'failed'];

  return (
    <div className="page-no-nav" style={{ padding: '20px 16px', paddingBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <button className="btn-icon" onClick={() => navigate('/admin')}><ArrowLeft size={20} /></button>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 800 }}>All Orders</h1>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{total} total</p>
        </div>
      </div>

      {/* Status filter chips */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', scrollbarWidth: 'none', paddingBottom: '12px', marginBottom: '8px' }}>
        {statusFilters.map((s) => (
          <button
            key={s || 'all'}
            onClick={() => setFilterStatus(s)}
            style={{
              padding: '6px 14px', borderRadius: 'var(--radius-full)',
              border: `1px solid ${filterStatus === s ? 'var(--accent-primary-light)' : 'var(--glass-border)'}`,
              background: filterStatus === s ? 'rgba(124,58,237,0.2)' : 'var(--glass-1)',
              color: filterStatus === s ? 'var(--accent-secondary)' : 'var(--text-muted)',
              fontSize: '12px', fontWeight: filterStatus === s ? 600 : 400,
              whiteSpace: 'nowrap', cursor: 'pointer', flexShrink: 0,
            }}
          >
            {s || 'All'}
          </button>
        ))}
      </div>

      {loading ? (
        [...Array(5)].map((_, i) => (
          <div key={i} className="skeleton" style={{ height: '80px', borderRadius: 'var(--radius-md)', marginBottom: '10px' }} />
        ))
      ) : orders.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <Package size={48} color="var(--text-muted)" style={{ marginBottom: '12px' }} />
          <p style={{ color: 'var(--text-secondary)' }}>No orders found</p>
        </div>
      ) : (
        orders.map((order, i) => (
          <motion.div
            key={order._id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="glass-card"
            style={{ padding: '14px', marginBottom: '10px', cursor: 'pointer' }}
            onClick={() => navigate(`/orders/track/${order._id}`)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div>
                <p style={{ fontSize: '13px', fontWeight: 700, marginBottom: '2px' }}>
                  #{order._id.slice(-8).toUpperCase()}
                </p>
                {order.userId && (
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    📱 {order.userId?.phone || 'Unknown user'}
                  </p>
                )}
              </div>
              <ChevronRight size={16} color="var(--text-muted)" />
            </div>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className={`badge ${STATUS_COLORS[order.status] || 'badge-purple'}`} style={{ fontSize: '10px' }}>
                {order.status}
              </span>
              <span className={`badge ${PAYMENT_COLORS[order.paymentStatus] || 'badge-amber'}`} style={{ fontSize: '10px' }}>
                {order.paymentStatus}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)', marginLeft: 'auto' }}>
                <strong style={{ color: 'var(--accent-zap-light)' }}>₹{order.totalAmount?.toFixed(0)}</strong>
                {' · '}{order.items?.length} items
              </span>
            </div>

            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>
              {new Date(order.createdAt).toLocaleString('en-IN', {
                day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
              })}
            </p>
          </motion.div>
        ))
      )}
    </div>
  );
}
