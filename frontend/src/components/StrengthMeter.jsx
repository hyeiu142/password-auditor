// Maps zxcvbn score (0–4) to display data
const LEVELS = [
  { label: 'Very Weak', color: 'bg-red-500',    text: 'text-red-400',    bars: 1 },
  { label: 'Weak',      color: 'bg-orange-500', text: 'text-orange-400', bars: 2 },
  { label: 'Fair',      color: 'bg-yellow-400', text: 'text-yellow-400', bars: 3 },
  { label: 'Strong',    color: 'bg-emerald-500', text: 'text-emerald-400', bars: 4 },
  { label: 'Very Strong', color: 'bg-sky-500',  text: 'text-sky-400',    bars: 5 },
];

export default function StrengthMeter({ score, entropy, charTypes, length }) {
  const level = LEVELS[score] ?? LEVELS[0];

  const charBadges = [
    { key: 'hasUppercase', label: 'A–Z', active: charTypes?.hasUppercase },
    { key: 'hasLowercase', label: 'a–z', active: charTypes?.hasLowercase },
    { key: 'hasNumbers',   label: '0–9', active: charTypes?.hasNumbers   },
    { key: 'hasSymbols',   label: '!@#', active: charTypes?.hasSymbols   },
  ];

  return (
    <div className="space-y-4">
      {/* Strength bar row */}
      <div className="flex items-center gap-3">
        <div className="flex gap-1.5 flex-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className={`
                h-2.5 flex-1 rounded-full transition-all duration-300
                ${n <= level.bars ? level.color : 'bg-slate-700'}
              `}
            />
          ))}
        </div>
        <span className={`text-sm font-semibold w-24 text-right ${level.text}`}>
          {level.label}
        </span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-800 rounded-xl p-4 text-center">
          <p className="text-xs text-slate-400 mb-1 uppercase tracking-wide">Entropy</p>
          <p className="text-2xl font-bold text-sky-400">
            {entropy !== null ? `${entropy}` : '—'}
            <span className="text-sm font-normal text-slate-400 ml-1">bits</span>
          </p>
        </div>
        <div className="bg-slate-800 rounded-xl p-4 text-center">
          <p className="text-xs text-slate-400 mb-1 uppercase tracking-wide">Length</p>
          <p className="text-2xl font-bold text-sky-400">
            {length ?? 0}
            <span className="text-sm font-normal text-slate-400 ml-1">chars</span>
          </p>
        </div>
      </div>

      {/* Character-type badges */}
      <div className="flex flex-wrap gap-2">
        {charBadges.map(({ key, label, active }) => (
          <span
            key={key}
            className={`badge ${
              active
                ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700'
                : 'bg-slate-800 text-slate-500 border border-slate-700'
            }`}
          >
            {active ? '✓' : '✗'} {label}
          </span>
        ))}
      </div>
    </div>
  );
}
