import { useCallback } from 'react';
import { View } from 'react-native';
import DonationsCenterCard from '../components/commons/DonationsCenterCard';
import LocaleText from '../components/commons/LocaleText';
import Header from '../components/navigation/Header';
import { useConfigStore, useDataStore } from '../store';
import type { DonationsCenter } from '../types/entities';
import BaseScreen from './BaseScreen';

function DonationsCentersScreen() {
  // Global state
  const company = useDataStore(state => state.company);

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
        {company?.donationsCenters.map(donationCenter => (
          <DonationsCenterCard
            key={donationCenter.id}
            donationsCenter={donationCenter}
            onBookmarkPress={handleSavePress}
          />
        )) ?? <LocaleText text='errors:networkRequestError' />}
      </View>
    </BaseScreen>
  );
}

export default DonationsCentersScreen;
