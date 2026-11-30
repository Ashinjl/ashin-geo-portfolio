import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${site.name} collects, uses and protects personal information on this website.`,
  alternates: { canonical: "/privacy" },
};

/** Change this whenever the wording below changes. */
const lastUpdated = "29 November 2026";

const link = "font-medium text-foreground underline underline-offset-4 break-words";

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const email = (
  <a href={`mailto:${site.email}`} className={link}>
    {site.email}
  </a>
);

/** Keep this in step with what the site really does (analytics, forms, hosting, storage). */
const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "who",
    title: "Who I am",
    body: (
      <>
        <p>
          This website is run by {site.name}, a freelance web developer based in India (&quot;I&quot;,
          &quot;me&quot;). I decide how and why personal information from this website is used. Under India&apos;s
          Digital Personal Data Protection Act, 2023 that makes me the Data Fiduciary, and under the EU and UK data
          protection laws, the controller.
        </p>
        <p>For any privacy question, request or complaint, email {email}.</p>
      </>
    ),
  },
  {
    id: "collect",
    title: "What I collect",
    body: (
      <>
        <h3>When you contact me</h3>
        <p>
          If you email me, message me on WhatsApp or LinkedIn, or use the contact form, I receive your name, your
          contact details and whatever you write. The contact form does not send or save anything on this website. It
          opens your own email app with your message filled in, and I receive it only if you send it.
        </p>
        <h3>Analytics, only if you accept</h3>
        <p>
          If you choose Accept on the cookie banner, Google Analytics 4 records the pages you view, how you reached the
          site, your approximate location, your device, browser and language, and actions such as scrolling and
          clicking contact or project links. It also notes that the contact form was submitted, without your name,
          email address or message. If you choose Decline, or make no choice, Google Analytics is not loaded.
        </p>
        <h3>Technical logs</h3>
        <p>
          The company that hosts this website processes technical information such as your IP address, browser type, the
          page requested and the time. This is needed to deliver the website and keep it secure.
        </p>
        <p>Please do not send me sensitive information, such as passwords, payment card details or identity numbers.</p>
      </>
    ),
  },
  {
    id: "use",
    title: "Why I use it",
    body: (
      <>
        <ul>
          <li>
            <strong>To reply to you and discuss your project.</strong> Based on your consent, or on taking steps you ask
            for before we agree a contract.
          </li>
          <li>
            <strong>To do and record paid work.</strong> Based on our contract and on legal duties such as tax and
            accounting.
          </li>
          <li>
            <strong>To understand and improve the website.</strong> Based only on your consent to analytics.
          </li>
          <li>
            <strong>To keep the website working and secure.</strong> Based on my legitimate interest in protecting it,
            or another use the law permits.
          </li>
        </ul>
        <p>
          I do not sell your personal information, use it for advertising, or make automated decisions about you. You do
          not have to give me any information to read this website.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and storage",
    body: (
      <>
        <p>This website stores the following in your browser:</p>
        <ul>
          <li>
            <strong>theme</strong> (local storage): remembers light or dark mode if you switch it. It stays until you
            clear your browser data.
          </li>
          <li>
            <strong>analytics-consent</strong> (local storage): remembers whether you chose Accept or Decline. It stays
            until you change it or clear your browser data.
          </li>
          <li>
            <strong>_ga and _ga_*</strong> (Google Analytics cookies, only after Accept): tell visits and sessions
            apart. They last up to 2 years, and your browser may remove them sooner.
          </li>
        </ul>
        <p>
          You can change or withdraw your choice at any time with <strong>Cookie settings</strong> at the bottom of any
          page. Withdrawing removes the Google Analytics cookies and does not affect what happened before. You can also
          delete cookies in your browser, or install Google&apos;s{" "}
          <External href="https://tools.google.com/dlpage/gaoptout">Analytics opt-out add-on</External>.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who else handles it",
    body: (
      <>
        <p>I share information only with services needed to run this website and talk to you:</p>
        <ul>
          <li>
            <strong>Vercel</strong>, which hosts the website (
            <External href="https://vercel.com/legal/privacy-policy">privacy policy</External>).
          </li>
          <li>
            <strong>Sanity</strong>, which stores the articles I write. This website collects them for you, so reading an
            article does not send your information to Sanity (
            <External href="https://www.sanity.io/legal/privacy">privacy policy</External>).
          </li>
          <li>
            <strong>Google</strong>, for Gmail and, if you accept, Google Analytics (
            <External href="https://policies.google.com/privacy">privacy policy</External> and{" "}
            <External href="https://policies.google.com/technologies/partner-sites">
              how Google uses information from sites that use its services
            </External>
            ).
          </li>
          <li>
            <strong>WhatsApp</strong>, if you choose to message me there (
            <External href="https://www.whatsapp.com/legal/privacy-policy">privacy policy</External>).
          </li>
          <li>
            <strong>LinkedIn</strong>, if you choose to message me there (
            <External href="https://www.linkedin.com/legal/privacy-policy">privacy policy</External>).
          </li>
        </ul>
        <p>I may also disclose information if a law, court or government authority requires it.</p>
        <p>
          These companies may process information outside your country, including in the United States. Where the law
          requires safeguards for such transfers, the providers describe theirs in the policies above.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long I keep it",
    body: (
      <ul>
        <li>
          <strong>Enquiries:</strong> up to 24 months after our last contact, unless we start working together.
        </li>
        <li>
          <strong>Client project records:</strong> for the project and afterwards for as long as tax, accounting or
          other laws require.
        </li>
        <li>
          <strong>Analytics:</strong> visitor-level data for no longer than 14 months. Summary reports that do not
          identify you may be kept longer.
        </li>
        <li>
          <strong>Hosting logs:</strong> for the period set by the hosting provider.
        </li>
      </ul>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Depending on where you live, you can ask me to show you the information I hold about you, correct or complete
          it, delete it, or stop using it. You can withdraw consent at any time.
        </p>
        <ul>
          <li>
            <strong>In India:</strong> you may also nominate someone to exercise your rights if you die or cannot act,
            and use my grievance process by emailing me. If you are not satisfied, you may complain to the Data
            Protection Board of India, as the law provides.
          </li>
          <li>
            <strong>In the EU, EEA or UK:</strong> you may also object to or restrict processing, ask for a copy you can
            move elsewhere, and complain to your local data protection authority.
          </li>
        </ul>
        <p>
          To use any right, email {email}. I may ask you to confirm who you are. I will reply within 30 days, or tell
          you if the law allows and I need longer. There is normally no charge.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        The website is served over an encrypted connection and I limit who can access your information. No method of
        sending or storing information is completely secure. If a breach affects your information, I will notify you and
        the authorities as the law requires.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This website offers services to businesses and adults. It is not aimed at anyone under 18, and I do not knowingly
        collect their information. If you believe a child has sent me information, email me and I will delete it.
      </p>
    ),
  },
  {
    id: "other",
    title: "Links and changes",
    body: (
      <>
        <p>
          This website links to other websites, including client and demo projects. Their own privacy policies apply
          there. If your name or work appears here and you want it changed or removed, email me.
        </p>
        <p>
          I may update this policy when the website or the law changes. The date at the top shows the latest version. If
          a change needs your consent, I will ask for it again.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <article className="wrap pb-24 pt-32">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden /> Back home
      </Link>
      <p className="font-script mt-8 text-3xl text-muted">The plain version.</p>
      <h1 className="mt-1 font-display text-4xl font-extrabold leading-[1.08] text-balance sm:text-5xl lg:text-6xl">
        Privacy policy
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
        What this website collects, why, and the choices you have.
      </p>
      <p className="mt-3 text-sm text-muted">Last updated: {lastUpdated}</p>

      <div className="mt-14">
        {sections.map((s) => (
          <section
            key={s.id}
            aria-labelledby={s.id}
            className="grid gap-4 border-t border-line py-10 lg:grid-cols-[14rem_1fr] lg:gap-12"
          >
            <h2 id={s.id} className="scroll-mt-28 font-display text-xl font-extrabold">
              {s.title}
            </h2>
            <div className="max-w-2xl space-y-4 leading-relaxed text-muted text-pretty [&_h3:not(:first-child)]:pt-2 [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
              {s.body}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
