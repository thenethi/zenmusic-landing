/** Stands in for the network: waits, fails on demand and can be cancelled, like a real request. */
export function simulateRequest<T>(result: () => T, { delay, fail, signal }: { delay: number; fail: boolean; signal?: AbortSignal }) {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => (fail ? reject(new Error('Simulated failure')) : resolve(result())), delay);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Cancelled', 'AbortError'));
    });
  });
}
