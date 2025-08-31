import { useEffect, useMemo, useState } from 'react';
import api from '../api';
import ProgressBar from '../components/ProgressBar';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [obtained, setObtained] = useState([]);

  useEffect(() => {
    (async () => {
      const [a, b] = await Promise.all([
        api.get('/api/items'),
        api.get('/api/progress'),
      ]);
      setItems(a.data.items);
      setObtained(b.data.obtained);
    })();
  }, []);

  const byCat = useMemo(() => {
    const map = {};
    for (const it of items) {
      map[it.category] ||= [];
      map[it.category].push(it);
    }
    return map;
  }, [items]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-4">
      <h1 className="text-xl font-bold mb-2">Tu progreso</h1>
      <div className="space-y-4">
        {Object.entries(byCat).map(([cat, list]) => {
          const have = list.filter((x) => obtained.includes(x.key)).length;
          return (
            <div key={cat} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold">{cat}</h2>
                <Link to={`/c/${encodeURIComponent(cat)}`} className="text-xs text-emerald-400">Ver</Link>
              </div>
              <div className="mt-3"><ProgressBar value={have} total={list.length} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
