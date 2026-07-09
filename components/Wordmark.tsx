/**
 * Typographic recreation of the Feels wordmark (fat-face serif + period).
 * Replace with the real logo asset post-launch — see IMAGE-UPGRADE-LIST.md.
 */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display leading-none tracking-tight ${className}`}>
      Feels<span aria-hidden="true">.</span>
    </span>
  );
}
