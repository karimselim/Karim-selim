import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeExternalLinks from "rehype-external-links";
import allBear from "~/configs/bear";
import { sevCls } from "~/utils/sev";
import { session } from "~/stores/session";
import type { BearMdData } from "~/types";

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
              cur === index ? "bg-red-500" : "bg-transparent"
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

const Content = ({ contentID, contentURL, ios }: ContentProps) => {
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

  const setContent = (id: string, url: string, index: number) => {
    setState({
      ...state,
      curMidbar: index,
      contentID: id,
      contentURL: url
    });
    setShowList(false);
  };

  // phone widths: iOS Notes pattern. A large-title list of notes, then a note with a back chevron.
  if (window.innerWidth < 560) {
    const title = bear[state.curSidebar]?.title ?? bear[0].title;
    const blue = dark ? "#0a84ff" : "#007aff";
    const sep = dark ? "rgba(84,84,88,.6)" : "rgba(60,60,67,.18)";
    const sub = dark ? "rgba(235,235,245,.6)" : "rgba(60,60,67,.6)";
    const sys = { fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Helvetica, Arial, sans-serif" };
    if (showList) {
      return (
        <div className="h-full overflow-y-auto ios-noscroll" style={{ ...sys, background: dark ? "#000" : "#f2f2f7", color: dark ? "#fff" : "#000", paddingTop: 16 }}>
          <div className="px-5 pt-2 pb-3 ios-large-title">{title}</div>
          <div className="mx-4 rounded-[12px] overflow-hidden" style={{ background: dark ? "#1c1c1e" : "#fff" }}>
            {state.midbarList.map((item, i) => (
              <button
                key={`ios-note-${item.id}`}
                onClick={() => setContent(item.id, item.file, i)}
                className="w-full text-left flex items-center gap-2 pl-4 pr-3 active:opacity-60"
              >
                <div className="flex-1 min-w-0 py-2.5" style={i ? { borderTop: `0.5px solid ${sep}` } : undefined}>
                  <div className="text-[17px] font-semibold leading-snug truncate">{item.title}</div>
                  <div className="text-[15px] leading-snug truncate" style={{ color: sub }}>{item.excerpt}</div>
                </div>
                <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke={dark ? "rgba(235,235,245,.3)" : "rgba(60,60,67,.3)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1l6 6-6 6" /></svg>
              </button>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div className="h-full flex flex-col" style={{ ...sys, background: dark ? "#000" : "#fff" }}>
        <div className="shrink-0 h-11 flex items-center px-2 mt-3" style={{ color: blue }}>
          <button className="flex items-center gap-0.5 text-[17px] active:opacity-50" onClick={() => setShowList(true)} aria-label={`Back to ${title}`}>
            <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2L2 10l8 8" /></svg>
            <span>{title}</span>
          </button>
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
      <div className="flex-1 overflow-auto" bg="gray-50 dark:gray-800">
        <Content contentID={state.contentID} contentURL={state.contentURL} />
      </div>
    </div>
  );
};

export default Bear;
