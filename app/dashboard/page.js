'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { api, toLogin } from '../../components/ui';
import Shell, { NAV } from '../../components/dash/shell';
import View from '../../components/dash/views';
function Dashboard() {
  const wanted = useSearchParams().get('tab'), [data, setData] = useState(null), [error, setError] = useState('');
  async function reload() {
    const user = await api('/auth/me');
    const [stats, orders, managers, products, store] = await Promise.all([api('/stats'), api('/orders'), user.role === 'admin' ? api('/managers') : [], user.role === 'manager' ? api('/my-products') : [], user.role === 'manager' ? api('/my-store') : null]);
    setData({ user, stats, orders, managers, products, store });
  }
  useEffect(() => { reload().catch((e) => e.status === 401 ? toLogin() : setError(e.message)); }, []);
  const nav = data && NAV[data.user.role], current = nav && (nav.find(([id]) => id === wanted) || nav[0]);
  useEffect(() => { if (current) document.title = `${current[2]} | GreenBasket`; }, [current]);
  if (error) return <p role="alert" className="wrap pt-10">{error}</p>;
  if (!data) return <div className="wrap pt-10"><div className="h-80 animate-pulse rounded-3xl bg-mint" /></div>;
  const save = (path, body, method = 'PATCH') => api(path, body, method).then(reload).then(() => toast.success('Saved')).catch((e) => toast.error(e.message));
  return <Shell user={data.user} tab={current[0]} title={current[2]}><View tab={current[0]} {...data} save={save} reload={reload} /></Shell>;
}
export default function Page() { return <Suspense><Dashboard /></Suspense>; }
