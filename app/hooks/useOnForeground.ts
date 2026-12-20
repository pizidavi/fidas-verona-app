import type { DependencyList } from 'react';
import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';

/**
 * Execute the `callback` when the app returns to the foreground from the background.
 *
 * The hook not triggers a re-render
 * @param effect Effect callback
 * @param deps Dependencies
 */
function useOnForegroundEffect(effect: () => void, deps?: DependencyList) {
  // Reference
  const appState = useRef(AppState.currentState);

  // Effects
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (appState.current?.match(/inactive|background/) && nextAppState === 'active') effect();
      appState.current = nextAppState;
    });

    return () => subscription.remove();
  }, [effect, ...(deps ?? [])]);
}

export default useOnForegroundEffect;
