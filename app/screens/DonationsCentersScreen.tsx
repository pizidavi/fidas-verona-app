import { useCallback } from 'react';
import { View } from 'react-native';
import donationsCenters from '../../assets/data/donationsCenters.json';
import DonationsCenterCard from '../components/commons/DonationsCenterCard';
import LocaleText from '../components/commons/LocaleText';
import Header from '../components/navigation/Header';
import { useConfigStore } from '../store';
import type { DonationsCenter } from '../types/entities';
import BaseScreen from './BaseScreen';

function DonationsCentersScreen() {
  // Callbacks
  const handleSavePress = useCallback((id: DonationsCenter['id']) => {
    useConfigStore.getState().toggleFavoriteDonationsCenter(id);
  }, []);

  // Render
  return (
    <BaseScreen className='gap-5 p-5'>
      <Header />
      <View>
        <LocaleText
          className='text-3xl font-bold text-secondary-500 capitalize'
          text='messages:whereDonate'
        />
      </View>
      <View className='gap-5'>
        {donationsCenters.map(donationCenter => (
          <DonationsCenterCard
            key={donationCenter.id}
            donationsCenter={donationCenter}
            onBookmarkPress={handleSavePress}
          />
        ))}
      </View>
    </BaseScreen>
  );
}

export default DonationsCentersScreen;
