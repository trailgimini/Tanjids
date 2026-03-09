import { useEffect, useRef, useState } from 'react';
import { Ban, Flag, LogOut, SkipForward, Smile } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';

const emojis = ['😀', '😂', '🔥', '❤️', '🤝'];

export const ChatPanel = ({ messages, onSend, onTyping, typing, onNext, onEnd, onReport, partner, status }) => {
  const [text, setText] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const soundRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    if (messages.length > 0) {
      soundRef.current?.play().catch(() => {});
    }
  }, [messages]);

  return (
    <div className="glass z-10 mx-auto flex h-[90vh] w-full max-w-5xl flex-col rounded-3xl p-4">
      <audio ref={soundRef} src="https://cdn.pixabay.com/audio/2022/03/15/audio_c8c8a73467.mp3" />
      <div className="mb-4 flex items-center justify-between rounded-xl bg-black/20 p-3 text-white">
        <div>
          <p className="font-semibold">{partner || 'Searching for partner...'}</p>
          <p className="text-xs text-cyan-200">{status}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={onReport} className="rounded-lg p-2 hover:bg-white/10"><Flag size={16} /></button>
          <button onClick={onReport} className="rounded-lg p-2 hover:bg-white/10"><Ban size={16} /></button>
          <button onClick={onNext} className="rounded-lg p-2 hover:bg-white/10"><SkipForward size={16} /></button>
          <button onClick={onEnd} className="rounded-lg p-2 hover:bg-white/10"><LogOut size={16} /></button>
        </div>
      </div>
      <div ref={scrollRef} className="chat-scroll flex-1 overflow-y-auto pr-1">
        {messages.map((msg) => <MessageBubble key={msg.id} message={msg} own={msg.own} />)}
        {typing && <TypingIndicator />}
      </div>
      <div className="relative mt-4 flex gap-2">
        <button onClick={() => setShowEmoji((s) => !s)} className="glass rounded-xl px-3 text-white"><Smile size={18} /></button>
        <input
          className="flex-1 rounded-xl bg-black/20 px-4 py-3 text-white outline-none"
          placeholder="Type your message..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            onTyping();
          }}
          onKeyDown={(e) => e.key === 'Enter' && text.trim() && (onSend(text), setText(''))}
        />
        <button onClick={() => text.trim() && (onSend(text), setText(''))} className="rounded-xl bg-gradient-to-r from-primary to-accent px-4 text-white">Send</button>
        {showEmoji && (
          <div className="glass absolute bottom-14 left-0 flex gap-2 rounded-xl p-2">
            {emojis.map((emoji) => <button key={emoji} onClick={() => setText((t) => t + emoji)}>{emoji}</button>)}
          </div>
        )}
      </div>
    </div>
  );
};
