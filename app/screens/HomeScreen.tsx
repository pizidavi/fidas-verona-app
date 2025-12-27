import { useNavigation } from '@react-navigation/native';
import { UserIcon } from 'lucide-react-native';
import { useCallback } from 'react';
import { View } from 'react-native';
import colors from '../../colors';
import BaseIcon from '../components/commons/BaseIcon';
import DonationsCentersCard from '../components/commons/DonationsCentersCard';
import LocaleText from '../components/commons/LocaleText';
import NextDonationCard from '../components/commons/NextDonationCard';
import TotalDonationsCard from '../components/commons/TotalDonationsCard';
import Header from '../components/navigation/Header';
import { useAuthStore } from '../store';
import type { HomeNavigationProp } from '../types/navigation';
import BaseScreen from './BaseScreen';

function HomeScreen() {
  // Hooks
  const navigation = useNavigation<HomeNavigationProp>();

  // Global states
  const user = useAuthStore(state => state.user!);

  // Callbacks
  const handleUserPress = useCallback(() => {
    navigation.navigate('User');
  }, []);

  // Render
  return (
    <BaseScreen className='gap-5'>
      <Header
        headerRight={
          <BaseIcon
            icon={UserIcon}
            size={25}
            color={colors.secondary[100]}
            className='rounded-full bg-secondary-500'
            onPress={handleUserPress}
          />
        }
      />
      <View>
        <LocaleText
          text='messages:hello'
          values={{ name: user.name }}
          className='text-3xl font-bold text-secondary-500 capitalize'
        />
      </View>
      <TotalDonationsCard donationsNumber={user.donations_count} gender={user.gender} />
      {user.donations.at(0) && <NextDonationCard donations={user.donations} gender={user.gender} />}
      <DonationsCentersCard onEditPress={() => navigation.navigate('DonationsCenters')} />
    </BaseScreen>
  );
}

export default HomeScreen;
