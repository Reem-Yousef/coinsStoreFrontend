import { useEffect, useState } from 'react';
import { apiCall } from '../../utils/api';

export default function ReviewsManager() {
  const [reviews, setReviews] = useState([]);
  const [codes, setCodes] = useState([]);
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState('');

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [r, c] = await Promise.all([
        apiCall('/reviews/admin/all'),
        apiCall('/reviews/admin/codes')
      ]);
      setReviews((await r.json()).data || []);
      setCodes((await c.json()).data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const generateCode = async () => {
    try {
      const res = await apiCall('/reviews/admin/codes', {
        method: 'POST',
        body: JSON.stringify({ note })
      });
      if (res.ok) {
        setNote('');
        fetchAll();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      setTimeout(() => setCopied(''), 1500);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteCode = async (id) => {
    if (!confirm('Delete this code?')) return;
    await apiCall(`/reviews/admin/codes/${id}`, { method: 'DELETE' });
    fetchAll();
  };

  const setApproval = async (id, isApproved) => {
    const res = await apiCall(`/reviews/${id}/approve`, {
      method: 'PATCH',
      body: JSON.stringify({ isApproved })
    });
    if (res.ok) fetchAll();
  };

  const deleteReview = async (id) => {
    if (!confirm('Delete this review?')) return;
    await apiCall(`/reviews/${id}`, { method: 'DELETE' });
    fetchAll();
  };

  const isExpired = (c) => new Date(c.expiresAt) < new Date();

  return (
    <div className="manager-section">
      {/* ===== الأكواد ===== */}
      <div className="section-header">
        <h2>🔑 Review Codes</h2>
      </div>

      <div className="admin-form">
        <input
          placeholder="Note (e.g. customer name) - optional"
          value={note}
          maxLength={100}
          onChange={(e) => setNote(e.target.value)}
        />
        <button onClick={generateCode} className="btn-success">
          + Generate Code
        </button>
      </div>

      <div className="items-list" style={{ marginBottom: 30 }}>
        {codes.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', padding: 20 }}>
            No codes yet.
          </p>
        ) : (
          codes.map((c) => (
            <div key={c._id} className={`item-card ${c.isUsed || isExpired(c) ? 'inactive' : ''}`}>
              <div className="item-info">
                <h3 style={{ letterSpacing: 2 }}>{c.code}</h3>
                {c.note && <p>{c.note}</p>}
                <span
                  className={`badge ${c.isUsed || isExpired(c) ? 'inactive' : 'active'}`}
                >
                  {c.isUsed ? 'Used' : isExpired(c) ? 'Expired' : 'Available'}
                </span>
              </div>
              <div className="item-actions">
                {!c.isUsed && !isExpired(c) && (
                  <button onClick={() => copyCode(c.code)} className="btn-edit">
                    {copied === c.code ? 'Copied ✓' : 'Copy'}
                  </button>
                )}
                <button onClick={() => deleteCode(c._id)} className="btn-delete">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ===== الريفيوهات ===== */}
      <div className="section-header">
        <h2>⭐ Reviews</h2>
      </div>

      <div className="items-list">
        {reviews.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', padding: 20 }}>
            No reviews yet.
          </p>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className={`item-card ${!r.isApproved ? 'inactive' : ''}`}>
              <div className="item-info">
                <h3>
                  {r.name} {'⭐'.repeat(r.rating)}
                </h3>
                <p>{r.comment}</p>
                <span className={`badge ${r.isApproved ? 'active' : 'inactive'}`}>
                  {r.isApproved ? 'Approved' : 'Pending'}
                </span>{' '}
                <span className={`badge ${r.isVerified ? 'active' : 'inactive'}`}>
                  {r.isVerified ? 'Verified ✅' : 'Unverified'}
                </span>
              </div>
              <div className="item-actions">
                <button
                  onClick={() => setApproval(r._id, !r.isApproved)}
                  className="btn-edit"
                >
                  {r.isApproved ? 'Hide' : 'Approve'}
                </button>
                <button onClick={() => deleteReview(r._id)} className="btn-delete">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}