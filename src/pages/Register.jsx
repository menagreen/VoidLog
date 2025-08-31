import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ email: '', password: '', displayName: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Error');
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 pt-10">
      <h1 className="text-2xl font-bold mb-4">Crear cuenta</h1>
      {error && <div className="mb-3 text-red-400 text-sm">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800" placeholder="Nombre para mostrar" value={form.displayName} onChange={(e)=>setForm({...form, displayName:e.target.value})} />
        <input className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800" placeholder="Email" type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
        <input className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800" placeholder="Contraseña" type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} />
        <button className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500">Registrarme</button>
      </form>
      <p className="mt-4 text-sm text-zinc-400">¿Ya tienes cuenta? <Link to="/login" className="text-emerald-400">Inicia sesión</Link></p>
    </div>
  );
}
