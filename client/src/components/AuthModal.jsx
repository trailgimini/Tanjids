import { useState } from 'react';
import { api } from '../utils/api';

export const AuthModal = ({ onClose, onAuth }) => {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ username: '', email: '', password: '' });

  const submit = async (e) => {
    e.preventDefault();
    const endpoint = mode === 'login' ? '/auth/login' : '/auth/signup';
    const { data } = await api.post(endpoint, form);
    onAuth(data.user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <form onSubmit={submit} className="glass w-full max-w-md rounded-2xl p-6 text-white light:text-slate-900">
        <h2 className="text-2xl font-semibold">{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
        <div className="mt-4 space-y-3">
          <input placeholder="Username" className="w-full rounded-lg bg-black/20 p-3" onChange={(e) => setForm({ ...form, username: e.target.value })} required />
          {mode === 'signup' && <input placeholder="Email" className="w-full rounded-lg bg-black/20 p-3" onChange={(e) => setForm({ ...form, email: e.target.value })} required />}
          <input placeholder="Password" type="password" className="w-full rounded-lg bg-black/20 p-3" onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </div>
        <button className="mt-5 w-full rounded-lg bg-gradient-to-r from-primary to-accent p-3 font-medium">Continue</button>
        <button type="button" className="mt-2 w-full text-sm text-cyan-200" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
          {mode === 'login' ? 'Need an account? Sign up' : 'Already have account? Login'}
        </button>
        <button type="button" className="mt-2 w-full text-xs text-slate-300" onClick={onClose}>Close</button>
      </form>
    </div>
  );
};
