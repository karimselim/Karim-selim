import { profile } from "~/data/content";

const Row = ({ k, children }: { k: string; children: React.ReactNode }) => (
  <div className="flex items-center gap-2 px-4 py-2 border-b border-zinc-200 text-[13px]">
    <span className="w-16 text-right text-zinc-400">{k}</span>
    <span className="flex-1">{children}</span>
  </div>
);

export default function MailView() {
  const L = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} target="_blank" rel="noreferrer" className="text-blue-600">{children}</a>
  );
  return (
    <div className="h-full bg-white text-zinc-900 flex flex-col">
      <Row k="To:"><span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">{profile.name}</span></Row>
      <Row k="Subject:">Let's talk QA</Row>
      <div className="flex-1 overflow-y-auto p-4 text-[14px] leading-relaxed space-y-3">
        <p>Hi,</p>
        <p>I'm {profile.name}, a QA engineer in Cairo. I'm open to QA and QA automation roles.</p>
        <ul className="space-y-1">
          <li>Email: <L href={profile.links.email}>{profile.links.emailText}</L></li>
          <li>LinkedIn: <L href={profile.links.linkedin}>linkedin.com/in/karim-selim-qa</L></li>
          <li>GitHub: <L href={profile.links.github}>github.com/karimselim</L></li>
        </ul>
        <a
          href={profile.links.email}
          className="inline-block mt-2 px-4 py-1.5 rounded-md bg-blue-600 text-white text-sm"
        >
          Send an email
        </a>
      </div>
    </div>
  );
}
