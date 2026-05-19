// All English educational content pools - randomized per session.

export interface QuizQ {
  q: string;
  options: string[];
  answer: number; // index
  explanation?: string;
}

export interface RoadmapUnit {
  title: string;
  goal: string;
  grammarTopic: string;
  vocabularyTheme: string;
  readingTheme: string;
}

export interface GrammarTopicMeta {
  difficulty: "Beginner" | "Elementary" | "Intermediate" | "Upper-intermediate";
  description: string;
  examples: string[];
  commonMistakes: string[];
}

export const GRAMMAR_TOPICS: string[] = [
  "Present Simple",
  "Present Continuous",
  "Present Perfect",
  "Present Perfect Continuous",
  "Past Simple",
  "Past Continuous",
  "Past Perfect",
  "Past Perfect Continuous",
  "Future Simple (will)",
  "Future with (be going to)",
  "Future Continuous",
  "Future Perfect",
  "Articles (a/an/the)",
  "Nouns & Plurals",
  "Pronouns",
  "Adjectives & Adverbs",
  "Comparatives & Superlatives",
  "Modal Verbs",
  "Conditionals",
  "Passive Voice",
  "Reported Speech",
  "Prepositions",
  "Conjunctions",
  "Question Forms",
  "Phrasal Verbs",
  "Gerunds & Infinitives",
];

export const YOUTUBE_PLACEHOLDER = "https://www.youtube.com/embed/dQw4w9WgXcQ";

export const ROADMAP_UNITS: RoadmapUnit[][] = [
  [
    {
      title: "Present Simple & daily routines",
      goal: "Talk about school days, hobbies, and repeated actions.",
      grammarTopic: "Present Simple",
      vocabularyTheme: "daily routines",
      readingTheme: "student life",
    },
    {
      title: "Present Continuous & actions now",
      goal: "Describe what people are doing at this moment.",
      grammarTopic: "Present Continuous",
      vocabularyTheme: "classroom actions",
      readingTheme: "a day at school",
    },
    {
      title: "Articles & classroom objects",
      goal: "Use a, an, and the with familiar nouns.",
      grammarTopic: "Articles (a/an/the)",
      vocabularyTheme: "school objects",
      readingTheme: "my classroom",
    },
    {
      title: "Nouns, plurals & people",
      goal: "Name people and things using correct singular and plural forms.",
      grammarTopic: "Nouns & Plurals",
      vocabularyTheme: "people and places",
      readingTheme: "family and friends",
    },
    {
      title: "Pronouns & personal profile",
      goal: "Introduce yourself and other people clearly.",
      grammarTopic: "Pronouns",
      vocabularyTheme: "personal information",
      readingTheme: "student profiles",
    },
  ],
  [
    {
      title: "Past Simple & experiences",
      goal: "Explain finished events from yesterday, last week, and childhood.",
      grammarTopic: "Past Simple",
      vocabularyTheme: "past activities",
      readingTheme: "Naadam Festival",
    },
    {
      title: "Past Continuous & stories",
      goal: "Describe background actions in a story.",
      grammarTopic: "Past Continuous",
      vocabularyTheme: "story actions",
      readingTheme: "travel moments",
    },
    {
      title: "Adjectives, adverbs & descriptions",
      goal: "Describe people, places, and actions with more detail.",
      grammarTopic: "Adjectives & Adverbs",
      vocabularyTheme: "describing words",
      readingTheme: "Modern Ulaanbaatar",
    },
    {
      title: "Comparatives & choices",
      goal: "Compare places, people, and school subjects.",
      grammarTopic: "Comparatives & Superlatives",
      vocabularyTheme: "comparison language",
      readingTheme: "city and countryside",
    },
    {
      title: "Prepositions & places",
      goal: "Say where things are and where events happen.",
      grammarTopic: "Prepositions",
      vocabularyTheme: "locations",
      readingTheme: "The Gobi Desert",
    },
  ],
  [
    {
      title: "Present Perfect & achievements",
      goal: "Talk about life experience and recent results.",
      grammarTopic: "Present Perfect",
      vocabularyTheme: "achievements",
      readingTheme: "learning milestones",
    },
    {
      title: "Present Perfect Continuous & effort",
      goal: "Explain how long an action has continued.",
      grammarTopic: "Present Perfect Continuous",
      vocabularyTheme: "study habits",
      readingTheme: "exam preparation",
    },
    {
      title: "Future with will & plans",
      goal: "Make predictions and quick decisions.",
      grammarTopic: "Future Simple (will)",
      vocabularyTheme: "future plans",
      readingTheme: "career dreams",
    },
    {
      title: "Going to & intentions",
      goal: "Describe plans and evidence-based predictions.",
      grammarTopic: "Future with (be going to)",
      vocabularyTheme: "weekend plans",
      readingTheme: "school projects",
    },
    {
      title: "Modal verbs & advice",
      goal: "Give advice, express ability, and explain rules.",
      grammarTopic: "Modal Verbs",
      vocabularyTheme: "rules and advice",
      readingTheme: "healthy habits",
    },
  ],
  [
    {
      title: "Conditionals & choices",
      goal: "Explain real and imaginary situations.",
      grammarTopic: "Conditionals",
      vocabularyTheme: "decisions",
      readingTheme: "problem solving",
    },
    {
      title: "Passive voice & processes",
      goal: "Describe how things are made or done.",
      grammarTopic: "Passive Voice",
      vocabularyTheme: "process verbs",
      readingTheme: "Mongolian crafts",
    },
    {
      title: "Reported speech & messages",
      goal: "Report what someone said or asked.",
      grammarTopic: "Reported Speech",
      vocabularyTheme: "communication",
      readingTheme: "news and interviews",
    },
    {
      title: "Question forms & interviews",
      goal: "Ask clear questions in conversations and surveys.",
      grammarTopic: "Question Forms",
      vocabularyTheme: "interview words",
      readingTheme: "student survey",
    },
    {
      title: "Conjunctions & connected ideas",
      goal: "Connect reasons, contrasts, and results.",
      grammarTopic: "Conjunctions",
      vocabularyTheme: "linking words",
      readingTheme: "short opinion text",
    },
  ],
  [
    {
      title: "Past Perfect & sequence",
      goal: "Show which past event happened first.",
      grammarTopic: "Past Perfect",
      vocabularyTheme: "time markers",
      readingTheme: "historical events",
    },
    {
      title: "Past Perfect Continuous & cause",
      goal: "Explain long past actions and their results.",
      grammarTopic: "Past Perfect Continuous",
      vocabularyTheme: "cause and result",
      readingTheme: "long journeys",
    },
    {
      title: "Future Continuous & schedules",
      goal: "Describe actions in progress at a future time.",
      grammarTopic: "Future Continuous",
      vocabularyTheme: "schedules",
      readingTheme: "future school day",
    },
    {
      title: "Future Perfect & goals",
      goal: "Talk about things completed before a future deadline.",
      grammarTopic: "Future Perfect",
      vocabularyTheme: "deadlines",
      readingTheme: "graduation goals",
    },
    {
      title: "Phrasal verbs, gerunds & fluency",
      goal: "Use more natural English in longer answers.",
      grammarTopic: "Phrasal Verbs",
      vocabularyTheme: "natural expressions",
      readingTheme: "independent learning",
    },
  ],
];

