/**
 * Shared "rustic paper" texture — the same background the page-transition
 * curtain (components/site/page-transition.tsx) shows behind its title
 * while navigating. Also reused as the Products dropdown's panel
 * background (components/site/product-nav-dropdown.tsx), per the request
 * to reuse that exact asset rather than approximate it with a new one.
 *
 * Served as a real static file (public/images/rustic-paper.webp) rather
 * than inlined as a base64 data URI — the curtain overlay renders on every
 * single page (it's always in the DOM, just hidden outside a transition),
 * so a data URI here means every page's initial HTML repeats this image's
 * full ~180KB on every load with zero caching benefit; once per
 * static-prerendered page, that also means the exact same ~180KB bytes get
 * written to disk again and again across the thousands of
 * product/material/location pages. A real file is fetched and cached by
 * the browser once, then reused free on every later page.
 */
export const RUSTIC_PAPER_COLOR = "#eeece6";
export const RUSTIC_PAPER = "/images/rustic-paper.webp";
