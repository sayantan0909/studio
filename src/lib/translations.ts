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
    resource_hub: "Resource Hub",
  },
  es: {
    audio_recognition: "Reconocimiento de Audio",
    video_recognition: "Reconocimiento de Video",
    translator: "Traductor",
    community: "Comunidad",
    resource_hub: "Centro de Recursos",
  },
  fr: {
    audio_recognition: "Reconnaissance Audio",
    video_recognition: "Reconnaissance Vidéo",
    translator: "Traducteur",
    community: "Communauté",
    resource_hub: "Centre de Ressources",
  },
};

export type TranslationKey = keyof (typeof translations)["en"];
