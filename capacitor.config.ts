import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.learnviet.app',
  appName: 'LearnViet',
  webDir: 'out',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#FFF8F0',
      showSpinner: false,
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#C62828',
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon',
      iconColor: '#C62828',
    },
  },
};

export default config;
