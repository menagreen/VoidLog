import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Error');
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 pt-10">
      <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>
      {error && <div className="mb-3 text-red-400 text-sm">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800" placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800" placeholder="Contraseña" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500">Entrar</button>
      </form>
      <p className="mt-4 text-sm text-zinc-400">¿No tienes cuenta? <Link to="/register" className="text-emerald-400">Regístrate</Link></p>
    </div>
  );
}
