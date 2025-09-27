export const availableLanguages = {
  en: "English",
  es: "Español",
  fr: "Français",
  hi: "हिन्दी",
  bn: "বাংলা",
  ku: "کٲشُر اُردو",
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
  hi: {
    audio_recognition: "ऑडियो पहचान",
    video_recognition: "वीडियो पहचान",
    translator: "अनुवादक",
    community: "समुदाय",
    resource_hub: "संसाधन केंद्र",
  },
  bn: {
    audio_recognition: "অডিও স্বীকৃতি",
    video_recognition: "ভিডিও স্বীকৃতি",
    translator: "অনুবাদক",
    community: "সম্প্রদায়",
    resource_hub: "রিসোর্স হাব",
  },
  ku: {
    audio_recognition: "آڈیو شناخت",
    video_recognition: "ویڈیو شناخت",
    translator: "مترجم",
    community: "برادری",
    resource_hub: "وسائل مرکز",
  },
};

export type TranslationKey = keyof (typeof translations)["en"];
