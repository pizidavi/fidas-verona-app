import { useMemo } from 'react';
import { View } from 'react-native';
import { DONATIONS_ACHIEVEMENTS } from '../../config/constants';
import type { User } from '../../types/entities';
import Card from './Card';
import LocaleText from './LocaleText';
import ProgressBar from './ProgressBar';

type TotalDonationsCardProps = {
  donationsNumber: number;
  gender: User['gender'];
};

/**
 * TotalDonationsCard component
 * @param props
 */
function TotalDonationsCard({ donationsNumber, gender }: TotalDonationsCardProps) {
  // Memos
  const { lastAchievement, nextAchievement } = useMemo(() => {
    const achievements = Object.values(DONATIONS_ACHIEVEMENTS).map(item => item.interval[gender]);
    const nextIndex = achievements.findIndex(achievement => achievement > donationsNumber);

    return {
      lastAchievement: nextIndex > 0 ? achievements[nextIndex - 1] : 0,
      nextAchievement: achievements[nextIndex] ?? (Math.floor(donationsNumber / 10) + 1) * 10,
    };
  }, [donationsNumber, gender]);

  const nextAchievementProgress = useMemo<number>(
    () => (donationsNumber - lastAchievement) / (nextAchievement - lastAchievement),
    [donationsNumber, lastAchievement, nextAchievement],
  );

  // Render
  return (
    <Card className='items-center'>
      <View className='items-center'>
        {donationsNumber > 0 && (
          <LocaleText text='messages:congratulations' className='text-lg font-bold' />
        )}
        <LocaleText text='messages:youPerformed' />
        <LocaleText
          text={donationsNumber}
          className='text-5xl font-bold text-primary-500'
          avoidTranslation
        />
        <LocaleText text='messages:totalDonations' className='text-dark-300 lowercase' />
      </View>
      <View className='w-2/3 items-center gap-1'>
        <LocaleText text='messages:nextAchievement' className='font-bold' />
        <ProgressBar progress={nextAchievementProgress} />
        <LocaleText
          text='general:donations'
          values={{ count: nextAchievement }}
          className='text-dark-300 lowercase'
        />
      </View>
    </Card>
  );
}

export default TotalDonationsCard;
