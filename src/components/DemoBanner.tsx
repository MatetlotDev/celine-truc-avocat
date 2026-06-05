import { AlertTriangle } from 'lucide-react';

export default function DemoBanner() {
  return (
    <div
      role="alert"
      className="fixed inset-x-0 top-0 z-[60] flex items-center justify-center gap-2 bg-amber-100 px-4 py-2.5 text-center shadow-sm"
    >
      <AlertTriangle size={15} className="shrink-0 text-amber-700" aria-hidden="true" />
      <p className="text-xs font-medium leading-snug text-amber-900 sm:text-sm">
        Démonstration réalisée à titre d'exemple - non publiée et non affiliée au cabinet.
      </p>
    </div>
  );
}
