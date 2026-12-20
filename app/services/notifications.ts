import * as BackgroundTask from 'expo-background-task';
import { AndroidImportance, setNotificationChannelAsync } from 'expo-notifications';
import { isTaskRegisteredAsync } from 'expo-task-manager';
import { t } from 'i18next';
import { checkNotifications, requestNotifications } from 'react-native-permissions';
import { BACKGROUND_TASK_INTERVALS } from '../config/constants';
import { BACKGROUND_TASK, NOTIFICATION_CHANNEL } from '../types/enums';
import { appLog } from '../utils/logger';

const registerBackgroundTask = async () => {
  const isTaskRegistered = await isTaskRegisteredAsync(BACKGROUND_TASK.REFRESH_USER);
  if (isTaskRegistered)
    await BackgroundTask.unregisterTaskAsync(BACKGROUND_TASK.REFRESH_USER)
      .then(() => {
        appLog.debug(`Task ${BACKGROUND_TASK.REFRESH_USER} unregistered`);
      })
      .catch(error => {
        appLog.warn(`Task ${BACKGROUND_TASK.REFRESH_USER} unregistration failed:`, error);
      });

  BackgroundTask.registerTaskAsync(BACKGROUND_TASK.REFRESH_USER, {
    minimumInterval: BACKGROUND_TASK_INTERVALS[BACKGROUND_TASK.REFRESH_USER],
  })
    .then(() => {
      appLog.debug(
        `Task ${BACKGROUND_TASK.REFRESH_USER} registered with interval ${BACKGROUND_TASK_INTERVALS[BACKGROUND_TASK.REFRESH_USER]} minutes`,
      );
    })
    .catch(error => {
      appLog.error(`Task ${BACKGROUND_TASK.REFRESH_USER} registration failed:`, error);
    });
};

export const registerNotifications = async () => {
  const checkResponse = await checkNotifications();
  if (checkResponse.status !== 'granted') {
    const requestResponse = await requestNotifications(['alert', 'badge', 'sound']);
    if (requestResponse.status !== 'granted') return;
  }

  await setNotificationChannelAsync(NOTIFICATION_CHANNEL.ADDED_DONATION, {
    name: t('notifications:addedDonation'),
    importance: AndroidImportance.DEFAULT,
  });

  registerBackgroundTask();
};
