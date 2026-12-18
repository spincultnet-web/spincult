export type Tool = {
  slug: string;
  name: string;
  pageTitle: string;
  guideHeading: string;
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
    pageTitle: "Yes No Wheel – Free Online Decision Spinner",
    guideHeading: "How to spin the Yes No Wheel",
    description:
      "Spin the Yes No Wheel for a quick answer. Yes and no each have a 50% chance, and you can spin as often as you like without signing up.",
    how: "Ask a question you can answer with yes or no. Spin once and read the answer under the yellow arrow.",
    use: "Should we try the new lunch spot? Agree that yes means trying it and no means heading back to your usual place.",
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
    pageTitle: "Coin Flip – Heads or Tails Online",
    guideHeading: "How to flip a coin online",
    description:
      "Flip a virtual coin for a random heads or tails result. Use a single toss to pick who goes first, or play best of three with a friend.",
    how: "Choose heads or tails before you tap the gold coin. When it stops, check which side faces up.",
    use: "Playing a quick game of tennis? Let the winner of the toss choose who serves first.",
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
    pageTitle: "Food Wheel – What Should I Eat?",
    guideHeading: "How to pick dinner with the Food Wheel",
    description:
      "Spin the Food Wheel to pick from 12 meal ideas, including sushi, pizza and ramen. Remove a dish after a spin to try something different tomorrow.",
    how: "Spin for a meal. To avoid repeats, turn on Allow removal and choose Remove after the wheel stops. Reset brings the full menu back.",
    use: "Planning three dinners? Write down each pick and remove it before the next spin. Check that the dishes suit everyone’s dietary needs.",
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
    pageTitle: "Movie Wheel – What Should I Watch?",
    guideHeading: "How to pick a movie genre",
    description:
      "Spin the Movie Wheel to pick one of 12 genres for movie night. Will it be a comedy, a thriller or a musical? You choose the film.",
    how: "Spin to pick a genre. Give everyone a minute to suggest one film that fits it.",
    use: "For a double feature, take turns choosing a film. Spin again for the second genre and see how well the two movies go together.",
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
    pageTitle: "Chore Wheel – Random Household Task Picker",
    guideHeading: "How to use the Chore Wheel",
    description:
      "Spin the Chore Wheel to pick a household task. Eleven chores and one Take a Break spot give everyone a chance to sit out a round.",
    how: "Take turns spinning. Do the task under the arrow. If you land on Take a Break, sit out this round.",
    use: "Set a ten-minute timer for a shared cleanup. If a task is already done, spin again.",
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
    pageTitle: "European Roulette Wheel – Free Online Spinner",
    guideHeading: "How to spin the European Roulette Wheel",
    description:
      "Pick a number from 0 to 36 and spin a European roulette wheel with a single green zero. See where the pointer lands. No bets or prizes.",
    how: "Spin and follow the top arc until one number settles under the pointer.",
    use: "Try the three-second challenge. Everyone has three seconds to call a number before the spin. For an easier round, guess red or black and agree what happens on green.",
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
    pageTitle: "Dice Roller – Roll Two Dice Online",
    guideHeading: "How to roll one or two dice",
    description:
      "Roll two six-sided dice online with two independent spinning wheels. Roll both at once or keep one result and roll the other die again.",
    how: "Choose Roll Both or tap a single wheel. Read the dots under each arrow just as you would on a pair of dice.",
    use: "Missing the dice from a board game? Add the two results for your move. For a game that needs only one die, use the left wheel.",
    question: "Can I keep one die and reroll the other?",
    answer:
      "Yes. Use the individual button beneath the die you want to change.",
  },
  {
    slug: "rock-paper-scissors",
    name: "ROCK PAPER SCISSORS",
    icon: "✊",
    category: games,
    items: list("Rock|Paper|Scissors"),
    pageTitle: "Rock Paper Scissors – Play Against the Computer",
    guideHeading: "How to play Rock Paper Scissors",
    description: "Play Rock Paper Scissors against the computer. Choose your move or let two independent wheels decide. First to three points wins.",
    how: "Pick Rock, Paper or Scissors, or tap Spin Both for a random round. The gold arrows mark the moves.",
    use: "Try a quick match or let the two wheels settle who goes first on game night.",
    question: "How do I score?",
    answer: "Rock beats scissors, scissors beat paper and paper beats rock. Each win earns one point. A tie gives neither side a point.",
  },
  {
    slug: "magic-8-ball",
    name: "MAGIC 8",
    icon: "🎱",
    category: games,
    items: list(
      "YES|ABSOLUTELY|WITHOUT A DOUBT|GO FOR IT|CERTAINLY|SIGNS POINT TO YES|MOST LIKELY|MAYBE|ASK AGAIN|TRY LATER|NO|VERY DOUBTFUL|DON'T COUNT ON IT|MY SOURCES SAY NO",
    ),
    pageTitle: "Magic 8 Ball – Ask a Question Online",
    guideHeading: "How to ask the Magic 8 Ball",
    description:
      "Ask the Magic 8 Ball a yes or no question and spin for one of 14 random answers. You might get a firm yes or a mysterious “Ask again.”",
    how: "Think of a question without typing it in. Spin the wheel and read the phrase that stops under the arrow.",
    use: "Before movie night, ask whether anyone will guess the ending. Check the prediction when the credits roll.",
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
    pageTitle: "Truth or Dare Wheel – Free Party Game",
    guideHeading: "How to play Truth or Dare",
    description:
      "Spin the Truth or Dare Wheel to choose between a question and a challenge. Your friends supply the prompts, and anyone can pass.",
    how: "Agree on boundaries before you start. Take turns spinning and let the group suggest a question or a dare that fits the result.",
    use: "Try a music round. For truth, name a song you secretly love. For dare, hum a chorus until someone guesses the song.",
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
    pageTitle: "Zodiac Wheel – Random Zodiac Sign Picker",
    guideHeading: "How to pick a random zodiac sign",
    description:
      "Spin the Zodiac Wheel to draw one of the 12 star signs at random, from Aries to Pisces. Try it for a drawing game or a character idea.",
    how: "Spin and read the sign next to the arrow. Each of the twelve symbols has its own section.",
    use: "For a drawing challenge, give everyone the same sign and five minutes to sketch it. Compare your versions of Leo or Aquarius.",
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
    pageTitle: "Activity Wheel – Random Workout Picker",
    guideHeading: "How to choose an activity for today",
    description:
      "Spin the Activity Wheel for a workout idea or a rest day. The eight options include walking, cycling, swimming, yoga and strength training.",
    how: "Spin for an idea. Choose a pace and duration that suit you and skip unsuitable activities.",
    use: "Have a free half hour and no plan? Let the wheel suggest a way to spend it, from a short walk to a stretch at home.",
    question: "Can I choose my own activities?",
    answer: "Yes. Add your favorite activities to Custom Wheel, one per line.",
  },
  {
    slug: "country-wheel",
    name: "COUNTRY WHEEL",
    icon: "🌍",
    category: games,
    items: [],
    pageTitle: "Country Wheel – Random Country Picker with Flags",
    guideHeading: "How to spin the Country Wheel",
    description: "Pick a random country from 195 possibilities. See its flag and capital when the wheel stops.",
    how: "Press Spin or tap a flag. The country under the yellow arrow wins. Read its name and capital below the wheel.",
    use: "Cover the result card and see who can name the capital first. Or let the wheel pick a country for your next themed dinner.",
    question: "Which countries are on the wheel?",
    answer: "The wheel includes the 193 UN member states, Palestine and Vatican City. Each has a 1 in 195 chance on every spin. The wheel shows a close-up so that you can read the names.",
  },
  {
    slug: "money-wheel",
    name: "MONEY WHEEL",
    icon: "💰",
    category: games,
    items: list("10000000|1|500|20000|50|100000|5|1000|2000000|25|10000|250|5000000|2|50000|100|500000|10|2000|250000|1000000|20|5000|200"),
    pageTitle: "Money Wheel – Spin for a Random Dollar Amount",
    guideHeading: "How to spin the Money Wheel",
    description: "Spin for a fictional amount from $1 to $10 million. All 24 amounts have equal odds. Just for fun, with no real money or prizes.",
    how: "Tap the wheel or press Spin. Read the amount under the yellow arrow. K means thousand and M means million, so $2M is $2,000,000.",
    use: "Take turns spinning with friends. You have ten seconds to decide how to spend your imaginary winnings. What would you do with just one dollar?",
    question: "What are the odds of landing on a million or more?",
    answer: "Four gold slices out of 24 give you a 1 in 6 chance on each spin. They represent $1 million, $2 million, $5 million and $10 million.",
  },
  {
    slug: "zombie-survival-wheel",
    name: "ZOMBIE SURVIVAL WHEEL",
    icon: "🧟",
    category: games,
    items: [],
    pageTitle: "Zombie Survival Wheel – How Long Would You Survive?",
    guideHeading: "How to play Zombie Survival Wheel",
    description: "How long would you survive a zombie apocalypse? Spin for one of 24 survival times and discover your fate in 72 darkly funny endings.",
    how: "Press Spin or tap the wheel. The red pointer marks your survival time. Wait for the punchline, then try again.",
    use: "Guess who in your group would last the longest, then take turns spinning. Read each ending out loud. Even Forever has a catch.",
    question: "Can I get a different ending for the same time?",
    answer: "Yes. Each time has three endings, shuffled separately. When browser storage is available, the wheel remembers which ones you’ve seen on this device.",
  },
  {
    slug: "next-life-wheel",
    name: "NEXT LIFE WHEEL",
    icon: "🐾",
    category: games,
    items: [],
    pageTitle: "What Animal Are You in Your Next Life? – Next Life Wheel",
    guideHeading: "How to play Next Life Wheel",
    description: "Spin the Next Life Wheel to meet your future animal self. Discover 16 illustrated animals and 48 funny fortunes.",
    how: "Tap the wheel or press Spin. The yellow pointer picks your animal. Look in the center for your new face and read your fortune below.",
    use: "Guess which animal each friend will become, then take turns spinning. Who gets to nap all day and who still works nights?",
    question: "Will the same animal always get the same fortune?",
    answer: "Each animal has three fortunes. The wheel shuffles them separately and remembers which ones you’ve seen when browser storage is available.",
  },
  {
    slug: "superpower-wheel",
    name: "SUPERPOWER WHEEL",
    icon: "⚡",
    category: games,
    items: [],
    pageTitle: "Superpower Wheel – What’s Your Superpower?",
    guideHeading: "How to play Superpower Wheel",
    description: "Spin for one of 24 superpowers and discover the catch. Can you save the world if you can only fly 12 inches off the ground?",
    how: "Press Spin or tap the wheel. The yellow pointer picks your power. Read the side effect below the button.",
    use: "Take turns with friends. Give each hero ten seconds to explain how they would rescue a cat from a tree with their new power.",
    question: "Can I get a different catch for the same power?",
    answer: "Yes. Each power has three possible side effects. Keep playing on this page to see all three for that power before one repeats.",
  },
  {
    slug: "iq-wheel",
    name: "IQ WHEEL",
    icon: "🧠",
    category: games,
    items: [],
    pageTitle: "IQ Wheel – Funny Random IQ Generator",
    guideHeading: "How to play IQ Wheel",
    description: "Spin the IQ Wheel for a random comedy score, a character and a punchline. Will you land on Houseplant, Sleepwalker or Einstein?",
    how: "Press Spin or tap the wheel. The pointer picks a character, the score appears in the center and the joke appears below.",
    use: "Get your friends to predict who will land on Einstein. Give the houseplant a sunny spot by the window.",
    question: "Does this measure my IQ?",
    answer: "No. All 16 results are equally likely and the scores are made up for fun. Each character has three jokes that rotate as you play.",
  },
  {
    slug: "custom-wheel",
    name: "CUSTOM WHEEL",
    icon: "⚙️",
    category: "Custom Wheels",
    items: [],
    removable: true,
    pageTitle: "Custom Wheel – Make Your Own Random Picker",
    guideHeading: "How to make a custom wheel",
    description:
      "Make a custom wheel with 2 to 100 choices. Paste a list of names or ideas, shuffle the entries, save the wheel on your device or share a link.",
    how: "Enter one choice per line or paste a spreadsheet column. Give your wheel a title and select Create Wheel. Above 24 choices, match the number under the pointer to the full name in the list below.",
    use: "Choosing a book for your club? Add one title per person and share the finished wheel before the meeting. Each entry gets an equal slice.",
    question: "What does a shared link contain?",
    answer:
      "The title, options, colors and order at the time you share. Anyone with the link can see them. Later edits stay on your device.",
  },
];
