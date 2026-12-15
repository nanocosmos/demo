# **NanoPlayer - Release Overview**

## Find out more about the **MOQ playback mode** in our [documentation](https://docs.nanocosmos.net/docs/play/technologies#moq-media-over-quic)

## For an easy migration, follow our [guide](https://docs.nanocosmos.net/docs/nanoplayer/nanoplayer_v5_migration_guide)

## **[5.2.0]**

### **Release Notes**

This release introduces the new API method `player.updateStyle()`, which lets you change the player style on the fly, e.g. the scaling mode, the colors or the poster. Rotated streams are now scaled correctly to fit (`letterbox`) or cover (`crop`) the player. For MOQ playback, the audio context is now created on the first user interaction, independently of player instantiation, setup, play, pause or a repeated setup, and the unlocked audio context is reused across multiple player instances, which improves the audio startup. In addition, this release contains several smaller improvements and fixes.

Please find more about the [`updateStyle` feature](https://docs.nanocosmos.de/legacy/nanoplayer/nanoplayer_feature_customization#update-style) in our documentation.

### **Changelog**

### Added

- new API method `player.updateStyle(style)`, allowing to change style properties on the fly
- new event `onStyleChange`, fired if the style has been changed by `updateStyle`

### Fixed

- scaling of rotated streams (video rotation 90°/270°) in `letterbox` and `crop` mode if the player aspect ratio differs from the video aspect ratio
- MOQ audio decoding errors on MS Edge Android
- creating a new player instance on an div container with an existing player
- volume and mute state not being applied correctly on a repeated setup

### Improved

- MOQ audio context is created on the first user interaction, independently of player instantiation, setup, play, pause or a repeated setup, and the unlocked audio context is reused across multiple player instances
- bintu source requests without preflight request
- playback of the remaining buffer before pausing if the source stream has been stopped
- error message of error code `5002` listing the supported browsers

### **Release Package 5.2.0**

- [5.2.0](https://files.nanocosmos.de/index.php/s/roKYcYWxcba4SxE)
- [latest 5.x](https://files.nanocosmos.de/index.php/s/y4e2axW7s8qEtJb)
- [latest](https://files.nanocosmos.de/index.php/s/2tpCzgRjNEZDzeP)
