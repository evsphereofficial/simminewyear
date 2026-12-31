import type { ParsedChatThread } from "@/lib/chatParser";
import { WashiTape } from "./WashiTape";

interface InstagramChatCardProps {
  thread: ParsedChatThread;
  rotate?: number;
  tapeColor?: string;
}

export function InstagramChatCard({
  thread,
  rotate = -1.5,
  tapeColor = "#8b5fbf",
}: InstagramChatCardProps) {
  return (
    <div
      className="relative w-full max-w-md bg-[#0f0f12] text-white shadow-[0_24px_48px_rgba(0,0,0,0.6)]"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <WashiTape color={tapeColor} rotate={-3} className="-top-3 left-8" />

      {/* Authentic Instagram DM Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/her/photos/2088354442099496.jpg"
            alt="Shereen"
            className="h-8 w-8 rounded-full object-cover ring-1 ring-rose-400/60"
          />
          <div>
            <p className="text-xs font-semibold tracking-wide text-white">
              shereen
            </p>
            <p className="text-[10px] text-white/50">{thread.date}</p>
          </div>
        </div>
        <span className="type-label text-[9px] text-rose-300/80">
          {thread.title}
        </span>
      </div>

      {/* IG DM Bubbles */}
      <div className="space-y-2.5 px-4 py-4">
        {thread.messages.map((m) => {
          const isRehan = m.sender === "rehan";
          return (
            <div
              key={m.id}
              className={`flex flex-col ${
                isRehan ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`relative max-w-[82%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed sm:text-sm ${
                  isRehan
                    ? "rounded-br-sm bg-gradient-to-br from-[#6b3fa0] to-[#9e1b32] text-white"
                    : "rounded-bl-sm bg-[#262629] text-white/95"
                }`}
              >
                {m.text}
                {m.liked && (
                  <span
                    aria-label="Liked"
                    className="absolute -bottom-2 left-2 rounded-full border border-[#0f0f12] bg-[#262629] px-1.5 py-0.5 text-[9px] font-bold text-rose-400"
                  >
                    &lt;3
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Scrapbook Polaroid Footer */}
      <div className="border-t border-white/10 bg-[#18161d] px-4 py-2.5">
        <p className="type-hand text-lg text-rose-200">{thread.caption}</p>
      </div>
    </div>
  );
}
