import type {
  NotificationActionPerformedEvent,
  TransitionDetectedEvent,
  UploadFailedEvent,
} from '@capawesome-team/capacitor-geofences';
import { Geofences } from '@capawesome-team/capacitor-geofences';

import { createMethodsHook, createPermissionsHook, usePluginListener } from '../../core';
import type { ListenerOptions } from '../../core';

/**
 * Plugin methods plus `isPluginAvailable`.
 *
 * Monitored geofences are persisted natively and outlive the component that
 * added them, so there is no lifecycle-bound session hook.
 *
 * Only available on Android and iOS.
 */
export const useGeofences = createMethodsHook('Geofences', Geofences, [
  'addGeofences',
  'clearQueue',
  'deleteQueuedTransitions',
  'getConfig',
  'getGeofences',
  'getQueuedTransitions',
  'getQueueStatus',
  'openSettings',
  'removeAllGeofences',
  'removeGeofences',
  'resetConfig',
  'setConfig',
  'triggerUpload',
  'checkPermissions',
  'requestPermissions',
]);

/**
 * The location and notification permission status, checked on mount.
 *
 * The `backgroundLocation` permission must be requested in a second, separate
 * call after the `location` permission has been granted.
 */
export const useGeofencesPermissions = createPermissionsHook(Geofences);

/**
 * Invokes `callback` whenever the user taps a notification that was displayed
 * for a geofence transition. If no listener is registered yet, for example
 * because the tap launched the app, the event is kept until the first listener
 * is registered.
 *
 * Only available on Android and iOS.
 */
export function useGeofencesNotificationActionPerformed(
  callback: (event: NotificationActionPerformedEvent) => void,
  options?: ListenerOptions,
): void {
  usePluginListener(Geofences, 'notificationActionPerformed', callback, options);
}

/**
 * Invokes `callback` whenever a geofence transition is detected.
 *
 * Transitions are only delivered while a listener is registered. Transitions
 * that occurred while the app was in the background or terminated are not
 * replayed. To receive them, enable the queue with `setConfig` and read it
 * with `getQueuedTransitions`.
 *
 * Only available on Android and iOS.
 */
export function useGeofencesTransitionDetected(
  callback: (event: TransitionDetectedEvent) => void,
  options?: ListenerOptions,
): void {
  usePluginListener(Geofences, 'transitionDetected', callback, options);
}

/**
 * Invokes `callback` whenever an upload attempt of queued transitions fails.
 *
 * Only available on Android and iOS.
 */
export function useGeofencesUploadFailed(
  callback: (event: UploadFailedEvent) => void,
  options?: ListenerOptions,
): void {
  usePluginListener(Geofences, 'uploadFailed', callback, options);
}
