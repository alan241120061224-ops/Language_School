// Статические данные приложения LinguaBridge

export type Language = {
  code: string;
  name: string;
  flag: string;
};

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type Teacher = {
  id: string;
  name: string;
  title: string;
  bio: string;
  experienceYears: number;
  rating: number;
};

export type Lesson = {
  id: string;
  title: string;
  duration: number; // минут
  theory: string;
  vocabulary: { word: string; translation: string }[];
};

export type Course = {
  id: string;
  title: string;
  languageCode: string;
  level: Level;
  description: string;
  teacherId: string;
  durationWeeks: number;
  pricePerMonth: number;
  rating: number;
  studentsCount: number;
  emoji: string;
  lessons: Lesson[];
};

export type Flashcard = {
  id: string;
  word: string;
  translation: string;
  example: string;
};

export type Deck = {
  id: string;
  title: string;
  languageCode: string;
  description: string;
  cards: Flashcard[];
};

export type Article = {
  id: string;
  title: string;
  category: string;
  readingMinutes: number;
  excerpt: string;
  content: string;
};

export const LANGUAGES: Language[] = [
  { code: "en", name: "Английский", flag: "🇬🇧" },
  { code: "de", name: "Немецкий", flag: "🇩🇪" },
  { code: "fr", name: "Французский", flag: "🇫🇷" },
  { code: "es", name: "Испанский", flag: "🇪🇸" },
  { code: "zh", name: "Китайский", flag: "🇨🇳" },
];

export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const TEACHERS: Teacher[] = [
  {
    id: "t1",
    name: "Анна Соколова",
    title: "Преподаватель английского, переводчик-синхронист",
    bio: "Выпускница МГЛУ, 10 лет работы переводчиком на международных конференциях. Преподаёт английский и теорию перевода.",
    experienceYears: 10,
    rating: 4.9,
  },
  {
    id: "t2",
    name: "Михаил Беккер",
    title: "Преподаватель немецкого языка",
    bio: "Магистр германистики, стажировка в Гумбольдтском университете. Специализируется на деловом немецком и техническом переводе.",
    experienceYears: 8,
    rating: 4.8,
  },
  {
    id: "t3",
    name: "Софи Леклер",
    title: "Преподаватель французского языка",
    bio: "Носитель языка, преподаёт французский как иностранный с 2014 года. Автор учебных пособий по разговорной практике.",
    experienceYears: 11,
    rating: 5.0,
  },
  {
    id: "t4",
    name: "Лю Вэй",
    title: "Преподаватель китайского языка",
    bio: "Окончил Пекинский университет языка и культуры. Готовит студентов к экзамену HSK и работе с восточными языками.",
    experienceYears: 7,
    rating: 4.7,
  },
];

