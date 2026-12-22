'use client';
import Link from 'next/link';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { api, Reveal } from '../../components/ui';
function Form() {
  const params = useSearchParams(), isNew = !!params.get('new'), next = params.get('next'), [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true);
    try {
      await api(isNew ? '/auth/register' : '/auth/login', Object.fromEntries(new FormData(e.target)));
      location.href = isNew ? '/auth' : /^\/(?![\/\\])/.test(next || '') ? next : '/shop';
    } catch (err) { toast.error(err.message); setBusy(false); }
  }
  return (<Reveal className="wrap max-w-md pt-12"><h2>{isNew ? 'Create your account' : 'Log in'}</h2>
    <form onSubmit={submit} className="space-y-3">
      {isNew && <><input name="name" required placeholder="Name" className="field" /><input name="photo" type="url" placeholder="Photo URL" className="field" /></>}
      <input name="email" type="email" required placeholder="Email" className="field" />
      <input name="password" type="password" required placeholder="Password" className="field" {...(isNew && { pattern: '(?=.*[a-z])(?=.*[A-Z]).{6,}', title: '6+ characters with upper and lower case' })} />
      {isNew && <select name="role" className="field"><option value="user">Normal user</option><option value="manager">Store manager</option></select>}
      <button className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : isNew ? 'Register' : 'Log in'}</button>
    </form>
    <Link href={isNew ? '/auth' : '/auth?new=1'} className="mt-4 inline-block underline">{isNew ? 'I already have an account' : 'Create an account'}</Link>
  </Reveal>);
}
export default function Auth() { return <Suspense><Form /></Suspense>; }
