import type { Locale } from "@/i18n/locales";

export type AboutTag = {
  icon: "code" | "game" | "mountain" | "coffee";
  text: Record<Locale, string>;
  tone: "accent" | "rose" | "green" | "amber";
};

export const aboutContent = {
  title: { pl: "O mnie", en: "About" },
  subtitle: {
    pl: "Kilka słów o mnie poza CV.",
    en: "A few words about me beyond the CV.",
  },

  cardTitle: { pl: "Kim jestem?", en: "Who am I?" },
  paragraphs: {
    pl: [
      "Jestem full-stack developerem z naciskiem na .NET. Na co dzień tworzę aplikacje webowe w software housie Ideo, a zaocznie kończę studia inżynierskie z informatyki.",
      "Najbardziej lubię backend i szukanie dobrych rozwiązań dla klienta. Coraz mocniej wciąga mnie chmura: mam certyfikat Azure AZ-104 i uczę się do AZ-305.",
      "Po godzinach jeżdżę na rowerze i śledzę nowości w technologiach. Przez kilka lat organizowałem też turnieje esportowe, co nauczyło mnie planowania i pracy z ludźmi.",
    ],
    en: [
      "I'm a full-stack developer with a focus on .NET. Day to day I build web applications at the Ideo software house, and I'm finishing a part-time engineering degree in computer science.",
      "I enjoy backend work the most, along with finding good solutions for clients. The cloud is pulling me in more and more: I'm Azure AZ-104 certified and studying for AZ-305.",
      "After hours I ride my bike and follow what's new in tech. For a few years I also organized esports tournaments, which taught me planning and working with people.",
    ],
  },

  image: {
    src: "/images/about-bike.jpg",
    alt: { pl: "Jakub na rowerze w lesie", en: "Jakub riding a bike in the forest" },
  },

  interestsTitle: { pl: "Zainteresowania", en: "Interests" },
  interests: [
    {
      icon: "code",
      text: { pl: "Programowanie", en: "Programming" },
      tone: "accent",
    },
    { icon: "game", text: { pl: "E-sport", en: "Esports" }, tone: "rose" },
    { icon: "mountain", text: { pl: "Rower i outdoor", en: "Cycling & outdoor" }, tone: "green" },
    {
      icon: "coffee",
      text: { pl: "Nowości w IT", en: "Tech news" },
      tone: "amber",
    },
  ] satisfies AboutTag[],
};
