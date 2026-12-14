import { GoogleSignIn } from '@capawesome/capacitor-google-sign-in';

import { createMethodsHook } from '../../core';

/**
 * Plugin methods plus `isPluginAvailable`.
 *
 * `initialize` must be called once before all other methods. On Web, `signIn`
 * redirects to Google and never resolves: complete the flow with
 * `handleRedirectCallback`, which is only available on Web. `authorize` is only
 * available on Android and iOS.
 */
export const useGoogleSignIn = createMethodsHook('GoogleSignIn', GoogleSignIn, [
  'authorize',
  'handleRedirectCallback',
  'initialize',
  'signIn',
  'signOut',
]);