export const COURSES: Course[] = [
  {
    id: "c1",
    title: "Английский для начинающих",
    languageCode: "en",
    level: "A1",
    description:
      "Базовый курс для тех, кто только начинает изучать английский язык. Алфавит, простые фразы, грамматические основы.",
    teacherId: "t1",
    durationWeeks: 12,
    pricePerMonth: 4990,
    rating: 4.8,
    studentsCount: 234,
    emoji: "🇬🇧",
    lessons: [
      {
        id: "c1-l1",
        title: "Алфавит и приветствия",
        duration: 30,
        theory:
          "Английский алфавит состоит из 26 букв. В этом уроке вы научитесь произносить каждую букву и использовать базовые приветствия: Hello, Hi, Good morning, Good evening, Goodbye.",
        vocabulary: [
          { word: "Hello", translation: "Привет" },
          { word: "Goodbye", translation: "До свидания" },
          { word: "Thank you", translation: "Спасибо" },
          { word: "Please", translation: "Пожалуйста" },
        ],
      },
      {
        id: "c1-l2",
        title: "Глагол to be",
        duration: 35,
        theory:
          "Глагол to be (быть) — основа английской грамматики. Формы: I am, you are, he/she/it is, we/you/they are. Используется для описания состояний и характеристик.",
        vocabulary: [
          { word: "I am", translation: "Я есть" },
          { word: "You are", translation: "Ты есть / Вы есть" },
          { word: "He is", translation: "Он есть" },
          { word: "She is", translation: "Она есть" },
        ],
      },
      {
        id: "c1-l3",
        title: "Числа и время",
        duration: 25,
        theory:
          "Изучаем числа от 1 до 100 и учимся говорить о времени. What time is it? It's three o'clock.",
        vocabulary: [
          { word: "One", translation: "Один" },
          { word: "Two", translation: "Два" },
          { word: "Time", translation: "Время" },
          { word: "Hour", translation: "Час" },
        ],
      },
    ],
  },
  {
    id: "c2",
    title: "Английский B2: уверенный уровень",
    languageCode: "en",
    level: "B2",
    description:
      "Курс среднего-продвинутого уровня. Сложная грамматика, идиомы, подготовка к разговорной части IELTS.",
    teacherId: "t1",
    durationWeeks: 16,
    pricePerMonth: 6490,
    rating: 4.9,
    studentsCount: 187,
    emoji: "🇬🇧",
    lessons: [
      {
        id: "c2-l1",
        title: "Условные предложения",
        duration: 45,
        theory:
          "Conditional sentences бывают четырёх типов (Zero, First, Second, Third). Каждый тип описывает разную степень реальности и времени условия.",
        vocabulary: [
          { word: "If", translation: "Если" },
          { word: "Would", translation: "Бы" },
          { word: "Unless", translation: "Если не" },
        ],
      },
      {
        id: "c2-l2",
        title: "Идиомы делового общения",
        duration: 40,
        theory:
          "В деловом английском часто используются идиомы: to think outside the box, to get the ball rolling, to touch base.",
        vocabulary: [
          { word: "Deadline", translation: "Срок" },
          { word: "Brainstorm", translation: "Мозговой штурм" },
          { word: "Stakeholder", translation: "Заинтересованная сторона" },
        ],
      },
    ],
  },
  {
    id: "c3",
    title: "Синхронный перевод: вводный курс",
    languageCode: "en",
    level: "C1",
    description:
      "Освоение базовых техник синхронного перевода: восприятие речи, прогнозирование, компрессия, отработка пар языков EN-RU.",
    teacherId: "t1",
    durationWeeks: 20,
    pricePerMonth: 9990,
    rating: 4.95,
    studentsCount: 64,
    emoji: "🎙️",
    lessons: [
      {
        id: "c3-l1",
        title: "Принципы синхронного перевода",
        duration: 60,
        theory:
          "Синхронный перевод — устный перевод, осуществляемый одновременно с речью оратора с задержкой 2–4 секунды. Требует навыка одновременного слушания и говорения.",
        vocabulary: [
          { word: "Booth", translation: "Кабина" },
          { word: "Source language", translation: "Исходный язык" },
          { word: "Target language", translation: "Целевой язык" },
          { word: "Décalage", translation: "Отставание" },
        ],
      },
      {
        id: "c3-l2",
        title: "Техника шэдоуинга",
        duration: 50,
        theory:
          "Shadowing — повторение речи оратора на том же языке с минимальной задержкой. Развивает навык одновременного слушания и говорения.",
        vocabulary: [
          { word: "Shadowing", translation: "Шэдоуинг" },
          { word: "Pacing", translation: "Темп" },
        ],
      },
    ],
  },
  {
    id: "c4",
    title: "Немецкий A2: повседневное общение",
    languageCode: "de",
    level: "A2",
    description:
      "Развитие навыков устной речи на немецком. Темы: семья, работа, путешествия, покупки.",
    teacherId: "t2",
    durationWeeks: 14,
    pricePerMonth: 5490,
    rating: 4.7,
    studentsCount: 142,
    emoji: "🇩🇪",
    lessons: [
      {
        id: "c4-l1",
        title: "Перфект — прошедшее время",
        duration: 40,
        theory:
          "Perfekt — основное прошедшее время в разговорном немецком. Образуется при помощи глаголов haben/sein и Partizip II.",
        vocabulary: [
          { word: "Ich habe gemacht", translation: "Я сделал" },
          { word: "Ich bin gegangen", translation: "Я пошёл" },
        ],
      },
    ],
  },
  {
    id: "c5",
    title: "Технический перевод (DE-RU)",
    languageCode: "de",
    level: "C1",
    description:
      "Практика перевода технической документации с немецкого на русский: автомобилестроение, IT, инженерия.",
    teacherId: "t2",
    durationWeeks: 18,
    pricePerMonth: 8490,
    rating: 4.85,
    studentsCount: 48,
    emoji: "⚙️",
    lessons: [
      {
        id: "c5-l1",
        title: "Терминология автомобильной отрасли",
        duration: 55,
        theory:
          "Базовая лексика автомобилестроения: двигатель, коробка передач, подвеска. Особенности перевода составных существительных.",
        vocabulary: [
          { word: "Der Motor", translation: "Двигатель" },
          { word: "Das Getriebe", translation: "Коробка передач" },
          { word: "Die Bremse", translation: "Тормоз" },
        ],
      },
    ],
  },
  {
    id: "c6",
    title: "Французский A1: первые шаги",
    languageCode: "fr",
    level: "A1",
    description:
      "Базовый курс французского языка. Произношение, артикли, спряжение глаголов первой группы.",
    teacherId: "t3",
    durationWeeks: 12,
    pricePerMonth: 4990,
    rating: 4.9,
    studentsCount: 198,
    emoji: "🇫🇷",
    lessons: [
      {
        id: "c6-l1",
        title: "Bonjour! Знакомство",
        duration: 30,
        theory:
          "Базовые формулы знакомства на французском: Bonjour, Comment vous appelez-vous? Je m'appelle…",
        vocabulary: [
          { word: "Bonjour", translation: "Здравствуйте" },
          { word: "Merci", translation: "Спасибо" },
          { word: "Au revoir", translation: "До свидания" },
        ],
      },
    ],
  },
  {
    id: "c7",
    title: "Литературный перевод (FR-RU)",
    languageCode: "fr",
    level: "C1",
    description:
      "Специализированный курс по переводу художественной литературы с французского. Стилистика, ритм, образность.",
    teacherId: "t3",
    durationWeeks: 20,
    pricePerMonth: 7990,
    rating: 4.95,
    studentsCount: 38,
    emoji: "📚",
    lessons: [
      {
        id: "c7-l1",
        title: "Передача авторского стиля",
        duration: 60,
        theory:
          "Главная задача литературного переводчика — сохранить авторский голос. Анализируем стилистические особенности оригинала и подбираем эквиваленты.",
        vocabulary: [
          { word: "Le style", translation: "Стиль" },
          { word: "La prose", translation: "Проза" },
        ],
      },
    ],
  },
  {
    id: "c8",
    title: "Китайский для начинающих",
    languageCode: "zh",
    level: "A1",
    description:
      "Введение в китайский язык: иероглифы, тоны, базовая грамматика, подготовка к HSK 1.",
    teacherId: "t4",
    durationWeeks: 16,
    pricePerMonth: 5990,
    rating: 4.8,
    studentsCount: 121,
    emoji: "🇨🇳",
    lessons: [
      {
        id: "c8-l1",
        title: "Тоны и пиньинь",
        duration: 45,
        theory:
          "В китайском языке четыре тона + нейтральный. Один и тот же слог в разных тонах имеет разное значение. Пиньинь — система латинской транскрипции.",
        vocabulary: [
          { word: "你好 (nǐ hǎo)", translation: "Здравствуйте" },
          { word: "谢谢 (xièxie)", translation: "Спасибо" },
          { word: "再见 (zàijiàn)", translation: "До свидания" },
        ],
      },
    ],
  },
];

