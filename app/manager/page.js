'use client';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api, toLogin, Reveal } from '../../components/ui';
import ImageUpload from '../../components/upload';
import Art from '../../components/art';
export default function Manager() {
  const [items, setItems] = useState(null), [busy, setBusy] = useState(false), [form, setForm] = useState(0), [error, setError] = useState('');
  const load = () => api('/my-products').then(setItems).catch((e) => e.status === 401 ? toLogin() : setError(e.message));
  useEffect(() => { load(); }, []);
  const run = (p) => p.then(load).catch((e) => toast.error(e.message));
  async function add(e) {
    e.preventDefault(); setBusy(true);
    const body = Object.fromEntries(new FormData(e.target));
    for (const k of ['price', 'discountPrice', 'stock']) body[k] = Number(body[k] || 0);
    if (body.discountPrice >= body.price) { toast.error('Discount price must be lower than the price'); return setBusy(false); }
    try { await api('/products', body); setForm(form + 1); await load(); toast.success('Product added'); }
    catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  if (error) return <p role="alert" className="wrap pt-10">{error}</p>;
  return (<Reveal className="wrap pt-10"><h2>My products</h2>
    <form key={form} onSubmit={add} className="mb-10 grid gap-3 rounded-[2rem] bg-white p-6 shadow-sm md:grid-cols-2">
      <input name="name" required placeholder="Product name" className="field" /><input name="category" required placeholder="Category" className="field" />
      <input name="unit" required placeholder="Unit, e.g. 1 kg" className="field" /><input name="price" required type="number" min="1" placeholder="Price (৳)" className="field" />
      <input name="discountPrice" type="number" min="0" placeholder="Discount price (optional)" className="field" /><input name="stock" required type="number" min="0" placeholder="Stock" className="field" />
      <textarea name="description" placeholder="Description" className="field md:col-span-2" />
      <ImageUpload type="product" name="image" label="Upload product image" onBusy={setBusy} />
      <button className="btn" disabled={busy}>{busy ? 'Please wait…' : 'Add product'}</button>
    </form>
    {!items ? <p className="animate-pulse">Loading…</p> : !items.length ? <p>No products yet. Add your first one above.</p> :
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <div key={p._id} className="space-y-3 rounded-3xl bg-white p-4">
        <div className="group aspect-video overflow-hidden rounded-2xl"><Art p={p} size="text-6xl" /></div>
        <p><b>{p.name}</b><br />৳{p.discountPrice || p.price}, {p.stock} in stock</p>
        <ImageUpload type="product" label="Replace image" onDone={(image) => run(api('/products/' + p._id, { image }, 'PATCH'))} />
        <button className="rounded-full border border-red-700/30 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50" onClick={(e) => { if (e.currentTarget.dataset.sure) run(api('/products/' + p._id, {}, 'DELETE')); else { e.currentTarget.dataset.sure = 1; e.currentTarget.textContent = 'Click again to delete'; } }}>Delete</button>
      </div>)}</div>}
  </Reveal>);
}
