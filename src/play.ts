// Moving pictures play on their own, unless the visitor has asked for less motion.
export const play = (root: ParentNode) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll<HTMLVideoElement>('video[data-loop]').forEach((v) => { v.muted = true; v.play().catch(() => {}); });
};
play(document);
