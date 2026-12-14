# Changelog

## [0.2.0](https://github.com/capawesome-team/capacitor-react-hooks/compare/v0.1.2...v0.2.0) (2026-12-14)


### ⚠ BREAKING CHANGES

* The hooks now require Capacitor 9 and the plugin versions for it. Four hooks were renamed with the events of their plugins: useRecordingError is now useRecordingFailed, useBackgroundGeolocationSyncFailed is now useBackgroundGeolocationUploadFailed, useGeofenceTransition is now useGeofencesTransitionDetected and useGeofencesSyncFailed is now useGeofencesUploadFailed.

### Features

* **firestore:** add useCollectionGroupSnapshot ([#14](https://github.com/capawesome-team/capacitor-react-hooks/issues/14)) ([383a796](https://github.com/capawesome-team/capacitor-react-hooks/commit/383a796428203fa308893eabc6081019a9a63ba0))
* support the plugin versions for Capacitor 9 ([#11](https://github.com/capawesome-team/capacitor-react-hooks/issues/11)) ([bceaaa3](https://github.com/capawesome-team/capacitor-react-hooks/commit/bceaaa321d6b6b559545ca1dd5cbc76161edb2b1))

## [0.1.2](https://github.com/capawesome-team/capacitor-react-hooks/compare/v0.1.1...v0.1.2) (2026-12-14)


### Bug Fixes

* publish the peer dependency ranges to npm ([4d7d9a5](https://github.com/capawesome-team/capacitor-react-hooks/commit/4d7d9a553e230592e1a6d56e263739bbe5cc64cd))

## [0.1.1](https://github.com/capawesome-team/capacitor-react-hooks/compare/v0.1.0...v0.1.1) (2026-12-14)


### Bug Fixes

* accept newer versions of the plugins as peer dependencies ([#7](https://github.com/capawesome-team/capacitor-react-hooks/issues/7)) ([a127a34](https://github.com/capawesome-team/capacitor-react-hooks/commit/a127a34f5f88572a26144248038f39c793046f18))

## 0.1.0 (2026-08-17)


### Features

* add core hooks engine and network module ([a03a8d0](https://github.com/capawesome-team/capacitor-react-hooks/commit/a03a8d04b027b32b3b22813bf6bb0caf034216c6))
* add hooks for all Capacitor Firebase and ML Kit plugins ([5b7dec9](https://github.com/capawesome-team/capacitor-react-hooks/commit/5b7dec9a25e03cd73d31ed5eabf5ab5aaac0a450))
* add hooks for all official Capacitor plugins ([2036f5d](https://github.com/capawesome-team/capacitor-react-hooks/commit/2036f5d86fbe6efe8ca51a163810b3b91afdf645))
* add hooks for all public Capawesome plugins ([aacbc7a](https://github.com/capawesome-team/capacitor-react-hooks/commit/aacbc7a377d8a3d85dfdcf12a49f5e95555d9d2b))
* add hooks for Insiders plugins and newly released Capawesome plugins ([95a7abb](https://github.com/capawesome-team/capacitor-react-hooks/commit/95a7abb47c214ec414553f18d00e26c199d9fdf4))
* add keyboard, preferences, geolocation, push-notifications, firebase and mlkit hooks ([9f694c0](https://github.com/capawesome-team/capacitor-react-hooks/commit/9f694c054697815217938b0bd85d384bfb112126))
