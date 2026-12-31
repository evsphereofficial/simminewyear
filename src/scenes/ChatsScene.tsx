"use client";

import { useRef, useState } from "react";
import { InstagramChatCard } from "@/components/scrapbook/InstagramChatCard";
import { Sticker } from "@/components/scrapbook/Sticker";
import { BloomingFlower } from "@/components/scrapbook/BloomingFlower";
import {
  useChapterReveal,
  useParallax,
} from "@/components/scrapbook/ChapterSection";
import { parseInstagramChat, type ParsedChatThread } from "@/lib/chatParser";
import { POLISHED_STICKERS } from "@/content/stickers";
import { CRAFT, PAPER_SCAN, craftElement, craftPaper } from "@/lib/craft";

/** Real threads extracted directly from HerMessages/message_*.json */
const REAL_THREADS: ParsedChatThread[] = [
  {
    id: "new-moon",
    date: "29 May 2026",
    title: "NEW MOON",
    caption: "She put our anniversary beside my birthday moon.",
    messages: parseInstagramChat(`
      simmi: You know the moon one is your Birthday moon and the day we got into relationship
      simmi: My birthday moon was the new moon [heart]
      simmi: So there's no visible moon
      simmi: So I added the day we got together hehehehe
    `),
  },
  {
    id: "love-more",
    date: "7 June 2026",
    title: "STRESSFULLY IN LOVE",
    caption: "Who else argues over who loves the other more?",
    messages: parseInstagramChat(`
      simmi: Then I will get sad thinking why am I not able to love as much as I do and will try to love you even more than you do [heart]
      Rehan: THEN I WILL LOVE YOU EVEN MORE THAN YOU DO
      simmi: Do you want me die in stress
    `),
  },
  {
    id: "worth",
    date: "26 May 2026",
    title: "HER STRENGTH",
    caption: "Always standing in my corner when the world felt loud.",
    messages: parseInstagramChat(`
      Rehan: SLEEEP EARLY OWKIE?
      simmi: Don't let their words affect you too much , I know you are far better than anyone they compare you to, their heart and Brain is blind [heart]
    `),
  },
  {
    id: "neet-dream",
    date: "11 September 2026",
    title: "FUTURE DOCTOR",
    caption: "Praying for your white coat every single day.",
    messages: parseInstagramChat(`
      Rehan: Well mene to pray karna hai aapka neet clear ho jaye
      Rehan: Then aap doctor ban jaoo
      simmi: Ikr
      simmi: Yea hopefully so [heart]
    `),
  },
  {
    id: "book-of-fates",
    date: "12 September 2026",
    title: "BOOK OF FATES",
    caption: "Your worlds, your characters, your 3 a.m. magic.",
    messages: parseInstagramChat(`
      simmi: Elise whitmore
      simmi: I will draw rest now
      simmi: And then serene and zhang huan
      Rehan: THAT WILL BE SOOO PEAKKKK [heart]
    `),
  },
];

const DEFAULT_CUSTOM_RAW = `simmi: We can cook, eat, listen to songs, dance, work, study, sleep, cry, laugh
Rehan: Everything together in 2027 [heart]`;

export default function ChatsScene() {
  const [customRaw, setCustomRaw] = useState(DEFAULT_CUSTOM_RAW);
  const scopeRef = useRef<HTMLDivElement | null>(null);
  useParallax(scopeRef, true);
  useChapterReveal(scopeRef);

  const customThread: ParsedChatThread = {
    id: "custom-preview",
    date: "Custom Memory",
    title: "IG PREVIEW",
    caption: "Paste any lines above to preview as an Instagram screenshot.",
    messages: parseInstagramChat(customRaw),
  };

  return (
    <div
      ref={scopeRef}
      className="relative w-full overflow-x-clip px-5 py-28 sm:px-8 sm:py-36"
    >
      {/* Full-bleed gothic & celestial backdrop */}
      <img
        src="/assets/backgrounds/purple/0.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
      />
      <img
        src={craftPaper(PAPER_SCAN.scriptOnBlack)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-20 mix-blend-screen"
      />

      {/* Enlarged Gothic Stickers scattered everywhere */}
      <div
        data-parallax="0.22"
        className="pointer-events-auto absolute top-14 left-2 z-20 sm:left-8"
      >
        <Sticker
          src={POLISHED_STICKERS.gothic[0]}
          alt="Gothic cross"
          rotate={-12}
          size={145}
        />
      </div>
      <div
        data-parallax="-0.2"
        className="pointer-events-auto absolute top-20 right-2 z-20 sm:right-10"
      >
        <Sticker
          src={POLISHED_STICKERS.gothic[4]}
          alt="Gothic dagger"
          rotate={15}
          size={140}
        />
      </div>
      <div
        data-parallax="0.18"
        className="pointer-events-auto absolute bottom-16 left-4 z-20"
      >
        <Sticker
          src={POLISHED_STICKERS.gothic[7]}
          alt="Gothic wings"
          rotate={-8}
          size={160}
        />
      </div>
      <img
        src={craftElement(CRAFT.driedRoses)}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-20 w-36 rotate-12 opacity-90 sm:w-48"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center" data-reveal="up">
          <p className="type-label text-xs text-rose-300">
            OUR LATE NIGHT TALKS
          </p>
          <h2
            id="chats-title"
            className="type-masthead mt-2 text-5xl text-white sm:text-7xl"
          >
            3 A.M. IN OUR DMS
          </h2>
          <p className="type-hand mx-auto mt-2 max-w-2xl text-2xl text-rose-200 sm:text-3xl">
            Moments from our chats I never want to forget.
          </p>
        </div>

        {/* Scattered DM Screenshot Cards */}
        <div className="mt-16 grid grid-cols-1 place-items-center gap-12 md:grid-cols-2">
          {REAL_THREADS.map((thread, idx) => (
            <div
              key={thread.id}
              data-reveal={idx % 2 === 0 ? "left" : "right"}
              className="relative flex w-full justify-center"
            >
              <InstagramChatCard
                thread={thread}
                rotate={idx % 2 === 0 ? -2.2 : 2.2}
                tapeColor={idx % 2 === 0 ? "#d87a96" : "#8b5fbf"}
              />
              <div className="pointer-events-none absolute -right-4 -bottom-6 z-20">
                <BloomingFlower
                  variant={idx % 2 === 0 ? "rose" : "peony"}
                  size={84}
                  petalColor="#f2c9d2"
                  innerColor="#9e1b32"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Instagram DM Parser Workbench */}
        <div className="mt-24 grid grid-cols-1 items-center gap-10 rounded-2xl border border-white/15 bg-black/35 p-6 backdrop-blur-md sm:p-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="type-label text-[10px] text-rose-300">
              CUSTOM IG CHAT PARSER
            </p>
            <h3 className="type-serif mt-2 text-2xl font-semibold text-white sm:text-3xl">
              Paste Any Messages Here
            </h3>
            <p className="mt-2 text-xs text-white/70">
              Format each line as <code>simmi: message</code> or{" "}
              <code>Rehan: message</code> (add <code>[heart]</code> at the end
              for a heart reaction).
            </p>
            <textarea
              value={customRaw}
              onChange={(e) => setCustomRaw(e.target.value)}
              rows={5}
              aria-label="Paste Instagram chat messages"
              className="mt-4 w-full rounded-xl border border-white/20 bg-[#0f0f12] p-4 font-mono text-xs text-rose-100 focus:border-rose-400 focus:outline-none"
            />
          </div>
          <div className="flex justify-center md:col-span-6">
            <InstagramChatCard
              thread={customThread}
              rotate={1.4}
              tapeColor="#f0c966"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
