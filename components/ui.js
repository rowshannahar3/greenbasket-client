'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, MotionConfig } from 'motion/react';
import toast, { Toaster } from 'react-hot-toast';
import Art from './art';

export async function api(path, body, method = body ? 'POST' : 'GET') {
  const r = await fetch('/api' + path, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data.message || 'Request failed'), { status: r.status });
  return data;
}
export const Reveal = ({ children, className, x = 0, y = 32 }) => (
  <motion.section className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>{children}</motion.section>);

export const toLogin = () => { location.href = '/auth?next=' + encodeURIComponent(location.pathname); };
export const readCart = () => JSON.parse(localStorage.getItem('cart') || '{}');
export function setQty(id, qty) {
  const cart = readCart();
  if (qty > 0) cart[id] = qty; else delete cart[id];
  localStorage.setItem('cart', JSON.stringify(cart));
  dispatchEvent(new Event('cart'));
}
export function addToCart(id) {
  setQty(id, (readCart()[id] || 0) + 1);
  toast.success('Added to cart');
}
export function Shell({ children }) {
  const [menu, setMenu] = useState(false), [user, setUser] = useState(null), [count, setCount] = useState(0), [chat, setChat] = useState(false), [msgs, setMsgs] = useState([]), [busy, setBusy] = useState(false);
  useEffect(() => {
    api('/auth/me').then(setUser).catch(() => { });
    const sync = () => setCount(Object.values(readCart()).reduce((a, b) => a + b, 0));
    sync(); addEventListener('cart', sync); return () => removeEventListener('cart', sync);
  }, []);
  useEffect(() => { const open = () => setChat(true); addEventListener('open-chat', open); return () => removeEventListener('open-chat', open); }, []);
  async function ask(e) {
    e.preventDefault();
    const text = e.target.q.value.trim(); if (!text) return;
    e.target.reset(); setMsgs((m) => [...m, { text, me: true }]); setBusy(true);
    try { const { reply } = await api('/ai', { message: text }); setMsgs((m) => [...m, { text: reply }]); }
    catch (err) { toast.error(err.message); }
    setBusy(false);
    const path = usePathname();
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 10);
      onScroll();
      addEventListener('scroll', onScroll, { passive: true });
      return () => removeEventListener('scroll', onScroll);
    }, []);
    const glass = scrolled
      ? 'bg-leaf/70 border-white/15 backdrop-blur-xl backdrop-saturate-150 shadow-lg'
      : path === '/'
        ? 'bg-leaf/40 border-white/10 backdrop-blur-md'
        : 'bg-leaf border-transparent';
  }
  return (<MotionConfig reducedMotion="user"><Toaster />
    <header className="sticky top-0 z-20 border-b border-white/15 bg-leaf/70 text-cream backdrop-blur-xl backdrop-saturate-150"><nav className="wrap flex flex-wrap items-center gap-4 py-2">
      <Link href="/" className="mr-auto flex items-center gap-2 font-display text-xl font-extrabold">
        <img src="/logo.png" alt="" className="h-12 w-auto object-contain" />
        <span>Green<span className="text-mango">Basket</span></span>
      </Link>
      <button className="rounded-full border border-cream/30 px-3 py-1 md:hidden" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'} Menu</button>
      <div onClick={() => setMenu(false)} className={`${menu ? 'flex' : 'hidden'} order-last w-full flex-col gap-4 pb-3 md:order-none md:flex md:w-auto md:flex-row md:pb-0`}>
        <Link href="/">Home</Link><Link href="/shop">Shop</Link>
        {user?.role === 'manager' && <Link href="/manager">My products</Link>}
        {user?.role === 'user' && <Link href="/orders">My orders</Link>}
        {user ? <button onClick={async () => { await api('/auth/logout', {}); location.href = '/'; }}>Log out</button> : <><Link href="/auth">Log in</Link><Link href="/auth?new=1">Register</Link></>}
        {user && <Link href="/dashboard">Dashboard</Link>}
      </div>
      <Link href="/cart"><motion.span key={count} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="inline-block rounded-full bg-mango px-3 py-1 text-ink">Cart {count}</motion.span></Link>
    </nav></header>
    <main>{children}</main>
    <motion.footer initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-28 rounded-t-[3rem] bg-leaf pb-28 pt-16 text-cream">
      <div className="wrap grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div><p className="font-display text-3xl font-extrabold">Green<span className="text-mango">Basket</span></p><p className="mt-3 max-w-sm opacity-70">Fresh groceries from local stores, delivered to your door.</p><p className="mt-3 text-xs opacity-60">Student demo project. Store names are examples and do not imply any affiliation.</p></div>
        <div className="flex flex-col gap-2"><b className="text-mango">Explore</b><Link href="/">Home</Link><Link href="/shop">Shop</Link><Link href="/cart">Cart</Link></div>
        <div className="flex flex-col gap-2"><b className="text-mango">Account</b><Link href="/auth">Log in</Link><Link href="/auth?new=1">Register</Link><Link href="/orders">My orders</Link></div>
      </div>
      <p aria-hidden className="wrap mt-12 select-none border-t border-cream/15 pt-6 font-display text-[13vw] font-extrabold leading-none text-cream/10 md:text-9xl">GreenBasket</p>
    </motion.footer>
    <div className="fixed bottom-4 right-4 z-30 text-right">
      {chat && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-2 w-80 max-w-[90vw] rounded-2xl border border-leaf/20 bg-white p-3 text-left shadow-xl">
        <div className="h-64 space-y-2 overflow-y-auto">{!msgs.length && <p>Log in, then ask for a weekly list or what to cook tonight.</p>}{msgs.map((m, i) => <p key={i} className={`whitespace-pre-wrap rounded-xl p-2 ${m.me ? 'bg-mint' : 'bg-cream'}`}>{m.text}</p>)}{busy && <p className="animate-pulse">Thinking…</p>}</div>
        <form onSubmit={ask} className="mt-2 flex gap-2"><input name="q" className="field" aria-label="Your question" /><button className="btn" disabled={busy}>Ask</button></form>
      </motion.div>}
      <button className="btn shadow-lg" onClick={() => setChat(!chat)}>{chat ? 'Close' : 'Ask the assistant'}</button>
    </div>
  </MotionConfig>);
}
export function Products({ query = '', onData }) {
  const [data, setData] = useState(null), [error, setError] = useState('');
  useEffect(() => { let live = true; setData(null); setError(''); api('/products?' + query).then((d) => { if (live) { setData(d); onData?.(d); } }).catch((e) => live && setError(e.message)); return () => { live = false; }; }, [query]);
  if (error) return <p role="alert">Couldn’t load products: {error}</p>;
  if (!data) return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((i) => <div key={i} className="h-72 animate-pulse rounded-3xl bg-mint" />)}</div>;
  if (!data.items.length) return <p>No products found. Try another search or category.</p>;
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{data.items.map((p, i) => (
    <motion.article key={p._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -6 }} className="group flex flex-col rounded-3xl bg-white p-4 shadow-sm ring-1 ring-leaf/5 transition-shadow hover:shadow-2xl hover:shadow-leaf/15">
      <div className="aspect-square overflow-hidden rounded-2xl"><Art p={p} /></div>
      <h3 className="mt-3 text-xl">{p.name}</h3><p className="text-sm">{p.category}, {p.unit}. Sold by {p.store?.name}</p>
      <p className="my-2 font-semibold">৳{p.discountPrice || p.price} {p.discountPrice > 0 && <><s className="opacity-50">৳{p.price}</s> <span className="rounded bg-mango px-1 text-sm">{Math.round(100 - p.discountPrice / p.price * 100)}% off</span></>}</p>
      <Link href={'/product/' + p._id} className="mb-2 mt-auto rounded-full border border-leaf/25 py-2 text-center font-semibold text-leaf transition hover:border-leaf hover:bg-mint">View details</Link>
      <button className="btn" disabled={!p.stock} onClick={() => addToCart(p._id)}>{p.stock ? 'Add to cart' : 'Out of stock'}</button>
    </motion.article>))}</div>;
}