export const DECKS: Deck[] = [
  {
    id: "d1",
    title: "Travel English",
    languageCode: "en",
    description: "Слова, которые пригодятся в путешествии: аэропорт, отель, рестораны.",
    cards: [
      { id: "d1-1", word: "Boarding pass", translation: "Посадочный талон", example: "Please show me your boarding pass." },
      { id: "d1-2", word: "Luggage", translation: "Багаж", example: "Where is the luggage claim?" },
      { id: "d1-3", word: "Reservation", translation: "Бронирование", example: "I have a reservation for two nights." },
      { id: "d1-4", word: "Receipt", translation: "Чек", example: "Could I have the receipt, please?" },
      { id: "d1-5", word: "Departure", translation: "Отправление", example: "The departure is at 7 PM." },
      { id: "d1-6", word: "Arrival", translation: "Прибытие", example: "The arrival is delayed by 30 minutes." },
      { id: "d1-7", word: "Customs", translation: "Таможня", example: "We passed through customs quickly." },
      { id: "d1-8", word: "Currency", translation: "Валюта", example: "Where can I exchange currency?" },
    ],
  },
  {
    id: "d2",
    title: "Business English",
    languageCode: "en",
    description: "Лексика делового общения для встреч, переписки и переговоров.",
    cards: [
      { id: "d2-1", word: "Agenda", translation: "Повестка дня", example: "Let's review the meeting agenda." },
      { id: "d2-2", word: "Deadline", translation: "Крайний срок", example: "The deadline is next Friday." },
      { id: "d2-3", word: "Stakeholder", translation: "Заинтересованная сторона", example: "We need to inform all stakeholders." },
      { id: "d2-4", word: "Revenue", translation: "Выручка", example: "Annual revenue grew by 12%." },
      { id: "d2-5", word: "Negotiate", translation: "Вести переговоры", example: "We negotiated a better price." },
      { id: "d2-6", word: "Outsource", translation: "Передавать на аутсорс", example: "They outsource their support." },
      { id: "d2-7", word: "Proposal", translation: "Предложение", example: "I sent the proposal yesterday." },
    ],
  },
  {
    id: "d3",
    title: "Academic English",
    languageCode: "en",
    description: "Слова для академического письма и научных публикаций.",
    cards: [
      { id: "d3-1", word: "Hypothesis", translation: "Гипотеза", example: "Our hypothesis was confirmed." },
      { id: "d3-2", word: "Research", translation: "Исследование", example: "The research lasted three years." },
      { id: "d3-3", word: "Methodology", translation: "Методология", example: "Describe your methodology in detail." },
      { id: "d3-4", word: "Conclusion", translation: "Вывод", example: "In conclusion, the results are clear." },
      { id: "d3-5", word: "Citation", translation: "Цитирование", example: "Always provide proper citations." },
      { id: "d3-6", word: "Peer review", translation: "Рецензирование", example: "The article passed peer review." },
    ],
  },
  {
    id: "d4",
    title: "Reisedeutsch",
    languageCode: "de",
    description: "Базовая лексика для поездок в немецкоговорящие страны.",
    cards: [
      { id: "d4-1", word: "Der Bahnhof", translation: "Вокзал", example: "Wo ist der Bahnhof?" },
      { id: "d4-2", word: "Das Hotel", translation: "Гостиница", example: "Ich suche ein Hotel." },
      { id: "d4-3", word: "Die Rechnung", translation: "Счёт", example: "Die Rechnung, bitte." },
      { id: "d4-4", word: "Das Frühstück", translation: "Завтрак", example: "Das Frühstück ist inklusive." },
      { id: "d4-5", word: "Der Flughafen", translation: "Аэропорт", example: "Wie komme ich zum Flughafen?" },
    ],
  },
];

