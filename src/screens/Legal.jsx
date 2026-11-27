import { SITE } from "../config";

// Starter legal copy. Have it reviewed by counsel and adapt it to how the
// business actually collects and uses data before relying on it.
const PAGES = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      ["Information we collect", "We collect the details you submit through our contact, newsletter and career forms (such as name, email, phone number, company and resume files), along with basic technical data such as browser type and pages visited."],
      ["How we use it", "We use this information to respond to enquiries, process job applications, improve our website and services, and send updates you have asked for. We do not sell your personal information."],
      ["Sharing", "We share data only with service providers who help us operate the website and our business, or where required by law."],
      ["Retention & your rights", "We keep information only as long as needed for the purposes above. You may request access, correction or deletion of your personal data at any time."],
      ["Contact", `Questions about this policy? Email ${SITE.email}.`],
    ],
  },
  terms: {
    title: "Terms of Service",
    sections: [
      ["Use of this website", "By using this website you agree to use it lawfully and not to interfere with its operation or attempt to access areas you are not authorised to use."],
      ["Intellectual property", `All content, logos and designs on this website belong to ${SITE.name} or its licensors and may not be reproduced without permission.`],
      ["No warranty", "The website and its content are provided “as is”. We make reasonable efforts to keep information accurate but do not guarantee it is complete or current."],
      ["Limitation of liability", `To the extent permitted by law, ${SITE.name} is not liable for losses arising from use of this website.`],
      ["Contact", `Questions about these terms? Email ${SITE.email}.`],
    ],
  },
  cookies: {
    title: "Cookie Policy",
    sections: [
      ["What are cookies", "Cookies and similar technologies are small files stored on your device that help a website remember your preferences and understand how it is used."],
      ["How we use them", "This website uses only essential storage (for example to remember an admin session) and does not use advertising cookies. If analytics are added in future, this policy will be updated."],
      ["Managing cookies", "You can clear or block cookies at any time through your browser settings."],
      ["Contact", `Questions? Email ${SITE.email}.`],
    ],
  },
};

export default function Legal({ kind = "privacy" }) {
  const page = PAGES[kind] || PAGES.privacy;
  return (
    <main className="am-frame min-h-screen pt-16 sm:pt-20 pb-24 bg-surface text-ink-muted">
      <article className="w-full">
        <header className="mb-10 border-b border-surface-line pb-8" data-rise>
          <p className="eyebrow mb-5">Legal</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-3">{page.title}</h1>
          <p className="text-sm text-ink-subtle">Last updated: {new Date().getFullYear()}</p>
        </header>
        <div className="card p-6 sm:p-10 space-y-8">
          {page.sections.map(([heading, body], index) => (
            <section key={heading} data-rise data-rise-delay={String((index % 4) + 1)}>
              <h2 className="text-xl font-semibold text-ink mb-2">{heading}</h2>
              <p className="text-[17px] leading-relaxed">{body}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
