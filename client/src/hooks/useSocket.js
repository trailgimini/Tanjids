import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

export const useSocket = (username) => {
  const socketRef = useRef(null);

  useEffect(() => {
    const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
      transports: ['websocket']
    });
    socket.emit('register', { username });
    socketRef.current = socket;

    return () => {
      socket.disconnect();
    };
  }, [username]);

  return socketRef;
};
