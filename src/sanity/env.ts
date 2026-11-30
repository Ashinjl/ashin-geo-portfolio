/** Public values: they appear in every request to Sanity, so they are safe to commit. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "6biq5ers";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2025-02-19";
