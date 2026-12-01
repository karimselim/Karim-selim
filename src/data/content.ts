// All copy on the site lives here. Only facts from Karim's CV and his
// existing portfolio belong in this file.

export type Stat = { value: string; label: string };
export type Bug = {
  severity: "Critical" | "High" | "Medium" | "Low";
  title: string;
  detail?: string;
};
export type Project = {
  slug: string;
  index: string;
  kind: "QA automation" | "QA of a real product" | "Frontend";
  title: string;
  summary: string;
  chips: string[];
  stats: Stat[];
  problem: string;
  tested: string[];
  tools: string[];
  note?: string;
  bugsTitle?: string;
  bugs?: Bug[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "vendure-testing",
    index: "01",
    kind: "QA automation",
    title: "Vendure Testing",
    summary: "UI and API test suite for an e-commerce storefront, run in CI.",
    chips: ["Playwright", "TypeScript", "Page Object Model", "GitHub Actions"],
    stats: [
      { value: "68", label: "tests passing in CI" },
      { value: "19", label: "spec files: 10 UI, 9 API" },
      { value: "15", label: "bugs logged in the shop" },
    ],
    problem:
      "An online store has to keep working while it changes: browsing, sorting, product pages, accounts and the cart. Checking that by hand after every change is slow, so I built an automated suite that covers each flow at the UI level and at the API level.",
    tested: [
      "Products: listing, sorting in both directions, navigation to a product page, including boundary values.",
      "Consistency: the product card and the product details page must show the same data.",
      "Data quality: an API check that reports which products are missing required fields.",
      "Accounts: sign up, login, forgot password and a saved login session, at UI and API level.",
      "Cart and checkout, and the GraphQL API, with negative auth cases.",
    ],
    tools: [
      "Playwright",
      "TypeScript",
      "Page Object Model",
      "Typed API clients",
      "Fixtures",
      "GitHub Actions",
    ],
    note: "The CI workflow starts a fresh Vendure shop with a storefront, seeds a test user and runs the whole suite in a real browser. Along the way I logged 15 bugs in the shop: 1 Critical, 4 High, 4 Medium and 6 Low.",
    bugsTitle: "Bugs found along the way",
    bugs: [
      { severity: "Critical", title: "Login works without a password in API testing" },
      { severity: "High", title: "Same email can sign up many times" },
      { severity: "High", title: "Password of 8 spaces accepted" },
      { severity: "High", title: "Fields documented as required can be skipped", detail: "Many required fields, like the password, can be left out of the request." },
      { severity: "Medium", title: "Add to cart works again during the success message", detail: "Clicking the button while the success message shows adds the product again." },
      { severity: "Medium", title: "Search cannot be reset", detail: "To see all products again you have to go back to the products page." },
      { severity: "Low", title: "Price returned with two extra zeros", detail: "A price of 15 comes back as 1500 from the API. The UI shows 15.00." },
    ],
    links: [
      { label: "Repository", href: "https://github.com/karimselim/Vendure-Testing" },
      { label: "UI tests", href: "https://github.com/karimselim/Vendure-Testing/tree/main/tests/ui" },
      { label: "API tests", href: "https://github.com/karimselim/Vendure-Testing/tree/main/tests/api" },
    ],
  },
  {
    slug: "mosdev",
    index: "02",
    kind: "QA of a real product",
    title: "MOSDEV Admin Dashboard",
    summary: "Quality for the admin dashboard of a company in the UAE, as the only tester.",
    chips: ["Manual testing", "Test cases", "Jira", "Bug reports"],
    stats: [
      { value: "300+", label: "bugs reported across MOSDEV and Again Please" },
      { value: "393", label: "test cases across MOSDEV and Again Please" },
    ],
    problem:
      "MOSDEV is the admin dashboard of a company in the UAE. Staff use it to create products, assets and users, manage location information, scan many products at once, handle invoices and more. I was the only tester in the company and owned quality for it, and I took part in management meetings with the operations manager, the head of engineering and the CEO.",
    tested: [
      "Creating products, assets and users, and the forms behind them.",
      "Location information.",
      "Scanning many products.",
      "Invoices.",
      "Dashboard figures and the data returned by the backend.",
    ],
    tools: ["Jira"],
    note: "I wrote test cases for each feature, every one starting with \"Verify ...\". I reported bugs in Jira with steps to reproduce and screenshots, and re-tested each fix. The dashboard is a private tool behind a login, so there is no public link. Names, addresses and ticket numbers are left out on purpose.",
    bugsTitle: "A selection of the bugs I reported",
    bugs: [
      { severity: "High", title: "Dashboard info icon fetches data using the wrong date range" },
      { severity: "Medium", title: "Zip/Postal Code field is missing in the returned brand data" },
      { severity: "Medium", title: "Max Capacity field allows the value 0 in the Assets creation form" },
      { severity: "Medium", title: "Required field can be skipped: form allows submission without Max. Packing Capacity" },
      { severity: "Low", title: "Inconsistent modal action button label between Profile, Brands, and Locations" },
    ],
    links: [],
  },
  {
    slug: "again-please",
    index: "03",
    kind: "QA of a real product",
    title: "Again Please",
    summary: "Quality for a consumer site where people scan cups, return them and get rewarded.",
    chips: ["Manual testing", "Test cases", "Jira", "UAT"],
    stats: [
      { value: "300+", label: "bugs reported across MOSDEV and Again Please" },
      { value: "393", label: "test cases across MOSDEV and Again Please" },
    ],
    problem:
      "Again Please is the consumer site of a company in the UAE. People scan cups, return them and are rewarded for it. I was the only tester in the company and owned quality for it, next to the admin dashboard.",
    tested: [
      "Scanning cups and counting each scan once.",
      "Signup, login and the instant reward.",
      "Phone number entry.",
      "The wallet screen and the pull-up slider.",
      "Layout and styling against the design.",
    ],
    tools: ["Jira"],
    note: "Same process as MOSDEV: test cases per feature, bug reports with steps and screenshots, re-testing of fixes. The staging site is not public, so there is no link.",
    bugsTitle: "A selection of the bugs I reported",
    bugs: [
      { severity: "High", title: "Duplicate scan counting and layout issues affecting accuracy" },
      { severity: "Medium", title: "Instant reward is displayed multiple times instead of once on signup" },
      { severity: "Medium", title: "User can scan additional cups while already logged in" },
      { severity: "Medium", title: "Phone number is accepted with an empty country code" },
      { severity: "Medium", title: "Pull-up slider intermittently freezes" },
    ],
    links: [],
  },
  {
    slug: "coffee-nation",
    index: "04",
    kind: "Frontend",
    title: "Coffee Nation",
    summary: "A coffee shop web app I built, with Playwright end-to-end tests running in CI.",
    chips: ["React", "TypeScript", "Playwright", "GitHub Actions"],
    stats: [{ value: "38", label: "products in the shop" }],
    problem:
      "A coffee shop e-commerce app with a menu, cart and a demo checkout. It doubles as a second QA showcase: its core flows are covered by Playwright end-to-end tests.",
    tested: [
      "Core shopping flows: browsing, cart and checkout.",
      "Desktop and mobile viewports.",
    ],
    tools: ["React", "TypeScript", "Playwright", "GitHub Actions"],
    note: "The checkout is a demo with no real payment.",
    links: [
      { label: "Live site", href: "https://cofee-nation.vercel.app/" },
      { label: "Code", href: "https://github.com/karimselim/Cofee-Nation" },
    ],
  },
];

