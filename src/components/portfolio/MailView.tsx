import { useRef } from "react";
import { profile } from "~/data/content";
import { isPhoneViewport } from "~/utils/phone";

const TO = "kareemsleem7@gmail.com";

const Row = ({ k, children }: { k: string; children: React.ReactNode }) => (
  <div className="flex items-center gap-2 px-4 py-2 border-b border-zinc-200 text-[13px]">
    <span className="w-16 text-right text-zinc-400">{k}</span>
    <span className="flex-1">{children}</span>
  </div>
);

const A = (href: string, text: string) => `<a href="${href}" style="color:#2563eb;text-decoration:underline">${text}</a>`;
const BODY = `<p style="margin:0 0 12px">Hi,</p><p style="margin:0 0 12px">I'm ${profile.name}, a QA engineer in Cairo. I'm open to QA and QA automation roles.</p><p style="margin:0">Email: ${A(profile.links.email, profile.links.emailText)}</p><p style="margin:0">LinkedIn: ${A(profile.links.linkedin, "linkedin.com/in/karim-selim-qa")}</p><p style="margin:0">GitHub: ${A(profile.links.github, "github.com/karimselim")}</p>`;

export default function MailView() {
  const body = useRef<HTMLDivElement>(null);
  const subject = useRef<HTMLInputElement>(null);

  const open = (href: string) => {
    if (href.startsWith("mailto:")) window.location.href = href;
    else window.open(href, "_blank", "noopener");
  };
  const onBodyClick = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (a) {
      e.preventDefault();
      open(a.getAttribute("href") || "");
    }
  };
  const send = () => {
    const text = body.current?.innerText ?? "";
    const sub = subject.current?.value || "Let's talk QA";
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(text)}`;
  };

  if (isPhoneViewport()) {
    const dark = useStore.getState().dark;
    const fg = dark ? "#fff" : "#000";
    const sep = dark ? "rgba(84,84,88,.6)" : "rgba(60,60,67,.18)";
    const sub = dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)";
    const goHome = () => window.dispatchEvent(new CustomEvent("phone-home"));
    return (
      <div className="h-full flex flex-col" style={{ background: dark ? "#1c1c1e" : "#fff", color: fg, fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
        <div className="shrink-0 h-12 mt-3 px-4 grid grid-cols-[1fr_auto_1fr] items-center" style={{ color: dark ? "#0a84ff" : "#007aff" }}>
          <button className="justify-self-start text-[17px] active:opacity-50" onClick={goHome}>Cancel</button>
          <span className="text-[17px] font-semibold" style={{ color: fg }}>New Message</span>
          <button onClick={send} aria-label="Send" className="justify-self-end size-8 rounded-full flex items-center justify-center active:opacity-60" style={{ background: dark ? "#0a84ff" : "#007aff" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 14V2M3 7l5-5 5 5" /></svg>
          </button>
        </div>
        <div className="mx-4 flex items-center gap-2 h-11 text-[17px]" style={{ borderBottom: `0.5px solid ${sep}` }}>
          <span style={{ color: sub }}>To:</span>
          <span className="px-2.5 py-0.5 rounded-full text-[15px]" style={{ background: dark ? "rgba(10,132,255,.25)" : "rgba(0,122,255,.12)", color: dark ? "#0a84ff" : "#007aff" }}>{profile.name}</span>
        </div>
        <div className="mx-4 flex items-center gap-2 h-11 text-[17px]" style={{ borderBottom: `0.5px solid ${sep}` }}>
          <span style={{ color: sub }}>Subject:</span>
          <input ref={subject} defaultValue="Let's talk QA" className="flex-1 min-w-0 outline-none bg-transparent" style={{ color: fg }} />
        </div>
        <div
          ref={body}
          contentEditable
          suppressContentEditableWarning
          spellCheck={false}
          onClick={onBodyClick}
          className="flex-1 overflow-y-auto px-4 py-3 text-[17px] leading-snug outline-none"
          dangerouslySetInnerHTML={{ __html: BODY }}
        />
      </div>
    );
  }

  return (
    <div className="h-full bg-white text-zinc-900 flex flex-col">
      <Row k="To:"><span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">{profile.name}</span></Row>
      <Row k="Subject:">
        <input ref={subject} defaultValue="Let's talk QA" className="w-full outline-none bg-transparent" />
      </Row>
      <div
        ref={body}
        contentEditable
        suppressContentEditableWarning
        spellCheck={false}
        onClick={onBodyClick}
        className="flex-1 overflow-y-auto p-4 text-[14px] leading-relaxed outline-none"
        dangerouslySetInnerHTML={{ __html: BODY }}
      />
      <div className="shrink-0 px-4 py-2 border-t border-zinc-200 flex justify-end">
        <button onClick={send} className="px-4 py-1.5 rounded-md bg-blue-600 text-white text-sm">Send</button>
      </div>
    </div>
  );
}
