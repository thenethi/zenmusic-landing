import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { requestAccess } from './request-access';
import { searchTracks } from './search-tracks';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

const values = { role: 'buyer', name: 'Sam', email: 'sam@studio.com', company: 'Studio' } as const;

test('search resolves with matches', async () => {
  const result = searchTracks('calm piano');
  await vi.runAllTimersAsync();
  expect((await result)[0]?.track.title).toBe('Slow Tide');
});

test('searching "error" fails', async () => {
  const result = expect(searchTracks(' Error ')).rejects.toThrow('Simulated failure');
  await vi.runAllTimersAsync();
  await result;
});

test('a cancelled search never resolves', async () => {
  const abort = new AbortController();
  const result = expect(searchTracks('calm piano', abort.signal)).rejects.toThrow('Cancelled');
  abort.abort();
  await vi.runAllTimersAsync();
  await result;
});

test('early access resolves, and fails for error@', async () => {
  const good = expect(requestAccess(values)).resolves.toBeUndefined();
  const bad = expect(requestAccess({ ...values, email: 'error@studio.com' })).rejects.toThrow();
  await vi.runAllTimersAsync();
  await Promise.all([good, bad]);
});