export const experience = [
  {
    index: "I",
    role: "QA Automation Engineer",
    company: "99Bridges",
    dates: "Oct 2025 to Oct 2026",
    points: [
      "Sole tester on two client products, MOSDEV and Again Please.",
      "Found and documented 300+ bugs with severity, repro steps and expected vs actual results.",
      "Introduced Playwright automation for key regression flows.",
      "Managed test cases and bugs in Jira.",
    ],
  },
  {
    index: "II",
    role: "Frontend Developer",
    company: "Koalasoft",
    dates: "Aug 2024 to Sep 2025",
    points: [
      "Built responsive, accessible UI components with React and Tailwind CSS.",
      "Turned Figma designs into working interfaces and integrated REST APIs.",
      "Added GSAP animations and worked with the team through GitHub and weekly calls.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Automation",
    items: ["Playwright", "TypeScript", "JavaScript", "Page Object Model", "GitHub Actions CI"],
    text: "End-to-end UI and API suites with typed clients, fixtures and a CI run on every push.",
  },
  {
    title: "Manual & API",
    items: ["Test cases", "Bug reports", "Jira", "API testing", "GraphQL testing", "Mobile QA"],
    text: "Test cases that start with \"Verify\", bug reports a developer can reproduce in one pass.",
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "React Native", "Tailwind CSS", "GSAP", "Git"],
    text: "I build interfaces too, so I know where they usually break.",
  },
];

export const profile = {
  name: "Karim Selim",
  title: "QA Engineer",
  location: "Cairo, Egypt",
  summary:
    "QA engineer who tests manually and automates with Playwright and TypeScript. I write test cases, report bugs a developer can reproduce in one pass, and build UI and API suites that run in CI. I also build frontends, so I know where interfaces usually break.",
  facts: [
    { value: "300+", label: "bugs reported" },
    { value: "393", label: "test cases" },
    { value: "68", label: "tests in CI" },
  ],
  links: {
    github: "https://github.com/karimselim",
    linkedin: "https://linkedin.com/in/karim-selim-qa",
    email: "mailto:kareemsleem7@gmail.com",
    emailText: "kareemsleem7@gmail.com",
  },
};
