import type { Keepsake, LetterContent } from "./types";

export const KEEPSAKES: Keepsake[] = [
  {
    id: "drawer",
    title: "The Velvet Drawer",
    hint: "Pull the ribbon down to slide it open",
    affordance: "Pull ribbon",
    reveal:
      "Even when the future feels uncertain, my respect, care, and quiet loyalty to you never change.",
    subtext: "Kept safe for every month of 2027.",
    sticker: "/assets/stickers/red/scrapbook_sticker_00027_.png",
  },
  {
    id: "sleeve",
    title: "Pressed Between Pages",
    hint: "Slide the bookmark up out of its pocket",
    affordance: "Slide card",
    reveal:
      "You fought alone for months without ever letting me see how heavy it was. I will never stop admiring your strength.",
    subtext: "For the girl who reads until 3 a.m. and still wakes up to chase MBBS.",
    sticker: "/assets/stickers/purple/scrapbook_sticker_00069_.png",
  },
  {
    id: "polaroid",
    title: "Under the New Moon",
    hint: "Scratch off the gold foil to read what is hidden",
    affordance: "Scratch foil",
    reveal:
      "12 January 2026, the day my cover was blown and you let me love you. Still my favorite date on any calendar.",
    subtext: "Remember: your birthday moon was the new moon.",
    sticker: "/assets/stickers/golden/scrapbook_sticker_00029_.png",
  },
  {
    id: "filmstrip",
    title: "Four Midnight Frames",
    hint: "Swipe across the film negatives",
    affordance: "Next frame",
    reveal:
      "From a random GC in December, to learning your worlds, to welcoming 2027 with you still in my life.",
    subtext: "Every frame worth keeping.",
    sticker: "/assets/stickers/white/scrapbook_sticker_00021_.png",
  },
  {
    id: "giftbox",
    title: "The Bakery Voucher",
    hint: "Untie the bow to lift the lid",
    affordance: "Unwrap",
    reveal:
      "Redeemable in our future: one sage-tiled bakery coffee, a bowl of pomegranates, and all the pickles you want.",
    subtext: "Valid for 2027 and every year after.",
    sticker: "/assets/stickers/green/scrapbook_sticker_00045_.png",
  },
  {
    id: "hidden",
    title: "Behind the Shutters",
    hint: "Swipe the window open to see my New Year wish",
    affordance: "Open window",
    reveal:
      "May 2027 be gentle with your heart, kind to your parents, and bright for your NEET dreams, and may I always be someone who brings you peace.",
    subtext: "Happy New Year, Simmi.",
    sticker: "/assets/stickers/pink/scrapbook_sticker_00051_.png",
  },
];

export const FILM_LINES = [
  "I walked into a random GC in December 2025 looking for a distraction,",
  "and found a writer whose words made the whole world feel alive.",
  "2026 tested us in ways neither of us deserved,",
  "yet starting 2027 with you still caring for me is everything.",
] as const;

export const NEW_YEAR_LETTER: LetterContent = {
  greeting: "My dearest Shereen,",
  paragraphs: [
    "As 2026 turns into 2027, I wanted to make something that is truly ours, filled with your six colors, your strength, your favorite little things, and every honest feeling I carry for you.",
    "I still remember December 2025 clearly, walking into that random group chat heavy-hearted just trying to distract my mind, and finding you there. You said you were a writer and I underestimated it at first, until I actually read your novels and was completely stunned by how alive, professional, and real every single scene felt.",
    "Then we started talking in DMs on 2 January 2026, and you turned out to be so much sweeter, gentler, and more mature than I could have ever imagined. Knowing you were only talking to me made me fall even deeper, even though I was scared you might see me as too young. I was ready to reject myself before you could, dropping quiet hints here and there, and because you are so observant you asked why I kept saying them, blew my cover completely, and let me find out you liked me too. Getting together on January 12 was the best thing that ever happened to me.",
    "Around my birthday you made an entire book on me, and two days later when your mom caught us, it was terrifying. I thought everything would end right there, yet you fought for us and stood your ground so we stayed together. For months after that, you were patient, caring, and everything I could ever ask for, and each day I fell for you even more.",
    "Then came July when your dad returned, and August when you hesitantly told me that your parents never stopped pressuring you to leave me. You hid how much you were getting scolded just to hold on a little longer. Even when August broke me completely and the blocks hurt worse than words, I realized how much you had fought alone for months without ever letting me see the weight. You never lacked love, you just had no room left to breathe.",
    "When you reached out again months later, acting cold and teasing with jokes at first and then slowly softening back into the same warm, caring Shereen I know, leaving the uncertain future in Allah's hands yet still considering me special, it gave me a relief I cannot put into plain words. You are ambitious, deeply mature, and brilliant, and seeing how hard you study for NEET makes me endlessly proud of you.",
    "I am always here just so I don't miss your texts. After everything 2026 put us through, I am genuinely the happiest person alive to be starting one more year with you. I love you so much, and I will always root for your peace, your MBBS coat, and your smile.",
  ],
  closing: "Happy New Year 2027, my moon child.",
  signature: "Always yours, Rehan",
  ps: "P.S. Look up at the fireworks, every single one is a wish for your peace, your NEET dreams, and your sage-tiled bakery.",
};
