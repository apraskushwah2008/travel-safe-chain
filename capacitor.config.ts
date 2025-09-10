import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.303424ec0abb49a39c34a4c3d01b25dc',
  appName: 'SafeTour - Smart Tourist Safety',
  webDir: 'dist',
  server: {
    url: 'https://303424ec-0abb-49a3-9c34-a4c3d01b25dc.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#2563eb',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true
    }
  }
};

export default config;