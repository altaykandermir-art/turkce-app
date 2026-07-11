Build a responsive web app called "Türkçe ile Aşk" designed to help a 
Ukrainian speaker learn Turkish thoroughly and comprehensively — a real, 
full curriculum, not a small toy demo. It must look great on both mobile 
and desktop.

CORE CONCEPT
A React + Tailwind CSS single-page app, mobile-first but scales beautifully 
to desktop (centered card layout, generous whitespace, smooth transitions).

SCALE — IMPORTANT
This should be built as a genuinely substantial learning app, not a minimal 
example. Plan for as many as 25-30+ levels covering real breadth (from 
absolute basics to natural conversation), and each level should teach a 
generous amount of content — think 15-20 words/phrases/sentences per level 
where the topic supports it, not a token handful. Do not simplify or 
shrink the content to make the build "easier" — build the full scope 
properly, level by level.

STRUCTURE: LEVELS
Organized into sequential levels (Level 1, Level 2, Level 3... up through 
the 25-30 range), all visible and clickable on a level-map screen (not 
locked — she can jump to any level anytime, with a visual indicator for 
completed vs. in-progress vs. not started).

EACH LEVEL FOLLOWS A FULL TEACHING FLOW (this is the most important part — 
levels must feel thorough and educational, like a real lesson, NOT a quick 
quiz with a token amount of content). Do NOT artificially cap the amount of 
content at a small fixed number anywhere in this flow — teach and practice 
as much as the topic genuinely needs for real comprehension, aiming for 
substantial depth (roughly 15-20 items per level as a natural target, more 
or less depending on topic richness).

1. TEACHING SECTION (first screen of the level)
   - Introduce all the words/phrases/sentence structures relevant to this 
     level's topic, thoroughly and generously (aim for ~15-20 items where 
     the topic allows it)
   - For each item show: Turkish word/phrase, Ukrainian translation, a 
     simple phonetic pronunciation hint (e.g. "Merhaba → Мерхаба, 
     okunuşu: mer-ha-ba"), and one clear example sentence using it
   - Presented as swipeable/scrollable "flashcard" style teaching cards, 
     not a wall of text

2. PRACTICE SECTION
   - A generous number of exercises to properly practice everything taught 
     in this level — proportional to the amount taught, not a small fixed 
     count
   - Mixed formats so it doesn't feel repetitive: multiple choice, matching 
     pairs, fill-in-the-blank, word-reorder-into-sentence, short dialogue 
     completion (format mix should scale with level difficulty — early 
     levels lean multiple-choice/matching, later levels lean fill-in-the- 
     blank/sentence-building/dialogue)
   - Give immediate gentle feedback per question (correct = soft glow/
     checkmark animation, incorrect = gentle shake + show correct answer 
     and brief explanation)

3. REVIEW SECTION
   - A mixed review at the end of the level, pulling in vocabulary from 
     PREVIOUS levels too, not just this one — this reinforces long-term 
     retention like spaced repetition. Amount of review content should 
     scale naturally with how much has been learned so far.

4. COMPLETION — celebratory overlay with surprise compliment (see below)

LEVEL THEMES (progressing from vocabulary to full sentence building, 
expand naturally across the full 25-30 level range):
- Level 1: Greetings & introducing yourself
- Level 2: Numbers 1-20 (and beyond)
- Level 3: Days of the week & basic time expressions
- Level 4: Family words
- Level 5: Ordering food/drink at a café
- Level 6: Common daily phrases
- Level 7: Simple sentence construction (subject + verb + object)
- Level 8: Short daily-life dialogues (2-4 line exchanges)
- Level 9: Simple romantic/affectionate sentences
- Level 10: Mini real-conversation scenarios combining everything learned
- Level 11+: continue naturally expanding real-life topics — colors, 
  clothing, weather, shopping, directions, house/home items, hobbies, 
  emotions/feelings, health & body, travel, work/school, past tense 
  storytelling, future plans, more complex dialogues, etc. — building 
  toward genuinely useful conversational Turkish by the final levels

REWARD SYSTEM (SURPRISE FACTOR)
- On completing a level, full-screen celebratory overlay (confetti, soft 
  colors, heart/star icon)
- Display ONE random message from a pool of warm, sincere compliments — 
  randomized so each completion feels like a surprise. Mix:
    - Compliments about effort/intelligence
    - Sweet personal compliments  
    - Occasional fun "prize" reveal (placeholder/editable strings, e.g. 
      "🎁 Sürpriz: Bu akşam sana favori yemeğini pişiriyorum")
  - Store these in a separate config file (rewards.js), easy to personalize

DESIGN
- Warm, cozy palette (soft pinks/creams or Turkish-inspired turquoise/red 
  accents), clean typography, large mobile-friendly tap targets, gentle 
  animations for correct/incorrect answers, smooth transitions between 
  teaching → practice → review → celebration

PERSISTENCE — FIREBASE
- Firebase Authentication with Anonymous sign-in (no login form — 
  persistent anonymous user created automatically on first visit)
- Firestore stores: completed levels, per-exercise scores, last visited 
  level, and which words she's struggled with (for smarter future review). 
  Structure: `users/{uid}/progress` document
- Use this exact Firebase config (already created project):

const firebaseConfig = {
  apiKey: "AIzaSyAKSTGimAYlaJKYgSNdlYBwHN6ORXYtIJc",
  authDomain: "turkce-ogren-18082.firebaseapp.com",
  projectId: "turkce-ogren-18082",
  storageBucket: "turkce-ogren-18082.firebasestorage.app",
  messagingSenderId: "107238917423",
  appId: "1:107238917423:web:8abf4d03ebd4d365b98dda",
  measurementId: "G-KKT87YSRCH"
};

- Initialize Firebase app, Auth (anonymous), and Firestore in a dedicated 
  firebase.js config file
- On app load: sign in anonymously if no session exists, then read/write 
  progress to Firestore in real time
- Firestore is in test mode for now — that's fine for this build

TECH
- React (functional components, hooks), Tailwind CSS, Framer Motion
- Firebase SDK (firebase/app, firebase/auth, firebase/firestore)
- Clean file structure: levels.js (all level content: teaching cards + 
  practice questions + review pool — this file will be large given the 
  scope, that's expected), rewards.js, firebase.js, and components 
  (LevelMap, TeachingCards, PracticeExercise, ReviewSection, 
  SentenceBuilder, RewardOverlay, ProgressBar)

Please scaffold the full project structure first, then implement level by 
level, starting with Firebase setup, then the level map, teaching-card 
component, practice exercise engine (with all exercise types), review 
system, and reward overlay. Given the scope (25-30 levels), build and 
verify a few levels first (e.g. Levels 1-3) to confirm the pattern works 
well, then continue expanding to the rest.