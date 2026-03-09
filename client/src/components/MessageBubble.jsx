import { motion } from 'framer-motion';

export const MessageBubble = ({ message, own }) => (
  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`mb-2 flex ${own ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-[75%] rounded-2xl px-4 py-2 ${own ? 'bg-primary text-white' : 'glass text-white light:text-slate-800'}`}>
      <p>{message.text}</p>
      <span className="mt-1 block text-right text-xs opacity-70">{new Date(message.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
    </div>
  </motion.div>
);
