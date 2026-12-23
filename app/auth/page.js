'use client';
import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import { api } from '../../components/ui';
import ImageUpload from '../../components/upload';
const rise = (i) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 + i * 0.07 } });
function Field({ i, label, ...props }) {
  return <motion.label {...rise(i)} className="block text-sm font-semibold">{label}<input className="field mt-1 font-normal outline-none transition focus:border-leaf focus:ring-4 focus:ring-leaf/10" {...props} /></motion.label>;
}
function Form() {
  const params = useSearchParams(), isNew = !!params.get('new'), next = params.get('next');
  const [busy, setBusy] = useState(false), [show, setShow] = useState(false), [pw, setPw] = useState(''), [role, setRole] = useState('user');
  async function submit(e) {
    e.preventDefault(); setBusy(true);
    try {
      await api(isNew ? '/auth/register' : '/auth/login', Object.fromEntries(new FormData(e.target)));
      location.href = isNew ? '/auth' : /^\/(?![\/\\])/.test(next || '') ? next : '/shop';
    } catch (err) { toast.error(err.message); setBusy(false); }
  }
  return (<div className="wrap py-10"><motion.div key={String(isNew)} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="grid overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-leaf/15 md:grid-cols-2">
    <aside className="relative hidden flex-col justify-between overflow-hidden bg-leaf p-12 text-cream md:flex">
      <motion.div aria-hidden animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 8, repeat: Infinity }} className="absolute -bottom-24 -left-24 size-96 rounded-full bg-mango/25 blur-3xl" />
      <p className="relative font-display text-5xl font-extrabold leading-tight">{isNew ? 'Good food starts with a full basket.' : 'Welcome back to your bazaar.'}</p>
      <div className="relative flex justify-around py-12 text-7xl">{['🍅', '🥛', '🍌'].map((v, i) => <motion.span aria-hidden key={v} animate={{ y: [0, -18, 0] }} transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}>{v}</motion.span>)}</div>
      <p className="relative opacity-75">Fresh groceries from local stores, delivered to your door.</p>
    </aside>
    <div className="p-8 md:p-12"><h2 className="!mb-6">{isNew ? 'Create your account' : 'Log in'}</h2>
      <form onSubmit={submit} className="space-y-4">
        {isNew && <><Field i={0} label="Name" name="name" required /><ImageUpload type="profile" name="photo" label="Upload profile photo (optional)" onBusy={setBusy} /></>}
        <Field i={2} label="Email" name="email" type="email" required />
        <div><Field i={3} label="Password" name="password" type={show ? 'text' : 'password'} required value={pw} onChange={(e) => setPw(e.target.value)} {...(isNew && { pattern: '(?=.*[a-z])(?=.*[A-Z]).{6,}', title: '6+ characters with upper and lower case' })} />
          <button type="button" className="mt-2 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-leaf transition hover:bg-leaf hover:text-cream" onClick={() => setShow(!show)}>{show ? 'Hide password' : 'Show password'}</button></div>
        {isNew && <><div className="flex flex-wrap gap-2 text-xs">{[['6+ characters', pw.length >= 6], ['Uppercase', /[A-Z]/.test(pw)], ['Lowercase', /[a-z]/.test(pw)]].map(([t, ok]) => <motion.span key={t} animate={{ scale: ok ? 1.05 : 1 }} className={`rounded-full px-3 py-1 ${ok ? 'bg-leaf text-cream' : 'bg-cream'}`}>{ok ? '✓ ' : ''}{t}</motion.span>)}</div>
          <input type="hidden" name="role" value={role} />
          <div className="grid grid-cols-2 gap-3">{[['user', '🛍️ Shopper'], ['manager', '🏪 Store manager']].map(([v, t]) => <motion.button type="button" key={v} aria-pressed={role === v} whileTap={{ scale: 0.96 }} onClick={() => setRole(v)} className={`rounded-2xl border-2 p-4 font-semibold ${role === v ? 'border-leaf bg-mint' : 'border-leaf/15'}`}>{t}</motion.button>)}</div></>}
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : isNew ? 'Register' : 'Log in'}</motion.button>
      </form>
      <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-widest text-ink/40 before:h-px before:flex-1 before:bg-leaf/15 after:h-px after:flex-1 after:bg-leaf/15">{isNew ? 'Already a member' : 'New here'}</div>
      <Link href={isNew ? '/auth' : '/auth?new=1'} className="group flex items-center justify-center gap-2 rounded-full border-2 border-leaf px-6 py-3 font-semibold text-leaf transition hover:bg-leaf hover:text-cream">{isNew ? 'Log in instead' : 'Create an account'}<span aria-hidden className="transition group-hover:translate-x-1">→</span></Link>
    </div>
  </motion.div></div>);
}
export default function Auth() { return <Suspense><Form /></Suspense>; }
