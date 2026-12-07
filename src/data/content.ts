const markdownFiles = import.meta.glob(
  "../../{01_scenarios,02_southern_layer,03_phonetics,04_lessons,05_idioms,06_everyday_expressions,07_african_american_english,08_texas_english,09_appalachian_english}/**/*.md",
  { eager: true, query: "?raw", import: "default" }
) as Record<string, string>;

export const sections = [
  { id: "everyday-scenarios", title: "Everyday Scenarios", description: "Practical language for requests, refusals, phone calls, emergencies, and everyday interactions.", intro: "Start with real communication situations and learn how to respond naturally." },
  { id: "city-daily-life", title: "City & Daily Life", description: "English for travel, public places, services, and ordinary life in American cities.", intro: "Explore practical situations in places you may visit in everyday life." },
  { id: "descriptive-lessons", title: "Descriptive Lessons", description: "Learn to notice and describe objects, rooms, places, sounds, smells, and feelings.", intro: "Build descriptive language by observing real details and expressing what you notice." },
  { id: "southern-english", title: "Southern English", description: "A regional layer of American English, presented in context and clearly distinguished from nationwide usage.", intro: "Understand regional expressions without mistaking them for universal American English." },
  { id: "african-american-english", title: "African American English", description: "Understand a diverse and influential variety of American English through practical listening, meaning, and context.", intro: "Learn to recognize real language patterns respectfully, without stereotypes or imitation." },
  { id: "texas-english", title: "Texas English", description: "Explore the varied regional voices of Texas through authentic listening and practical language.", intro: "Hear regional differences across Texas and learn to understand real speakers without imitating stereotypes." },
  { id: "appalachian-english", title: "Appalachian English", description: "Explore the voices, grammar, pronunciation, and oral-history traditions of the Appalachian region.", intro: "Hear the voices of Appalachia, understand regional variation, and learn to recognize distinctive language patterns without imitating stereotypes." },
  { id: "connected-speech", title: "Connected Speech", description: "Understand how sounds connect, reduce, and flow in natural spoken American English.", intro: "Train your ear to recognize the language as it is actually spoken." },
  { id: "idioms", title: "Idioms", description: "Common, useful idioms selected for natural everyday conversation.", intro: "Focus on expressions that are practical, current, and widely understood." },
  { id: "everyday-expressions", title: "Everyday Expressions", description: "High-frequency conversational patterns for opinions, reactions, requests, plans, and more.", intro: "Build a practical repertoire of phrases for relaxed everyday communication." }
] as const;

const curated: Record<string, { displayTitle: string; description: string }> = {
  "04_lessons/lesson_01_glass.md": {
    displayTitle: "Describe a Glass",
    description: "Learn to describe an everyday object through its shape, material, details, position, and impression."
  },
  "01_scenarios/city/beach.md": {
    displayTitle: "At the Beach",
    description: "Find your way around the beach, choose a spot, understand safety signs, and communicate naturally."
  },
  "01_scenarios/city/airport.md": {
    displayTitle: "At the Airport",
    description: "Practice check-in, baggage drop, security, boarding, airport directions, and common travel questions."
  },
  "01_scenarios/city/ferry.md": {
    displayTitle: "At the Ferry Terminal",
    description: "Buy a ticket, find the right pier, ask about departure times, board the ferry, and locate passenger facilities."
  },
  "01_scenarios/city/ferry_journey.md": {
    displayTitle: "The Ferry Journey",
    description: "Practice conversations during a crossing: boarding, finding a seat, using onboard services, enjoying the deck, and arriving at port."
  },
  "01_scenarios/city/train.md": {
    displayTitle: "On the Train (Amtrak)",
    description: "Handle the practical stages of an Amtrak trip: tickets, departure boards, platforms, seating, and asking train staff for help."
  },
  "01_scenarios/city/train_journey.md": {
    displayTitle: "The Train Journey",
    description: "Make natural conversation during a train ride, describe passing scenery, talk about comfort and travel plans, and interact with fellow passengers."
  },
  "01_scenarios/city/clothes.md": {
    displayTitle: "Shopping for Clothes",
    description: "Ask for sizes, colors, fitting rooms, recommendations, and help while shopping for everyday clothing in an American store."
  },
  "01_scenarios/clothes.md": {
    displayTitle: "Shopping for Clothes: Texas Style",
    description: "Explore a Western-inspired outfit, discuss shirts, jeans, boots and accessories, and communicate naturally with a sales associate."
  },
  "01_scenarios/city/restaurant.md": {
    displayTitle: "Ordering, Booking & Paying",
    description: "Practice making a reservation, ordering food, asking about menu items, requesting the check, and paying politely."
  },
  "04_lessons/lesson_16_feelings.md": {
    displayTitle: "Naming Emotions & Expressing Feelings",
    description: "Build vocabulary for emotions such as joy, fear, pride, guilt, hope, and relief, and explain what you feel and why."
  },
  "04_lessons/lesson_17_feelings_and_inner_feelings.md": {
    displayTitle: "Subtle Feelings & Inner States",
    description: "Describe nuanced inner experiences, uncertainty, gratitude, anxiety, trust, disappointment, and feelings that are difficult to name."
  }
};

