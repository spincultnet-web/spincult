export type Tool = {
  slug: string;
  name: string;
  icon: string;
  category: string;
  items: string[];
  description: string;
  how: string;
  use: string;
  question: string;
  answer: string;
  extraFaq?: { question: string; answer: string }[];
  removable?: boolean;
};
const decisions = "Decision Making",
  games = "Games & Fun";
const list = (s: string) => s.split("|");
export const tools: Tool[] = [
  {
    slug: "yes-no-wheel",
    name: "YES / NO",
    icon: "⚖️",
    category: decisions,
    items: list("YES|NO|YES|NO|YES|NO|YES|NO"),
    description:
      "Get a quick yes or no from eight alternating red and green sections.",
    how: "Ask a question with two possible answers and spin. Read the word beneath the yellow pointer.",
    use: "Should you try a different lunch spot or keep your usual order?",
    question: "Is either answer more likely?",
    answer:
      "Four sections say yes and four say no. Each answer has a 50% chance.",
  },
  {
    slug: "coin-flip",
    name: "COIN FLIP",
    icon: "🪙",
    category: decisions,
    items: ["HEADS", "TAILS"],
    description: "Flip a virtual coin using a two-sided gold wheel.",
    how: "Assign one choice to heads and one to tails before spinning.",
    use: "Decide who serves first or who picks the next song.",
    question: "Can I get heads twice in a row?",
    answer: "Yes. Each new flip has equal odds, regardless of earlier flips.",
  },
  {
    slug: "food-wheel",
    name: "FOOD WHEEL",
    icon: "🍕",
    category: decisions,
    items: list(
      "PIZZA|BURGER|KEBAB|SUSHI|PASTA|STEAK|SALAD|TACOS|HOT DOG|CHICKEN|RAMEN|BBQ",
    ),
    removable: true,
    description: "Pick a meal from twelve ideas, from tacos to ramen.",
    how: "Spin once for a suggestion. Turn on removal to take a dish out of the rotation after a spin.",
    use: "Plan a few different dinners with friends. Check ingredients and dietary needs yourself.",
    question: "Can I use my own menu?",
    answer: "Open Custom Wheel and paste one dish per line.",
  },
  {
    slug: "movie-wheel",
    name: "MOVIE WHEEL",
    icon: "🎬",
    category: decisions,
    items: list(
      "COMEDY|ACTION|DRAMA|HORROR|SCI-FI|ROMANCE|THRILLER|FANTASY|MYSTERY|WESTERN|ANIMATION|MUSICAL",
    ),
    description: "Pick a genre for movie night with one spin.",
    how: "Spin for a genre, then let someone else choose a title in that genre.",
    use: "Break a tie when everyone has a different film in mind.",
    question: "Can we choose between specific films?",
    answer: "Yes. Paste your shortlist into Custom Wheel.",
  },
  {
    slug: "chore-wheel",
    name: "CHORE WHEEL",
    icon: "🧹",
    category: decisions,
    items: list(
      "DISHES|VACUUM|DUST|LAUNDRY|MOP|TAKE A BREAK|TIDY UP|RECYCLING|WATER PLANTS|MAKE BED|TRASH|WIPE TABLE",
    ),
    description: "Choose a household task with a chance of a lucky break.",
    how: "Take turns spinning. Do the task beneath the pointer or enjoy the break if you land on it.",
    use: "Make a shared cleanup a little more playful.",
    question: "How often can I land on Take a Break?",
    answer: "It has one of twelve equal spots. Good luck!",
  },
  {
    slug: "roulette-wheel",
    name: "ROULETTE",
    icon: "⚪",
    category: games,
    items: list(
      "0|32|15|19|4|21|2|25|17|34|6|27|13|36|11|30|8|23|10|5|24|16|33|1|20|14|31|9|22|18|29|7|28|12|35|3|26",
    ),
    description:
      "Explore the European single-zero wheel with 37 numbered sections.",
    how: "Spin and follow the top arc until one number settles under the pointer.",
    use: "Try predicting a color or exploring probability with friends. No bets or prizes.",
    question: "Why is there no double zero?",
    extraFaq: [
      {
        question: "Why no ball?",
        answer:
          "At Spincult, everything is a wheel. We even turned a pair of dice into two spinning wheels! Roulette works the same way as all our spinners. The wheel spins and the arrow stays put. When the wheel stops, the arrow points to the winning number.",
      },
    ],
    answer:
      "The European layout has one green zero, 18 red numbers and 18 black numbers.",
  },
  {
    slug: "dice-roller",
    name: "DICE ROLL",
    icon: "🎲",
    category: games,
    items: list("2|1|4|3|5|6"),
    description:
      "Roll two independent six-sided dice on black and white wheels.",
    how: "Roll each die separately or use Roll Both. Count the dots under the two arrows.",
    use: "Keep a board game going when the dice have disappeared.",
    question: "Can I keep one die and reroll the other?",
    answer:
      "Yes. Use the individual button beneath the die you want to change.",
  },
  {
    slug: "magic-8-ball",
    name: "MAGIC 8",
    icon: "🎱",
    category: games,
    items: list(
      "YES|ABSOLUTELY|WITHOUT A DOUBT|GO FOR IT|CERTAINLY|SIGNS POINT TO YES|MOST LIKELY|MAYBE|ASK AGAIN|TRY LATER|NO|VERY DOUBTFUL|DON'T COUNT ON IT|MY SOURCES SAY NO",
    ),
    description:
      "Ask a playful question and let one of fourteen answers come to rest at the top.",
    how: "Think of a yes-or-no question, spin and read the phrase by the arrow.",
    use: "Try predicting what your friends will order for dinner.",
    question: "Does the wheel know my question?",
    answer:
      "No. You keep the question to yourself. The wheel chooses randomly.",
  },
  {
    slug: "truth-or-dare",
    name: "TRUTH OR DARE",
    icon: "🥳",
    category: games,
    items: list("TRUTH|DARE|TRUTH|DARE|TRUTH|DARE|TRUTH|DARE"),
    description: "Let the wheel pick truth or dare on each turn.",
    how: "Agree on boundaries, spin and let the group suggest a question or a challenge. Anyone can pass.",
    use: "Start with a favorite childhood memory or a ten-second dance.",
    question: "Who comes up with the prompts?",
    answer: "Your group does. The wheel chooses only between truth and dare.",
  },
  {
    slug: "zodiac-wheel",
    name: "ZODIAC WHEEL",
    icon: "🔮",
    category: games,
    items: list(
      "ARIES|TAURUS|GEMINI|CANCER|LEO|VIRGO|LIBRA|SCORPIO|SAGITTARIUS|CAPRICORN|AQUARIUS|PISCES",
    ),
    description: "Draw one of the twelve zodiac signs for fun.",
    how: "Spin to select a sign. Read it at the top of the wheel.",
    use: "Choose a theme for a drawing or invent a fictional character.",
    question: "Do I need my birth date?",
    answer: "No. Each sign has an equal chance on every spin.",
  },
  {
    slug: "activity-wheel",
    name: "ACTIVITY WHEEL",
    icon: "💪",
    category: decisions,
    items: list(
      "WALKING|RUNNING|CYCLING|SWIMMING|STRENGTH|YOGA|STRETCHING|REST DAY",
    ),
    description:
      "Pick today’s activity from seven options, from walking and cycling to yoga and strength training. The eighth spot is a rest day.",
    how: "Spin for an idea. Choose a pace and duration that suit you and skip unsuitable activities.",
    use: "Use it when you’re torn between a bike ride, a swim and a quiet day off.",
    question: "Can I choose my own activities?",
    answer: "Yes. Add your favorite activities to Custom Wheel, one per line.",
  },
  {
    slug: "custom-wheel",
    name: "CUSTOM WHEEL",
    icon: "⚙️",
    category: "Custom Wheels",
    items: [],
    removable: true,
    description: "Create, save and share a wheel with 2 to 24 choices.",
    how: "Enter one option per line or paste a spreadsheet column. Preview the wheel, then spin.",
    use: "Pick your next trip, draw names or choose a book. Each entry gets an equal section.",
    question: "What does a shared link contain?",
    answer:
      "The title, options, colors and order at the time you share. Anyone with the link can see them. Later edits stay on your device.",
  },
];
