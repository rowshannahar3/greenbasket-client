import Link from 'next/link';
export default function NotFound() { return <div className="wrap py-24 text-center"><h2>This aisle is empty</h2><p className="mb-6">We couldn’t find that page.</p><Link href="/" className="btn">Back to home</Link></div>; }
