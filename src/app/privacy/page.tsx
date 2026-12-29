import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { siteConfig } from "@/lib/seo";

const url = `${siteConfig.url}/privacy`;
const title = "Privacy Policy";
const description = `What data ${siteConfig.url.replace("https://", "")} collects, why, and which services process it.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url,
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.shortTitle}`,
    description,
    images: "/opengraph-image",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.shortTitle}`,
    description,
    images: "/opengraph-image",
  },
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="space-y-3">
    <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
    {children}
  </section>
);

const ExternalLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="font-medium text-brand-600 underline underline-offset-2 hover:text-brand-700"
  >
    {children}
  </a>
);

export default function PrivacyPage() {
  const email = (
    <a
      href={`mailto:${siteConfig.email}`}
      className="font-medium break-words text-brand-600 underline underline-offset-2 hover:text-brand-700"
    >
      {siteConfig.email}
    </a>
  );

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200/70 bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-display text-lg font-semibold text-ink"
          >
            Bariq<span className="text-brand-600">.</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition hover:text-brand-700"
          >
            <FiArrowLeft size={14} />
            Back to portfolio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
        <h1 className="font-display text-3xl leading-tight font-semibold text-ink md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-muted">
          Last updated: <time dateTime="2026-12-29">December 29, 2026</time>
        </p>

        <div className="mt-10 space-y-10 leading-relaxed text-ink-muted">
          <p>
            This is the personal portfolio of {siteConfig.name}, a web developer
            in {siteConfig.location.city}, {siteConfig.location.country}. This
            page explains what data is collected when you visit{" "}
            {siteConfig.url.replace("https://", "")}, and why. It does not cover
            other sites or apps, including those on its subdomains.
          </p>

          <Section title="Contact form">
            <p>
              When you send a message, the form collects your name, email
              address, and message. I use them only to read and answer your
              message. The form is delivered to my email inbox by{" "}
              <ExternalLink href="https://formsubmit.co">
                FormSubmit
              </ExternalLink>
              . This site has no database and keeps no copy of its own.
            </p>
          </Section>

          <Section title="Analytics and cookies">
            <p>
              This site uses Google Analytics to understand how many people
              visit and which content they view. It sets cookies whose names
              start with <code className="text-ink">_ga</code> and collects
              information such as pages viewed, approximate location, browser,
              device type, and the site that referred you. Google processes this
              data under its{" "}
              <ExternalLink href="https://policies.google.com/privacy">
                Privacy Policy
              </ExternalLink>
              .
            </p>
            <p>
              You can opt out by blocking or deleting cookies in your browser,
              or by installing the{" "}
              <ExternalLink href="https://tools.google.com/dlpage/gaoptout">
                Google Analytics opt-out add-on
              </ExternalLink>
              . The site works the same without them.
            </p>
          </Section>

          <Section title="Hosting">
            <p>
              The site is hosted on Cloudflare, which processes technical data
              such as your IP address and browser details to deliver pages and
              protect against abuse. See the{" "}
              <ExternalLink href="https://www.cloudflare.com/privacypolicy/">
                Cloudflare Privacy Policy
              </ExternalLink>
              .
            </p>
          </Section>

          <Section title="External links">
            <p>
              Links to LinkedIn, GitHub, my CV on Google Drive, and project
              sites take you to services with their own privacy policies.
            </p>
          </Section>

          <Section title="Sharing and retention">
            <p>
              I do not sell your data or use it for advertising. It is shared
              only with the services named above, for the purposes described. I
              keep messages for as long as needed to handle the conversation,
              and you can ask me to delete them earlier.
            </p>
          </Section>

          <Section title="Your choices">
            <p>
              To ask what data I hold about you, or to have it corrected or
              deleted, email me at {email}.
            </p>
          </Section>

          <Section title="Changes">
            <p>
              If this policy changes, the new version will be posted here with
              an updated date.
            </p>
          </Section>
        </div>
      </main>
    </div>
  );
}
