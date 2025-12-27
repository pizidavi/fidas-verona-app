import notifee from '@notifee/react-native';
import { BackgroundTaskResult } from 'expo-background-task';
import { t } from 'i18next';
import { postLogin } from '../api/AuthManager';
import { useAuthStore } from '../store';
import { LocalStorage, getUnsafeLocalAuth } from '../store/local';
import { NOTIFICATION_CHANNEL, STORAGE_KEY } from '../types/enums';
import { appLog } from '../utils/logger';

export const userBackgroundTask = async () => {
  try {
    const auth = await getUnsafeLocalAuth();
    if (!auth) throw new Error('Auth not found');
    const user = useAuthStore.getState().user;
    if (!user) throw new Error('User not found');

    const response = await postLogin(auth);

    if (user.donations_count !== response.donations_count) {
      await notifee.displayNotification({
        title: t('messages:newDonation'),
        body: t('messages:addedDonationToAccount'),
        android: {
          channelId: NOTIFICATION_CHANNEL.ADDED_DONATION,
          pressAction: {
            id: 'default',
          },
        },
      });
    }

    LocalStorage.setItem(STORAGE_KEY.LAST_BACKGROUND_TASK_REFRESH_USER, new Date().toISOString());

    return BackgroundTaskResult.Success;
  } catch (error) {
    appLog.error('Background task error', error);
    return BackgroundTaskResult.Failed;
  }
};
