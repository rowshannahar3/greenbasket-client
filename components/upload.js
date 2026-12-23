'use client';
import { useState } from 'react';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import { api } from './ui';
export default function ImageUpload({ type, name, label, onDone, onBusy }) {
  const [url, setUrl] = useState(''), [busy, setBusy] = useState(false);
  async function pick(e) {
    const file = e.target.files[0]; if (!file) return;
    if (file.size > 2e6) return toast.error('Choose an image under 2 MB');
    setBusy(true); onBusy?.(true);
    try {
      const { url: endpoint, fields } = await api('/upload/' + type, {});
      const body = new FormData();
      Object.entries({ ...fields, file }).forEach(([k, v]) => body.append(k, v));
      const data = await (await fetch(endpoint, { method: 'POST', body })).json();
      if (!data.secure_url) throw new Error(data.error?.message || 'Upload failed');
      setUrl(data.secure_url); await onDone?.(data.secure_url); toast.success('Image uploaded');
    } catch (err) { toast.error(err.message); }
    setBusy(false); onBusy?.(false);
  }
  return (<motion.label whileHover={{ scale: 1.01 }} className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-leaf/25 p-3 text-sm font-semibold text-leaf transition hover:border-leaf hover:bg-mint/40">
    <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-mint text-2xl">{url ? <img src={url} alt="" className="size-full object-cover" /> : '📷'}</span>
    {busy ? 'Uploading…' : url ? 'Change image' : label}
    <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={pick} disabled={busy} />
    {name && <input type="hidden" name={name} value={url} />}
  </motion.label>);
}
