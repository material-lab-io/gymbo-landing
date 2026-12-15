import { renderToString } from "react-dom/server";
import App from "./App";
import { CompareWellnessZ } from "./pages/CompareWellnessZ";
import { Privacy } from "./pages/Privacy";
import { Terms } from "./pages/Terms";
import { DeleteAccount } from "./pages/DeleteAccount";
import { FoundingPartnerTerms } from "./pages/FoundingPartnerTerms";
import { Blog } from "./pages/Blog";
import { GuideIndex } from "./pages/GuideIndex";
import { ArticlePage } from "./pages/ArticlePage";
import { POSTS } from "./content/blog/posts";
import { ALTERNATIVES, ALT_RELATED } from "./content/alternatives/pages";
import { BUYER_PAGES, BUYER_RELATED } from "./content/buyer/pages";
import { COMPARE_PAGES, COMPARE_RELATED } from "./content/compare/pages";
import { ALL_GUIDES, relatedFor, pillarLinks, RESEARCH_LINK } from "./content/guide/pillars";
import { REPORTS, reportRelated } from "./content/research/reports";
import { InvoiceTool } from "./pages/tools/InvoiceTool";
import { ReminderTool } from "./pages/tools/ReminderTool";
import { TrackerTool } from "./pages/tools/TrackerTool";
import { PunchCardTool } from "./pages/tools/PunchCardTool";
import { MeasureSheetTool } from "./pages/tools/MeasureSheetTool";
import { PriceTool } from "./pages/tools/PriceTool";
import { ROUTES } from "./routes";

// The live cornerstone blog post links out to the /guide/ pillar cluster.
const CORNERSTONE_SLUG = "how-india-independent-trainers-run-their-business";

// Map each route key to its page element. Adding a route = add it to ROUTES
// (src/routes.ts) and register its element here. Blog posts register
// generically from POSTS (key `blog-<slug>`).
const ELEMENTS: Record<string, React.ReactElement> = {
  main: <App />,
  compareWellnessz: <CompareWellnessZ />,
  privacy: <Privacy />,
  terms: <Terms />,
  deleteAccount: <DeleteAccount />,
  foundingPartnerTerms: <FoundingPartnerTerms />,
  blog: <Blog />,
  guide: <GuideIndex />,
  // gm-c9g.2 free tools
  "tool-invoice-generator": <InvoiceTool />,
  "tool-payment-reminder": <ReminderTool />,
  "tool-client-session-tracker": <TrackerTool />,
  "tool-session-punch-card": <PunchCardTool />,
  "tool-client-measurement-sheet": <MeasureSheetTool />,
  "tool-session-price-calculator": <PriceTool />,
};
for (const p of POSTS) {
  // gy-zms46 item 41: the cornerstone post cites the income-band figure (₹20,000–50,000/mo)
  // the report sources, via the same "related module, not inline" pattern the guide pillars
  // already use for this report — appended to its existing pillar-links set, not a new link kind.
  ELEMENTS[`blog-${p.slug}`] = <ArticlePage post={p} related={p.slug === CORNERSTONE_SLUG ? [...pillarLinks(), RESEARCH_LINK] : undefined} />;
}
for (const p of ALTERNATIVES) {
  ELEMENTS[`alt-${p.slug}`] = <ArticlePage post={p} back={{ href: "/", label: "← gymbo" }} showDate={false} related={ALT_RELATED[p.slug]} />;
}
for (const p of COMPARE_PAGES) {
  ELEMENTS[`compare-${p.slug}`] = <ArticlePage post={p} back={{ href: "/", label: "← gymbo" }} showDate={false} related={COMPARE_RELATED[p.slug]} ctaTop />;
}
for (const p of BUYER_PAGES) {
  ELEMENTS[`buyer-${p.slug}`] = <ArticlePage post={p} back={{ href: "/", label: "← gymbo" }} showDate={false} related={BUYER_RELATED[p.slug]} ctaTop />;
}
for (const p of ALL_GUIDES) {
  ELEMENTS[`guide-${p.slug}`] = <ArticlePage post={p} back={{ href: "/guide/", label: "← all guides" }} showDate={false} related={relatedFor(p.slug)} />;
}
for (const p of REPORTS) {
  ELEMENTS[`research-${p.slug}`] = <ArticlePage post={p} back={{ href: "/", label: "← gymbo" }} showDate={false} related={reportRelated(p.slug)} />;
}

export { ROUTES };

/** Prerender a route's body to a hydratable HTML string (scripts/prerender.mjs). */
export function render(key: string): string {
  const el = ELEMENTS[key];
  if (!el) throw new Error(`entry-server: no element registered for route "${key}"`);
  return renderToString(el);
}
