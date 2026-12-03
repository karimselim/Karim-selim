import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeExternalLinks from "rehype-external-links";
import allBear from "~/configs/bear";
import { sevCls } from "~/utils/sev";
import { session } from "~/stores/session";
import { T } from "~/configs/noteText";
import type { BearMdData } from "~/types";
import { NoteDraft, DrawPad, loadDraft, saveDraft, type DraftItem } from "~/components/portfolio/NoteDraft";

interface ContentProps {
  contentID: string;
  contentURL: string;
  ios?: boolean;
}

interface MiddlebarProps {
  items: BearMdData[];
  cur: number;
  setContent: (id: string, url: string, index: number) => void;
}

interface SidebarProps {
  cur: number;
  setMidBar: (items: BearMdData[], index: number) => void;
}

interface BearState extends ContentProps {
  curSidebar: number;
  curMidbar: number;
  midbarList: BearMdData[];
}

// No math or fenced code blocks in the content, so code renders as plain
// styled <code> instead of pulling in Prism and KaTeX (~700KB).
const Highlighter = (): any => {
  interface codeProps {
    node: any;
    inline: boolean;
    className: string;
    children: any;
  }

  return {
    code({ node, inline, className, children, ...props }: codeProps) {
      return inline ? (
        <code className={className} {...props}>{children}</code>
      ) : (
        <pre className="overflow-x-auto rounded-md p-3 bg-gray-100 dark:bg-gray-800 text-sm"><code className={className} {...props}>{children}</code></pre>
      );
    }
  };
};

