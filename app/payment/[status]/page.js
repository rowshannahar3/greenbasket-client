'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'motion/react';
const text = { success: ['✅', 'Payment successful'], fail: ['❌', 'Payment failed'], cancel: ['↩️', 'Payment cancelled'] };
export default function Result() {
  const { status } = useParams(), [icon, title] = text[status] || text.fail;
  useEffect(() => { if (status === 'success') { localStorage.removeItem('cart'); dispatchEvent(new Event('cart')); } }, [status]);
  return (<motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="wrap py-24 text-center">
    <p className="text-7xl">{icon}</p><h2 className="mt-4">{title}</h2>
    <Link href={status === 'success' ? '/dashboard?tab=orders' : '/cart'} className="btn">{status === 'success' ? 'View my orders' : 'Back to cart'}</Link>
  </motion.div>);
}
