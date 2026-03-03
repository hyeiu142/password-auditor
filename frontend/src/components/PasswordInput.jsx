import { useState } from 'react';
import { Eye, EyeOff, KeyRound } from 'lucide-react';

export default function PasswordInput({ value, onChange }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <KeyRound className="w-5 h-5 text-slate-400" />
      </div>
      <input
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter a password to audit…"
        className="
          w-full bg-slate-800 border border-slate-700 rounded-xl
          pl-11 pr-14 py-4 text-lg text-slate-100 placeholder-slate-500
          focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent
          transition-all duration-200
        "
        autoComplete="new-password"
        spellCheck={false}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="
          absolute inset-y-0 right-0 pr-4 flex items-center
          text-slate-400 hover:text-slate-200 transition-colors
        "
        aria-label={visible ? 'Hide password' : 'Show password'}
      >
        {visible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
      </button>
    </div>
  );
}
