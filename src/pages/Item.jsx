import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api';

export default function Item() {
  const { key } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await api.get(`/api/items/${key}`);
      setItem(data.item);
    })();
  }, [key]);

  if (!item) return <div className="max-w-3xl mx-auto px-4 py-6">Cargando…</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-4">
      <Link to={`/c/${encodeURIComponent(item.category)}`} className="text-sm text-emerald-400">← {item.category}</Link>
      <h1 className="text-2xl font-bold mt-2">{item.name}</h1>
      <p className="text-sm text-zinc-400">{item.area}</p>
      {item.description && <p className="mt-3 text-zinc-200">{item.description}</p>}

      {item.guide?.requirements?.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold">Requisitos</h3>
          <ul className="list-disc list-inside text-sm text-zinc-300">
            {item.guide.requirements.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </div>
      )}

      {item.guide?.steps?.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold">Pasos</h3>
          <ol className="list-decimal list-inside text-sm text-zinc-300 space-y-1">
            {item.guide.steps.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        </div>
      )}

      {item.guide?.tips?.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold">Tips</h3>
          <ul className="list-disc list-inside text-sm text-zinc-300">
            {item.guide.tips.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>
      )}

      {item.guide?.external?.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold">Referencias</h3>
          <ul className="list-disc list-inside text-sm text-emerald-400">
            {item.guide.external.map((u, i) => (
              <li key={i}><a className="underline" href={u} target="_blank" rel="noreferrer">{u}</a></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
