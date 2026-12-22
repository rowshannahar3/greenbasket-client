'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal, Products } from '../components/ui';

const slides = [['Your bazaar, at your door', 'Order from local stores and skip the queue.'], ['Fresh picks, fair prices', 'Compare prices and stock before you buy.'], ['Not sure what to cook?', 'The assistant turns a meal idea into a shopping list.']];
export default function Home() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setTimeout(() => setI((i + 1) % 3), 6000); return () => clearTimeout(t); }, [i]);
  return (<>
    <section className="overflow-hidden rounded-b-[3rem] bg-leaf text-cream"><div className="wrap grid min-h-[75vh] items-center gap-8 py-12 md:grid-cols-2">
      <div><AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}>
        <h1 className="text-5xl font-extrabold !text-cream md:text-7xl">{slides[i][0]}</h1><p className="my-6 text-lg">{slides[i][1]}</p><Link href="/shop" className="btn">Shop now</Link></motion.div></AnimatePresence>
        <div className="mt-8 flex gap-2">{slides.map((s, n) => <button key={n} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-2 rounded-full ${n === i ? 'w-10 bg-mango' : 'w-4 bg-cream/40'}`} />)}</div></div>
      <motion.img src="/logo.png" alt="GreenBasket cart with leaves" initial={{ x: 200, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', bounce: 0.3 }} className="mx-auto w-full max-w-lg" />
    </div></section>
    <Reveal className="wrap pt-20"><h2>Fresh on the shelves</h2><Products /></Reveal>
    <Reveal className="wrap pt-20"><h2>Today’s offers</h2><Products query="offers=1" /><Link href="/shop" className="btn mt-6">Shop now</Link></Reveal>
    <Reveal className="wrap pt-20"><h2>Why choose GreenBasket</h2><div className="grid gap-x-10 gap-y-6 md:grid-cols-2">{[['Fresh and quality products', 'Listed and stocked by the store that sells them.'], ['Affordable prices', 'Discounts are shown beside the regular price.'], ['Fast home delivery', 'Follow each order from confirmation to your door.'], ['Secure payment', 'Cash on delivery, with prices checked on our server.']].map(([h, p]) => <motion.div key={h} whileHover={{ x: 8 }} className="border-t-2 border-leaf pt-4"><h3 className="text-2xl">{h}</h3><p>{p}</p></motion.div>)}</div></Reveal>
    <Reveal x={-60} y={0} className="wrap pt-20"><h2>How ordering works</h2><ol className="grid list-decimal gap-6 pl-5 md:grid-cols-3"><li>Pick your groceries and add them to the cart.</li><li>Enter your delivery address and place the order.</li><li>The store confirms, packs and sends it out.</li></ol></Reveal>
    <Reveal x={60} y={0} className="wrap pt-20"><div className="rounded-[2rem] bg-mint p-8 md:p-12"><h2>Plan the week in one chat</h2><p>Log in, open the assistant and say how many people you’re feeding.</p></div></Reveal>
  </>);
}