const grammarDifficulty = (idx: number): GrammarTopicMeta["difficulty"] => {
  if (idx < 5) return "Beginner";
  if (idx < 12) return "Elementary";
  if (idx < 20) return "Intermediate";
  return "Upper-intermediate";
};

export const GRAMMAR_TOPIC_META: Record<string, GrammarTopicMeta> = Object.fromEntries(
  GRAMMAR_TOPICS.map((topic, idx) => [
    topic,
    {
      difficulty: grammarDifficulty(idx),
      description: `Use ${topic.toLowerCase()} to make English sentences more accurate in speaking, writing, and exam answers.`,
      examples: [
        "I study English after school.",
        "She is reading a grammar book.",
        "We have learned many new words.",
      ],
      commonMistakes: [
        "Forgetting the helping verb or ending.",
        "Mixing this pattern with another tense.",
        "Translating word-for-word instead of checking English word order.",
      ],
    },
  ]),
);

// Generate a pool of quizzes per topic (at least 6 each so we can shuffle).
function makeQuizPool(topic: string): QuizQ[] {
  const base: Record<string, QuizQ[]> = {
    "Present Simple": [
      { q: "She ___ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1 },
      {
        q: "They ___ football on Sundays.",
        options: ["plays", "playing", "play", "played"],
        answer: 2,
      },
      { q: "Water ___ at 100°C.", options: ["boil", "boils", "boiling", "boiled"], answer: 1 },
      {
        q: "I ___ coffee in the morning.",
        options: ["drink", "drinks", "drinking", "drank"],
        answer: 0,
      },
      { q: "He ___ in Ulaanbaatar.", options: ["live", "lives", "living", "lived"], answer: 1 },
      {
        q: "We ___ English twice a week.",
        options: ["studies", "study", "studying", "studied"],
        answer: 1,
      },
    ],
    "Present Continuous": [
      { q: "Listen! The baby ___.", options: ["cries", "is crying", "cry", "cried"], answer: 1 },
      { q: "I ___ my homework right now.", options: ["do", "did", "am doing", "does"], answer: 2 },
      {
        q: "They ___ TV at the moment.",
        options: ["watch", "are watching", "watches", "watched"],
        answer: 1,
      },
      {
        q: "Why ___ you ___?",
        options: ["are/laughing", "do/laugh", "is/laughing", "did/laugh"],
        answer: 0,
      },
      {
        q: "She ___ a new book this week.",
        options: ["reads", "is reading", "read", "reading"],
        answer: 1,
      },
      {
        q: "We ___ for the bus now.",
        options: ["wait", "waits", "are waiting", "waited"],
        answer: 2,
      },
    ],
    "Present Perfect": [
      { q: "I ___ to Japan twice.", options: ["have been", "has been", "was", "am"], answer: 0 },
      {
        q: "She ___ her homework already.",
        options: ["finished", "has finished", "finish", "finishing"],
        answer: 1,
      },
      {
        q: "They ___ here for 5 years.",
        options: ["live", "lived", "have lived", "are living"],
        answer: 2,
      },
      {
        q: "___ you ever ___ sushi?",
        options: ["Did/eat", "Have/eaten", "Do/eat", "Will/eat"],
        answer: 1,
      },
      { q: "He ___ just arrived.", options: ["has", "have", "is", "was"], answer: 0 },
      {
        q: "We ___ each other since childhood.",
        options: ["know", "knew", "have known", "knowing"],
        answer: 2,
      },
    ],
    "Present Perfect Continuous": [
      {
        q: "I ___ for 2 hours.",
        options: ["study", "studied", "have been studying", "am studying"],
        answer: 2,
      },
      {
        q: "She ___ tennis since morning.",
        options: ["plays", "played", "has been playing", "is playing"],
        answer: 2,
      },
      {
        q: "They ___ on this project all week.",
        options: ["work", "worked", "have been working", "are working"],
        answer: 2,
      },
      {
        q: "How long ___ you ___ English?",
        options: ["do/learn", "did/learn", "have/been learning", "are/learning"],
        answer: 2,
      },
      {
        q: "He ___ very tired lately.",
        options: ["is", "was", "has been feeling", "feels"],
        answer: 2,
      },
      {
        q: "We ___ for the bus for 30 minutes.",
        options: ["wait", "waited", "have been waiting", "are waiting"],
        answer: 2,
      },
    ],
    "Past Simple": [
      { q: "I ___ to school yesterday.", options: ["go", "goes", "went", "gone"], answer: 2 },
      {
        q: "She ___ her homework last night.",
        options: ["finish", "finished", "finishes", "finishing"],
        answer: 1,
      },
      {
        q: "They ___ football on Sunday.",
        options: ["play", "played", "plays", "playing"],
        answer: 1,
      },
      {
        q: "He ___ in Ulaanbaatar in 2010.",
        options: ["live", "lived", "lives", "living"],
        answer: 1,
      },
      {
        q: "We ___ a great time at the party.",
        options: ["have", "had", "has", "having"],
        answer: 1,
      },
      {
        q: "The movie ___ at 7 PM.",
        options: ["start", "started", "starts", "starting"],
        answer: 1,
      },
    ],
    "Past Continuous": [
      {
        q: "I ___ when the phone rang.",
        options: ["sleep", "slept", "was sleeping", "am sleeping"],
        answer: 2,
      },
      {
        q: "They ___ dinner when I arrived.",
        options: ["have", "had", "were having", "are having"],
        answer: 2,
      },
      {
        q: "She ___ TV at 8 PM last night.",
        options: ["watch", "watched", "was watching", "is watching"],
        answer: 2,
      },
      {
        q: "What ___ you ___ at that time?",
        options: ["did/do", "were/doing", "are/doing", "do/do"],
        answer: 1,
      },
      {
        q: "We ___ to music all evening.",
        options: ["listen", "listened", "were listening", "are listening"],
        answer: 2,
      },
      {
        q: "He ___ his car when it started raining.",
        options: ["wash", "washed", "was washing", "is washing"],
        answer: 2,
      },
    ],
    "Past Perfect": [
      {
        q: "I ___ dinner before they arrived.",
        options: ["had cooked", "cooked", "have cooked", "was cooking"],
        answer: 0,
      },
      {
        q: "She ___ the movie already.",
        options: ["saw", "had seen", "has seen", "was seeing"],
        answer: 1,
      },
      {
        q: "They ___ before the meeting started.",
        options: ["left", "had left", "have left", "were leaving"],
        answer: 1,
      },
      {
        q: "He ___ never ___ sushi before that day.",
        options: ["had/eaten", "has/eaten", "was/eating", "did/eat"],
        answer: 0,
      },
      {
        q: "We ___ our homework by the time teacher came.",
        options: ["finished", "had finished", "have finished", "were finishing"],
        answer: 1,
      },
      {
        q: "The train ___ already ___ when we reached the station.",
        options: ["has/left", "had/left", "was/leaving", "did/leave"],
        answer: 1,
      },
    ],
    "Past Perfect Continuous": [
      {
        q: "I ___ for 2 hours before you came.",
        options: ["waited", "had been waiting", "have been waiting", "was waiting"],
        answer: 1,
      },
      {
        q: "She ___ tennis since childhood before she got injured.",
        options: ["played", "had been playing", "has been playing", "was playing"],
        answer: 1,
      },
      {
        q: "They ___ on the project for months before it launched.",
        options: ["worked", "had been working", "have been working", "were working"],
        answer: 1,
      },
      {
        q: "He ___ very hard before the exam.",
        options: ["studied", "had been studying", "has been studying", "was studying"],
        answer: 1,
      },
      {
        q: "We ___ for 30 minutes when the bus finally arrived.",
        options: ["waited", "had been waiting", "have been waiting", "were waiting"],
        answer: 1,
      },
      {
        q: "It ___ all night before the sun came up.",
        options: ["rained", "had been raining", "has been raining", "was raining"],
        answer: 1,
      },
    ],
    "Future Simple (will)": [
      { q: "I ___ you tomorrow.", options: ["call", "called", "will call", "calling"], answer: 2 },
      {
        q: "She ___ her birthday next week.",
        options: ["celebrate", "celebrated", "will celebrate", "celebrates"],
        answer: 2,
      },
      { q: "They ___ probably late.", options: ["are", "were", "will be", "been"], answer: 2 },
      { q: "___ you help me?", options: ["Do", "Did", "Will", "Are"], answer: 2 },
      {
        q: "We ___ the meeting at 10 AM.",
        options: ["start", "started", "will start", "starting"],
        answer: 2,
      },
      { q: "He ___ never forget this.", options: ["will", "shall", "would", "can"], answer: 0 },
    ],
    "Future with (be going to)": [
      {
        q: "I ___ to the party tonight.",
        options: ["will go", "am going to go", "go", "went"],
        answer: 1,
      },
      {
        q: "Look at those clouds! It ___.",
        options: ["will rain", "is going to rain", "rains", "rained"],
        answer: 1,
      },
      {
        q: "She ___ a doctor when she grows up.",
        options: ["will be", "is going to be", "is", "was"],
        answer: 1,
      },
      {
        q: "They ___ their grandparents this weekend.",
        options: ["will visit", "are going to visit", "visit", "visited"],
        answer: 1,
      },
      {
        q: "We ___ dinner at 7 PM.",
        options: ["will have", "are going to have", "have", "had"],
        answer: 1,
      },
      {
        q: "He ___ his homework later.",
        options: ["will do", "is going to do", "does", "did"],
        answer: 1,
      },
    ],
    "Future Continuous": [
      {
        q: "At this time tomorrow, I ___ to London.",
        options: ["will fly", "will be flying", "am flying", "fly"],
        answer: 1,
      },
      {
        q: "She ___ at 9 AM tomorrow.",
        options: ["will work", "will be working", "works", "worked"],
        answer: 1,
      },
      {
        q: "They ___ dinner when we arrive.",
        options: ["will have", "will be having", "have", "had"],
        answer: 1,
      },
      {
        q: "What ___ you ___ at this time next week?",
        options: ["will/do", "will/be doing", "are/doing", "do/do"],
        answer: 1,
      },
      {
        q: "We ___ TV all evening tomorrow.",
        options: ["will watch", "will be watching", "watch", "watched"],
        answer: 1,
      },
      {
        q: "He ___ his car at this time tomorrow.",
        options: ["will wash", "will be washing", "washes", "washed"],
        answer: 1,
      },
    ],
    "Future Perfect": [
      {
        q: "By next year, I ___ here for 10 years.",
        options: ["will live", "will have lived", "have lived", "lived"],
        answer: 1,
      },
      {
        q: "She ___ her homework by 8 PM.",
        options: ["will finish", "will have finished", "finishes", "finished"],
        answer: 1,
      },
      {
        q: "They ___ the project by next month.",
        options: ["will complete", "will have completed", "complete", "completed"],
        answer: 1,
      },
      {
        q: "By the time you arrive, we ___.",
        options: ["will leave", "will have left", "leave", "left"],
        answer: 1,
      },
      {
        q: "He ___ the book by Friday.",
        options: ["will read", "will have read", "reads", "read"],
        answer: 1,
      },
      {
        q: "We ___ dinner by the time they come.",
        options: ["will have", "will have had", "have", "had"],
        answer: 1,
      },
    ],
    "Articles (a/an/the)": [
      { q: "I saw ___ elephant at the zoo.", options: ["a", "an", "the", "-"], answer: 1 },
      { q: "She is ___ teacher.", options: ["a", "an", "the", "-"], answer: 0 },
      { q: "___ sun rises in the east.", options: ["A", "An", "The", "-"], answer: 2 },
      {
        q: "I have ___ apple and ___ orange.",
        options: ["a/a", "an/an", "an/a", "a/an"],
        answer: 2,
      },
      { q: "He is ___ honest man.", options: ["a", "an", "the", "-"], answer: 1 },
      { q: "I bought ___ book yesterday.", options: ["a", "an", "the", "-"], answer: 0 },
    ],
    "Nouns & Plurals": [
      { q: "I have three ___.", options: ["child", "childs", "children", "childrens"], answer: 2 },
      {
        q: "There are many ___ in the library.",
        options: ["book", "books", "bookes", "book's"],
        answer: 1,
      },
      {
        q: "The ___ are playing outside.",
        options: ["mouse", "mouses", "mice", "mices"],
        answer: 2,
      },
      { q: "She has two ___.", options: ["foot", "foots", "feet", "feets"], answer: 2 },
      {
        q: "I saw some ___ in the garden.",
        options: ["sheep", "sheeps", "sheepes", "sheep's"],
        answer: 0,
      },
      {
        q: "There are many ___ in the city.",
        options: ["person", "persons", "people", "peoples"],
        answer: 2,
      },
    ],
    Pronouns: [
      { q: "___ likes chocolate.", options: ["He", "Him", "His", "Himself"], answer: 0 },
      { q: "I saw ___ at the store.", options: ["she", "her", "hers", "herself"], answer: 1 },
      { q: "This book is ___.", options: ["my", "mine", "me", "I"], answer: 1 },
      { q: "They did it ___.", options: ["themself", "themselves", "their", "theirs"], answer: 1 },
      { q: "___ is coming to the party.", options: ["We", "Us", "Our", "Ours"], answer: 0 },
      { q: "Give it to ___.", options: ["he", "him", "his", "himself"], answer: 1 },
    ],
    "Adjectives & Adverbs": [
      {
        q: "She sings ___.",
        options: ["beautiful", "beautifully", "beauty", "more beautiful"],
        answer: 1,
      },
      {
        q: "He is a ___ driver.",
        options: ["careful", "carefully", "care", "more careful"],
        answer: 0,
      },
      { q: "The car runs ___.", options: ["fast", "fastly", "faster", "fastest"], answer: 0 },
      { q: "She speaks English ___.", options: ["good", "well", "better", "best"], answer: 1 },
      {
        q: "This is a ___ problem.",
        options: ["serious", "seriously", "more serious", "most serious"],
        answer: 0,
      },
      { q: "He works ___.", options: ["hard", "hardly", "harder", "hardest"], answer: 0 },
    ],
    "Comparatives & Superlatives": [
      {
        q: "She is ___ than her sister.",
        options: ["tall", "taller", "tallest", "more tall"],
        answer: 1,
      },
      {
        q: "This is the ___ movie I've ever seen.",
        options: ["good", "better", "best", "more good"],
        answer: 2,
      },
      {
        q: "Mount Everest is the ___ mountain.",
        options: ["high", "higher", "highest", "most high"],
        answer: 2,
      },
      {
        q: "This car is ___ than that one.",
        options: ["expensive", "more expensive", "most expensive", "expensiver"],
        answer: 1,
      },
      {
        q: "He is the ___ student in the class.",
        options: ["intelligent", "more intelligent", "most intelligent", "intelligenter"],
        answer: 2,
      },
      {
        q: "Today is ___ than yesterday.",
        options: ["cold", "colder", "coldest", "more cold"],
        answer: 1,
      },
    ],
    "Modal Verbs": [
      { q: "You ___ wear a seatbelt.", options: ["should", "must", "can", "would"], answer: 1 },
      { q: "I ___ swim when I was 5.", options: ["can", "could", "may", "might"], answer: 1 },
      { q: "She ___ be at home now.", options: ["must", "can", "should", "would"], answer: 0 },
      { q: "You ___ have called me.", options: ["should", "must", "can", "would"], answer: 0 },
      { q: "___ I help you?", options: ["Shall", "Will", "Should", "Must"], answer: 0 },
      {
        q: "They ___ have missed the bus.",
        options: ["might", "must", "can", "should"],
        answer: 0,
      },
    ],
    Conditionals: [
      { q: "If it rains, I ___ stay home.", options: ["will", "would", "did", "had"], answer: 0 },
      {
        q: "If I were rich, I ___ travel the world.",
        options: ["will", "would", "did", "had"],
        answer: 1,
      },
      {
        q: "If she had studied, she ___ the exam.",
        options: ["will pass", "would pass", "would have passed", "passed"],
        answer: 2,
      },
      {
        q: "If I ___ you, I would accept the offer.",
        options: ["am", "was", "were", "be"],
        answer: 2,
      },
      {
        q: "If he calls, tell him I ___ out.",
        options: ["will be", "would be", "was", "am"],
        answer: 0,
      },
      {
        q: "If we had known, we ___ helped.",
        options: ["will", "would", "would have", "had"],
        answer: 2,
      },
    ],
    "Passive Voice": [
      {
        q: "The book ___ by many students.",
        options: ["read", "reads", "is read", "is reading"],
        answer: 2,
      },
      {
        q: "The house ___ in 1990.",
        options: ["built", "was built", "is built", "builds"],
        answer: 1,
      },
      {
        q: "English ___ all over the world.",
        options: ["speaks", "is spoken", "is speaking", "spoke"],
        answer: 1,
      },
      {
        q: "The letter ___ yesterday.",
        options: ["sent", "was sent", "is sent", "sends"],
        answer: 1,
      },
      {
        q: "The cake ___ by my mother.",
        options: ["bake", "baked", "was baked", "is baking"],
        answer: 2,
      },
      {
        q: "The work ___ by the team.",
        options: ["completed", "was completed", "is completed", "completes"],
        answer: 1,
      },
    ],
    "Reported Speech": [
      { q: "She said she ___ tired.", options: ["is", "was", "be", "are"], answer: 1 },
      {
        q: "He told me he ___ come tomorrow.",
        options: ["will", "would", "can", "may"],
        answer: 1,
      },
      {
        q: "They said they ___ to London.",
        options: ["go", "went", "had gone", "were going"],
        answer: 2,
      },
      { q: "She asked if I ___ help her.", options: ["can", "could", "will", "may"], answer: 1 },
      {
        q: "He said he ___ the movie.",
        options: ["likes", "liked", "had liked", "liking"],
        answer: 1,
      },
      { q: "They told us they ___ happy.", options: ["are", "were", "had been", "be"], answer: 1 },
    ],
    Prepositions: [
      { q: "I'm good ___ math.", options: ["in", "on", "at", "for"], answer: 2 },
      { q: "She is afraid ___ spiders.", options: ["of", "to", "with", "about"], answer: 0 },
      { q: "We arrived ___ the station.", options: ["to", "at", "in", "on"], answer: 1 },
      { q: "He is interested ___ music.", options: ["on", "at", "in", "for"], answer: 2 },
      { q: "The book is ___ the table.", options: ["in", "on", "at", "to"], answer: 1 },
      { q: "She lives ___ New York.", options: ["in", "at", "on", "to"], answer: 0 },
    ],
    Conjunctions: [
      { q: "I like tea ___ coffee.", options: ["and", "or", "but", "so"], answer: 0 },
      { q: "She studied hard, ___ she failed.", options: ["and", "or", "but", "so"], answer: 2 },
      { q: "It was raining, ___ we stayed home.", options: ["and", "or", "but", "so"], answer: 3 },
      { q: "You can have tea ___ coffee.", options: ["and", "or", "but", "so"], answer: 1 },
      { q: "He is rich ___ unhappy.", options: ["and", "or", "but", "so"], answer: 2 },
      { q: "She was tired, ___ she went to bed.", options: ["and", "or", "but", "so"], answer: 3 },
    ],
    "Question Forms": [
      { q: "___ do you live?", options: ["What", "Where", "When", "Why"], answer: 1 },
      { q: "___ is your name?", options: ["What", "Where", "When", "Why"], answer: 0 },
      { q: "___ did you arrive?", options: ["What", "Where", "When", "Why"], answer: 2 },
      { q: "___ are you crying?", options: ["What", "Where", "When", "Why"], answer: 3 },
      { q: "___ much does it cost?", options: ["How", "What", "Where", "When"], answer: 0 },
      { q: "___ often do you exercise?", options: ["What", "Where", "How", "When"], answer: 2 },
    ],
    "Phrasal Verbs": [
      {
        q: "Please ___ the lights.",
        options: ["turn on", "turn off", "turn up", "turn down"],
        answer: 0,
      },
      {
        q: "I need to ___ early tomorrow.",
        options: ["get up", "get on", "get off", "get in"],
        answer: 0,
      },
      {
        q: "She ___ with her boyfriend.",
        options: ["broke up", "broke down", "broke in", "broke out"],
        answer: 0,
      },
      {
        q: "Can you ___ my cat?",
        options: ["look after", "look for", "look up", "look out"],
        answer: 0,
      },
      { q: "They ___ the meeting.", options: ["put off", "put on", "put up", "put in"], answer: 0 },
      {
        q: "I ___ my keys.",
        options: ["look for", "look after", "look up", "look out"],
        answer: 0,
      },
    ],
    "Gerunds & Infinitives": [
      { q: "I enjoy ___ tennis.", options: ["play", "playing", "to play", "played"], answer: 1 },
      {
        q: "She decided ___ a doctor.",
        options: ["become", "becoming", "to become", "became"],
        answer: 2,
      },
      { q: "He avoids ___ late.", options: ["be", "being", "to be", "been"], answer: 1 },
      { q: "They want ___ to Paris.", options: ["go", "going", "to go", "went"], answer: 2 },
      { q: "I finished ___ my homework.", options: ["do", "doing", "to do", "did"], answer: 1 },
      {
        q: "She hopes ___ the exam.",
        options: ["pass", "passing", "to pass", "passed"],
        answer: 2,
      },
    ],
  };
  if (base[topic]) return base[topic];
  // Generic fallback pool customized with topic name
  return [
    {
      q: `Choose the correct use of ${topic}: "She ___ very well."`,
      options: ["sing", "sings", "singing", "sang"],
      answer: 1,
    },
    {
      q: `Identify correct sentence (${topic}).`,
      options: ["He don't know.", "He doesn't knows.", "He doesn't know.", "He not know."],
      answer: 2,
    },
    { q: `${topic}: "I have ___ apple."`, options: ["a", "an", "the", "-"], answer: 1 },
    {
      q: `${topic}: pick the right modal: "You ___ smoke here."`,
      options: ["should", "must not", "can", "would"],
      answer: 1,
    },
    {
      q: `${topic}: comparative of "good".`,
      options: ["gooder", "more good", "better", "best"],
      answer: 2,
    },
    {
      q: `${topic}: "If I ___ rich, I would travel."`,
      options: ["am", "was", "were", "be"],
      answer: 2,
    },
    {
      q: `${topic}: passive of "They built it."`,
      options: ["It built.", "It was built.", "It is build.", "It built was."],
      answer: 1,
    },
    {
      q: `${topic}: preposition: "I'm good ___ math."`,
      options: ["in", "on", "at", "for"],
      answer: 2,
    },
  ];
}

export const GRAMMAR_QUIZZES: Record<string, QuizQ[]> = Object.fromEntries(
  GRAMMAR_TOPICS.map((t) => [t, makeQuizPool(t)]),
);

export const READING_PASSAGES = [
  {
    title: "Naadam Festival",
    text: "Naadam is Mongolia's largest summer festival. It features three traditional sports: wrestling, horse racing, and archery. People wear colorful deels and gather in Ulaanbaatar.",
    questions: [
      { q: "How many sports does Naadam feature?", options: ["2", "3", "4", "5"], answer: 1 },
      { q: "When is Naadam held?", options: ["Winter", "Spring", "Summer", "Autumn"], answer: 2 },
      { q: "What do people wear?", options: ["Jeans", "Deels", "Suits", "Uniforms"], answer: 1 },
    ],
  },
  {
    title: "The Gobi Desert",
    text: "The Gobi is one of the largest deserts in the world. It is cold in winter and hot in summer. Camels and snow leopards live there.",
    questions: [
      {
        q: "What animals live in the Gobi?",
        options: ["Lions and tigers", "Camels and leopards", "Bears", "Wolves only"],
        answer: 1,
      },
      {
        q: "Gobi is one of the ___ deserts.",
        options: ["smallest", "largest", "wettest", "coldest only"],
        answer: 1,
      },
      { q: "How is Gobi in summer?", options: ["Cold", "Hot", "Snowy", "Rainy"], answer: 1 },
    ],
  },
  {
    title: "Modern Ulaanbaatar",
    text: "Ulaanbaatar is the capital of Mongolia. It is home to over 1.5 million people. The city blends modern skyscrapers with traditional ger districts.",
    questions: [
      {
        q: "What is Ulaanbaatar?",
        options: ["A river", "The capital", "A mountain", "A desert"],
        answer: 1,
      },
      {
        q: "Population is over...",
        options: ["500,000", "1 million", "1.5 million", "5 million"],
        answer: 2,
      },
      {
        q: "City blends modern with...",
        options: ["jungles", "ger districts", "beaches", "farms"],
        answer: 1,
      },
    ],
  },
];

export const VOCAB_POOL: { word: string; def: string }[] = [
  { word: "achieve", def: "to successfully reach a goal" },
  { word: "brave", def: "showing courage" },
  { word: "curious", def: "eager to learn or know" },
  { word: "diligent", def: "showing care and effort in work" },
  { word: "eager", def: "wanting very much to do something" },
  { word: "fragile", def: "easily broken" },
  { word: "generous", def: "willing to give" },
  { word: "honest", def: "truthful and sincere" },
  { word: "improve", def: "to become better" },
  { word: "journey", def: "an act of traveling" },
  { word: "knowledge", def: "information and understanding" },
  { word: "loyal", def: "faithful to a person or cause" },
  { word: "modest", def: "not boastful" },
  { word: "novel", def: "new and original" },
  { word: "opportunity", def: "a chance for progress" },
  { word: "persuade", def: "to convince someone" },
  { word: "quiet", def: "making little noise" },
  { word: "reliable", def: "able to be trusted" },
  { word: "sincere", def: "free from pretense" },
  { word: "talented", def: "having a natural skill" },
];

export const SCRAMBLE_SENTENCES: string[] = [
  "I eat rice every day",
  "She reads books in the library",
  "We play football on Sundays",
  "They watch movies at home",
  "He drinks coffee every morning",
  "My brother teaches English",
  "The cat catches the mouse",
  "Students study grammar carefully",
  "Mongolian children love horses",
  "Tourists visit Ulaanbaatar often",
];

export const BLASTER_QUESTIONS: QuizQ[] = [
  {
    q: "Pick correct: ___ apple a day keeps the doctor away.",
    options: ["A", "An", "The", "-"],
    answer: 1,
  },
  { q: "She ___ to the market yesterday.", options: ["go", "goes", "went", "gone"], answer: 2 },
  { q: "There ___ many books on the shelf.", options: ["is", "are", "was", "be"], answer: 1 },
  { q: "He runs ___ than me.", options: ["fast", "faster", "fastest", "more fast"], answer: 1 },
  { q: "I ___ never been to Japan.", options: ["has", "have", "had", "having"], answer: 1 },
  {
    q: "If it ___, we will stay home.",
    options: ["rains", "rained", "rain", "raining"],
    answer: 0,
  },
  {
    q: "The book ___ by many students.",
    options: ["read", "reads", "is read", "reading"],
    answer: 2,
  },
  { q: "She asked where I ___.", options: ["live", "lived", "living", "lives"], answer: 1 },
  { q: "I'm interested ___ music.", options: ["on", "at", "in", "for"], answer: 2 },
  { q: "He enjoys ___ swimming.", options: ["go", "to go", "going", "gone"], answer: 2 },
  { q: "Neither John ___ Mary came.", options: ["or", "nor", "and", "but"], answer: 1 },
  { q: "This is ___ best day ever.", options: ["a", "an", "the", "-"], answer: 2 },
];

export const PLACEMENT_QUESTIONS: QuizQ[] = [
  { q: "I ___ a student.", options: ["am", "is", "are", "be"], answer: 0 },
  { q: "She ___ from Mongolia.", options: ["am", "is", "are", "be"], answer: 1 },
  { q: "They ___ playing now.", options: ["is", "am", "are", "be"], answer: 2 },
  { q: "I ___ to school yesterday.", options: ["go", "goes", "went", "going"], answer: 2 },
  {
    q: "She ___ her homework already.",
    options: ["finish", "finishes", "has finished", "finishing"],
    answer: 2,
  },
  { q: "If I ___ time, I will help.", options: ["have", "had", "has", "having"], answer: 0 },
  { q: "He is taller ___ his brother.", options: ["that", "than", "then", "as"], answer: 1 },
  { q: "The cake ___ by my mom.", options: ["bake", "baked", "was baked", "is baking"], answer: 2 },
  { q: "I look forward ___ you.", options: ["to see", "seeing", "to seeing", "see"], answer: 2 },
  { q: "She said she ___ tired.", options: ["is", "was", "be", "are"], answer: 1 },
  { q: "Neither answer ___ correct.", options: ["are", "is", "be", "were"], answer: 1 },
  {
    q: "By next year, I ___ here for 10 years.",
    options: ["will live", "will have lived", "lived", "live"],
    answer: 1,
  },
];

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickRandom<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}