export const ARTICLES: Article[] = [
  {
    id: "a1",
    title: "Введение в CAT-инструменты",
    category: "Технологии перевода",
    readingMinutes: 7,
    excerpt:
      "CAT-инструменты (Computer-Assisted Translation) — программы, помогающие переводчику работать с текстом. Разбираемся в их возможностях.",
    content:
      "CAT-инструменты не нужно путать с машинным переводом. Это профессиональные среды, в которых переводчик сам делает перевод, а программа помогает ему сохранять единообразие, использовать память переводов (TM) и термбазы. Самые популярные инструменты: SMARTCAT, Trados Studio, MemoQ, Wordfast, OmegaT (бесплатный).\n\nКлючевые компоненты:\n— Translation Memory (TM): база ранее сделанных переводов, которая подсказывает совпадения.\n— Term Base (TB): глоссарий обязательных терминов.\n— Quality Assurance (QA): автоматическая проверка единообразия и опечаток.\n\nЗачем это нужно? CAT-инструменты ускоряют работу на 30–50% при работе с повторяющимся контентом и обеспечивают единообразие в крупных проектах.",
  },
  {
    id: "a2",
    title: "Этика переводчика",
    category: "Профессия",
    readingMinutes: 5,
    excerpt:
      "Главные этические принципы профессии переводчика: конфиденциальность, точность, беспристрастность.",
    content:
      "Профессиональная этика переводчика основана на нескольких принципах. Во-первых, конфиденциальность: переводчик не имеет права раскрывать содержание перевода третьим лицам. Во-вторых, точность: перевод должен максимально точно передавать смысл оригинала, без добавлений и пропусков. В-третьих, беспристрастность: переводчик не имеет права выражать своё мнение или редактировать смысл, особенно в устном переводе. Нарушение этих правил приводит к потере репутации и юридическим последствиям.",
  },
  {
    id: "a3",
    title: "Как готовиться к синхронному переводу",
    category: "Устный перевод",
    readingMinutes: 8,
    excerpt:
      "Пошаговый чек-лист подготовки к работе в кабине синхрониста.",
    content:
      "Подготовка к синхрону — это 70% успеха. Перед мероприятием изучите программу, биографии спикеров, предыдущие выступления, специализированную лексику. Соберите глоссарий из 100–300 терминов. На само мероприятие приходите за час, проверяйте оборудование, договаривайтесь со сменщиком о ротации каждые 20–30 минут. Во время работы пейте воду, дышите ровно и помните: синхрон — это не дословный перевод, а передача смысла.",
  },
  {
    id: "a4",
    title: "Письменный перевод: ставки и расчёты",
    category: "Бизнес",
    readingMinutes: 6,
    excerpt:
      "Как считать стоимость перевода: за слово, за страницу, за час. Что учитывать в смете.",
    content:
      "В России традиционно считают за переводческую страницу (1800 знаков с пробелами), на Западе — за слово исходного текста. Среднерыночные ставки начинающего переводчика: 250–400 ₽/страница для пары EN-RU. Опытного: 600–1200 ₽/страница. При работе с CAT-инструментами часто применяется сетка скидок за повторы (matches): 100% match — 25% от ставки, fuzzy match 75–99% — 50%, no match — 100%.",
  },
  {
    id: "a5",
    title: "Локализация vs перевод",
    category: "Технологии перевода",
    readingMinutes: 7,
    excerpt:
      "Чем локализация отличается от перевода и почему это важно для маркетинга и UX.",
    content:
      "Перевод — это передача смысла текста с одного языка на другой. Локализация — это адаптация продукта (приложения, игры, сайта) к культурным особенностям рынка. Локализация включает не только перевод, но и работу с датами, валютами, единицами измерения, цветами, символикой и даже именами персонажей. Например, McDonald's в Индии не использует говядину, а в Японии меняет меню под местные вкусы. Это всё локализация.",
  },
];

export function getCourseById(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id);
}

export function getTeacherById(id: string): Teacher | undefined {
  return TEACHERS.find((t) => t.id === id);
}

export function getLanguageByCode(code: string): Language | undefined {
  return LANGUAGES.find((l) => l.code === code);
}

export function getDeckById(id: string): Deck | undefined {
  return DECKS.find((d) => d.id === id);
}

export function getArticleById(id: string): Article | undefined {
  return ARTICLES.find((a) => a.id === id);
}
