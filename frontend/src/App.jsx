import { useState, useCallback, useEffect, useRef } from 'react';
import zxcvbn from 'zxcvbn';
import { ShieldCheck } from 'lucide-react';

import PasswordInput from './components/PasswordInput.jsx';
import StrengthMeter from './components/StrengthMeter.jsx';
import SecuritySuggestions from './components/SecuritySuggestions.jsx';
import SecurityTipsSidebar from './components/SecurityTipsSidebar.jsx';

const DEBOUNCE_MS = 350;

export default function App() {
  const [password, setPassword] = useState('');
  const [zxcvbnResult, setZxcvbnResult] = useState(null);
  const [apiResult, setApiResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const debounceTimer = useRef(null);

  const analyzePassword = useCallback(async (pwd) => {
    if (!pwd) {
      setZxcvbnResult(null);
      setApiResult(null);
      setApiError(null);
      return;
    }

    // Client-side: zxcvbn runs synchronously and is instant
    const result = zxcvbn(pwd);
    setZxcvbnResult(result);

    // Server-side: entropy + suggestions from backend
    setLoading(true);
    setApiError(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: pwd }),
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || 'Backend error');
      }
      const data = await response.json();
      setApiResult(data);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      analyzePassword(password);
    }, DEBOUNCE_MS);
    return () => clearTimeout(debounceTimer.current);
  }, [password, analyzePassword]);

  // Merge zxcvbn suggestions with backend suggestions
  const allSuggestions = [
    ...(zxcvbnResult?.feedback?.suggestions ?? []),
    ...(zxcvbnResult?.feedback?.warning ? [zxcvbnResult.feedback.warning] : []),
    ...(apiResult?.suggestions ?? []),
  ].filter(Boolean);

  const hasResult = !!zxcvbnResult;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-sky-400" />
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">
              Password Security Auditor
            </h1>
            <p className="text-xs text-slate-400">
              Mock environment — nothing is stored
            </p>
          </div>
        </div>
      </header>

      {/* Main layout */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left / Center column — analysis */}
          <div className="lg:col-span-2 space-y-6">

            {/* Input card */}
            <div className="card">
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Enter Password
              </h2>
              <PasswordInput value={password} onChange={setPassword} />
              {apiError && (
                <p className="mt-3 text-xs text-red-400">
                  ⚠ Backend unreachable: {apiError}. Showing client-side analysis only.
                </p>
              )}
            </div>

            {/* Strength card */}
            {hasResult && (
              <div className="card space-y-5">
                <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                  Strength Analysis
                </h2>
                <StrengthMeter
                  score={zxcvbnResult.score}
                  entropy={apiResult?.entropy ?? null}
                  charTypes={apiResult?.charTypes ?? null}
                  length={password.length}
                />
              </div>
            )}

            {/* Suggestions card */}
            {hasResult && (
              <div className="card space-y-4">
                <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                  Security Suggestions
                </h2>
                <SecuritySuggestions
                  suggestions={allSuggestions}
                  loading={loading}
                />
              </div>
            )}

            {/* Empty state */}
            {!hasResult && !password && (
              <div className="card text-center py-16">
                <ShieldCheck className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                <p className="text-slate-500 text-sm">
                  Type a password above to begin your security audit.
                </p>
              </div>
            )}
          </div>

          {/* Right column — tips sidebar */}
          <div className="lg:col-span-1">
            <SecurityTipsSidebar />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>© 2026 Password Security Auditor — MIT License</span>
          <span>Built with React · Vite · Tailwind CSS · zxcvbn · Express</span>
        </div>
      </footer>
    </div>
  );
}
