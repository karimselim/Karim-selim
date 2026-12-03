import { musicArtist, musicBtn, musicCardStyle, musicCover, musicNote, musicText, musicTitle } from "./homeMusicStyle";
import { toggleMusic, useMusic } from "./phoneMusic";

const Play = () => (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="#fff"><path d="M3.6 1.6a.9.9 0 0 1 1.36-.78l7.1 4.4a.9.9 0 0 1 0 1.56l-7.1 4.4a.9.9 0 0 1-1.36-.78V1.6Z" /></svg>
);
const Pause = () => (
  <svg width="11" height="12" viewBox="0 0 13 14" fill="#fff"><rect x="1.4" y="1" width="3.6" height="12" rx="1.3" /><rect x="8" y="1" width="3.6" height="12" rx="1.3" /></svg>
);

// The red double note in the corner of the widget. Drawn here, not an Apple asset.
const DoubleNote = () => (
  <svg width="18" height="22" viewBox="0 0 20 24" fill="#FA2D48" aria-hidden="true">
    <ellipse cx="4.6" cy="19.1" rx="3.5" ry="3.1" transform="rotate(-18 4.6 19.1)" />
    <ellipse cx="15.2" cy="17.1" rx="3.5" ry="3.1" transform="rotate(-18 15.2 17.1)" />
    <path d="M6.9 19V5.7c0-.5.32-.9.8-1l9.2-2.1c.62-.14 1.1.3 1.1.93v13.6h-2.6V6.5l-6.9 1.6V19H6.9Z" />
  </svg>
);

// Same song as the Control Center player: the Sunflower mp3 that already ships with the site.
// Shape and style follow the iOS Music widget: art on the left, title and artist beside it.
export default function HomeMusic({ title, artist, cover, audio }: { title: string; artist: string; cover: string; audio: string }) {
  const { playing } = useMusic();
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
      <div style={musicText}>
        <div className="truncate" style={musicTitle}>{title}</div>
        <div className="truncate" style={musicArtist}>{artist}</div>
        <span style={musicBtn}>{playing ? <Pause /> : <Play />}</span>
      </div>
      <span style={musicNote}><DoubleNote /></span>
    </button>
  );
}
