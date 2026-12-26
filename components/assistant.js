'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { api } from './ui';
export default function Assistant() {
  const [open, setOpen] = useState(false), [msgs, setMsgs] = useState([]), [busy, setBusy] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true), esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('open-chat', show); addEventListener('keydown', esc);
    return () => { removeEventListener('open-chat', show); removeEventListener('keydown', esc); };
  }, []);
  async function ask(e) {
    e.preventDefault();
    const text = e.target.q.value.trim(); if (!text) return;
    e.target.reset(); setMsgs((m) => [...m, { text, me: true }]); setBusy(true);
    let reply;
    try { reply = (await api('/ai', { message: text })).reply; } catch (err) { reply = err.message; }
    setMsgs((m) => [...m, { text: reply }]); setBusy(false);
  }
  return (<>
    <motion.button whileHover={{ scale: 1.05 }} className="btn fixed bottom-4 right-4 z-30 shadow-lg" onClick={() => setOpen(true)}>✨ Ask Tori</motion.button>
    <AnimatePresence>{open && (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 grid place-items-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
        <motion.div role="dialog" aria-modal="true" aria-label="Tori, grocery assistant" initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="flex h-[70vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl bg-white text-ink shadow-2xl">
          <div className="flex items-center gap-3 bg-leaf p-4 text-cream"><span className="grid size-10 place-items-center rounded-full bg-mango text-xl">🥬</span>
            <p className="mr-auto"><b className="font-display text-lg">Tori</b><br /><span className="text-xs opacity-70">Your grocery buddy</span></p>
            <button aria-label="Close assistant" className="size-9 rounded-full text-xl hover:bg-white/15" onClick={() => setOpen(false)}>✕</button></div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {!msgs.length && <p className="rounded-2xl bg-cream p-3">Hi, I’m Tori! Log in, then ask me for a weekly list or what to cook tonight.</p>}
            {msgs.map((m, i) => <p key={i} className={'w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl p-3 ' + (m.me ? 'ml-auto bg-mint' : 'bg-cream')}>{m.text}</p>)}
            {busy && <p className="animate-pulse">Tori is thinking…</p>}
          </div>
          <form onSubmit={ask} className="flex gap-2 border-t border-leaf/10 p-3"><input name="q" autoFocus aria-label="Your question" placeholder="Ask Tori…" className="field" /><button className="btn" disabled={busy}>Ask</button></form>
        </motion.div>
      </motion.div>)}</AnimatePresence>
  </>);
}