const Sidebar = ({ cur, setMidBar }: SidebarProps) => {
  return (
    <div text-white>
      <div className="h-12 pr-3 hstack space-x-3 justify-end">
        <span className="i-ic:baseline-cloud-off text-xl" />
        <span className="i-akar-icons:settings-vertical text-xl" />
      </div>
      <ul>
        {allBear.map((item, index) => (
          <li
            key={`bear-sidebar-${item.id}`}
            className={`pl-6 h-8 mb-1 hstack cursor-default ${
              cur === index ? "bg-red-600" : "bg-transparent"
            } ${cur === index ? "" : "hover:bg-gray-600"}`}
            onClick={() => setMidBar(item.md, index)}
          >
            <span className={item.icon} />
            <span className="ml-2">{item.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Middlebar = ({ items, cur, setContent }: MiddlebarProps) => {
  return (
    <ul>
      {items.map((item: BearMdData, index: number) => (
        <li
          key={`bear-midbar-${item.id}`}
          className={`flex flex-col cursor-default border-l-2 ${
            cur === index
              ? "border-red-500 bg-white dark:bg-gray-900"
              : "border-transparent bg-transparent"
          } hover:(bg-white dark:bg-gray-900)`}
          onClick={() => setContent(item.id, item.file, index)}
        >
          <div className="flex items-start gap-2 pl-3 pr-3 pt-3">
            <span className={`${item.icon} shrink-0 mt-1 text-c-500`} />
            <span className="flex-1 font-bold leading-snug text-gray-900 dark:text-gray-100">
              {item.title}
            </span>
            {item.link && (
              <a className="shrink-0 mt-0.5" href={item.link} target="_blank" rel="noreferrer">
                <span className="i-ant-design:link-outlined text-c-500" />
              </a>
            )}
          </div>
          <div className="mx-3 mt-1 pl-6 pb-3 text-sm leading-snug text-c-500 border-b border-c-300">
            {item.excerpt}
          </div>
        </li>
      ))}
    </ul>
  );
};

const getRepoURL = (url: string) => {
  return url.slice(0, -10) + "/";
};

const fixImageURL = (text: string, contentURL: string): string => {
  text = text.replace(/&nbsp;/g, "");
  if (contentURL.indexOf("raw.githubusercontent.com") !== -1) {
    const repoURL = getRepoURL(contentURL);

    const imgReg = /!\[(.*?)\]\((.*?)\)/;
    const imgRegGlobal = /!\[(.*?)\]\((.*?)\)/g;

    const imgList = text.match(imgRegGlobal);

    if (imgList) {
      for (const img of imgList) {
        const imgURL = (img.match(imgReg) as Array<string>)[2];
        if (imgURL.indexOf("http") !== -1) continue;
        const newImgURL = repoURL + imgURL;
        text = text.replace(imgURL, newImgURL);
      }
    }
  }
  return text;
};

const txt = (n: any): string =>
  typeof n === "string" ? n : Array.isArray(n) ? n.map(txt).join("") : n?.props?.children ? txt(n.props.children) : "";

const Ul = ({ children }: any) => {
  const lis = React.Children.toArray(children).filter((c: any) => React.isValidElement(c)) as any[];
  const firstOf = (li: any) => React.Children.toArray(li.props.children).filter((c: any) => !(typeof c === "string" && c.trim() === ""))[0] as any;
  const strongText = (li: any) => {
    const f = firstOf(li);
    return f && f.type === "strong" ? txt(f) : null;
  };
  const rest = (li: any) => {
    const kids = React.Children.toArray(li.props.children).filter((c: any) => !(typeof c === "string" && c.trim() === ""));
    return kids.slice(1).map((k: any) => (typeof k === "string" ? k.replace(/^[:\s]+/, "") : k));
  };
  if (lis.length && lis.every((li) => /^[\d.,+]+$/.test(strongText(li) || ""))) {
    return (
      <div className="my-5 bear-stats">
      <div
        className="grid gap-2.5"
        style={{ gridTemplateColumns: `repeat(${Math.min(lis.length, 3)}, minmax(0,1fr))` }}
      >
        {lis.map((li, i) => (
          <div key={i} className="min-w-0 rounded-xl bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 shadow-sm px-3 py-3">
            <div
              className="font-bold leading-none text-[#dd4c4f] whitespace-nowrap tracking-tight"
              style={{ fontSize: `clamp(16px, ${26 / Math.min(lis.length, 3)}cqw, 30px)` }}
            >
              {strongText(li)}
            </div>
            <div className="mt-1.5 text-xs text-gray-500 dark:text-gray-300 leading-snug break-words">{rest(li)}</div>
          </div>
        ))}
      </div>
      </div>
    );
  }
  if (lis.length && lis.every((li) => sevCls[strongText(li) || ""])) {
    return (
      <div className="my-4 space-y-2">
        {lis.map((li, i) => (
          <div key={i} className="flex items-start gap-3 rounded-lg bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 px-3 py-2">
            <span className={`shrink-0 mt-0.5 px-2 py-0.5 rounded-md text-[11px] font-semibold ${sevCls[strongText(li) as string]}`}>{strongText(li)}</span>
            <span className="text-sm leading-snug">{rest(li)}</span>
          </div>
        ))}
      </div>
    );
  }
  if (lis.length && lis.every((li) => typeof li.props.children === "string" ? li.props.children.length <= 28 : Array.isArray(li.props.children) ? false : false)) {
    return (
      <div className="my-4 flex flex-wrap gap-2">
        {lis.map((li, i) => (
          <span key={i} className="px-3 py-1 rounded-full bg-[#dd4c4f]/10 text-[#c23c3f] dark:text-red-300 text-xs font-medium">{li.props.children}</span>
        ))}
      </div>
    );
  }
  return (
    <ul className="my-3 space-y-2">
      {lis.map((li, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#dd4c4f]" />
          <span className="flex-1">{li.props.children}</span>
        </li>
      ))}
    </ul>
  );
};

const P = ({ children }: any) => {
  const kids = React.Children.toArray(children);
  if (kids.length === 1 && (kids[0] as any)?.type === "em") {
    return <p className="my-2"><span className="inline-block px-2.5 py-0.5 rounded-lg bg-gray-800 text-white text-[11px] font-semibold uppercase tracking-wider">{txt(kids[0])}</span></p>;
  }
  return <p className="my-3 leading-relaxed">{children}</p>;
};

export const Content = ({ contentID, contentURL, ios }: ContentProps) => {
  const [storeMd, setStoreMd] = useState<{ [key: string]: string }>({});
  const dark = useStore((state) => state.dark);

  const fetchMarkdown = useCallback(
    (id: string, url: string) => {
      if (!storeMd[id]) {
        fetch(url)
          .then((response) => response.text())
          .then((text) => {
            storeMd[id] = fixImageURL(text, url);
            setStoreMd({ ...storeMd });
          })
          .catch((error) => console.error(error));
      }
    },
    [storeMd]
  );

  useEffect(() => {
    fetchMarkdown(contentID, contentURL);
  }, [contentID, contentURL, fetchMarkdown]);

  return (
    <div className={ios ? "markdown ios-md px-5 pt-2 pb-28" : "markdown w-2/3 mx-auto px-2 py-6 text-c-700"} style={ios ? { color: dark ? "#fff" : "#000" } : undefined}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          [rehypeExternalLinks, { target: "_blank", rel: "noopener noreferrer" }]
        ]}
        components={{ ...Highlighter(), ul: Ul, p: P }}
      >
        {storeMd[contentID]}
      </ReactMarkdown>
    </div>
  );
};

const backLabel = "< Back";
const notesLabel = "Notes";

const findNote = (id: string, bear: typeof allBear = allBear) => {
  for (let i = 0; i < bear.length; i++) {
    const idx = bear[i].md.findIndex((m) => m.id === id);
    if (idx >= 0) return { sidebar: i, index: idx };
  }
  return null;
};

const Bear = ({ section }: { section?: number } = {}) => {
  const bear = section === undefined ? allBear : [allBear[section]];
  const startInNote = useRef(!!(session.pendingBear && findNote(session.pendingBear, bear)));
  const dark = useStore((st) => st.dark);
  const initial = () => {
    const f = session.pendingBear ? findNote(session.pendingBear, bear) : null;
    if (f) {
      session.pendingBear = "";
      const items = bear[f.sidebar].md;
      return { curSidebar: f.sidebar, curMidbar: f.index, midbarList: items, contentID: items[f.index].id, contentURL: items[f.index].file };
    }
    return {
      curSidebar: 0,
      curMidbar: 0,
      midbarList: bear[0].md,
      contentID: bear[0].md[0].id,
      contentURL: bear[0].md[0].file
    };
  };
  const [state, setState] = useState<BearState>(initial);

  useEffect(() => {
    const on = (e: Event) => {
      const f = findNote((e as CustomEvent).detail, bear);
      session.pendingBear = "";
      if (!f) return;
      const items = bear[f.sidebar].md;
      setState({ curSidebar: f.sidebar, curMidbar: f.index, midbarList: items, contentID: items[f.index].id, contentURL: items[f.index].file });
      setShowList(false);
    };
    window.addEventListener("bear-go", on);
    return () => window.removeEventListener("bear-go", on);
  }, []);

  const setMidBar = (items: BearMdData[], index: number) => {
    setState({
      curSidebar: index,
      curMidbar: 0,
      midbarList: items,
      contentID: items[0].id,
      contentURL: items[0].file
    });
  };

  const [showList, setShowList] = useState(!startInNote.current);
  const [query, setQuery] = useState("");
  const [scratch, setScratch] = useState(false);
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState("");
  const [drawOn, setDrawOn] = useState(false);
  const [focusId, setFocusId] = useState(0);
  const draftKey = scratch ? "kn-draft-scratch" : "kn-draft-" + state.contentID;
  const [draft, setDraftRaw] = useState<DraftItem[]>(() => loadDraft(draftKey));
  const loadedKey = useRef(draftKey);
  useEffect(() => { setDraftRaw(loadDraft(draftKey)); loadedKey.current = draftKey; setDrawOn(false); }, [draftKey]);
  const setDraft = (f: (p: DraftItem[]) => DraftItem[]) => setDraftRaw((p) => { const n = f(p); if (loadedKey.current === draftKey) saveDraft(draftKey, n); return n; });
  const noteRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const flash = (m: string) => { setToast(m); window.setTimeout(() => setToast(""), 1800); };
  const copyText = (t: string) => { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => flash("Copied"), () => flash("Couldn't copy")); };
  const nid = () => Date.now() + Math.floor(Math.random() * 1000);
  const toBottom = () => window.setTimeout(() => noteRef.current?.scrollTo({ top: 99999, behavior: "smooth" }), 60);
  const addItem = (kind: DraftItem["kind"], extra: Partial<DraftItem> = {}) => { const id = nid(); setDraft((p) => [...p, { id, kind, text: "", ...extra }]); if (kind === "check" || kind === "text") setFocusId(id); toBottom(); };
  const [menuMount, setMenuMount] = useState(false);
  useEffect(() => {
    if (menu) { setMenuMount(true); return; }
    const t = window.setTimeout(() => setMenuMount(false), 170);
    return () => window.clearTimeout(t);
  }, [menu]);
  const menuRef = useRef(menu);
  menuRef.current = menu;
  const showListRef = useRef(showList);
  showListRef.current = showList;
  // left-edge swipe on a phone: from a note go back to its list (like the back button); from the list let the home handler exit
  useEffect(() => {
    const onBack = (e: Event) => {
      if (menuRef.current) { (e as CustomEvent).detail.handled = true; setMenu(false); return; }
      if (showListRef.current) return;
      (e as CustomEvent).detail.handled = true;
      setShowList(true);
      setScratch(false);
    };
    window.addEventListener("phone-back", onBack);
    return () => window.removeEventListener("phone-back", onBack);
  }, []);

  const setContent = (id: string, url: string, index: number) => {
    setState({
      ...state,
      curMidbar: index,
      contentID: id,
      contentURL: url
    });
    setShowList(false);
  };

  // phone widths: the real iOS apps. Profile is Notes (yellow, folder list), Case studies is Files (blue, document list).
  if (window.innerWidth < 560) {
    const files = section === 1;
    const title = bear[state.curSidebar]?.title ?? bear[0].title;
    const accent = files ? (dark ? "#0a84ff" : "#007aff") : (dark ? "#ffd60a" : "#e5a100");
    const sep = dark ? "rgba(84,84,88,.6)" : "rgba(60,60,67,.18)";
    const sub = dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)";
    const card = dark ? "#1c1c1e" : "#fff";
    const sys = { fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif" };
    const goHome = () => window.dispatchEvent(new CustomEvent("phone-home"));
    const chev = (
      <svg style={{ display: "block" }} width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2L2 10l8 8" /></svg>
    );
    const gl = `g26 ${dark ? "g26-dark" : "nglass-light"}`;
    const cur = state.midbarList[state.curMidbar];
    if (showList) {
      const q = query.trim().toLowerCase();
      const rows = state.midbarList.map((item, i) => ({ item, i })).filter(({ item }) => !q || (item.title + " " + item.excerpt).toLowerCase().includes(q));
      if (!files) {
        const newNote = () => { if (!loadDraft("kn-draft-scratch").length) saveDraft("kn-draft-scratch", [{ id: nid(), kind: "text", text: "" }]); setFocusId(loadDraft("kn-draft-scratch")[0]?.id ?? 0); setMenu(false); setScratch(true); setShowList(false); };
        return (
          <div className="h-full relative flex flex-col" style={{ ...sys, background: dark ? "#000" : "#f2f2f7", color: dark ? "#fff" : "#000", paddingTop: 16 }}>
            <div className="shrink-0 px-4 pt-3 flex items-center justify-between">
              <button className={`w-11 h-11 rounded-full flex items-center justify-center active:scale-95 ${gl}`} onClick={goHome} aria-label="Back">{chev}</button>
              <button className={`w-11 h-11 rounded-full flex items-center justify-center active:scale-95 ${gl}`} onClick={() => setMenu((m) => !m)} aria-label="More">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><circle cx="3.5" cy="10" r="1.8" /><circle cx="10" cy="10" r="1.8" /><circle cx="16.5" cy="10" r="1.8" /></svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto ios-noscroll pb-28">
              <div className="px-5 pt-4 text-[34px] leading-tight font-bold">Notes</div>
              <div className="px-5 pb-4 text-[15px]" style={{ color: sub }}>{rows.length} {rows.length === 1 ? "Note" : "Notes"}</div>
              <div className="px-5 pb-2 text-[20px] font-bold">{title}</div>
              <div className="mx-4 flex flex-col gap-0.5">
                {rows.map(({ item, i }, n) => (
                  <button key={`ios-note-${item.id}`} onClick={() => setContent(item.id, item.file, i)} className="w-full text-left px-5 py-3 active:opacity-60" style={{ background: card, borderRadius: rows.length === 1 ? 28 : n === 0 ? "28px 28px 8px 8px" : n === rows.length - 1 ? "8px 8px 28px 28px" : 8 }}>
                    <div className="text-[17px] font-semibold leading-snug truncate">{item.title}</div>
                    <div className="text-[15px] leading-snug truncate" style={{ color: sub }}>{item.excerpt}</div>
                  </button>
                ))}
                {rows.length === 0 && <div className="px-4 py-6 text-center text-[15px]" style={{ color: sub }}>No Results</div>}
              </div>
              {loadDraft("kn-draft-scratch").length > 0 && (
                <>
                  <div className="px-5 pt-5 pb-2 text-[20px] font-bold">On this device</div>
                  <div className="mx-4">
                    <button onClick={newNote} className="w-full text-left px-5 py-3 active:opacity-60" style={{ background: card, borderRadius: 28 }}>
                      <div className="text-[17px] font-semibold leading-snug truncate">{loadDraft("kn-draft-scratch").find((x) => x.text)?.text || "New Note"}</div>
                      <div className="text-[15px] leading-snug truncate" style={{ color: sub }}>Only saved in this browser</div>
                    </button>
                  </div>
                </>
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 px-3 pb-7 pt-2 flex items-center gap-3">
              <div className={`flex-1 h-12 rounded-full flex items-center gap-2 px-4 ${gl}`}>
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="6.5" cy="6.5" r="4.7" /><path d="M10.2 10.2L14 14" /></svg>
                <input id="ios-notes-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="flex-1 min-w-0 bg-transparent outline-none" style={{ fontSize: 17 }} />
              </div>
              <button className={`w-12 h-12 rounded-full flex items-center justify-center active:scale-95 ${gl}`} aria-label="New note" onClick={newNote}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" /><path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8 8 16l1.2-4z" /></svg>
              </button>
            </div>
            {menuMount && (
              <>
                <div style={{ position: "absolute", inset: 0, zIndex: 20, pointerEvents: menu ? "auto" : "none" }} onClick={() => setMenu(false)} />
                <div className={`rounded-3xl py-1 ${gl}`} style={{ position: "absolute", zIndex: 30, right: 16, top: 72, width: 224, transformOrigin: "top right", animation: menu ? "pop-in .38s cubic-bezier(.2,1.1,.3,1) both" : "pop-out .16s ease-in both" }}>
                  {[{ l: T.newNote, f: newNote }, { l: T.copyPage, f: () => { copyText(location.origin + location.pathname); setMenu(false); } }, ...(query ? [{ l: T.clearSearch, f: () => { setQuery(""); setMenu(false); } }] : [])].map((m, n) => (
                    <button key={m.l} onClick={m.f} className="w-full text-left px-4 py-3 text-[17px] active:opacity-50" style={n ? { borderTop: `0.5px solid ${sep}` } : undefined}>{m.l}</button>
                  ))}
                </div>
              </>
            )}
            {toast && <div className={`px-4 py-2 rounded-full text-[15px] ${gl}`} style={{ position: "absolute", zIndex: 40, left: "50%", transform: "translateX(-50%)", bottom: 96, whiteSpace: "nowrap" }}>{toast}</div>}
          </div>
        );
      }
      return (
        <div className="h-full relative flex flex-col" style={{ ...sys, background: dark ? "#000" : "#f2f2f7", color: dark ? "#fff" : "#000", paddingTop: 16 }}>
          <div className="shrink-0 h-11 px-2 flex items-center" style={{ color: accent }}>
            <button className="flex items-center gap-0.5 text-[17px] active:opacity-50" onClick={goHome}>
              {chev}<span>{files ? "Browse" : "Folders"}</span>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto ios-noscroll pb-24">
            <div className="px-5 pt-1 pb-2 ios-large-title">{title}</div>
            <div className="mx-4 mb-4 h-9 rounded-[10px] flex items-center gap-1.5 px-2.5" style={{ background: dark ? "rgba(118,118,128,.24)" : "rgba(118,118,128,.12)" }}>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke={sub} strokeWidth="2" strokeLinecap="round"><circle cx="6.5" cy="6.5" r="4.7" /><path d="M10.2 10.2L14 14" /></svg>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="flex-1 min-w-0 bg-transparent outline-none" style={{ fontSize: 16, color: dark ? "#fff" : "#000" }} />
            </div>
            <div className="mx-4 rounded-[12px] overflow-hidden" style={{ background: card }}>
              {rows.map(({ item, i }, n) => (
                <button key={`ios-note-${item.id}`} onClick={() => setContent(item.id, item.file, i)} className="w-full text-left flex items-center gap-3 pl-4 pr-3 active:opacity-60">
                  {files && (
                    <svg width="32" height="38" viewBox="0 0 32 38" className="shrink-0 my-2"><path d="M3 0h17l9 9v26a3 3 0 01-3 3H3a3 3 0 01-3-3V3a3 3 0 013-3z" fill={dark ? "#3a3a3c" : "#e9eef7"} /><path d="M20 0l9 9h-6a3 3 0 01-3-3z" fill={dark ? "#636366" : "#b9c6dd"} /><rect x="6" y="17" width="17" height="2.4" rx="1.2" fill={accent} /><rect x="6" y="23" width="17" height="2.4" rx="1.2" fill={sub} opacity=".5" /><rect x="6" y="29" width="11" height="2.4" rx="1.2" fill={sub} opacity=".5" /></svg>
                  )}
                  <div className="flex-1 min-w-0 py-2.5" style={n ? { borderTop: `0.5px solid ${sep}`, marginLeft: files ? -0 : 0 } : undefined}>
                    <div className="text-[17px] leading-snug truncate" style={{ fontWeight: files ? 500 : 600 }}>{item.title}</div>
                    <div className="text-[15px] leading-snug truncate" style={{ color: sub }}>{item.excerpt}</div>
                  </div>
                  {!files && <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke={dark ? "rgba(235,235,245,.3)" : "rgba(60,60,67,.3)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1l6 6-6 6" /></svg>}
                </button>
              ))}
              {rows.length === 0 && <div className="px-4 py-6 text-center text-[15px]" style={{ color: sub }}>No Results</div>}
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 pb-8 pt-2 text-center text-[12px] backdrop-blur-xl" style={{ color: dark ? "#fff" : "#000", background: dark ? "rgba(28,28,30,.8)" : "rgba(249,249,249,.8)", borderTop: `0.5px solid ${sep}` }}>
            {files ? `${state.midbarList.length} items` : `${state.midbarList.length} Notes`}
          </div>
        </div>
      );
    }
    if (!files) {
      const url = cur?.link || location.origin + location.pathname;
      const shareNote = () => {
        setMenu(false);
        if (navigator.share) navigator.share({ title: scratch ? "New Note" : cur?.title, url }).catch(() => {});
        else copyText(url);
      };
      const menuItems = [
        { l: T.share, f: shareNote },
        { l: T.copyLink, f: () => { copyText(url); setMenu(false); } },
        { l: T.copyText, f: () => { copyText(noteRef.current?.innerText || ""); setMenu(false); } },
        ...(draft.length ? [{ l: T.clear, f: () => { setDraft(() => []); setMenu(false); } }] : [])
      ];
      return (
        <div className="h-full relative flex flex-col" style={{ ...sys, background: dark ? "#000" : "#fff" }}>
          <div ref={noteRef} className="flex-1 overflow-auto ios-noscroll" style={{ paddingTop: 76, paddingBottom: 96 }}>
            {scratch ? (
              <div className="px-5 pt-2">
                <div className="text-[28px] font-bold" style={{ color: dark ? "#fff" : "#000" }}>New Note</div>
                <div className="text-[15px] pt-1" style={{ color: sub }}>Your own note. It stays in this browser and is not sent anywhere.</div>
              </div>
            ) : (
              <Content contentID={state.contentID} contentURL={state.contentURL} ios />
            )}
            <div style={{ color: dark ? "#fff" : "#000" }}>
              <NoteDraft items={draft} setItems={setDraft} dark={dark} focusId={focusId} />
              {drawOn && <div className="px-5"><DrawPad dark={dark} onDone={(src) => { setDrawOn(false); if (src) { addItem("draw", { src }); } }} /></div>}
            </div>
          </div>
          <div className="absolute inset-x-0 top-0 px-4 pt-7 pb-2 flex items-center justify-between pointer-events-none">
            <button className={`pointer-events-auto w-11 h-11 rounded-full flex items-center justify-center active:scale-95 ${gl}`} onClick={() => { setShowList(true); setScratch(false); setMenu(false); }} aria-label="Back to Notes">{chev}</button>
            <div className={`pointer-events-auto h-11 rounded-full flex items-center gap-5 px-4 ${gl}`}>
              <button aria-label="Share" className="active:opacity-50" onClick={shareNote}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15V3M8 7l4-4 4 4M5 11H4v10h16V11h-1" /></svg>
              </button>
              <button aria-label="More" className="active:opacity-50" onClick={() => setMenu((m) => !m)}>
                <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor"><circle cx="3.5" cy="10" r="1.8" /><circle cx="10" cy="10" r="1.8" /><circle cx="16.5" cy="10" r="1.8" /></svg>
              </button>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 px-3 pb-7 pt-2 flex items-center justify-between pointer-events-none">
            <div className={`pointer-events-auto h-12 rounded-full flex items-center gap-7 px-5 ${gl}`}>
              <button aria-label="Add checklist item" className="active:opacity-50" onClick={() => addItem("check", { done: false })}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="5.5" cy="6" r="2.6" /><path d="M4.4 6l.9.9 1.5-1.7M11 6h9" /><circle cx="5.5" cy="17" r="2.6" /><path d="M11 17h9" /></svg>
              </button>
              <button aria-label="Attach file" className="active:opacity-50" onClick={() => fileRef.current?.click()}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.5l-8.2 8.2a5 5 0 0 1-7-7l8.7-8.7a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l8-8" /></svg>
              </button>
              <button aria-label="Markup" className="active:opacity-50" style={drawOn ? { color: dark ? "#ffd60a" : "#e5a100" } : undefined} onClick={() => { setDrawOn((d) => !d); toBottom(); }}>
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="13" cy="13" r="10.5" /><path d="M8.5 18l4.5-11 4.5 11M10 14.5h6" /></svg>
              </button>
              <input ref={fileRef} type="file" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) addItem("file", { text: f.name }); e.target.value = ""; }} />
            </div>
            <button aria-label="Add a line" className={`pointer-events-auto w-12 h-12 rounded-full flex items-center justify-center active:scale-95 ${gl}`} onClick={() => addItem("text")}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" /><path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8 8 16l1.2-4z" /></svg>
            </button>
          </div>
          {menuMount && (
            <>
              <div style={{ position: "absolute", inset: 0, zIndex: 20, pointerEvents: menu ? "auto" : "none" }} onClick={() => setMenu(false)} />
              <div className={`rounded-3xl py-1 ${gl}`} style={{ position: "absolute", zIndex: 30, right: 16, top: 76, width: 224, transformOrigin: "top right", animation: menu ? "pop-in .38s cubic-bezier(.2,1.1,.3,1) both" : "pop-out .16s ease-in both" }}>
                {menuItems.map((m, n) => (
                  <button key={m.l} onClick={m.f} className="w-full text-left px-4 py-3 text-[17px] active:opacity-50" style={n ? { borderTop: `0.5px solid ${sep}` } : undefined}>{m.l}</button>
                ))}
              </div>
            </>
          )}
          {toast && <div className={`px-4 py-2 rounded-full text-[15px] ${gl}`} style={{ position: "absolute", zIndex: 40, left: "50%", transform: "translateX(-50%)", bottom: 96, whiteSpace: "nowrap" }}>{toast}</div>}
        </div>
      );
    }
    return (
      <div className="h-full flex flex-col" style={{ ...sys, background: dark ? "#000" : "#fff" }}>
        <div className="shrink-0 h-11 mt-3 px-2 grid grid-cols-[1fr_auto_1fr] items-center" style={{ color: accent }}>
          <button className="justify-self-start flex items-center gap-0.5 text-[17px] active:opacity-50" onClick={() => setShowList(true)} aria-label={`Back to ${title}`}>
            {chev}<span>{title}</span>
          </button>
          {files ? <span className="text-[15px] font-semibold truncate max-w-[40vw]" style={{ color: dark ? "#fff" : "#000" }}>{cur?.title}</span> : <span />}
          <div className="justify-self-end pr-2 flex items-center gap-4">
            {cur?.link && (
              <a href={cur.link} target="_blank" rel="noreferrer" aria-label="Open link" className="active:opacity-50">
                <svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 14V2M6 6l4-4 4 4M5 10H3v12h14V10h-2" /></svg>
              </a>
            )}
          </div>
        </div>
        <div className="flex-1 overflow-auto ios-noscroll">
          <Content contentID={state.contentID} contentURL={state.contentURL} ios />
        </div>
      </div>
    );
  }

  return (
    <div className="bear font-avenir flex h-full">
      <div className="bear-sidebar w-44 overflow-auto bg-gray-700">
        <Sidebar cur={state.curSidebar} setMidBar={setMidBar} />
      </div>
      <div className="bear-midbar w-60 overflow-auto" bg="gray-50 dark:gray-800" border="r c-300">
        <Middlebar
          items={state.midbarList}
          cur={state.curMidbar}
          setContent={setContent}
        />
      </div>
      <div className="flex-1 overflow-auto" bg="gray-50 dark:gray-800" tabIndex={0} role="region" aria-label="Note content">
        <Content contentID={state.contentID} contentURL={state.contentURL} />
      </div>
    </div>
  );
};

export default Bear;
