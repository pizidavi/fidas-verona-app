import { useCallback, useState } from 'react';

/**
 * Wrap an async function keeping track of its pending state and the error it threw
 * @param asyncFn Async function
 */
function useAsyncState<Args extends unknown[], Result>(
  asyncFn: (...args: Args) => Promise<Result>,
) {
  // State
  const [isPending, setIsPending] = useState<boolean>(false);
  const [error, setError] = useState<unknown>(undefined);

  // Callbacks
  const run = useCallback(
    async (...args: Args) => {
      setIsPending(true);
      setError(undefined);
      try {
        return await asyncFn(...args);
      } catch (e) {
        setError(e);
        throw e;
      } finally {
        setIsPending(false);
      }
    },
    [asyncFn],
  );

  return { run, isPending, error };
}

export default useAsyncState;
