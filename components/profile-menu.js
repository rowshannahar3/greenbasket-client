'use client';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from './ui';
export default function ProfileMenu({ user }) {
  const [open, setOpen] = useState(false);
  const logout = async () => { await api('/auth/logout', {}); location.href = '/'; };
  return (<div className="relative" onClick={(e) => e.stopPropagation()} onMouseLeave={() => setOpen(false)}>
    <button aria-label="Account menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-10 place-items-center overflow-hidden rounded-full bg-mango font-bold text-ink ring-2 ring-cream/40">
      {user.photo ? <img src={user.photo} alt="" className="size-full object-cover" /> : user.name?.[0]}
    </button>
    <AnimatePresence>{open && (
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute left-0 top-full z-50 w-56 pt-2 md:left-auto md:right-0">
        <div className="rounded-2xl bg-white p-2 text-ink shadow-2xl">
          <p className="truncate px-3 pt-2 font-semibold">{user.name}</p><p className="truncate px-3 pb-2 text-xs opacity-60">{user.email}</p>
          <Link href="/dashboard?tab=profile" className="block rounded-xl px-3 py-2 hover:bg-mint">My profile</Link>
          <button onClick={logout} className="w-full rounded-xl px-3 py-2 text-left font-semibold text-red-700 hover:bg-red-50">Log out</button>
        </div>
      </motion.div>)}</AnimatePresence>
  </div>);
}
