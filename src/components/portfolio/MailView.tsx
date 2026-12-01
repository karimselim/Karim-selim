import { useRef } from "react";
import { profile } from "~/data/content";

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