function classify(path: string) {
  if (path.startsWith("../../01_scenarios/city/")) return { section: "city-daily-life", type: "scenario" };
  if (path.startsWith("../../01_scenarios/")) return { section: "everyday-scenarios", type: "scenario" };
  if (path.startsWith("../../02_southern_layer/")) return { section: "southern-english", type: "regional-reference" };
  if (path.startsWith("../../07_african_american_english/")) return { section: "african-american-english", type: "language-variety-lesson" };
  if (path.startsWith("../../08_texas_english/")) return { section: "texas-english", type: "language-variety-lesson" };
  if (path.startsWith("../../09_appalachian_english/")) return { section: "appalachian-english", type: "language-variety-lesson" };
  if (path.startsWith("../../03_phonetics/")) return { section: "connected-speech", type: "pronunciation-reference" };
  if (path.startsWith("../../04_lessons/")) return { section: "descriptive-lessons", type: "descriptive-lesson" };
  if (path.startsWith("../../05_idioms/")) return { section: "idioms", type: "idiom-lesson" };
  return { section: "everyday-expressions", type: "expression-lesson" };
}

function slugFromPath(path: string) {
  const filename = path.split("/").pop() ?? "lesson";
  return filename
    .replace(/\.md$/i, "")
    .replace(/^lesson_\d+_/, "")
    .replace(/_/g, "-")
    .toLowerCase();
}

function titleFromMarkdown(markdown: string, path: string) {
  const heading = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (heading) return heading;
  return (path.split("/").pop() ?? "Lesson").replace(/\.md$/i, "").replace(/_/g, " ");
}

function displayTitleFromHeading(title: string) {
  const parts = title.split(/\s+[—–-]\s+/);
  return (parts.length > 1 ? parts[parts.length - 1] : title)
    .replace(/^Урок\s+\d+\s*:\s*/i, "")
    .trim();
}

function extractLessonVisual(markdown: string) {
  const match = markdown.match(/!\\[([^\\]]*)\\]\\(([^)\\s]+)(?:\\s+[^)]*)?\\)/);
  if (!match) return { image: "", imageAlt: "", imageCredit: "" };

  let image = match[2].trim();
  if (!/^https?:\\/\\//i.test(image) && !image.startsWith("/")) {
    image = "/american-english-method/" + image.replace(/^\\.\\//, "").replace(/^public\\//, "");
  }

  const afterImage = markdown.slice((match.index ?? 0) + match[0].length);
  const creditMatch = afterImage.match(/^\\s*\\n\\s*\\*Photo:\\s*([^*]+)\\*/m);

  return {
    image,
    imageAlt: match[1].trim(),
    imageCredit: creditMatch?.[1]?.replace(/\\[([^\\]]+)\\]\\([^)]+\\)/g, "$1").trim() ?? ""
  };
}

export const lessons = Object.entries(markdownFiles)
  .filter(([path]) => !path.endsWith("/IDIOMS_FILTER.md"))
  .map(([modulePath, markdown]) => {
    const source = modulePath.replace(/^\.\.\/\.\.\//, "");
    const { section, type } = classify(modulePath);
    const title = titleFromMarkdown(markdown, source);
    const custom = curated[source];
    const slug = slugFromPath(modulePath);
    const visual = extractLessonVisual(markdown);
    return {
      id: source.replace(/\.md$/i, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase(),
      section,
      type,
      title,
      displayTitle: custom?.displayTitle ?? displayTitleFromHeading(title),
      description: custom?.description ?? `Build practical American English skills through ${displayTitleFromHeading(title).toLowerCase()}, with examples and context from the lesson.`,
      image: visual.image,
      imageAlt: visual.imageAlt,
      imageCredit: visual.imageCredit,
      slug,
      source,
      markdown
    };
  })
  .sort((a, b) => a.source.localeCompare(b.source, undefined, { numeric: true }));

export type SectionId = typeof sections[number]["id"];
