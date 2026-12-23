'use client';
export default function Error({ reset }) { return <div className="wrap py-24 text-center"><h2>Something went wrong</h2><button className="btn" onClick={reset}>Try again</button></div>; }
