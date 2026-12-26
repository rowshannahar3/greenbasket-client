'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from './ui';

export default function Sidebar({ children }) {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { api('/auth/me').then(setUser).catch(() => {}); }, []);

  async function logout() {
    await api('/auth/logout', {});
    location.href = '/auth';
  }

  const links = [
    ['📊', 'Overview', '/dashboard'],
    ['🧾', 'Orders', '/dashboard#orders'],
    ...(user?.role === 'manager' ? [['📦', 'Products', '/manager']] : []),
    ...(user?.role === 'admin' ? [['👥', 'Managers', '/dashboard#managers']] : []),
    ['👤', 'Profile', '/dashboard#profile'],
    ['🛍️', 'Shop', '/shop'],
    ['🏠', 'Home', '/'],
  ];

  return (
    <div className="fixed inset-0 z-[25] flex flex-col bg-cream md:flex-row">
      <aside className="shrink-0 bg-leaf p-4 text-cream md:w-64">
        <div className="relative">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-3 text-left">
            <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-mango text-lg font-bold text-ink ring-2 ring-cream/30">
              {user?.photo ? <img src={user.photo} alt="" className="size-full object-cover" /> : user?.name?.[0] || '?'}
            </span>
            <span><b className="block">{user?.name || 'Loading…'}</b><span className="text-xs capitalize opacity-70">{user?.role} ▾</span></span>
          </button>
          <AnimatePresence>
            {open && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="absolute left-0 top-full z-10 mt-2 w-56 rounded-2xl bg-white p-2 text-ink shadow-2xl">
                <p className="truncate px-3 py-2 text-xs opacity-60">{user?.email}</p>
                <a href="/dashboard#profile" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 hover:bg-mint">My profile</a>
                <button onClick={logout} className="w-full rounded-xl px-3 py-2 text-left font-semibold text-red-700 hover:bg-red-50">Log out</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <nav className="mt-4 flex gap-1 overflow-x-auto md:mt-8 md:flex-col">
          {links.map(([icon, label, href]) => (
            <motion.a key={label} href={href} whileHover={{ x: 4 }} className="shrink-0 rounded-xl px-3 py-2.5 font-semibold hover:bg-white/10">
              <span aria-hidden className="mr-3">{icon}</span>{label}
            </motion.a>
          ))}
        </nav>
      </aside>
      <div className="flex-1 overflow-y-auto scroll-smooth pb-24">{children}</div>
    </div>
  );
}