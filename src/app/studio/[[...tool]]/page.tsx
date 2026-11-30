import type { Metadata } from "next";
import { NextStudio, metadata as studioMetadata } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const dynamic = "force-static";
export { viewport } from "next-sanity/studio";
/** Includes noindex, so the editor stays out of search results. */
export const metadata: Metadata = { ...studioMetadata, title: "Studio" };

export default function StudioPage() {
  return <NextStudio config={config} />;
}
