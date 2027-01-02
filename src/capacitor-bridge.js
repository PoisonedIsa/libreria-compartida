import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import OneSignal from '@onesignal/capacitor-plugin';

window.InFolioNative = {
  isNative: Capacitor.isNativePlatform(),
  platform: Capacitor.getPlatform(),
  App,
  StatusBar,
  Style,
  SplashScreen,
  OneSignal,
};
