import { WhatsappIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";

/** Floating WhatsApp shortcut, on every page and screen size. Sits below the header's z-index. */
export function WhatsappButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp (opens in a new tab)"
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-[#06301a] shadow-[0_12px_28px_-10px_rgba(6,48,26,0.6)] transition-transform duration-200 ease-out active:scale-95 sm:right-6 [@media(hover:hover)]:hover:-translate-y-0.5"
    >
      <WhatsappIcon className="size-7" />
    </a>
  );
}
