import type { ConfigContext, ExpoConfig } from 'expo/config';
import { version } from './package.json';

const env = process.env.EXPO_PUBLIC_APP_ENV || 'development';

//@ts-expect-error missing node types
module.exports = ({ config }: ConfigContext): Partial<ExpoConfig> => ({
  ...config,
  name: getAppName(config.name),
  version,
  android: {
    ...config.android,
    package: getPackageName(config.android?.package),
  },
  ios: {
    ...config.ios,
    bundleIdentifier: getBundleIdentifier(config.ios?.bundleIdentifier),
  },
  plugins: getPlugins(config.plugins),
});

function getAppName(name: string | undefined = '') {
  if (env === 'development') {
    return `${name} (Dev)`;
  } else if (env === 'preview') {
    return `${name} (Preview)`;
  }
  return name;
}

function getPackageName(packageName: string | undefined) {
  if (!packageName) return packageName;
  if (env === 'development') {
    return `${packageName}.dev`;
  } else if (env === 'preview') {
    return `${packageName}.preview`;
  }
  return packageName;
}

function getBundleIdentifier(bundleIdentifier: string | undefined) {
  if (!bundleIdentifier) return bundleIdentifier;
  if (env === 'development') {
    return `${bundleIdentifier}.dev`;
  } else if (env === 'preview') {
    return `${bundleIdentifier}.preview`;
  }
  return bundleIdentifier;
}

function getPlugins(plugins: (string | [] | [string] | [string, any])[] | undefined) {
  plugins = plugins || [];

  if (env === 'development') {
    plugins.push(['expo-dev-client', { launchMode: 'most-recent' }]);
  }

  return plugins;
}
