export const TypingIndicator = () => (
  <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-2 text-xs text-white">
    <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-300" />
    <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-300 [animation-delay:0.15s]" />
    <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-300 [animation-delay:0.3s]" />
    Partner typing...
  </div>
);
