// Navigation
import { useBottomTabBarHeight as useTabBarHeight } from '@react-navigation/bottom-tabs';

/**
 * Hook to get bottom tab bar height, returns 0 if not in a bottom tab navigator
 */
function useBottomTabBarHeight() {
  let tabBarHeight = 0;
  try {
    tabBarHeight = useTabBarHeight();
  } catch {
    tabBarHeight = 0;
  }
  return tabBarHeight;
}

export default useBottomTabBarHeight;
