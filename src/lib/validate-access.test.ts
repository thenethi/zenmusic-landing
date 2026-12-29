import { expect, test } from 'vitest';
import { validateAccess, type AccessValues } from './validate-access';

const good: AccessValues = { role: 'buyer', name: 'Sam', email: 'sam@studio.com', company: 'Studio' };

test('complete values pass', () => expect(validateAccess(good)).toEqual({}));

test('an empty form reports every field', () => {
  const errors = validateAccess({ role: null, name: ' ', email: '', company: '' });
  expect(Object.keys(errors)).toEqual(['role', 'name', 'email', 'company']);
});

test.each(['sam', 'sam@', 'sam@studio', 'sam @studio.com', '@studio.com'])('%s is not an email', (email) =>
  expect(validateAccess({ ...good, email }).email).toContain('name@company.com'),
);

test('spaces around an email are forgiven', () => expect(validateAccess({ ...good, email: ' sam@studio.com ' })).toEqual({}));
