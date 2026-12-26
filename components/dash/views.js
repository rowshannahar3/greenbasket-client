'use client';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import { api } from '../ui';
import ImageUpload from '../upload';
import { Avatar } from './shell';
const STATUSES = ['Pending', 'Confirmed', 'Processing', 'Ready for Delivery', 'Out for Delivery', 'Delivered', 'Cancelled'];
const card = 'rounded-2xl border border-leaf/10 bg-white p-5 shadow-sm';
const no = (o) => '#' + o._id.slice(-6).toUpperCase();
const sum = (l) => l.reduce((n, o) => n + o.total, 0);
const Badge = ({ s }) => <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${['Delivered', 'Paid'].includes(s) ? 'bg-mint text-leaf' : s === 'Cancelled' ? 'bg-red-100 text-red-800' : 'bg-mango/25'}`}>{s}</span>;
function Table({ head, rows, empty = 'Nothing here yet.' }) {
  if (!rows.length) return <div className={card}>{empty}</div>;
  return <div className={`${card} overflow-x-auto`}><table className="w-full text-left text-sm"><thead><tr>{head.map((h) => <th key={h} className="px-3 pb-3 text-xs uppercase tracking-wide opacity-50">{h}</th>)}</tr></thead><tbody>{rows.map(([key, ...cells]) => <tr key={key} className="border-t border-leaf/10">{cells.map((c, i) => <td key={i} className="px-3 py-3">{c}</td>)}</tr>)}</tbody></table></div>;
}
function Overview({ user, stats, orders, products }) {
  const n = (s) => orders.filter((o) => o.status === s).length, low = products.filter((p) => p.stock > 0 && p.stock <= 5).length, out = products.filter((p) => !p.stock).length;
  const paid = sum(orders.filter((o) => o.paymentStatus === 'Paid'));
  const cards = user.role === 'admin' ? [['Customers', stats.customers], ['Store managers', stats.managers], ['Stores', stats.stores], ['Products', stats.products], ['Total orders', orders.length], ['Pending', n('Pending')], ['Delivered', n('Delivered')], ['Revenue', '৳' + paid]]
    : user.role === 'manager' ? [['Products', products.length], ['Available', products.length - out], ['Low stock', low], ['Out of stock', out], ['Total orders', orders.length], ['Pending', n('Pending')], ['Completed', n('Delivered')], ['Sales', '৳' + paid]]
    : [['Total orders', orders.length], ['Pending', n('Pending')], ['Completed', n('Delivered')], ['Cancelled', n('Cancelled')]];
  const max = Math.max(1, ...STATUSES.map(n));
  return (<div className="space-y-6"><div className="grid grid-cols-2 gap-4 xl:grid-cols-4">{cards.map(([t, v], i) => <motion.div key={t} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }} className={card}><p className="text-sm opacity-60">{t}</p><p className="mt-1 font-display text-3xl font-extrabold text-leaf">{v}</p><div className="mt-3 h-1 w-10 rounded-full bg-mango" /></motion.div>)}</div>
    <div className="grid gap-6 xl:grid-cols-2"><div className={card}><h3 className="mb-4 text-lg">Orders by status</h3>{STATUSES.map((s) => <div key={s} className="mb-2 flex items-center gap-3 text-xs"><span className="w-28">{s}</span><div className="h-2.5 flex-1 rounded-full bg-cream"><motion.div initial={{ width: 0 }} animate={{ width: `${n(s) / max * 100}%` }} className="h-full rounded-full bg-leaf" /></div><b className="w-6 text-right">{n(s)}</b></div>)}</div>
      <div className={card}><h3 className="mb-4 text-lg">Recent orders</h3>{!orders.length && <p className="opacity-60">No orders yet.</p>}{orders.slice(0, 5).map((o) => <div key={o._id} className="flex items-center justify-between border-t border-leaf/10 py-3 text-sm"><span><b>{no(o)}</b> {o.store?.name}, ৳{o.total}</span><Badge s={o.status} /></div>)}</div></div></div>);
}
function Orders({ user, orders, save }) {
  const manager = user.role === 'manager';
  return <Table head={['Order', manager ? 'Customer' : 'Store', 'Date', 'Total', 'Payment', 'Status']} rows={orders.map((o) => [o._id, <b key="n">{no(o)}</b>, manager ? <span key="c">{o.customer?.name}<br /><small>{o.address?.phone}, {o.address?.line}</small></span> : o.store?.name, new Date(o.createdAt).toLocaleDateString('en-GB'), '৳' + o.total, <Badge key="p" s={o.paymentStatus} />,
    manager && !['Delivered', 'Cancelled'].includes(o.status) ? <select key="s" aria-label="Order status" className="rounded-lg border border-leaf/20 p-2" value={o.status} onChange={(e) => save('/orders/' + o._id, { status: e.target.value })}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      : <span key="s" className="flex gap-2"><Badge s={o.status} />{user.role === 'user' && o.status === 'Pending' && <button className="text-xs font-semibold text-red-700" onClick={() => save('/orders/' + o._id, {})}>Cancel</button>}</span>])} />;
}
const CATEGORIES = ['Vegetables', 'Fruits', 'Staples', 'Dairy & eggs', 'Fish & meat', 'Beverages', 'Snacks', 'Household'];
function ProductForm({ product, done, store }) {
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    for (const k of ['price', 'discountPrice', 'stock']) body[k] = Number(body[k] || 0);
    if (!body.image) delete body.image;
    if (body.discountPrice >= body.price) return toast.error('Discount price must be lower than the price');
    setBusy(true);
    try { await api(product ? '/products/' + product._id : '/products', body, product ? 'PATCH' : 'POST'); toast.success(product ? 'Product updated' : 'Product added'); await done(); }
    catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  return (<form onSubmit={submit} className={`${card} grid max-w-3xl gap-4 md:grid-cols-2`}>
    {[['name', 'Product name'], ['unit', 'Unit, e.g. 1 kg'], ['price', 'Price (৳)', 1], ['discountPrice', 'Discount price', 0], ['stock', 'Stock', 0]].map(([k, l, min]) => <label key={k} className="text-sm font-semibold">{l}<input name={k} defaultValue={product?.[k]} required={k !== 'discountPrice'} type={min === undefined ? 'text' : 'number'} min={min} className="field mt-1 font-normal" /></label>)}
    <label className="text-sm font-semibold">Category<select name="category" required defaultValue={product?.category || ''} className="field mt-1 font-normal"><option value="" disabled>Select a category</option>{[...new Set([...CATEGORIES, product?.category].filter(Boolean))].map((c) => <option key={c}>{c}</option>)}</select></label>
    {store && <label className="text-sm font-semibold">Store name<input readOnly value={store} className="field mt-1 bg-cream font-normal" /></label>}
    <label className="text-sm font-semibold md:col-span-2">Description<textarea name="description" defaultValue={product?.description} className="field mt-1 font-normal" /></label>
    <ImageUpload type="product" name="image" label="Upload product image" onBusy={setBusy} /><button className="btn" disabled={busy}>{busy ? 'Please wait…' : product ? 'Save changes' : 'Add product'}</button>
  </form>);
}
function Store({ products, reload, save }) {
  const [edit, setEdit] = useState(null);
  if (edit) return <><button className="mb-4 font-semibold text-leaf" onClick={() => setEdit(null)}>← Back to products</button><ProductForm product={edit} done={async () => { await reload(); setEdit(null); }} /></>;
  return <Table empty="No products yet. Use Add product to create one." head={['Product', 'Category', 'Price', 'Stock', 'Actions']} rows={products.map((p) => [p._id, <span key="n" className="flex items-center gap-3">{p.image && <img src={p.image} alt="" className="size-10 rounded-lg object-cover" />}<b>{p.name}</b></span>, p.category, '৳' + (p.discountPrice || p.price), p.stock,
    <span key="a" className="flex gap-3 font-semibold"><button className="text-leaf" onClick={() => setEdit(p)}>Edit</button><button className="text-red-700" onClick={(e) => { const b = e.currentTarget; if (b.dataset.sure) save('/products/' + p._id, {}, 'DELETE'); else { b.dataset.sure = 1; b.textContent = 'Confirm delete'; } }}>Delete</button></span>])} />;
}
function Transactions({ orders }) {
  const [f, setF] = useState('');
  return (<><select aria-label="Payment status" className="field mb-4 !w-auto" value={f} onChange={(e) => setF(e.target.value)}><option value="">All payments</option><option>Paid</option><option>Unpaid</option></select>
    <Table head={['Transaction ID', 'Order', 'Customer', 'Amount', 'Payment']} rows={orders.filter((o) => !f || o.paymentStatus === f).map((o) => [o._id, o.transactionId || 'Cash on delivery', no(o), o.customer?.name, '৳' + o.total, <Badge key="p" s={o.paymentStatus} />])} /></>);
}
function Managers({ managers, save }) {
  return <Table head={['Manager', 'Email', 'Account', 'Action']} rows={managers.map((m) => [m._id, <b key="n">{m.name}</b>, m.email, m.active ? 'Active' : 'Deactivated', <button key="b" className="rounded-full border border-leaf px-4 py-1 font-semibold text-leaf" onClick={() => save('/managers/' + m._id, { active: !m.active })}>{m.active ? 'Deactivate' : 'Activate'}</button>])} />;
}
function Profile({ user, save }) {
  return (<form className={`${card} max-w-lg space-y-4`} onSubmit={(e) => { e.preventDefault(); save('/auth/me', Object.fromEntries(new FormData(e.target))); }}>
    <div className="flex items-center gap-4"><Avatar user={user} size="size-20" /><p>{user.email}<br /><span className="capitalize opacity-60">{user.role}</span></p></div>
    <label className="block text-sm font-semibold">Name<input name="name" required defaultValue={user.name} className="field mt-1 font-normal" /></label><ImageUpload type="profile" name="photo" label="Change photo" /><button className="btn">Save profile</button>
  </form>);
}
export default function View({ tab, ...p }) {
  if (tab === 'add') return <><ProductForm key={p.products.length} done={p.reload} store={p.store?.name} /><p className="mt-3 text-sm opacity-60">Products are added to your assigned store.</p></>;
  const C = { overview: Overview, orders: Orders, store: Store, transactions: Transactions, managers: Managers, profile: Profile }[tab];
  return <>{p.user.role === 'user' && tab === 'overview' && <Link href="/cart" className="btn mb-5">Go to my cart</Link>}<C {...p} /></>;
}
