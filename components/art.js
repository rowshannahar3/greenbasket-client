const map = [[/tomato/i, '🍅', 'from-rose-100 to-orange-100'], [/rice/i, '🍚', 'from-amber-50 to-stone-200'], [/egg/i, '🥚', 'from-orange-50 to-amber-200'], [/banana/i, '🍌', 'from-yellow-50 to-yellow-200'], [/milk/i, '🥛', 'from-sky-50 to-indigo-100'], [/lentil/i, '🫘', 'from-orange-100 to-red-100']];
export default function Art({ p, size = 'text-8xl' }) {
  if (p.image) return <img src={p.image} alt={p.name} className="size-full object-cover transition duration-500 group-hover:scale-105" />;
  const [, icon, tone] = map.find(([r]) => r.test(p.name)) || [0, '🛒', 'from-mint to-cream'];
  return <div role="img" aria-label={p.name} className={`grid size-full place-items-center bg-linear-to-br ${tone}`}><span className={`${size} drop-shadow-xl transition duration-500 group-hover:scale-110 group-hover:-rotate-6`}>{icon}</span></div>;
}
