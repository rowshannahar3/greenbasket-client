'use client';
import { useState } from 'react';
import { Reveal, Products } from '../../components/ui';
export default function Shop() {
  const [f, setF] = useState({ q: '', category: '', sort: '', page: 1 }), [meta, setMeta] = useState({ categories: [], pages: 1 });
  const set = (k) => (e) => setF({ ...f, page: 1, [k]: e.target.value });
  return (<Reveal className="wrap pt-10"><h2>Shop groceries</h2>
    <div className="mb-8 grid gap-3 md:grid-cols-3">
      <input className="field" placeholder="Search products" value={f.q} onChange={set('q')} />
      <select className="field" value={f.category} onChange={set('category')}><option value="">All categories</option>{meta.categories.map((c) => <option key={c}>{c}</option>)}</select>
      <select className="field" value={f.sort} onChange={set('sort')}><option value="">Newest</option><option value="low">Regular price: low to high</option><option value="high">Regular price: high to low</option></select>
    </div>
    <Products query={new URLSearchParams(f).toString()} onData={setMeta} />
    <div className="mt-8 flex gap-2">{Array.from({ length: meta.pages }, (_, n) => <button key={n} onClick={() => setF({ ...f, page: n + 1 })} className={`size-10 rounded-full ${f.page === n + 1 ? 'bg-leaf text-cream' : 'bg-mint'}`}>{n + 1}</button>)}</div>
  </Reveal>);
}
