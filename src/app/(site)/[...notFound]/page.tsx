import { notFound } from "next/navigation";

/**
 * Sends unknown addresses to not-found.tsx. Needed because the site and the Studio have separate root
 * layouts, so without this the 404 page would lose the header, footer and styles.
 */
export default function CatchAll() {
  notFound();
}
