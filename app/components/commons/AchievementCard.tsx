import { LockIcon, TrophyIcon } from 'lucide-react-native';
import { View } from 'react-native';
import type { Achievement } from '../../types/structs';
import { clx } from '../../utils/utils';
import Card from './Card';
import LocaleText from './LocaleText';

type AchievementCardProps = {
  /** Achievement */
  achievement: Achievement;
  /** Card variant */
  variant?: 'unlocked' | 'locked';
};

/**
 * Achievement card component
 * @param props
 */
function AchievementCard(props: AchievementCardProps) {
  const { achievement, variant = 'unlocked' } = props;

  // Render
  return (
    <Card
      className={clx(
        'flex-row items-center gap-3 border border-transparent bg-secondary-500 p-4',
        variant === 'locked' && 'border-gray-400 bg-secondary-100 opacity-80',
      )}
    >
      {variant === 'unlocked' ? (
        <TrophyIcon size={30} color='white' />
      ) : (
        <LockIcon size={30} color='gray' />
      )}
      <View>
        <LocaleText
          text={achievement.label}
          className={clx('text-xl font-bold text-white', variant === 'locked' && 'text-gray-500')}
        />
        <LocaleText
          text='general:donations'
          values={{ count: achievement.value }}
          className={clx(
            'mt-[-5] font-semibold text-white',
            variant === 'locked' && 'text-gray-500',
          )}
        />
      </View>
    </Card>
  );
}

export default AchievementCard;
