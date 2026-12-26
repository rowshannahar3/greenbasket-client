'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';
import { api, readCart, setQty, toLogin, Reveal } from '../../components/ui';
export default function Cart() {
  const [items, setItems] = useState(null), [busy, setBusy] = useState(false), [error, setError] = useState('');
  useEffect(() => {
    (async () => {
      await api('/auth/me');
      const found = await Promise.all(Object.entries(readCart()).map(([id, qty]) => api('/products/' + id).then((p) => ({ ...p, qty })).catch((e) => { if (e.status !== 404) throw e; setQty(id, 0); return null; })));
      setItems(found.filter(Boolean));
    })().catch((e) => e.status === 401 ? toLogin() : setError(e.message));
  }, []);
  const change = (id, qty) => { setQty(id, qty); setItems((l) => l.map((i) => i._id === id ? { ...i, qty } : i).filter((i) => i.qty > 0)); };
  async function order(e) {
    e.preventDefault(); setBusy(true);
    try {
      const { method, ...address } = Object.fromEntries(new FormData(e.target));
      const { ids } = await api('/orders', { items: items.map((i) => ({ id: i._id, qty: i.qty })), address });
      if (method === 'online') {
        try { location.href = (await api('/payment/init', { orderIds: ids })).url; return; }
        catch (err) { alert(err.message + '. Your order is saved as unpaid; you can cancel it in My orders.'); }
      }
      items.forEach((i) => setQty(i._id, 0));
      location.href = '/dashboard?tab=orders';
    } catch (err) { toast.error(err.message); setBusy(false); }
  }
  if (error) return <p role="alert" className="wrap pt-10">{error}</p>;
  if (!items) return <p className="wrap animate-pulse pt-10">Loading your cart…</p>;
  if (!items.length) return <Reveal className="wrap pt-10"><h2>Your cart is empty</h2><Link href="/shop" className="btn">Browse products</Link></Reveal>;
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0), total = items.reduce((s, i) => s + (i.discountPrice || i.price) * i.qty, 0), stores = new Set(items.map((i) => i.store?._id)).size;
  return (<Reveal className="wrap grid gap-10 pt-10 md:grid-cols-[2fr_1fr]">
    <div><h2>My cart</h2><AnimatePresence>{items.map((i) => (
      <motion.div key={i._id} layout exit={{ opacity: 0, x: -60 }} className="mb-3 flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4">
        <div className="size-16 overflow-hidden rounded-xl bg-mint">{i.image && <img src={i.image} alt="" className="size-full object-cover" />}</div>
        <p className="mr-auto"><b>{i.name}</b><br />{i.store?.name}, ৳{i.discountPrice || i.price} per {i.unit}</p>
        <button aria-label="Decrease" className="size-9 rounded-full bg-mint" disabled={i.qty < 2} onClick={() => change(i._id, i.qty - 1)}>−</button><span>{i.qty}</span>
        <button aria-label="Increase" className="size-9 rounded-full bg-mint" disabled={i.qty >= i.stock} onClick={() => change(i._id, i.qty + 1)}>+</button>
        <button className="underline" onClick={() => change(i._id, 0)}>Remove</button>
      </motion.div>))}</AnimatePresence></div>
    <form onSubmit={order} className="h-fit space-y-3 rounded-3xl bg-mint p-6">
      <p>Items: {items.reduce((s, i) => s + i.qty, 0)}<br />Subtotal: ৳{subtotal}<br />Discount: −৳{subtotal - total}<br />Delivery (৳60 per store): ৳{stores * 60}<br /><b>Payable: ৳{total + stores * 60}</b></p>
      <input name="name" required placeholder="Your name" className="field" />
      <input name="phone" required type="tel" pattern="01[0-9]{9}" title="11-digit number starting with 01" placeholder="Contact number" className="field" />
      <textarea name="line" required placeholder="Delivery address" className="field" />
      <select name="method" aria-label="Payment method" className="field"><option value="online">Pay online (SSLCommerz)</option><option value="cod">Cash on delivery</option></select>
      <button className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : 'Proceed to checkout'}</button>
    </form>
  </Reveal>);
}
