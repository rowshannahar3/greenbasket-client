'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal, Products } from '../components/ui';
import { Why, Steps, AiCta } from '../components/home';
import Shelves from '../components/shelves';

const slides = [['Your bazaar, at your door', 'Order from local stores and skip the queue.'], ['Fresh picks, fair prices', 'Compare prices and stock before you buy.'], ['Not sure what to cook?', 'The assistant turns a meal idea into a shopping list.']];
export default function Home() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setTimeout(() => setI((i + 1) % 3), 6000); return () => clearTimeout(t); }, [i]);
  return (<>
    <section className="overflow-hidden rounded-b-[3rem] bg-leaf text-cream"><div className="wrap grid min-h-[75vh] items-center gap-8 py-12 md:grid-cols-2">
      <div><AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}>
        <h1 className="text-5xl font-extrabold !text-cream md:text-7xl">{slides[i][0]}</h1><p className="my-6 text-lg">{slides[i][1]}</p><Link href="/shop" className="btn">Shop now</Link></motion.div></AnimatePresence>
        <div className="mt-8 flex gap-2">{slides.map((s, n) => <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-2 rounded-full ${n === i ? 'w-10 bg-mango' : 'w-4 bg-cream/40'}`} />)}</div></div>
      <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
        <AnimatePresence mode="popLayout"><motion.img key={i} src={`/hero/slide-${i + 1}.jpg`} alt="" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/logo.png'; }}
          initial={{ opacity: 0, x: 120, rotate: 4 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 size-full rounded-[2.5rem] object-cover shadow-2xl" /></AnimatePresence>
      </div>
    </div></section>
    <Reveal className="wrap pt-20"><h2>Fresh on the shelves</h2><Shelves /></Reveal>
    <Reveal className="wrap pt-20"><h2>Today’s offers</h2><Products query="offers=1" /><Link href="/shop" className="btn mt-6">Shop now</Link></Reveal>
    <Why />
    <Steps />
    <AiCta />
  </>);
}
