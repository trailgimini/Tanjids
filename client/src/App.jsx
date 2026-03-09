import { useEffect, useState } from 'react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { AuthModal } from './components/AuthModal';
import { ChatPanel } from './components/ChatPanel';
import { LandingCard } from './components/LandingCard';
import { ThemeToggle } from './components/ThemeToggle';
import { AppProvider, useApp } from './context/AppContext';
import { useSocket } from './hooks/useSocket';

const AppBody = () => {
  const { theme, user, setUser } = useApp();
  const [showAuth, setShowAuth] = useState(false);
  const [inChat, setInChat] = useState(false);
  const [status, setStatus] = useState('Ready to connect');
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [partner, setPartner] = useState('');
  const socketRef = useSocket(user.username);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    socket.on('matched', ({ partnerName }) => {
      setPartner(partnerName);
      setStatus('Connected');
      setMessages([]);
    });

    socket.on('waiting', () => setStatus('Searching for partner...'));
    socket.on('partner-typing', () => {
      setTyping(true);
      setTimeout(() => setTyping(false), 1200);
    });

    socket.on('message', (message) => {
      setMessages((prev) => [...prev, { ...message, own: false }]);
    });

    socket.on('partner-left', () => {
      setStatus('Partner left. Finding someone new...');
      setPartner('');
    });

    return () => {
      socket.off('matched');
      socket.off('waiting');
      socket.off('partner-typing');
      socket.off('message');
      socket.off('partner-left');
    };
  }, [socketRef]);

  const startChat = () => {
    setInChat(true);
    setStatus('Searching for partner...');
    socketRef.current?.emit('find-partner');
  };

  const send = (text) => {
    const message = { id: crypto.randomUUID(), text, time: Date.now(), own: true };
    setMessages((prev) => [...prev, message]);
    socketRef.current?.emit('message', { ...message, own: undefined });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-8 light:bg-slate-100">
      <AnimatedBackground />
      <div className="absolute right-4 top-4 z-20"><ThemeToggle /></div>
      {!inChat ? (
        <div className="grid min-h-[90vh] place-items-center">
          <LandingCard onStart={startChat} onAuth={() => setShowAuth(true)} />
        </div>
      ) : (
        <div className="grid min-h-[90vh] place-items-center">
          <ChatPanel
            messages={messages}
            onSend={send}
            onTyping={() => socketRef.current?.emit('typing')}
            typing={typing}
            onNext={() => socketRef.current?.emit('find-partner')}
            onEnd={() => setInChat(false)}
            onReport={() => socketRef.current?.emit('report-user')}
            status={status}
            partner={partner}
          />
        </div>
      )}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onAuth={setUser} />}
    </main>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppBody />
    </AppProvider>
  );
}
