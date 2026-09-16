import { Loader2 } from "lucide-react";

export default function Loader({ label = "Loading...", className = "" }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 py-20 ${className}`}
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  );
}
