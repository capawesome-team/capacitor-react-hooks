import { Haptics } from '@capawesome/capacitor-haptics';

import { createMethodsHook } from '../../core';

/**
 * Plugin methods plus `isPluginAvailable`.
 *
 * `performAndroidHapticFeedback` is only available on Android,
 * `playAndroidComposition` only on Android 12+.
 */
export const useHaptics = createMethodsHook('Haptics', Haptics, [
  'impact',
  'isAvailable',
  'notification',
  'performAndroidHapticFeedback',
  'playAndroidComposition',
  'playPattern',
  'selectionStart',
  'selectionChanged',
  'selectionEnd',
  'vibrate',
]);
