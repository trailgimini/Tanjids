import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  const [user, setUser] = useState({
    username: `Guest-${Math.floor(Math.random() * 1000)}`,
    avatar: `https://api.dicebear.com/7.x/thumbs/svg?seed=${Date.now()}`,
    guest: true
  });

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
      user,
      setUser
    }),
    [theme, user]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
