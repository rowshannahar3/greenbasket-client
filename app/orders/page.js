'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api, toLogin, Reveal } from '../../components/ui';
export default function Orders() {
  const [orders, setOrders] = useState(null), [error, setError] = useState('');
  const load = () => api('/orders').then(setOrders).catch((e) => e.status === 401 ? toLogin() : setError(e.message));
  useEffect(() => { load(); }, []);
  const cancel = (id) => api('/orders/' + id, {}, 'PATCH').then(load).catch((e) => toast.error(e.message));
  return (<Reveal className="wrap pt-10"><h2>My orders</h2>
    {error ? <p role="alert">{error}</p> : !orders ? <p className="animate-pulse">Loading orders…</p> : !orders.length ? <p>No orders yet. <Link href="/shop" className="underline">Start shopping</Link></p> :
      orders.map((o) => <div key={o._id} className="mb-3 flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4">
        <p className="mr-auto"><b>Order #{o._id.slice(-6).toUpperCase()}</b> from {o.store?.name}<br />{new Date(o.createdAt).toLocaleDateString('en-GB')}, ৳{o.total}, {o.paymentStatus}</p>
        <span className="rounded-full bg-mint px-3 py-1">{o.status}</span>
        {o.status === 'Pending' && <button className="underline" onClick={() => cancel(o._id)}>Cancel order</button>}
      </div>)}
  </Reveal>);
}
