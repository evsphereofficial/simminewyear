import type { SceneMeta, TimelineBeat } from "./types";

export const STORY_META = {
  title: "Under a New Moon",
  subtitle: "For Shereen, entering 2027",
  recipient: "Shereen",
  nickname: "Simmi",
  year: "2027",
  author: "Rehan",
  quote:
    "I want us to want each other, not need each other. Needing can come from fear; wanting comes from choice.",
};

export const SCENES: SceneMeta[] = [
  { id: "cover", label: "Cover", blurb: "", chapter: "00" },
  { id: "opening", label: "You", blurb: "", chapter: "01" },
  { id: "timeline", label: "2026", blurb: "", chapter: "02" },
  { id: "memories", label: "Frames", blurb: "", chapter: "03" },
  { id: "universe", label: "Colors", blurb: "", chapter: "04" },
  { id: "weather", label: "Sky", blurb: "", chapter: "05" },
  { id: "dreams", label: "Dreams", blurb: "", chapter: "06" },
  { id: "chats", label: "Messages", blurb: "", chapter: "07" },
  { id: "favorites", label: "Favorites", blurb: "", chapter: "08" },
  { id: "keepsakes", label: "Secrets", blurb: "", chapter: "09" },
  { id: "letter", label: "Letter", blurb: "", chapter: "10" },
  { id: "finale", label: "2027", blurb: "", chapter: "11" },
];

export const TIMELINE_BEATS: TimelineBeat[] = [
  {
    id: "dec-2025",
    date: "December 2025",
    title: "That Random Group Chat",
    shortNote: "I came in with a heavy mind, and then I read your novels.",
    fullNote:
      "I joined that random GC just to distract myself, not expecting anything at all. You told me you were a writer and honestly I underestimated it at first, until I actually read your novels and was completely blown away by how alive and real every line felt.",
    tag: "Where I found you",
    tint: "#f3f1f6",
    sticker: "/assets/stickers/purple/scrapbook_sticker_00069_.png",
    photo: "/assets/her/photos/1265803822111154.jpg",
  },
  {
    id: "jan-02",
    date: "2 January 2026",
    title: "When Our DMs Started",
    shortNote: "Out of everyone, you were only talking to me.",
    fullNote:
      "When we started talking in DMs, you were so much sweeter, gentler, and more mature than I could have hoped for. Knowing you were only talking to me made me fall for you even faster, even though I was scared you might see me as just a kid.",
    tag: "First spark",
    tint: "#fcecf1",
    sticker: "/assets/stickers/pink/scrapbook_sticker_00050_.png",
    photo: "/assets/her/photos/2344442332647025.png",
  },
  {
    id: "jan-12",
    date: "12 January 2026",
    title: "My Cover Was Blown",
    shortNote: "I was about to reject myself, and you saw right through me.",
    fullNote:
      "I dropped a few quiet hints and was already ready to reject myself before you could. You are so observant, you asked why I kept saying those things, my cover got blown, and I found out you liked me too. Getting together on the 12th was the best thing that ever happened to me.",
    tag: "12 Jan",
    tint: "#f8edf1",
    sticker: "/assets/stickers/red/scrapbook_sticker_00027_.png",
    photo: "/assets/her/photos/3220298251501064.jpg",
  },
  {
    id: "birthday-book",
    date: "Spring 2026",
    title: "The Book You Made For Me",
    shortNote: "You wrote an entire book on me, and stood your ground for us.",
    fullNote:
      "Around my birthday you made a whole book on me, and two days later when your mom caught us, it was so scary. I thought we would have to end it, yet you fought for us and refused to let go. For months after that, you were the most patient, loving person in my life.",
    tag: "Your courage",
    tint: "#fbf1da",
    sticker: "/assets/stickers/golden/scrapbook_sticker_00031_.png",
    photo: "/assets/her/photos/2437538883352959.jpg",
  },
  {
    id: "quiet-months",
    date: "July to September 2026",
    title: "Everything You Carried Alone",
    shortNote: "You fought for months without ever letting me see the weight.",
    fullNote:
      "When your dad came home and the pressure never stopped, you hid how much you were getting scolded just to keep us safe a little longer. Even when August broke us apart and hurt worse than I can explain, I understood you had no choice left. You never lacked love, you just ran out of room to breathe.",
    tag: "Your strength",
    tint: "#efe8f8",
    sticker: "/assets/stickers/gothic/scrapbook_sticker_00058_.png",
    photo: "/assets/her/photos/3860144754292679.jpg",
  },
  {
    id: "oct-return",
    date: "October to December 2026",
    title: "When You Came Back",
    shortNote: "Cold jokes at first, then slowly my same caring Shereen again.",
    fullNote:
      "When you reached out again after those months, you acted cold and made jokes at first, and then slowly you softened back into the Shereen I know. Caring, warm, leaving the future to Allah, yet still keeping me special in your life. That alone meant the whole world to me.",
    tag: "Still special",
    tint: "#eaf2ea",
    sticker: "/assets/stickers/green/scrapbook_sticker_00065_.png",
    photo: "/assets/her/photos/26364931449857131.jpg",
  },
  {
    id: "new-year-2027",
    date: "31 Dec 2026 to 2027",
    title: "One More Year With You",
    shortNote: "After everything, I am the happiest person starting 2027 with you.",
    fullNote:
      "Even after everything 2026 threw at us, starting one more year with you still here and caring for me makes me the happiest person alive. I am always here just so I don't miss your texts, cheering for your NEET dreams, your stories, and your peace.",
    tag: "2027",
    tint: "#260b12",
    sticker: "/assets/stickers/golden/scrapbook_sticker_00029_.png",
    photo: "/assets/her/photos/2088354442099496.jpg",
  },
];
