import { Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useApp();
  return (
    <button onClick={toggleTheme} className="glass rounded-full p-3 text-white light:text-slate-700">
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};
