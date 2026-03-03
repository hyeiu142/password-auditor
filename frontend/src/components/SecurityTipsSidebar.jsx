import { Shield, Lock, RefreshCw, Layers, AlertOctagon, Smartphone } from 'lucide-react';

const TIPS = [
  {
    icon: Layers,
    title: 'Use a Passphrase',
    body: 'Four or more random words (e.g., "correct-horse-battery-staple") are easy to remember and very hard to crack.',
    color: 'text-sky-400',
  },
  {
    icon: Lock,
    title: 'Never Reuse Passwords',
    body: 'Each account should have a unique password. A breach on one site won\'t compromise your others.',
    color: 'text-violet-400',
  },
  {
    icon: RefreshCw,
    title: 'Use a Password Manager',
    body: 'Tools like Bitwarden, 1Password, or KeePass generate and store strong passwords so you only need to remember one master password.',
    color: 'text-emerald-400',
  },
  {
    icon: Smartphone,
    title: 'Enable 2FA / MFA',
    body: 'Always enable two-factor authentication. Even if your password leaks, an attacker still can\'t access your account.',
    color: 'text-amber-400',
  },
  {
    icon: AlertOctagon,
    title: 'Watch for Phishing',
    body: 'Never enter a password after clicking a link in an email. Manually type the domain into your browser.',
    color: 'text-red-400',
  },
  {
    icon: Shield,
    title: 'Check for Breaches',
    body: 'Visit haveibeenpwned.com to see if your email or passwords have appeared in known data breaches.',
    color: 'text-pink-400',
  },
];

export default function SecurityTipsSidebar() {
  return (
    <aside className="card flex flex-col gap-5">
      <div className="flex items-center gap-2.5 border-b border-slate-800 pb-4">
        <Shield className="w-5 h-5 text-sky-400" />
        <h2 className="text-base font-semibold text-slate-100">Security Best Practices</h2>
      </div>
      <ul className="space-y-5">
        {TIPS.map(({ icon: Icon, title, body, color }) => (
          <li key={title} className="flex items-start gap-3">
            <div className={`mt-0.5 flex-shrink-0 ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-200 mb-0.5">{title}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{body}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-xs text-slate-600 border-t border-slate-800 pt-4">
        This tool operates in a mock environment. No passwords are stored or transmitted externally.
      </p>
    </aside>
  );
}
