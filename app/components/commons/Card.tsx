import { type ReactNode } from 'react';
import { View } from 'react-native';
import { clx } from '../../utils/utils';

type CardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Card component
 * @param props
 */
function Card(props: CardProps) {
  // Render
  return (
    <View
      className={clx(
        'gap-3 rounded-xl bg-white p-5 shadow-xs shadow-secondary-300/40',
        props.className,
      )}
    >
      {props.children}
    </View>
  );
}

export default Card;
