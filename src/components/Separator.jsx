// Séparateur signature ○───●───○ (décoratif, masqué aux lecteurs d'écran)
export default function Separator({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-2 text-deep-blue/40 ${className}`}
    >
      <span className="text-xs">○</span>
      <span className="h-px w-10 bg-current" />
      <span className="text-xs text-cobalt">●</span>
      <span className="h-px w-10 bg-current" />
      <span className="text-xs">○</span>
    </div>
  );
}
