'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api, addToCart, toLogin, Reveal } from '../../../components/ui';
export default function Details() {
  const { id } = useParams(), [p, setP] = useState(null), [error, setError] = useState('');
  useEffect(() => { api('/products/' + id).then(setP).catch((e) => e.status === 401 ? toLogin() : setError(e.message)); }, [id]);
  if (error) return <p role="alert" className="wrap pt-10">{error}. <a href="/shop" className="underline">Back to shop</a></p>;
  if (!p) return <div className="wrap pt-10"><div className="h-96 animate-pulse rounded-3xl bg-mint" /></div>;
  return (<Reveal className="wrap grid gap-10 pt-10 md:grid-cols-2">
    <div className="grid aspect-square place-items-center overflow-hidden rounded-[2rem] bg-mint">{p.image ? <img src={p.image} alt={p.name} className="size-full object-cover" /> : <span className="font-display text-8xl text-leaf">{p.name[0]}</span>}</div>
    <div className="space-y-4"><h2>{p.name}</h2><p>{p.description || 'No description yet.'}</p>
      <p>Category: {p.category}<br />Unit: {p.unit}<br />Store: {p.store?.name}<br />{p.stock ? `${p.stock} in stock` : 'Out of stock'}</p>
      <p className="text-2xl font-semibold">৳{p.discountPrice || p.price} {p.discountPrice > 0 && <s className="text-lg opacity-50">৳{p.price}</s>}</p>
      <button className="btn" disabled={!p.stock} onClick={() => addToCart(p._id)}>Add to cart</button></div>
  </Reveal>);
}
