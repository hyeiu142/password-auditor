import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function SecuritySuggestions({ suggestions, loading }) {
  if (loading) {
    return (
      <div className="space-y-2 animate-pulse">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-10 bg-slate-800 rounded-lg" />
        ))}
      </div>
    );
  }

  if (!suggestions) return null;

  if (suggestions.length === 0) {
    return (
      <div className="flex items-center gap-3 bg-emerald-900/30 border border-emerald-700 rounded-xl p-4">
        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
        <p className="text-emerald-300 text-sm font-medium">
          No issues found. This looks like a strong password!
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {suggestions.map((suggestion, i) => (
        <li
          key={i}
          className="
            flex items-start gap-3
            bg-amber-950/40 border border-amber-800/60 rounded-xl p-3.5
          "
        >
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <span className="text-sm text-amber-200">{suggestion}</span>
        </li>
      ))}
    </ul>
  );
}
