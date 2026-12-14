import { useEffect, useState } from 'react';
import { Check, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { generatePassword, needsPasswordSuggestions } from '@/lib/blockverify/passwords';

export function PasswordField({ password, onChange, signup, email }: { password: string; onChange: (value: string) => void; signup: boolean; email: string }) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selected, setSelected] = useState(false);
  const weak = needsPasswordSuggestions(password, signup, email);
  function refresh() { setSuggestions(Array.from({ length: 3 }, () => generatePassword())); }
  useEffect(() => {
    if (weak) setSuggestions(Array.from({ length: 3 }, () => generatePassword()));
    else setSuggestions([]);
  }, [weak]);
  useEffect(() => { if (!signup) setSelected(false); }, [signup]);

  return <div className="grid gap-2">
    <label>Password<Input type="password" autoComplete={signup ? 'new-password' : 'current-password'} minLength={8} required value={password} onChange={e => { onChange(e.target.value); setSelected(false); }} placeholder="At least 8 characters" /></label>
    {weak && <section className="grid gap-2" aria-label="Password suggestions">
      <p className="text-xs text-muted-foreground" role="status">This password is easy to guess. Choose a stronger option:</p>
      {suggestions.map((suggestion, index) => <Button key={suggestion} type="button" variant="outline" className="w-full justify-between" aria-label={`Use suggested password ${index + 1}`} onClick={() => { onChange(suggestion); setSelected(true); setSuggestions([]); }}><span className="font-mono text-xs">{suggestion}</span><Check /></Button>)}
      <Button type="button" variant="ghost" size="sm" onClick={refresh}><RefreshCw />Generate new options</Button>
    </section>}
    {signup && selected && !weak && <p className="text-xs text-primary" role="status">Suggested password selected. Save it in your password manager.</p>}
  </div>;
}