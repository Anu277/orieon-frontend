export const TRANSCRIPTION_LANGUAGES = [
  "English", "Hindi", "Spanish", "French", "German", "Italian", "Portuguese", "Japanese",
  "Korean", "Chinese", "Russian", "Arabic", "Turkish", "Dutch", "Polish", "Swedish",
  "Norwegian", "Danish", "Finnish", "Greek", "Ukrainian", "Romanian", "Czech", "Hungarian",
  "Indonesian", "Malay", "Vietnamese", "Thai", "Tagalog", "Bengali", "Urdu", "Tamil",
  "Telugu", "Swahili", "Catalan", "Croatian", "Slovak", "Slovenian", "Hebrew", "Persian",
];

export const TRANSLATION_TARGETS = [
  "English", "Hindi", "Spanish", "French", "German", "Italian", "Portuguese", "Japanese",
  "Korean", "Chinese (Simplified)", "Russian", "Arabic", "Turkish", "Dutch", "Polish",
  "Swedish", "Romanian", "Czech", "Ukrainian", "Bengali", "Vietnamese",
];

export const TRANSCRIPTION_COUNT = 99;
export const TRANSLATION_COUNT = 21;

export const ACCELERATION = [
  {
    tag: "CUDA",
    vendor: "NVIDIA",
    title: "CUDA accelerated",
    body: "CUDA acceleration moves supported AI workloads onto a compatible NVIDIA GPU.",
    speed: "GPU",
    speedNote: "acceleration on supported NVIDIA hardware",
    points: ["GTX 10xx / 16xx series", "RTX 20xx / 30xx / 40xx", "4 GB+ VRAM recommended"],
  },
  {
    tag: "VULKAN",
    vendor: "AMD / Intel",
    title: "Vulkan accelerated",
    body: "Vulkan provides cross-vendor GPU acceleration when compatible hardware and drivers are available.",
    speed: "GPU",
    speedNote: "acceleration on supported Vulkan hardware",
    points: ["RX 400 / 500 / Vega series", "RX 5000 / 6000 / 7000 series", "4 GB+ VRAM recommended"],
  },
];

export const FEATURES = [
  {
    kicker: "Supports 99 languages out of the box",
    title: "Auto transcription",
    body: "Drop a file in and Orieon produces timed subtitles with a Whisper model running on your own hardware.",
  },
  {
    kicker: "Answers with timestamps",
    title: "AI search & Q&A",
    body: "Ask a plain question about what was said and jump straight to the moment that answers it.",
  },
  {
    kicker: "CUDA, Vulkan and CPU fallback",
    title: "GPU-accelerated",
    body: "Heavy jobs ride the GPU when one is present; everything still runs when one isn't.",
  },
  {
    kicker: "Signal over the noise",
    title: "Summarisation",
    body: "Pull the key ideas, topics and useful moments out of a long recording without scrubbing the timeline.",
  },
  {
    kicker: "On-device media processing",
    title: "Offline & private",
    body: "Media, transcripts and search history stay on the device and are not uploaded for AI processing.",
  },
  {
    kicker: "99 in, 21 out",
    title: "Multilingual",
    body: "Transcribe in 99 languages and translate into 21 of them, with media processing performed on the device.",
  },
  {
    kicker: "Built for real watching",
    title: "Smart video player",
    body: "Playback, resume history, subtitle controls, favourites and playlists in one uncluttered workspace.",
  },
  {
    kicker: "Built for large libraries",
    title: "Playlist & library",
    body: "Organise folders, reorder queues and pick up exactly where you left off across sessions.",
  },
];

export const PLANS = [
  {
    tag: "Free",
    name: "Free",
    price: "Free",
    period: "forever",
    body: "The full video player with a free account and no subscription.",
    points: [
      "Import common video formats",
      "Playlist management",
      "Full video playback",
      "Subtitle display & styling",
    ],
    cta: "Join the beta",
    highlight: false,
  },
  {
    tag: "Limited time",
    name: "Free trial",
    price: "Free",
    period: "shown at signup",
    body: "Temporary Premium access. The duration and eligibility are shown during signup.",
    points: [
      "AI transcription (99 languages)",
      "AI translation (21 languages)",
      "Orin, Orieon’s AI assistant",
      "Video summarisation",
      "GPU-accelerated processing",
      "Performance benchmark",
      "Email support",
    ],
    cta: "Join the beta",
    highlight: true,
  },
  {
    tag: "Premium",
    name: "Orieon Premium",
    price: "₹249",
    period: "/ 30 days",
    body: "Access to every AI capability in the player for the period shown at checkout.",
    points: [
      "AI transcription (99 languages)",
      "AI translation (21 languages)",
      "Orin, Orieon’s AI assistant",
      "Video summarisation",
      "GPU-accelerated processing",
      "Performance benchmark",
      "Email support",
    ],
    cta: "Join the beta",
    highlight: false,
  },
];
