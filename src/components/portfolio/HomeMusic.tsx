import { musicBtn, musicCardStyle, musicCover, musicProgress, musicProgressFill } from "./homeMusicStyle";
import { toggleMusic, useMusic } from "./phoneMusic";

const Play = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="#fff"><path d="M3.6 1.6a.9.9 0 0 1 1.36-.78l7.1 4.4a.9.9 0 0 1 0 1.56l-7.1 4.4a.9.9 0 0 1-1.36-.78V1.6Z" /></svg>
);
const Pause = () => (
  <svg width="13" height="14" viewBox="0 0 13 14" fill="#fff"><rect x="1.4" y="1" width="3.6" height="12" rx="1.3" /><rect x="8" y="1" width="3.6" height="12" rx="1.3" /></svg>
);

// Same song as the Control Center player: the Sunflower mp3 that already ships with the site.
export default function HomeMusic({ title, artist, cover, audio }: { title: string; artist: string; cover: string; audio: string }) {
  const { playing, cur, dur } = useMusic();
  const pct = dur > 0 ? Math.min(1, cur / dur) : 0;
  return (
    <button
      type="button"
      data-playing={playing ? "true" : "false"}
      aria-pressed={playing}
      aria-label={playing ? "Pause music" : "Play music"}
      onClick={(e) => {
        e.stopPropagation();
        toggleMusic(audio);
      }}
      style={musicCardStyle}
    >
      <img src={cover} alt="" style={musicCover} draggable={false} />
      <div style={{ flex: 1, minWidth: 0, textAlign: "left" }}>
        <div className="text-[13px] font-semibold text-white truncate">{title}</div>
        <div className="text-[11px] truncate" style={{ color: "rgba(255,255,255,.62)" }}>{artist}</div>
      </div>
      <span style={musicBtn}>{playing ? <Pause /> : <Play />}</span>
      <div style={musicProgress}>
        <div style={musicProgressFill(pct)} />
      </div>
    </button>
  );
}
