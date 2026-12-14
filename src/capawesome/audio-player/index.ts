import type {
  PlaybackStateChangedEvent,
  TrackChangeEvent,
} from '@capawesome-team/capacitor-audio-player';
import { AudioPlayer } from '@capawesome-team/capacitor-audio-player';

import { createMethodsHook, usePluginListener } from '../../core';
import type { ListenerOptions } from '../../core';

/** Plugin methods plus `isPluginAvailable`. */
export const useAudioPlayer = createMethodsHook('AudioPlayer', AudioPlayer, [
  'addTracks',
  'getCurrentPosition',
  'getCurrentTrackIndex',
  'getDuration',
  'isPlaying',
  'pause',
  'play',
  'removeTrack',
  'resume',
  'seekTo',
  'setRate',
  'setRepeatMode',
  'setVolume',
  'skipToNextTrack',
  'skipToPreviousTrack',
  'stop',
]);

/**
 * Invokes `callback` whenever the playback state changes, for example when the
 * user pauses the playback with the media controls on the lock screen.
 */
export function useAudioPlayerPlaybackStateChanged(
  callback: (event: PlaybackStateChangedEvent) => void,
  options?: ListenerOptions,
): void {
  usePluginListener(AudioPlayer, 'playbackStateChanged', callback, options);
}

/**
 * Invokes `callback` whenever the audio has stopped playing, either because it
 * reached the end or because `stop` was called.
 */
export function useAudioPlayerStop(callback: () => void, options?: ListenerOptions): void {
  usePluginListener(AudioPlayer, 'stop', callback, options);
}

/** Invokes `callback` whenever the current track changes during playlist playback. */
export function useAudioPlayerTrackChange(
  callback: (event: TrackChangeEvent) => void,
  options?: ListenerOptions,
): void {
  usePluginListener(AudioPlayer, 'trackChange', callback, options);
}
