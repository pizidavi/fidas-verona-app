import * as Updates from 'expo-updates';
import { LogOutIcon } from 'lucide-react-native';
import { useCallback, useEffect, useRef } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { checkNotifications, openSettings, requestNotifications } from 'react-native-permissions';
import colors from '../../colors';
import BaseIcon from '../components/commons/BaseIcon';
import BaseSwitch, { type BaseSwitchRef } from '../components/commons/BaseSwitch';
import Card from '../components/commons/Card';
import LocaleText from '../components/commons/LocaleText';
import GithubIcon from '../components/icons/Github';
import Header from '../components/navigation/Header';
import { APP_ENV, APP_VERSION, REPOSITORY_URL } from '../config/constants';
import useOnForegroundEffect from '../hooks/useOnForeground';
import { registerNotifications } from '../services/notifications';
import { useAuthStore } from '../store';
import { LocalStorage } from '../store/local';
import { STORAGE_KEY } from '../types/enums';
import { showAlert } from '../utils/alert';
import { formateDate } from '../utils/formatters';
import BaseScreen from './BaseScreen';

function SettingsScreen() {
  const lastRefreshUserUpdate = LocalStorage.getItem(STORAGE_KEY.LAST_BACKGROUND_TASK_REFRESH_USER);

  // References
  const notificationStatusSwitchRef = useRef<BaseSwitchRef>(null);

  // Callbacks
  const handleLogoutPress = useCallback(() => {
    showAlert('general:warning', 'messages:logoutMessage', [
      { text: 'general:cancel', style: 'cancel' },
      {
        text: 'general:logout',
        style: 'destructive',
        onPress: () => useAuthStore.getState().logout(),
      },
    ]);
  }, []);

  const handleNotificationsPress = useCallback((value: boolean) => {
    if (!value) {
      return openSettings('notifications');
    }

    requestNotifications(['alert', 'badge', 'sound']).then(({ status }) => {
      if (status === 'blocked') return openSettings('notifications');
    });
  }, []);

  const handleBatteryPress = useCallback(() => openSettings('application'), []);

  // Effects
  useEffect(() => {
    checkNotifications().then(({ status }) => {
      notificationStatusSwitchRef.current?.setValue(status === 'granted');
    });
  }, []);

  useOnForegroundEffect(
    useCallback(() => {
      checkNotifications().then(({ status }) => {
        const authorized = status === 'granted';

        const prev = notificationStatusSwitchRef.current?.getValue();
        notificationStatusSwitchRef.current?.setValue(authorized);

        if (!prev && authorized) registerNotifications();
      });
    }, []),
    [],
  );

  // Render
  return (
    <BaseScreen className='gap-5 p-5'>
      <Header
        headerRight={
          <BaseIcon
            icon={LogOutIcon}
            size={20}
            color={colors.secondary[500]}
            onPress={handleLogoutPress}
          />
        }
      />
      <View className='items-center gap-2'>
        <LocaleText
          className='text-3xl font-bold text-secondary-500 capitalize'
          text='settings:title'
        />
      </View>
      <Card className='gap-1'>
        <Pressable
          onPress={() => openSettings('notifications')}
          className='flex-row items-center justify-between'
        >
          <LocaleText text='settings:notifications' className='font-bold' />
          <BaseSwitch ref={notificationStatusSwitchRef} onValueChange={handleNotificationsPress} />
        </Pressable>
        {APP_ENV !== 'production' && lastRefreshUserUpdate && (
          <View className='flex-row flex-wrap items-center justify-between gap-2'>
            <LocaleText text='settings:lastUpdate' className='text-sm text-dark-300' />
            <LocaleText
              text={new Date(lastRefreshUserUpdate).toLocaleString()}
              className='text-sm text-dark-300'
              avoidTranslation
            />
          </View>
        )}
      </Card>
      <Card>
        <Pressable onPress={handleBatteryPress} className='gap-1'>
          <LocaleText text='settings:batteryOptimization' className='font-bold' />
          <LocaleText
            text='settings:batteryOptimizationDescription'
            className='text-sm text-dark-300'
          />
        </Pressable>
      </Card>
      <Card>
        <View className='flex-row items-center gap-2'>
          <GithubIcon size={20} />
          <LocaleText text='settings:sourceCode' className='font-bold' />
        </View>
        <LocaleText
          text={`https://github.com/${REPOSITORY_URL}`}
          onPress={() => Linking.openURL(`https://github.com/${REPOSITORY_URL}`)}
          avoidTranslation
        />
      </Card>
      <Card>
        <View className='flex-row items-center justify-between'>
          <LocaleText text='settings:version' />
          <LocaleText
            text={
              `v${APP_VERSION}` +
              (!Updates.isEmbeddedLaunch && Updates.createdAt
                ? ' - ' + formateDate(Updates.createdAt)
                : '')
            }
            avoidTranslation
          />
        </View>
      </Card>
    </BaseScreen>
  );
}

export default SettingsScreen;
