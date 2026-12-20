Place your custom background audio file (e.g. nasheed.mp3) in this folder.
Then open src/components/AudioPlayer.tsx and set:

  const CUSTOM_AUDIO_SRC: string | null = "/audio/nasheed.mp3";

Supported formats: .mp3, .wav, .ogg, .m4a
