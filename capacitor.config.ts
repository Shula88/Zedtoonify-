import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.zedtoonify.app',
  appName: 'ZedToonify',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
