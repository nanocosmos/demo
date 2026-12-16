// live-replay-events
// live + replay sample event handlers and logging
// (c) 2021 - 2026, nanocosmos gmbh
// https://www.nanocosmos.de

// NanoPlayer Embed 3.0.0

/* eslint-disable no-undef, no-console, no-unused-vars */
// Used with ?replay=true, next to NANOPLAYER-EVENTS.JS (live + replay 2.x):
// - the nanoPlayer events (NANOPLAYER-EVENTS.JS) fire in both modes - live and recording -
//   and every event.data carries mode: 'live' | 'replay';
//   the recording played to its end: onPause with data.reason 'ended' (the replay button is shown)
// - the events below exist only in live + replay, same shape: { name, player, data };
//   each is sent only when its data changed, except onBeforePlaybackModeChange (every switch has one)
// - reason (onPlaybackModeChange, onBeforePlaybackModeChange): why the mode is entered -
//   'startup' | 'player-control' | 'client' | 'live-unavailable' | 'live-denied' | 'replay-failed'
var liveReplayEvents = {};

// data: { mode, content, playbackApi, reason } - a mode is reached (never mid-switch),
// and again when content or playbackApi changes in that mode
// mode: 'live' | 'replay' | 'offline' (no live and no recording)
// content: on the recording 'live-dvr' (the running broadcast) | 'past-session' (a finished one) | 'unknown', else null
// playbackApi: 'moq' | 'mse' (live) | 'hls' (the recording) | null (offline)
liveReplayEvents.onPlaybackModeChange = function (event) {
    console.log(event.name + ': ' + JSON.stringify(event.data, undefined, 4));
    // IF NEEDED DO THINGS HERE
    // ...
};
// data: { live, replay, recording } - what could be played right now
// live: true | false | null (not known yet) - false -> true while on the recording or offline: live is back ("Back to Live" is offered)
// replay: 'live-dvr' | 'past-session' | 'unknown' | 'unavailable' (no recording) | null (not checked yet)
// recording: { startTime, duration } (startTime epoch ms, duration seconds; duration null while it grows) or null
liveReplayEvents.onPlaybackModeAvailabilityChange = function (event) {
    console.log(event.name + ': ' + JSON.stringify(event.data, undefined, 4));
    // IF NEEDED DO THINGS HERE
    // ...
};
// data: { reason, target } - a switch to another mode starts, target: 'live' | 'replay'
// it ends with onPlaybackModeChange (the mode reached), or with onFault when it fails
liveReplayEvents.onBeforePlaybackModeChange = function (event) {
    console.log(event.name + ': ' + JSON.stringify(event.data, undefined, 4));
    // IF NEEDED DO THINGS HERE
    // ...
};
// data: { fault } - { kind, reason, message, hint, code }, or null when it clears
liveReplayEvents.onFault = function (event) {
    console.log(event.name + ': ' + JSON.stringify(event.data, undefined, 4));
    // IF NEEDED DO THINGS HERE
    // ...
};
// data: { streamname } - the streamname the recording is looked up by
liveReplayEvents.onStreamName = function (event) {
    console.log(event.name + ': ' + JSON.stringify(event.data, undefined, 4));
    // IF NEEDED DO THINGS HERE
    // ...
};
// data: { width, height, name } - the rendition now playing
liveReplayEvents.onQualityChange = function (event) {
    console.log(event.name + ': ' + JSON.stringify(event.data, undefined, 4));
    // IF NEEDED DO THINGS HERE
    // ...
};
