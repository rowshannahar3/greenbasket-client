'use client';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
const list = { show: { transition: { staggerChildren: 0.15 } } };
const item = { hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const Stagger = (props) => <motion.div variants={list} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.2 }} {...props} />;

export function Why() {
  const cards = [['🌿', 'Fresh and quality products', 'Listed and stocked by the store that sells them.', 'md:col-span-3 bg-leaf text-cream'], ['🏷️', 'Affordable prices', 'Discounts are shown beside the regular price.', 'md:col-span-2 bg-mango'], ['🛵', 'Fast home delivery', 'Follow each order from confirmation to your door.', 'md:col-span-2 bg-mint'], ['🔒', 'Secure payment', 'Cash on delivery, with prices checked on our server.', 'md:col-span-3 bg-white']];
  return (<section className="wrap pt-28"><h2>Why choose GreenBasket</h2><Stagger className="grid gap-4 md:grid-cols-5">{cards.map(([icon, h, p, tone]) => (
    <motion.div key={h} variants={item} whileHover={{ y: -8 }} className={`group relative overflow-hidden rounded-[2rem] p-8 shadow-sm ${tone}`}>
      <span aria-hidden className="absolute -right-4 -top-4 text-9xl opacity-15 transition duration-500 group-hover:rotate-12 group-hover:scale-110">{icon}</span>
      <span aria-hidden className="grid size-14 place-items-center rounded-2xl bg-white/80 text-2xl">{icon}</span>
      <h3 className="mt-10 text-2xl font-extrabold !text-inherit">{h}</h3><p className="mt-2 opacity-80">{p}</p>
    </motion.div>))}</Stagger></section>);
}
function useLoop(length, ms) {
  const [n, setN] = useState(0);
  useEffect(() => { const t = setInterval(() => setN((v) => (v + 1) % length), ms); return () => clearInterval(t); }, [length, ms]);
  return n;
}
export function Steps() {
  const steps = [['Fill your basket', 'Pick your groceries and add them to the cart.'], ['Tell us where', 'Enter your delivery address and place the order.'], ['Relax at home', 'The store confirms, packs and sends it out.']];
  const tick = useLoop(4, 1400), reached = Math.min(tick, 2);
  return (<section className="wrap pt-28"><h2 className="text-center">How ordering works</h2><div className="relative mt-12">
    <div className="absolute left-[16%] right-[16%] top-10 hidden h-1 rounded-full bg-leaf/10 md:block">
      <motion.div animate={{ width: reached * 50 + '%' }} transition={{ duration: tick ? 0.8 : 0 }} className="h-full rounded-full bg-linear-to-r from-leaf to-mango" /></div>
    <div className="relative grid gap-10 text-center md:grid-cols-3">{steps.map(([h, p], i) => {
      const on = i <= reached;
      return (<div key={h}><motion.span animate={{ scale: on ? [1, 1.25, 1] : 1 }} transition={{ duration: 0.5, delay: on && i ? 0.7 : 0 }}
          className={'mx-auto grid size-20 place-items-center rounded-full border-8 border-cream font-display text-2xl shadow-lg transition-colors delay-700 ' + (on ? 'bg-leaf text-cream' : 'bg-mint text-leaf')}>{i + 1}</motion.span>
        <h3 className="mt-5 text-2xl font-extrabold">{h}</h3><p className="mx-auto mt-2 max-w-64 opacity-70">{p}</p></div>);
    })}</div></div></section>);
}
export function AiCta() {
  const shown = useLoop(6, 1300);
  return (<section className="wrap pt-28"><div className="relative grid gap-10 overflow-hidden rounded-[2.5rem] bg-leaf p-8 text-cream md:grid-cols-2 md:p-14">
    <motion.div aria-hidden animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity }} className="absolute -right-20 -top-20 size-80 rounded-full bg-mango/30 blur-3xl" />
    <div className="relative self-center"><h2 className="!text-cream">Plan the week in one chat</h2><p className="mb-8 text-lg opacity-80">Say how many people you’re feeding and get a shopping list from what’s in stock.</p>
      <button className="btn" onClick={() => dispatchEvent(new Event('open-chat'))}>Chat with Tori</button></div>
    <div className="relative space-y-3">{['What can I cook tonight for four?', 'Lentils, rice and a tomato salad would work well.', 'Great. What should I buy?'].map((t, i) => (
      <motion.p key={t} initial={false} animate={shown > i ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.9 }} className={'w-fit max-w-[85%] rounded-3xl px-5 py-3 ' + (i % 2 ? 'ml-auto bg-mango text-ink' : 'bg-white/10 backdrop-blur')}>{t}</motion.p>))}<p className="text-sm opacity-60">Example conversation</p></div>
  </div></section>);
}
