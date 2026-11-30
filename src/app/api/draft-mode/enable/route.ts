import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client } from "@/sanity/posts";

/**
 * Opened by the Studio's Presentation tab. It carries a one-off secret that is checked against Sanity,
 * so visitors cannot switch the preview on.
 */
export async function GET(request: Request) {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) {
    return new Response("Preview is not set up: add SANITY_API_READ_TOKEN to the environment and restart.", { status: 503 });
  }
  return defineEnableDraftMode({ client: client.withConfig({ token }) }).GET(request);
}
