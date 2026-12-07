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

const curated: Record<string, { displayTitle?: string; description: string }> = {
  "01_scenarios/city/airplane.md": { description: "Follow a passenger journey from boarding and finding your seat to cabin requests, inflight services, and arrival." },
  "01_scenarios/city/airport.md": { displayTitle: "At the Airport", description: "Practice check-in, baggage drop, security, boarding, airport directions, and common travel questions." },
  "01_scenarios/city/beach.md": { displayTitle: "At the Beach", description: "Find your way around the beach, choose a spot, understand safety signs, and communicate naturally." },
  "01_scenarios/city/cinema.md": { displayTitle: "Going to the Movies", description: "Buy movie tickets, choose seats, ask about showtimes and refreshments, and talk about a film-going experience." },
  "01_scenarios/city/clothes.md": { displayTitle: "Shopping for Clothes", description: "Ask for sizes, colors, fitting rooms, recommendations, and help while shopping for everyday clothing in an American store." },
  "01_scenarios/city/directions.md": { displayTitle: "Asking for Directions", description: "Ask where places are, understand landmarks and street directions, and check that you are heading the right way." },
  "01_scenarios/city/ferry.md": { displayTitle: "At the Ferry Terminal", description: "Buy a ticket, find the right pier, ask about departure times, board the ferry, and locate passenger facilities." },
  "01_scenarios/city/ferry_journey.md": { displayTitle: "The Ferry Journey", description: "Practice conversations during a crossing: boarding, finding a seat, using onboard services, enjoying the deck, and arriving at port." },
  "01_scenarios/city/haircut.md": { displayTitle: "At the Barbershop / Hair Salon", description: "Explain the haircut you want, discuss length and style, answer the barber's questions, and make adjustments politely." },
  "01_scenarios/city/hospital.md": { displayTitle: "At the Hospital", description: "Describe a problem, provide basic information, ask where to go, and communicate with hospital staff in common situations." },
  "01_scenarios/city/park.md": { displayTitle: "A Walk in the Park", description: "Talk about paths, scenery, weather, facilities, outdoor activities, and simple encounters during a park visit." },
  "01_scenarios/city/restaurant.md": { displayTitle: "Ordering, Booking & Paying", description: "Make a reservation, order food, ask about menu items, request the check, and pay politely." },
  "01_scenarios/city/taxi.md": { displayTitle: "Taking a Taxi", description: "Book a ride, give your destination, confirm the route, ask about the fare, and handle common conversations with a driver." },
  "01_scenarios/city/train.md": { displayTitle: "On the Train (Amtrak)", description: "Handle the practical stages of an Amtrak trip: tickets, departure boards, platforms, seating, and asking train staff for help." },
  "01_scenarios/city/train_journey.md": { displayTitle: "The Train Journey", description: "Make natural conversation during a train ride, describe passing scenery, talk about comfort and travel plans, and interact with fellow passengers." },
  "01_scenarios/city/transit.md": { displayTitle: "Using the Subway & Bus", description: "Choose a route, buy or use a transit pass, read signs, transfer between services, and ask for help on public transportation." },
  "01_scenarios/city/zoo.md": { displayTitle: "At the Zoo", description: "Ask about animals, habitats, feeding times, maps, tickets, and visitor facilities while exploring a zoo." },
  "01_scenarios/clothes.md": { displayTitle: "Shopping for Clothes: Texas Style", description: "Explore a Western-inspired outfit, discuss shirts, jeans, boots and accessories, and communicate naturally with a sales associate." },
  "01_scenarios/emergency.md": { displayTitle: "Calling 911 in an Emergency", description: "Learn how to state your location, explain what happened, describe the immediate danger, and answer a 911 operator clearly." },
  "01_scenarios/phone.md": { displayTitle: "Answering the Phone", description: "Open a phone conversation, identify yourself, ask who is calling, take a message, and respond naturally to common calls." },
  "01_scenarios/refusal.md": { displayTitle: "Polite Refusals", description: "Decline invitations and requests tactfully, give a brief reason when appropriate, and keep the conversation friendly." },
  "01_scenarios/request.md": { displayTitle: "Making Polite Requests", description: "Ask people for help, information, or small favors using natural, considerate American English." },
  "02_southern_layer/patterns.md": { displayTitle: "Southern English: Everyday Patterns", description: "Recognize common Southern expressions and speech patterns, and distinguish regional usage from nationwide American English." },
  "02_southern_layer/virginia_real_voices.md": { displayTitle: "Listening to Real Southern Voices", description: "Listen for regional pronunciation, rhythm, vocabulary, and conversational style in authentic Virginia voices." },
  "03_phonetics/connected_speech.md": { displayTitle: "Connected Speech", description: "Train your ear to hear linking, sound reductions, blending, and rhythm in naturally spoken American English." },
  "04_lessons/lesson_01_glass.md": { displayTitle: "Describe a Glass", description: "Learn to describe an everyday object through its shape, material, details, position, and impression." },
  "04_lessons/lesson_02_knife.md": { displayTitle: "Describe a Knife", description: "Describe a knife's shape, parts, material, condition, position, and practical features with precise everyday vocabulary." },
  "04_lessons/lesson_03_table.md": { displayTitle: "Describe a Table", description: "Observe and describe a table's shape, size, material, surface, structure, and place in a room." },
  "04_lessons/lesson_04_city.md": { displayTitle: "Describe a City", description: "Describe streets, buildings, neighborhoods, public spaces, atmosphere, and the details that make a city distinctive." },
  "04_lessons/lesson_04_clock.md": { displayTitle: "Describe a Clock", description: "Talk about a clock's design, shape, display, materials, position, and the details you notice." },
  "04_lessons/lesson_05_living_room.md": { displayTitle: "Describe a Living Room", description: "Describe furniture, layout, lighting, colors, decoration, and the atmosphere of a living room." },
  "04_lessons/lesson_06_bedroom.md": { displayTitle: "Describe a Bedroom", description: "Name bedroom furniture and details, explain where things are, and describe comfort, lighting, and style." },
  "04_lessons/lesson_07_bathroom.md": { displayTitle: "Describe a Bathroom", description: "Describe bathroom fixtures, surfaces, storage, personal items, and the arrangement of the room." },
  "04_lessons/lesson_08_tableware.md": { displayTitle: "Set the Table", description: "Identify dishes, glasses, cutlery, napkins, and table settings, and explain how to prepare a table for a meal." },
  "04_lessons/lesson_10_entryway.md": { displayTitle: "Describe an Entryway", description: "Describe the entrance to a home, including doors, storage, shoes, coats, furniture, and practical details." },
  "04_lessons/lesson_11_laundry.md": { displayTitle: "Describe a Laundry Room", description: "Learn vocabulary for laundry appliances, supplies, storage, washing, drying, and everyday household routines." },
  "04_lessons/lesson_12_pantry.md": { displayTitle: "Describe a Pantry", description: "Describe pantry shelves, food storage, containers, groceries, and how a household organizes everyday supplies." },
  "04_lessons/lesson_14_terrace.md": { displayTitle: "Describe a Back Patio", description: "Describe an outdoor living area, its furniture, plants, materials, layout, and how people use the space." },
  "04_lessons/lesson_15_sounds_and_smells.md": { displayTitle: "Sounds and Smells", description: "Describe everyday sounds, noises, scents, and smells, and explain their source, intensity, and impression." },
  "04_lessons/lesson_16_feelings.md": { displayTitle: "Naming Emotions & Expressing Feelings", description: "Build vocabulary for emotions such as joy, fear, pride, guilt, hope, and relief, and explain what you feel and why." },
  "04_lessons/lesson_17_feelings_and_inner_feelings.md": { displayTitle: "Subtle Feelings & Inner States", description: "Describe nuanced inner experiences, uncertainty, gratitude, anxiety, trust, disappointment, and feelings that are difficult to name." },
  "05_idioms/lesson_01_bad_day.md": { displayTitle: "A Bad Day", description: "Understand idioms and natural expressions people use when plans go wrong, problems pile up, or someone is having a difficult day." },
  "05_idioms/lesson_02_fear_surprise.md": { displayTitle: "Fear, Surprise & Strong Emotions", description: "Learn idioms for shock, fear, surprise, disbelief, and intense reactions, with attention to tone and context." },
  "06_everyday_expressions/lesson_01_ability_confidence.md": { displayTitle: "Ability, Confidence & Possibilities", description: "Talk about what you can do, what you are capable of, what feels possible, and how confident you are." },
  "06_everyday_expressions/lesson_02_confusion_understanding.md": { displayTitle: "Confusion, Understanding & Complications", description: "Ask for clarification, explain what is confusing, check understanding, and describe situations that are complicated." },
  "06_everyday_expressions/lesson_03_opinions_doubts.md": { displayTitle: "Opinions, Doubts & Personal Views", description: "Share opinions, express uncertainty, qualify a point, and explain personal views without sounding overly direct." },
  "06_everyday_expressions/lesson_04_agreement_disagreement.md": { displayTitle: "Agreement, Disagreement & Conversation", description: "Agree, disagree, partly agree, and respond to other people's opinions while keeping a conversation constructive." },
  "06_everyday_expressions/lesson_05_reactions_responses.md": { displayTitle: "Reactions & Responses", description: "Respond naturally to news, comments, surprises, and everyday situations with appropriate conversational expressions." },
  "06_everyday_expressions/lesson_06_problems_frustration.md": { displayTitle: "Problems, Frustration & Everyday Complaints", description: "Explain what went wrong, express frustration, make a reasonable complaint, and seek a practical solution." },
  "06_everyday_expressions/lesson_07_requests_favors.md": { displayTitle: "Requests, Favors & Polite Communication", description: "Ask for help and favors, respond to requests, and use natural language to make everyday communication considerate." },
  "06_everyday_expressions/lesson_08_invitations_plans.md": { displayTitle: "Invitations, Plans & Making Arrangements", description: "Invite someone, accept or decline, suggest a time and place, and make or change plans." },
  "06_everyday_expressions/lesson_09_time_delays.md": { displayTitle: "Time, Delays & Being Late", description: "Talk about schedules, delays, running late, waiting, and changing plans when time becomes an issue." },
  "06_everyday_expressions/lesson_10_phone_texting.md": { displayTitle: "Phone Calls, Texting & Staying in Touch", description: "Handle everyday calls and text messages, start and end conversations, and stay in touch naturally." },
  "06_everyday_expressions/lesson_11_shopping_prices.md": { displayTitle: "Shopping, Prices & Everyday Transactions", description: "Ask about prices, compare options, discuss discounts, pay for purchases, and handle common shopping questions." },
  "06_everyday_expressions/lesson_12_restaurants_ordering.md": { displayTitle: "Restaurants, Ordering Food & Dining Out", description: "Order meals, ask about ingredients and menu choices, make special requests, and interact politely with restaurant staff." },
  "06_everyday_expressions/lesson_13_hotels_checkin.md": { displayTitle: "Hotels, Check-in & Staying at a Hotel", description: "Check in, confirm a reservation, ask about hotel services, report a problem, and communicate with the front desk." },
  "06_everyday_expressions/lesson_14_doctor_pharmacy.md": { displayTitle: "At the Doctor's Office & Pharmacy", description: "Describe symptoms, answer routine questions, understand basic instructions, and ask for help at a clinic or pharmacy." },
  "06_everyday_expressions/lesson_15_bank_atm.md": { displayTitle: "At the Bank, ATMs & Everyday Money Matters", description: "Ask about accounts, withdraw cash, use an ATM, solve common banking problems, and discuss everyday payments." },
  "06_everyday_expressions/lesson_16_renting_car_driving.md": { displayTitle: "Renting a Car, Driving & Roadside Assistance", description: "Rent a vehicle, discuss insurance and controls, ask about directions, and explain common roadside problems." },
  "06_everyday_expressions/lesson_17_airport_problems.md": { displayTitle: "Flight Delays, Cancellations & Travel Problems", description: "Explain a missed connection, delayed or cancelled flight, ask about rebooking, and understand airline assistance." },
  "07_african_american_english/aae_everyday_english.md": { displayTitle: "African American English: Everyday Use", description: "Explore features of African American English through authentic examples, meaning, context, and respectful listening—not imitation." },
  "08_texas_english/texas_english_listening.md": { displayTitle: "Texas English: Regional Voices", description: "Listen for the variety of Texas accents and expressions, and learn to recognize regional speech without relying on stereotypes." },
  "09_appalachian_english/appalachian_english_listening.md": { displayTitle: "Appalachian English: Mountain Voices", description: "Explore Appalachian speech through listening, regional vocabulary, pronunciation, and the cultural context of local voices." }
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
  const match = markdown.match(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+[^)]*)?\)/);
  if (!match) return { image: "", imageAlt: "", imageCredit: "" };

  let image = match[2].trim();
  if (!/^https?:\/\//i.test(image) && !image.startsWith("/")) {
    image = "/american-english-method/" + image.replace(/^(?:\.\.\/)+/, "").replace(/^\.\//, "").replace(/^public\//, "");
  }

  const afterImage = markdown.slice((match.index ?? 0) + match[0].length);
  const creditMatch = afterImage.match(/^\s*\n\s*\*Photo:\s*([^*]+)\*/m);

  return {
    image,
    imageAlt: match[1].trim(),
    imageCredit: creditMatch?.[1]?.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim() ?? ""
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
