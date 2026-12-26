'use client';
import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { api, Reveal } from '../../components/ui';
function Reset() {
  const token = useSearchParams().get('token'), [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true);
    const body = Object.fromEntries(new FormData(e.target));
    try {
      const r = await api(token ? '/auth/reset' : '/auth/forgot', token ? { ...body, token } : body);
      toast.success(r.message || 'Password updated');
      if (token) location.href = '/auth';
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  }
  return (<Reveal className="wrap max-w-md py-16"><h2>{token ? 'Set a new password' : 'Forgot password?'}</h2>
    <form onSubmit={submit} className="space-y-4">
      {token ? <input name="password" type="password" required placeholder="New password" className="field" /> : <input name="email" type="email" required placeholder="Your email" className="field" />}
      <button className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : token ? 'Update password' : 'Send reset link'}</button>
    </form>
    <Link href="/auth" className="mt-5 inline-block font-semibold text-leaf">← Back to log in</Link>
  </Reveal>);
}
export default function Page() { return <Suspense><Reset /></Suspense>; }
