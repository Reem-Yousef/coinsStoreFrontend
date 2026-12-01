import { useEffect, useState } from 'react';
import { API_URL } from '../config';

const API_REVIEWS = `${API_URL}/reviews`;

// const API_REVIEWS = 'https://coins-store-backend.vercel.app/api/reviews';
const emptyForm = { name: '', rating: 5, comment: '', code: '', website: '' };

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetch(API_REVIEWS)
      .then((r) => r.json())
      .then((d) => setReviews(d.data || []))
      .catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      const res = await fetch(API_REVIEWS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setSubmitted(true);
        setShowForm(false);
        setForm(emptyForm);
      } else {
        setError(data.message || 'حصل خطأ، جرب تاني');
      }
    } catch {
      setError('حصل خطأ، جرب تاني');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="reviews-section">
      <h3 className="reviews-title">⭐ آراء العملاء</h3>

      {submitted && (
        <div className="review-success">شكراً لك! ريفيوك هيظهر بعد المراجعة 💙</div>
      )}

      <div className="reviews-list">
        {reviews.map((r) => (
          <div key={r._id} className="review-card">
            <div className="review-head">
              <strong>
                {r.name}
                {r.isVerified && <span className="verified-badge">عميل موثّق ✅</span>}
              </strong>
              <span className="review-stars">
                {'★'.repeat(r.rating)}
                {'☆'.repeat(5 - r.rating)}
              </span>
            </div>
            <p>{r.comment}</p>
          </div>
        ))}
      </div>

      {!showForm ? (
        <button className="btn-add-review" onClick={() => setShowForm(true)}>
          ✍️ اكتب ريفيو
        </button>
      ) : (
        <form className="review-form" onSubmit={handleSubmit}>
          <input
            placeholder="الاسم"
            value={form.name}
            maxLength={50}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <div className="star-picker">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                className={n <= form.rating ? 'star on' : 'star'}
                onClick={() => setForm({ ...form, rating: n })}
              >
                ★
              </button>
            ))}
          </div>

          <textarea
            placeholder="اكتب رأيك..."
            value={form.comment}
            maxLength={500}
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
            required
          />

          <input
            placeholder="كود الشراء (اختياري، للحصول على شارة عميل موثّق ✅)"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            dir="ltr"
            autoComplete="off"
          />

          {/* honeypot */}
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
          />

          {error && <div className="warning-box">{error}</div>}

          <button type="submit" className="btn-charge" disabled={sending}>
            {sending ? 'جاري الإرسال...' : 'إرسال'}
          </button>
        </form>
      )}
    </section>
  );
}