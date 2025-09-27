export const availableLanguages = {
  en: "English",
  es: "Español",
  fr: "Français",
};

export const translations = {
  en: {
    audio_recognition: "Audio Recognition",
    video_recognition: "Video Recognition",
    translator: "Translator",
    community: "Community",
  },
  es: {
    audio_recognition: "Reconocimiento de Audio",
    video_recognition: "Reconocimiento de Video",
    translator: "Traductor",
    community: "Comunidad",
  },
  fr: {
    audio_recognition: "Reconnaissance Audio",
    video_recognition: "Reconnaissance Vidéo",
    translator: "Traducteur",
    community: "Communauté",
  },
};

export type TranslationKey = keyof (typeof translations)["en"];
