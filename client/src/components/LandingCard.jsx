import { motion } from 'framer-motion';

export const LandingCard = ({ onStart, onAuth }) => (
  <motion.div
    className="glass relative z-10 w-full max-w-xl rounded-3xl p-8 text-center shadow-glow"
    initial={{ y: 28, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
  >
    <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">FluxChat</p>
    <h1 className="mt-4 text-4xl font-bold text-white light:text-slate-900">Meet Someone New, Instantly</h1>
    <p className="mt-3 text-slate-200 light:text-slate-700">Random, secure and immersive chats with a premium UI experience.</p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <button
        onClick={onStart}
        className="flex-1 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-4 text-lg font-semibold text-white transition hover:scale-[1.02]"
      >
        Start Chat
      </button>
      <button onClick={onAuth} className="flex-1 rounded-xl border border-white/30 px-6 py-4 text-white light:text-slate-800">
        Login / Sign Up
      </button>
    </div>
    <p className="mt-5 text-xs text-slate-300 light:text-slate-600">Continue as guest instantly — no login required.</p>
  </motion.div>
);
