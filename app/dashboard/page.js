'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import { api, toLogin, Reveal } from '../../components/ui';
import ImageUpload from '../../components/upload';
const STATUSES = ['Pending', 'Confirmed', 'Processing', 'Ready for Delivery', 'Out for Delivery', 'Delivered', 'Cancelled'];
export default function Dashboard() {
  const [d, setD] = useState(null), [error, setError] = useState('');
  async function load() {
    const user = await api('/auth/me');
    const [stats, orders, managers] = await Promise.all([api('/stats'), api('/orders'), user.role === 'admin' ? api('/managers') : []]);
    setD({ user, stats, orders, managers });
  }
  const fail = (e) => e.status === 401 ? toLogin() : setError(e.message);
  useEffect(() => { load().catch(fail); }, []);
  const save = (path, body) => api(path, body, 'PATCH').then(load).then(() => toast.success('Saved')).catch((e) => toast.error(e.message));
  if (error) return <p role="alert" className="wrap pt-10">{error}</p>;
  if (!d) return <div className="wrap pt-10"><div className="h-80 animate-pulse rounded-3xl bg-mint" /></div>;
  const { user, stats, orders, managers } = d;
  const count = (s) => stats.byStatus.find((x) => x._id === s)?.count || 0;
  const amount = stats.byStatus.filter((x) => (user.role === 'user' ? x._id !== 'Cancelled' : x._id === 'Delivered')).reduce((n, x) => n + x.amount, 0);
  const max = Math.max(1, ...STATUSES.map(count));
  const cards = [['Total orders', orders.length], ['Pending', count('Pending')], ['Delivered', count('Delivered')], [user.role === 'user' ? 'Order value' : 'Delivered sales', '৳' + amount], ...(user.role === 'admin' ? [['Customers', stats.customers], ['Managers', stats.managers], ['Stores', stats.stores], ['Products', stats.products]] : [])];
  return (<Reveal className="wrap pt-10"><h2>Hello, {user.name}</h2>
    {user.role === 'manager' && <Link href="/manager" className="btn mb-6">Manage products</Link>}
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{cards.map(([t, v], i) => <motion.div key={t} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className={`rounded-3xl p-5 shadow-sm ${i ? 'bg-white' : 'bg-leaf text-cream'}`}><p className="text-sm opacity-70">{t}</p><p className="font-display text-3xl font-extrabold">{v}</p></motion.div>)}</div>
    <div className="mt-8 rounded-3xl bg-white p-6"><h3 className="mb-4 text-xl">Orders by status</h3>{STATUSES.map((s) => <div key={s} className="mb-2 flex items-center gap-3 text-sm"><span className="w-32 shrink-0">{s}</span><div className="h-4 flex-1 rounded-full bg-cream"><motion.div initial={{ width: 0 }} animate={{ width: `${count(s) / max * 100}%` }} transition={{ duration: 0.9 }} className="h-full rounded-full bg-linear-to-r from-leaf to-mango" /></div><b className="w-8 text-right">{count(s)}</b></div>)}</div>
    <h3 className="mb-4 mt-10 text-2xl">{user.role === 'user' ? 'Recent orders' : 'Orders'}</h3>
    {!orders.length && <p>No orders yet.</p>}
    {(user.role === 'user' ? orders.slice(0, 5) : orders).map((o) => <div key={o._id} className="mb-3 flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4">
      <p className="mr-auto"><b>#{o._id.slice(-6).toUpperCase()}</b> {o.customer?.name}, {o.store?.name}<br />{o.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}<br />৳{o.total}, {o.paymentStatus}{user.role !== 'user' && `. ${o.address?.line}, ${o.address?.phone}`}</p>
      {user.role === 'manager' && !['Delivered', 'Cancelled'].includes(o.status) ? <select aria-label="Order status" className="field !w-auto" value={o.status} onChange={(e) => save('/orders/' + o._id, { status: e.target.value })}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select> : <span className="rounded-full bg-mint px-3 py-1">{o.status}</span>}
    </div>)}
    {user.role === 'admin' && <><h3 className="mb-4 mt-10 text-2xl">Store managers</h3>{managers.map((m) => <div key={m._id} className="mb-3 flex items-center gap-4 rounded-2xl bg-white p-4"><p className="mr-auto"><b>{m.name}</b><br />{m.email}</p><button className="rounded-full border-2 border-leaf px-4 py-2 font-semibold text-leaf" onClick={() => save('/managers/' + m._id, { active: !m.active })}>{m.active ? 'Deactivate' : 'Activate'}</button></div>)}</>}
    <form className="mt-10 max-w-md space-y-3 rounded-3xl bg-white p-6" onSubmit={(e) => { e.preventDefault(); save('/auth/me', Object.fromEntries(new FormData(e.target))); }}>
      <h3 className="text-xl">My profile</h3>{user.photo && <img src={user.photo} alt="" className="size-20 rounded-full object-cover" />}<p>{user.email} ({user.role})</p>
      <input name="name" defaultValue={user.name} required className="field" aria-label="Name" /><ImageUpload type="profile" name="photo" label="Change photo" /><button className="btn">Save profile</button>
    </form>
  </Reveal>);
}
