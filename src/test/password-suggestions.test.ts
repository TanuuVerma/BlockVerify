import { describe, expect, it } from 'vitest';
import { generatePassword, needsPasswordSuggestions } from '@/lib/blockverify/passwords';

describe('New-account password suggestions', () => {
  it('offers suggestions for a weak new-user password', () => {
    expect(needsPasswordSuggestions('password123', true)).toBe(true);
  });
  it('does not offer suggestions while signing in', () => {
    expect(needsPasswordSuggestions('password123', false)).toBe(false);
  });
  it('does not offer suggestions before the user starts typing', () => {
    expect(needsPasswordSuggestions('', true)).toBe(false);
  });
  it('generates strong choices with all four character categories', () => {
    for (let i = 0; i < 20; i++) {
      const password = generatePassword();
      expect(password).toHaveLength(20);
      expect(password).toMatch(/[A-Z]/);
      expect(password).toMatch(/[a-z]/);
      expect(password).toMatch(/[0-9]/);
      expect(password).toMatch(/[!@#$%&*+?\-]/);
      expect(needsPasswordSuggestions(password, true)).toBe(false);
    }
  });
});