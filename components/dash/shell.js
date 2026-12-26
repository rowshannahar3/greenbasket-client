'use client';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'motion/react';
import { api } from '../ui';
export const NAV = {
  admin: [['overview', '▦', 'Overview'], ['managers', '👥', 'Store managers'], ['transactions', '💳', 'Transactions'], ['profile', '⚙', 'Profile']],
  manager: [['overview', '▦', 'Overview'], ['store', '🏪', 'My store'], ['add', '＋', 'Add product'], ['orders', '🧾', 'Orders'], ['profile', '⚙', 'Profile']],
  user: [['overview', '▦', 'Overview'], ['cart', '🛒', 'My cart'], ['orders', '🧾', 'My orders'], ['profile', '⚙', 'Profile']],
};
export const Avatar = ({ user, size = 'size-10' }) => <span className={`grid ${size} shrink-0 place-items-center overflow-hidden rounded-full bg-mango font-bold text-ink`}>{user.photo ? <img src={user.photo} alt="" className="size-full object-cover" /> : user.name[0]}</span>;
const signOut = async () => { await api('/auth/logout', {}); location.href = '/auth'; };
export default function Shell({ user, tab, title, children }) {
  const [drawer, setDrawer] = useState(false), [mini, setMini] = useState(false), [menu, setMenu] = useState(false);
  const item = 'relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold';
  return (<div className="fixed inset-0 z-[25] flex bg-[#f4f2ec]">
    {drawer && <button aria-label="Close menu" className="fixed inset-0 z-10 bg-black/40 md:hidden" onClick={() => setDrawer(false)} />}
    <aside className={`fixed inset-y-0 left-0 z-20 flex w-64 flex-col overflow-y-auto overflow-x-hidden bg-[#0a2a1c] p-4 text-cream transition-all md:static ${drawer ? '' : '-translate-x-full md:translate-x-0'} ${mini ? 'md:w-20' : ''}`}>
      <Link href="/" className="flex items-center gap-3 border-b border-white/10 pb-4 font-display text-xl font-extrabold"><img src="/logo.png" alt="GreenBasket" className="size-10 object-contain" /><span className={mini ? 'md:hidden' : ''}>Green<span className="text-mango">Basket</span></span></Link>
      <div className={`my-4 flex items-center gap-3 rounded-2xl bg-white/5 p-3 ${mini ? 'md:hidden' : ''}`}><Avatar user={user} /><div className="min-w-0"><p className="truncate font-semibold">{user.name}</p><span className="rounded-full bg-mango/20 px-2 text-xs capitalize text-mango">{user.role}</span></div></div>
      <nav className="space-y-1">{NAV[user.role].map(([id, icon, label]) => <Link key={id} href={id === 'cart' ? '/cart' : '/dashboard?tab=' + id} title={label} onClick={() => setDrawer(false)} aria-current={tab === id ? 'page' : undefined} className={`${item} ${tab === id ? 'text-[#0a2a1c]' : 'text-cream/75 hover:bg-white/10'}`}>
        {tab === id && <motion.span layoutId="nav" className="absolute inset-0 rounded-xl bg-cream" />}<span aria-hidden className="relative w-5 text-center">{icon}</span><span className={`relative ${mini ? 'md:hidden' : ''}`}>{label}</span></Link>)}</nav>
      <div className="mt-auto space-y-1 border-t border-white/10 pt-3"><Link href="/shop" title="Back to site" className={item}>⌂ <span className={mini ? 'md:hidden' : ''}>Back to site</span></Link><button title="Sign out" onClick={signOut} className={item}>⎋ <span className={mini ? 'md:hidden' : ''}>Sign out</span></button></div>
    </aside>
    <div className="flex min-w-0 flex-1 flex-col">
      <header className="flex items-center gap-4 border-b border-leaf/10 bg-white px-5 py-3">
        <button aria-label="Toggle sidebar" className="rounded-lg border border-leaf/15 px-3 py-1" onClick={() => matchMedia('(min-width: 768px)').matches ? setMini(!mini) : setDrawer(true)}>☰</button>
        <p className="mr-auto font-display text-lg font-extrabold text-leaf">{title}</p>
        <div className="relative"><button aria-label="Account menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Avatar user={user} /></button>
          {menu && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="absolute right-0 z-30 mt-2 w-56 rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-leaf/10"><p className="truncate px-3 py-2 text-xs opacity-60">{user.email}</p><Link href="/dashboard?tab=profile" onClick={() => setMenu(false)} className="block rounded-xl px-3 py-2 hover:bg-mint">My profile</Link><button onClick={signOut} className="w-full rounded-xl px-3 py-2 text-left font-semibold text-red-700 hover:bg-red-50">Log out</button></motion.div>}</div>
      </header>
      <motion.main key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="flex-1 overflow-y-auto p-5 pb-24 md:p-8">{children}</motion.main>
    </div>
  </div>);
}
