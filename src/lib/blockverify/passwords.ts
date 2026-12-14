import zxcvbn from 'zxcvbn';

export function needsPasswordSuggestions(password: string, signup: boolean, email = '') {
  return signup && password.length > 0 && (password.length < 8 || zxcvbn(password.slice(0, 128), [email, email.split('@')[0] ?? '']).score < 3);
}

function randomIndex(limit: number) {
  const cutoff = Math.floor(256 / limit) * limit;
  const byte = new Uint8Array(1);
  do { crypto.getRandomValues(byte); } while ((byte[0] ?? 256) >= cutoff);
  return (byte[0] ?? 0) % limit;
}

export function generatePassword() {
  const groups = ['ABCDEFGHJKLMNPQRSTUVWXYZ', 'abcdefghijkmnopqrstuvwxyz', '23456789', '!@#$%&*+-?'];
  const alphabet = groups.join('');
  const characters = groups.map(group => group.charAt(randomIndex(group.length)));
  while (characters.length < 20) characters.push(alphabet.charAt(randomIndex(alphabet.length)));
  for (let i = characters.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    const current = characters[i];
    const other = characters[j];
    if (current === undefined || other === undefined) continue;
    characters[i] = other;
    characters[j] = current;
  }
  return characters.join('');
}