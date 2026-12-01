import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import ts from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import md from "react-syntax-highlighter/dist/esm/languages/prism/markdown";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import vscFiles from "~/data/vscode-files.json";
import { projects } from "~/data/content";

SyntaxHighlighter.registerLanguage("typescript", ts);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("markdown", md);

const notes: Record<string, string> = {};
for (const p of projects) {
  if (!p.bugs) continue;
  notes[`QA-notes/bug-reports/${p.slug}.md`] =
    `# ${p.title}: ${p.bugsTitle}\n\n` +
    p.bugs.map((b) => `- **${b.severity}**: ${b.title}${b.detail ? `\n  - ${b.detail}` : ""}`).join("\n") +
    (p.note ? `\n\n> ${p.note}` : "") +
    "\n";
}
notes["QA-notes/test-case-style.md"] =
  "# How I write test cases\n\nEvery test case starts with \"Verify ...\", one per behaviour.\n\n" +
  "Areas covered on MOSDEV (admin dashboard):\n" +
  projects[1].tested.map((t) => `- ${t}`).join("\n") +
  "\n\nAreas covered on Again Please (consumer site):\n" +
  projects[2].tested.map((t) => `- ${t}`).join("\n") +
  "\n\nTotal: 393 test cases across both products. The test cases themselves are private to the client.\n";

const files: Record<string, string> = { ...(vscFiles as Record<string, string>), ...notes };
const paths = Object.keys(files).sort();

type Node = { name: string; path: string; children?: Node[] };
const tree: Node[] = [];
for (const p of paths) {
  const parts = p.split("/");
  let level = tree;
  parts.forEach((name, i) => {
    const path = parts.slice(0, i + 1).join("/");
    let n = level.find((x) => x.name === name);
    if (!n) {
      n = { name, path, children: i < parts.length - 1 ? [] : undefined };
      level.push(n);
    }
    level = n.children ?? [];
  });
}
const sortTree = (ns: Node[]) => {
  ns.sort((a, b) => (a.children ? 0 : 1) - (b.children ? 0 : 1) || a.name.localeCompare(b.name));
  ns.forEach((n) => n.children && sortTree(n.children));
};
sortTree(tree);

const lang = (p: string) => (p.endsWith(".ts") ? "typescript" : p.endsWith(".json") ? "json" : p.endsWith(".md") ? "markdown" : "text");
const ico = (n: string) => (n.endsWith(".ts") ? "text-sky-400" : n.endsWith(".md") ? "text-amber-300" : n.endsWith(".json") ? "text-yellow-300" : "text-zinc-400");

function Tree({ nodes, depth, open, toggle, sel, pick }: any) {
  return (
    <>
      {nodes.map((n: Node) => (
        <div key={n.path}>
          <button
            className={`w-full text-left flex items-center gap-1.5 py-1.5 sm:py-0.5 pr-2 text-[13px] hover:bg-white/10 ${sel === n.path ? "bg-sky-600/30" : ""}`}
            style={{ paddingLeft: 8 + depth * 12 }}
            onClick={() => (n.children ? toggle(n.path) : pick(n.path))}
          >
            <span className="w-3 text-zinc-400 text-[10px]">{n.children ? (open[n.path] ? "▾" : "▸") : ""}</span>
            <span className={n.children ? "text-zinc-200" : ico(n.name)}>{n.children ? "" : "◆ "}</span>
            <span className="truncate">{n.name}</span>
          </button>
          {n.children && open[n.path] && (
            <Tree nodes={n.children} depth={depth + 1} open={open} toggle={toggle} sel={sel} pick={pick} />
          )}
        </div>
      ))}
    </>
  );
}

