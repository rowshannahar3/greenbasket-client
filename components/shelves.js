'use client';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { api, Products } from './ui';
export default function Shelves() {
  const [cats, setCats] = useState([]), [active, setActive] = useState('');
  useEffect(() => { api('/categories').then(setCats).catch(() => {}); }, []);
  return (<>
    <div className="mb-8 flex gap-2 overflow-x-auto pb-2">{[{ _id: '', label: 'Featured' }, ...cats].map((c) => (
      <motion.button key={c._id} aria-pressed={active === c._id} whileTap={{ scale: 0.95 }} onClick={() => setActive(c._id)}
        className={`relative shrink-0 rounded-full px-5 py-2.5 font-semibold transition-colors ${active === c._id ? 'text-cream' : 'bg-white text-leaf hover:bg-mint'}`}>
        {active === c._id && <motion.span layoutId="shelf-tab" className="absolute inset-0 rounded-full bg-leaf" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
        <span className="relative">{c.label || c._id}</span>
      </motion.button>))}</div>
    <Products query={active ? 'category=' + encodeURIComponent(active) : ''} />
  </>);
}
