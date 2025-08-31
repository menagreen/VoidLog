import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function onLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <nav className="w-full sticky top-0 z-10 bg-zinc-900/80 backdrop-blur border-b border-zinc-800">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg">HK Tracker</Link>
        <div className="flex gap-3 items-center text-sm">
          {user ? (
            <>
              <span className="text-zinc-400 hidden sm:block">{user.displayName}</span>
              <button onClick={onLogout} className="px-3 py-1 rounded-2xl bg-zinc-800 hover:bg-zinc-700">Salir</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 rounded-2xl bg-zinc-800 hover:bg-zinc-700">Entrar</Link>
              <Link to="/register" className="px-3 py-1 rounded-2xl bg-emerald-600 hover:bg-emerald-500">Crear cuenta</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
