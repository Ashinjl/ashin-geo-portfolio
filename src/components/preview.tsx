"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { VisualEditing, type VisualEditingProps } from "next-sanity/visual-editing";

const never = () => () => {};

/** Rendered only in draft mode: refreshes the page as you edit, and offers a way out of the preview. */
export function Preview() {
  const router = useRouter();
  // Inside the Studio the page is in a frame, where an exit button would only get in the way.
  const standalone = useSyncExternalStore(never, () => window.self === window.top, () => false);
  const refresh = useCallback<NonNullable<VisualEditingProps["refresh"]>>(() => {
    router.refresh();
    return new Promise<void>((resolve) => setTimeout(resolve, 1000));
  }, [router]);

  return (
    <>
      <VisualEditing refresh={refresh} />
      {standalone && (
        // A plain link on purpose: prefetching this address would end the preview by itself.
        // eslint-disable-next-line @next/next/no-html-link-for-pages
        <a
          href="/api/draft-mode/disable"
          className="fixed bottom-4 left-4 z-[75] rounded-full bg-ink px-4 py-2 text-sm font-semibold text-background"
        >
          Previewing drafts · Exit
        </a>
      )}
    </>
  );
}
