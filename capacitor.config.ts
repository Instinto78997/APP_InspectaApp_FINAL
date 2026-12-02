import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.inspecta.app',
  appName: 'InspectaApp',
  webDir: 'www',
  android: {
    allowMixedContent: true
  }
};

export default config;
