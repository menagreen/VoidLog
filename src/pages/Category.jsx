import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

export default function Category() {
  const { name } = useParams();
  const dec = decodeURIComponent(name);
  const [items, setItems] = useState([]);
  const [obtained, setObtained] = useState([]);

  useEffect(() => {
    (async () => {
      const [a, b] = await Promise.all([
        api.get('/api/items'),
        api.get('/api/progress'),
      ]);
      setItems(a.data.items.filter((x) => x.category === dec));
      setObtained(b.data.obtained);
    })();
  }, [dec]);

  async function toggle(key, value) {
    const { data } = await api.post('/api/progress/toggle', { key, obtained: value });
    setObtained(data.obtained);
  }

  const sorted = useMemo(() => items.slice().sort((a,b)=>a.name.localeCompare(b.name)), [items]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-4">
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-xl font-bold">{dec}</h1>
        <Link to="/" className="text-sm text-emerald-400">← Volver</Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {sorted.map((it) => {
          const has = obtained.includes(it.key);
          return (
            <div key={it.key} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold leading-tight">{it.name}</h3>
                  <p className="text-xs text-zinc-400">{it.area}</p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs">
                  <input type="checkbox" checked={has} onChange={(e)=>toggle(it.key, e.target.checked)} /> Obtenido
                </label>
              </div>
              {it.description && <p className="mt-2 text-sm text-zinc-300">{it.description}</p>}
              <Link to={`/i/${it.key}`} className="text-xs text-emerald-400 mt-2 inline-block">Guía →</Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
