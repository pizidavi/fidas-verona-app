// React
import { type ReactNode, useMemo } from 'react';
import { ScrollView, View, type ViewProps, type ScrollViewProps } from 'react-native';

// Hooks
import useBottomTabBarHeight from '../hooks/useBottomTabBarHeight';

// Utils
import { clx } from '../utils/utils';

// Others
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type BaseScreenProps = {
  children: ReactNode;
} & (
  | ({
      as: 'view';
    } & ViewProps)
  | ({
      as?: 'scroll';
    } & ScrollViewProps)
);

/**
 * Base screen
 * @param props
 */
function BaseScreen(props: BaseScreenProps) {
  const { children, as = 'scroll', className, ...rest } = props;

  // Hooks
  const inset = useSafeAreaInsets();
  let tabBarHeight = 0;
  try {
    tabBarHeight = useBottomTabBarHeight();
  } catch {
    tabBarHeight = 0;
  }

  // Memos
  const mainStyle = useMemo(
    () => ({
      paddingTop: inset.top,
      paddingBottom: tabBarHeight > 0 ? 0 : inset.bottom,
      paddingLeft: inset.left,
      paddingRight: inset.right,
    }),
    [inset, tabBarHeight],
  );

  // Render
  return (
    <View className='flex-1 bg-secondary-100' style={mainStyle}>
      {as === 'view' ? (
        <View className={clx('flex-1 p-5', className)} {...rest}>
          {children}
        </View>
      ) : (
        <ScrollView
          bounces={false}
          automaticallyAdjustKeyboardInsets={true}
          contentContainerClassName={clx('grow p-5', className)}
          {...rest}
        >
          {children}
        </ScrollView>
      )}
    </View>
  );
}

export default BaseScreen;
