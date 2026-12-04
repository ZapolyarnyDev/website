import type { Locale } from "./locales";

export interface SeoMetadata {
  title?: string;
  description?: string;
}

type StaticPage = "/" | "/about" | "/log" | "/projects";

export const pageSeo: Record<
  Locale,
  Record<StaticPage, Required<SeoMetadata>>
> = {
  ru: {
    "/": {
      title: "Павел (@zapolyarny) — разработчик и исследователь",
      description:
        "Личный сайт Павла. Проекты по Minecraft и JVM, эксперименты со звуком и статьи о разработке.",
    },
    "/about": {
      title: "Обо мне — Павел (@zapolyarny)",
      description:
        "Чем я занимаюсь как разработчик, над какими режимами Cristalix работал и как со мной связаться.",
    },
    "/log": {
      title: "Журнал @zapolyarny — разработка и эксперименты",
      description:
        "Кейсы разработки режимов Cristalix, лабораторные записи о звуковых экспериментах и статьи о программировании.",
    },
    "/projects": {
      title: "Проекты @zapolyarny — Minecraft, веб и исследования",
      description:
        "Портфолио Павла. Игровые режимы Cristalix, плагин ProxyVirtualizer, система записи пациентов и эксперимент с полем осцилляторов.",
    },
  },
  en: {
    "/": {
      title: "Pavel (@zapolyarny) — developer and researcher",
      description:
        "Pavel’s personal site, with Minecraft and JVM projects, experiments with sound, and articles about software development.",
    },
    "/about": {
      title: "About Pavel (@zapolyarny)",
      description:
        "What I work on as a developer, which Cristalix game modes I helped build, and how to get in touch.",
    },
    "/log": {
      title: "@zapolyarny’s development journal and lab notes",
      description:
        "Case studies on Cristalix game development, lab notes on sound experiments, and articles about programming.",
    },
    "/projects": {
      title: "@zapolyarny’s projects — Minecraft, web, and research",
      description:
        "Pavel’s portfolio covers Cristalix game modes, the ProxyVirtualizer plugin, a patient booking system, and an oscillator field experiment.",
    },
  },
  ar: {
    "/": {
      title: "بافل (@zapolyarny) — مطوّر وباحث",
      description:
        "موقع بافل الشخصي، وفيه مشاريع Minecraft وJVM وتجارب على الصوت ومقالات عن تطوير البرمجيات.",
    },
    "/about": {
      title: "نبذة عن بافل (@zapolyarny)",
      description:
        "تعرّف على عملي في تطوير البرمجيات، وأوضاع اللعب التي ساهمت في بنائها على Cristalix، وكيفية التواصل معي.",
    },
    "/log": {
      title: "مدونة @zapolyarny عن البرمجة والتجارب",
      description:
        "دراسات حالة عن تطوير أوضاع اللعب على Cristalix، وملاحظات عن تجارب الصوت، ومقالات عن البرمجة.",
    },
    "/projects": {
      title: "مشاريع @zapolyarny في Minecraft والويب والبحث",
      description:
        "أعمال بافل، من أوضاع اللعب على Cristalix وإضافة ProxyVirtualizer إلى نظام حجز مواعيد المرضى وتجربة حقل المذبذبات.",
    },
  },
  he: {
    "/": {
      title: "פאבל (@zapolyarny) — מפתח וחוקר",
      description:
        "האתר האישי של פאבל, עם פרויקטים ב-Minecraft וב-JVM, ניסויים בסאונד ומאמרים על פיתוח תוכנה.",
    },
    "/about": {
      title: "עליי — פאבל (@zapolyarny)",
      description:
        "על העבודה שלי בפיתוח תוכנה, מצבי המשחק שעזרתי לבנות ב-Cristalix והדרכים ליצור איתי קשר.",
    },
    "/log": {
      title: "יומן הפיתוח והניסויים של @zapolyarny",
      description:
        "מקרי בוחן על פיתוח משחקים ב-Cristalix, רשומות מעבדה על ניסויים בסאונד ומאמרים על תכנות.",
    },
    "/projects": {
      title: "הפרויקטים של @zapolyarny — Minecraft, ווב ומחקר",
      description:
        "תיק העבודות של פאבל כולל מצבי משחק ב-Cristalix, את התוסף ProxyVirtualizer, מערכת לקביעת תורים וניסוי בשדה מתנדים.",
    },
  },
};