export default function VSCodeView() {
  const compact = typeof window !== "undefined" && window.innerWidth < 768;
  const first = "Vendure-Testing/tests/api/auth/login.spec.ts";
  const [sel, setSel] = useState<string | null>(compact ? null : first);
  const [tabs, setTabs] = useState<string[]>(compact ? [] : [first]);
  const [open, setOpen] = useState<Record<string, boolean>>({
    "Vendure-Testing": true,
    "Vendure-Testing/tests": true,
    "Vendure-Testing/tests/api": true,
    "Vendure-Testing/tests/api/auth": true,
    "QA-notes": true,
    "QA-notes/bug-reports": true
  });
  const toggle = (p: string) => setOpen((o) => ({ ...o, [p]: !o[p] }));
  const pick = (p: string) => {
    setSel(p);
    setTabs((t) => (t.includes(p) ? t : [...t, p]));
  };
  const closeTab = (p: string) => {
    const t = tabs.filter((x) => x !== p);
    setTabs(t);
    if (sel === p) setSel(t.length ? t[t.length - 1] : null);
  };

  const explorer = (
    <div className="h-full overflow-y-auto bg-[#252526] text-zinc-300 select-none" style={{ WebkitOverflowScrolling: "touch" }}>
      <div className="px-4 py-2 text-[11px] tracking-wider text-zinc-400">EXPLORER</div>
      <Tree nodes={tree} depth={0} open={open} toggle={toggle} sel={sel} pick={pick} />
    </div>
  );

  const editor = (
    <div className="h-full flex flex-col bg-[#1e1e1e] min-w-0">
      {compact && (
        <button className="text-left px-3 py-2 text-sky-400 text-sm bg-[#252526]" onClick={() => setSel(null)}>
          ‹ Explorer
        </button>
      )}
      <div className="flex bg-[#252526] overflow-x-auto shrink-0">
        {tabs.map((t) => (
          <div
            key={t}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs whitespace-nowrap border-r border-black/30 ${sel === t ? "bg-[#1e1e1e] text-white" : "text-zinc-400"}`}
            onClick={() => setSel(t)}
          >
            <span className={ico(t)}>◆</span>
            {t.split("/").pop()}
            <button className="text-zinc-500 hover:text-white" onClick={(e) => { e.stopPropagation(); closeTab(t); }}>×</button>
          </div>
        ))}
      </div>
      {sel && <div className="px-3 py-1 text-[11px] text-zinc-500 shrink-0 truncate">{sel.split("/").join(" › ")}</div>}
      <div className="flex-1 overflow-auto min-h-0" style={{ WebkitOverflowScrolling: "touch" }}>
        {sel ? (
          <SyntaxHighlighter
            language={lang(sel)}
            style={vscDarkPlus}
            showLineNumbers
            customStyle={{ margin: 0, background: "transparent", fontSize: 12, lineHeight: 1.55, padding: "4px 0" }}
            lineNumberStyle={{ minWidth: "2.5em", color: "#6e7681" }}
          >
            {files[sel]}
          </SyntaxHighlighter>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-zinc-500 text-sm gap-1">
            <div className="text-4xl">{"</>"}</div>
            Open a file from the explorer
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e] text-white font-mono-ui" style={{ fontFamily: "ui-monospace,SFMono-Regular,Menlo,monospace" }}>
      <div className="flex-1 min-h-0 flex">
        {compact ? (
          <div className="flex-1 min-w-0">{sel ? editor : explorer}</div>
        ) : (
          <>
            <div className="w-10 bg-[#333333] shrink-0 flex flex-col items-center pt-2 gap-4 text-zinc-400 text-lg">
              <span className="text-white">❏</span><span>⌕</span><span>⑂</span>
            </div>
            <div className="w-56 shrink-0 border-r border-black/30">{explorer}</div>
            <div className="flex-1 min-w-0">{editor}</div>
          </>
        )}
      </div>
      <div className="h-6 bg-[#007acc] text-[11px] flex items-center px-3 gap-4 shrink-0">
        <span>⑂ main</span>
        <span>Playwright · TypeScript</span>
        <span className="ml-auto">{sel ? lang(sel) : ""}</span>
      </div>
    </div>
  );
}
