'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import toast, { Toaster } from 'react-hot-toast';
import Art from './art';
import ProfileMenu from './profile-menu';
import Assistant from './assistant';

export async function api(path, body, method = body ? 'POST' : 'GET') {
  const r = await fetch('/api' + path, { method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data.message || `Request failed (${r.status})`), { status: r.status });
  return data;
}

export const Reveal = ({ children, className, x = 0, y = 32 }) => (
  <motion.section className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>{children}</motion.section>
);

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

function CartButton({ count }) {
  return (
    <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative grid size-10 place-items-center rounded-full hover:bg-white/10">
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 3h3l2.7 12.4h11.1L21 7H6" />
      </svg>
      {count > 0 && (
        <motion.span key={count} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-mango px-1 text-xs font-bold text-ink">{count}</motion.span>
      )}
    </Link>
  );
}

export function Shell({ children }) {
  const [menu, setMenu] = useState(false);
  const [user, setUser] = useState(null);
  const [count, setCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    api('/auth/me').then(setUser).catch(() => {});
    const sync = () => setCount(Object.values(readCart()).reduce((a, b) => a + b, 0));
    sync();
    addEventListener('cart', sync);
    return () => removeEventListener('cart', sync);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const glass = scrolled
    ? 'bg-leaf/70 border-white/15 backdrop-blur-xl backdrop-saturate-150 shadow-lg'
    : 'bg-leaf border-transparent';

  return (
    <MotionConfig reducedMotion="user">
      <Toaster />
      <header className={`sticky top-0 z-20 border-b text-cream transition-all duration-500 ${glass}`}>
        <nav className="wrap flex flex-wrap items-center gap-x-6 gap-y-3 py-3">
          <Link href="/" className="mr-auto flex items-center gap-3 font-display text-xl font-extrabold">
            <img src="/logo.png" alt="" className="h-12 w-auto object-contain" />
            <span>Green<span className="text-mango">Basket</span></span>
          </Link>

          <div onClick={() => setMenu(false)} className={`${menu ? 'flex' : 'hidden'} order-last w-full flex-col gap-4 pb-2 md:order-none md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:pb-0`}>
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            {user && <Link href="/dashboard">Dashboard</Link>}
            {!user && <Link href="/auth">Log in</Link>}
            {!user && <Link href="/auth?new=1">Register</Link>}
          </div>

          <CartButton count={count} />
          {user && <ProfileMenu user={user} />}
          <button aria-label="Menu" aria-expanded={menu} className="rounded-full border border-cream/30 px-3 py-1 md:hidden" onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'}</button>
        </nav>
      </header>

      <main>{children}</main>

      <motion.footer initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-28 rounded-t-[3rem] bg-leaf pb-28 pt-16 text-cream">
        <div className="wrap grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl font-extrabold">Green<span className="text-mango">Basket</span></p>
            <p className="mt-3 max-w-sm opacity-70">Fresh groceries from local stores, delivered to your door.</p>
            <p className="mt-3 text-xs opacity-60">Student demo project. Store names are examples and do not imply any affiliation.</p>
          </div>
          <div className="flex flex-col gap-2">
            <b className="text-mango">Explore</b>
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/cart">Cart</Link>
          </div>
          <div className="flex flex-col gap-2">
            <b className="text-mango">Account</b>
            {!user && <Link href="/auth">Log in</Link>}
            {!user && <Link href="/auth?new=1">Register</Link>}
            {user && <Link href="/dashboard">Dashboard</Link>}
          </div>
        </div>
        <p aria-hidden className="wrap mt-12 select-none border-t border-cream/15 pt-6 font-display text-[13vw] font-extrabold leading-none text-cream/10 md:text-9xl">GreenBasket</p>
      </motion.footer>

      <Assistant />
    </MotionConfig>
  );
}

export function Products({ query = '', onData }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let live = true;
    setData(null);
    setError('');
    api('/products?' + query)
      .then((d) => { if (live) { setData(d); onData?.(d); } })
      .catch((e) => live && setError(e.message));
    return () => { live = false; };
  }, [query]);

  if (error) return <p role="alert">Couldn’t load products: {error}</p>;
  if (!data) return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[1, 2, 3, 4].map((i) => <div key={i} className="h-72 animate-pulse rounded-3xl bg-mint" />)}</div>;
  if (!data.items.length) return <p>No products found. Try another search or category.</p>;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {data.items.map((p, i) => (
        <motion.article key={p._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -6 }} className="group flex flex-col rounded-3xl bg-white p-4 shadow-sm ring-1 ring-leaf/5 transition-shadow hover:shadow-2xl hover:shadow-leaf/15">
          <div className="aspect-square overflow-hidden rounded-2xl"><Art p={p} /></div>
          <h3 className="mt-3 text-xl">{p.name}</h3>
          <p className="text-sm">{p.category}, {p.unit}. Sold by {p.store?.name}</p>
          <p className="my-2 font-semibold">৳{p.discountPrice || p.price} {p.discountPrice > 0 && <><s className="opacity-50">৳{p.price}</s> <span className="rounded bg-mango px-1 text-sm">{Math.round(100 - p.discountPrice / p.price * 100)}% off</span></>}</p>
          <Link href={'/product/' + p._id} className="mb-2 mt-auto rounded-full border border-leaf/25 py-2 text-center font-semibold text-leaf transition hover:border-leaf hover:bg-mint">View details</Link>
          <button className="btn" disabled={!p.stock} onClick={() => addToCart(p._id)}>{p.stock ? 'Add to cart' : 'Out of stock'}</button>
        </motion.article>
      ))}
    </div>
  );
}