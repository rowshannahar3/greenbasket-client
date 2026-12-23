'use client';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { api, Products } from './ui';
import Art from './art';
export default function Shelves() {
  const [cats, setCats] = useState(null), [active, setActive] = useState(''), [error, setError] = useState('');
  useEffect(() => { api('/categories').then(setCats).catch((e) => setError(e.message)); }, []);
  if (error) return <p role="alert">Couldn’t load categories: {error}</p>;
  if (!cats) return <div className="h-56 animate-pulse rounded-3xl bg-mint" />;
  if (active) return (<>
    <button onClick={() => setActive('')} className="mb-6 rounded-full border-2 border-leaf px-5 py-2 font-semibold text-leaf transition hover:bg-leaf hover:text-cream">← All categories</button>
    <Products query={'category=' + encodeURIComponent(active)} /></>);
  return <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{cats.map((c, i) => (
    <motion.button key={c._id} onClick={() => setActive(c._id)} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ y: -8 }} whileTap={{ scale: 0.97 }}
      className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] text-left shadow-sm transition-shadow hover:shadow-2xl">
      <Art p={{ name: c.name, image: c.image }} />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-leaf via-leaf/70 to-transparent p-5 pt-16 text-cream"><b className="block font-display text-2xl">{c._id}</b><span className="text-sm opacity-80">{c.count} {c.count === 1 ? 'product' : 'products'} →</span></span>
    </motion.button>))}</div>;
}
