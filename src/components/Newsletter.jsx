import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email) return;
    setDone(true); // frontend only — ยังไม่ส่งไป backend
    setEmail('');
  };

  return (
    <section className="newsletter">
      <div className="silk silk-light" />
      <div className="newsletter-inner">
        <div>
          <p className="eyebrow">Stay in Touch</p>
          <p className="italic">Be the first to know about our latest collections and exclusive offers.</p>
        </div>
        {done ? (
          <p className="thanks">Merci ✦ You're on the list.</p>
        ) : (
          <form onSubmit={submit} className="subscribe">
            <input type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button type="submit" className="btn btn-dark">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}
