import type { ReactNode } from "react";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"] });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] });

export const metadata = {
  title: "Satyam Kumar Tiwari | Full Stack Web Developer",
  description:
    "Full Stack Web Developer building fast Next.js, Node.js and Shopify products, with AI integration and production deployment.",
};

/* ------------------------- EDIT YOUR DETAILS HERE ------------------------- */
const PROFILE = {
  name: "Satyam Kumar Tiwari",
  role: "Full Stack Web Developer",
  location: "Rewa, Madhya Pradesh, India",
  year: 2026, // footer year, update it once a year
  email: "satyamkumart111@gmail.com",
  phones: ["+91 9584858545", "+91 8319445102"],
  resume: "/Satyam_Kumar_Tiwari_Resume.pdf", // put the PDF inside the /public folder
  github: "https://github.com/satyam-hi", // e.g. "https://github.com/yourname"  (leave empty to hide)
  linkedin: "https://www.linkedin.com/in/satyam-kumar-tiwari-a15512253/", // e.g. "https://linkedin.com/in/yourname" (leave empty to hide)
};

const STATS = [
  { value: "3+", label: "Years of experience" },
  { value: "3", label: "Companies" },
  { value: "10", label: "Live sites and apps" },
  { value: "AI", label: "Integration and coding tools" },
];

const SKILLS = [
  { group: "Frontend", items: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "jQuery"] },
  { group: "Backend", items: ["Node.js", "Express.js", "Laravel", "PHP", "CodeIgniter", "REST APIs"] },
  { group: "Databases", items: ["MySQL", "MongoDB"] },
  { group: "AI integration", items: ["LLM and AI APIs", "Chatbots", "Content generation", "Automation", "Prompt engineering", "AI coding tools"] },
  { group: "Shopify", items: ["Custom apps", "Liquid themes", "Shopify APIs", "D2C stores", "Payment gateways", "Shipping integrations"] },
  { group: "Deployment", items: ["Production deployment", "Hosting and servers", "CI/CD", "Git", "GitHub"] },
];

const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "Parkhya Solutions Pvt. Ltd.",
    period: "July 2025 to present",
    points: [
      "Build Next.js applications with SSR and SSG for better SEO and page speed.",
      "Develop Shopify apps and themes, plus Node.js services and REST APIs backed by MySQL and MongoDB.",
      "Integrate payment gateways, shipping providers, marketing tools and AI/LLM APIs.",
      "Deploy to production and handle releases and post-deployment fixes.",
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "Techinfini Solutions Pvt. Ltd.",
    period: "April 2023 to July 2025",
    points: [
      "Built Next.js and React.js interfaces with server-side rendering and static generation.",
      "Engineered backend systems and RESTful APIs with Laravel.",
      "Delivered Shopify apps, custom Liquid themes and D2C stores focused on speed and conversion.",
    ],
  },
  {
    role: "PHP Developer",
    company: "Alphawizz Technologies Pvt. Ltd., Indore",
    period: "January to March 2023",
    points: ["Wrote server-side PHP logic and built full e-commerce websites."],
  },
];

const PROJECTS = [
  {
    name: "Easy Announcement Bar",
    kind: "Shopify app",
    text: "Customizable announcement bars, banners and popups with custom CSS and JavaScript, targeted by geo, device and page.",
    tags: ["Shopify app", "JavaScript", "Audience targeting"],
    url: "https://apps.shopify.com/easy-announce",
    featured: true,
  },
  {
    name: "Pack to the Future",
    kind: "Shopify store and app",
    text: "Packing-bag store with a custom app that gives bonus credit on purchases, plus a multi-courier shipping API.",
    tags: ["Shopify", "Custom app", "Shipping APIs"],
    url: "https://packtothefuture.co",
  },
  {
    name: "TileJob",
    kind: "Shopify theme",
    text: "Dynamic variants by size and price, automatic price per square meter and category-based related products.",
    tags: ["Shopify", "Liquid", "JavaScript"],
    url: "https://tilejob.co.uk",
  },
  {
    name: "Mortonstones",
    kind: "E-commerce front end",
    text: "Store for fire bricks, wall bricks and construction stones, with a clean UI and custom JavaScript.",
    tags: ["JavaScript", "Front-end UI"],
    url: "https://shop.mortonstones.com",
  },
  {
    name: "Techinfini Solutions",
    kind: "Company website",
    text: "Company site with polished UI effects built from NPM packages.",
    tags: ["JavaScript", "NPM packages"],
    url: "https://techinfini.in",
  },
];

const MORE_WORK = [
  "https://www.aarplumbing.ca",
  "https://lunallena.es",
  "https://merrington.com",
  "https://www.heybee.com",
  "https://festapizzaco.com",
];

const NAV = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];
/* -------------------------------------------------------------------------- */

/* Light and dark colors; the page follows the visitor's device setting. */
const THEME = `
:root{--bg:#f4f6fb;--panel:#ffffff;--ink:#101a33;--muted:#4a5573;--line:#d8def0;--accent:#2b4acb;--accent-ink:#ffffff;--gold:#f2b134;--soft:#e7ecfb}
@media (prefers-color-scheme:dark){:root{--bg:#0d1426;--panel:#152041;--ink:#e8ecfa;--muted:#a3aed0;--line:#263461;--accent:#8ea4ff;--accent-ink:#0d1426;--soft:#1b2850}}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
.bg-page{background:var(--bg)}.bg-panel{background:var(--panel)}.bg-soft{background:var(--soft)}
.bg-accent{background:var(--accent);color:var(--accent-ink)}
.text-ink{color:var(--ink)}.text-muted{color:var(--muted)}.text-accent{color:var(--accent)}
.border-line{border-color:var(--line)}
.nav-scroll{scrollbar-width:none}.nav-scroll::-webkit-scrollbar{display:none}
`;

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

function SectionTitle({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className={`${display.className} scroll-mt-28 text-[clamp(1.75rem,4.5vw,2.5rem)] font-bold leading-tight`}
      >
        {title}
      </h2>
      {intro && <p className="text-muted mt-3 text-base leading-relaxed sm:text-lg">{intro}</p>}
    </div>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="bg-soft text-ink rounded-md px-2.5 py-1 text-sm font-medium">{children}</li>
  );
}

export default function Home() {
  return (
    <div className={`${body.className} bg-page text-ink min-h-screen antialiased`}>
      <style>{THEME}</style>

      {/* Header */}
      <header className="border-line sticky top-0 z-20 border-b bg-[color-mix(in_srgb,var(--bg)_90%,transparent)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className={`flex items-center gap-2.5 ${focus}`} aria-label="Satyam Tiwari, back to top">
            <span
              className={`${display.className} bg-accent flex h-9 w-9 items-center justify-center rounded-lg text-sm font-extrabold`}
              aria-hidden="true"
            >
              ST
            </span>
            <span className={`${display.className} hidden text-lg font-bold sm:inline`}>Satyam Tiwari</span>
          </a>

          <nav aria-label="Main" className="nav-scroll -mx-1 min-w-0 flex-1 overflow-x-auto sm:flex-none">
            <ul className="flex items-center justify-end gap-1 whitespace-nowrap text-sm font-medium">
              {NAV.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className={`text-muted rounded-md px-2.5 py-2 hover:text-[var(--accent)] sm:px-3 ${focus}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={PROFILE.resume}
            download
            className={`bg-accent hidden rounded-lg px-4 py-2 text-sm font-bold transition hover:opacity-90 md:inline-block ${focus}`}
          >
            Resume
          </a>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-24">
          <div>
            <p className="bg-panel border-line text-muted inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Open to new roles
            </p>
            <h1
              className={`${display.className} mt-5 text-[clamp(2.6rem,9vw,5.25rem)] font-extrabold leading-[1.02]`}
            >
              Satyam
              <br />
              Kumar Tiwari
            </h1>
            <p className={`${display.className} text-accent mt-4 text-xl font-bold sm:text-2xl`}>{PROFILE.role}</p>
            <p className="text-muted mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
              I build fast web apps and Shopify products with Next.js, Node.js and Laravel, add AI features to them,
              and ship them to production.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className={`bg-accent rounded-lg px-6 py-3 text-center text-sm font-bold transition hover:opacity-90 ${focus}`}
              >
                Contact me
              </a>
              <a
                href="#projects"
                className={`border-line text-ink rounded-lg border-2 px-6 py-3 text-center text-sm font-bold transition hover:border-[var(--accent)] ${focus}`}
              >
                View projects
              </a>
            </div>
          </div>

          {/* The memorable element: the profile written as code */}
          <div
            className="min-w-0 overflow-hidden rounded-2xl bg-[#0b1226] text-[#dfe6f5] shadow-[10px_10px_0_var(--gold)] sm:shadow-[14px_14px_0_var(--gold)]"
            role="img"
            aria-label="Profile summary written as a JavaScript object"
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#f2b134]" />
              <span className="h-3 w-3 rounded-full bg-[#7f93d9]" />
              <span className="h-3 w-3 rounded-full bg-white/30" />
              <span className="ml-2 font-mono text-xs text-white/50">satyam.js</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-7 sm:p-6 sm:text-sm" aria-hidden="true">
              <span className="text-[#7f93d9]">const</span> satyam = {"{"}
              {"\n  "}role: <span className="text-[#f2b134]">&quot;Full Stack Developer&quot;</span>,
              {"\n  "}stack: [
              {"\n    "}
              <span className="text-[#f2b134]">&quot;Next.js&quot;</span>,{" "}
              <span className="text-[#f2b134]">&quot;React&quot;</span>,{" "}
              <span className="text-[#f2b134]">&quot;Node.js&quot;</span>,
              {"\n    "}
              <span className="text-[#f2b134]">&quot;Laravel&quot;</span>,{" "}
              <span className="text-[#f2b134]">&quot;Shopify&quot;</span>
              {"\n  "}],
              {"\n  "}also: [<span className="text-[#f2b134]">&quot;AI integration&quot;</span>,{" "}
              <span className="text-[#f2b134]">&quot;Deployment&quot;</span>],
              {"\n  "}based: <span className="text-[#f2b134]">&quot;Rewa, India&quot;</span>,
              {"\n  "}status: <span className="text-[#f2b134]">&quot;Open to new roles&quot;</span>,
              {"\n"}
              {"}"};
            </pre>
          </div>
        </section>

        {/* Stats */}
        <section aria-label="Highlights" className="pb-4">
          <dl className="bg-panel border-line grid grid-cols-2 divide-x divide-y divide-[var(--line)] overflow-hidden rounded-2xl border lg:grid-cols-4 lg:divide-y-0">
            {STATS.map((s) => (
              <div key={s.label} className="px-5 py-6 sm:px-8">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className={`${display.className} text-accent block text-4xl font-extrabold sm:text-5xl`}>
                    {s.value}
                  </span>
                  <span className="text-muted mt-1 block text-sm">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* About */}
        <section className="py-16 sm:py-24">
          <SectionTitle id="about" title="About me" />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
            <div className="text-muted space-y-4 text-base leading-relaxed sm:text-lg">
              <p>
                I am a full stack developer with more than three years of experience building responsive web
                applications and e-commerce solutions. I like work that spans the whole product: the interface, the
                API, the database, the third-party integrations and the deployment.
              </p>
              <p>
                I also use AI APIs and AI coding tools to build smarter features and to move faster without lowering
                code quality.
              </p>
            </div>
            <div className="bg-panel border-line rounded-2xl border p-6">
              <h3 className={`${display.className} text-lg font-bold`}>Education</h3>
              <p className="mt-2 font-medium">Bachelor of Engineering</p>
              <p className="text-muted text-sm">Jawaharlal Nehru College of Technology, Rewa, 2017</p>
              <h3 className={`${display.className} mt-5 text-lg font-bold`}>Languages</h3>
              <p className="text-muted mt-1 text-sm">Hindi, English</p>
              <h3 className={`${display.className} mt-5 text-lg font-bold`}>Location</h3>
              <p className="text-muted mt-1 text-sm">{PROFILE.location}</p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="border-line border-t py-16 sm:py-24">
          <SectionTitle id="skills" title="Skills" intro="The tools I use to design, build, connect and ship web products." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s) => (
              <div key={s.group} className="bg-panel border-line rounded-2xl border p-6">
                <h3 className={`${display.className} text-lg font-bold`}>{s.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <Chip key={i}>{i}</Chip>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="border-line border-t py-16 sm:py-24">
          <SectionTitle id="experience" title="Experience" intro="Where I have worked, newest first." />
          <ol className="mt-10 space-y-8 border-l-2 border-[var(--line)] pl-6 sm:pl-10">
            {EXPERIENCE.map((job) => (
              <li key={job.company} className="relative">
                <span
                  className="bg-accent absolute -left-[33px] top-6 h-4 w-4 rounded-full ring-4 ring-[var(--bg)] sm:-left-[49px]"
                  aria-hidden="true"
                />
                <div className="bg-panel border-line rounded-2xl border p-5 sm:p-7">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className={`${display.className} text-xl font-bold`}>{job.role}</h3>
                      <p className="text-accent font-medium">{job.company}</p>
                    </div>
                    <p className="bg-soft text-ink w-fit shrink-0 rounded-full px-3 py-1 text-sm font-medium">
                      {job.period}
                    </p>
                  </div>
                  <ul className="text-muted mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-[var(--accent)]">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Projects */}
        <section className="border-line border-t py-16 sm:py-24">
          <SectionTitle id="projects" title="Projects" intro="Live products I built or worked on. Each one opens in a new tab." />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <li key={p.name} className={p.featured ? "lg:col-span-2" : ""}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-panel border-line group flex h-full flex-col rounded-2xl border p-6 transition hover:-translate-y-1 hover:border-[var(--accent)] sm:p-7 ${focus}`}
                >
                  <p className="text-accent text-sm font-medium">{p.kind}</p>
                  <h3 className={`${display.className} mt-1 text-xl font-bold sm:text-2xl`}>{p.name}</h3>
                  <p className="text-muted mt-3 flex-1 leading-relaxed">{p.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </ul>
                  <span className="text-accent mt-5 text-sm font-bold group-hover:underline">
                    Visit site<span className="sr-only"> for {p.name}, opens in a new tab</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="bg-soft rounded-2xl p-6 sm:p-7">
              <h3 className={`${display.className} text-xl font-bold`}>More work</h3>
              <p className="text-muted mt-2 text-sm">Other Shopify and web projects I contributed to.</p>
              <ul className="mt-4 space-y-2 text-sm">
                {MORE_WORK.map((u) => (
                  <li key={u}>
                    <a
                      href={u}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-ink break-all underline underline-offset-4 hover:text-[var(--accent)] ${focus}`}
                    >
                      {u.replace(/^https?:\/\/(www\.)?/, "")}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </section>

        {/* Contact */}
        <section className="pb-16 sm:pb-24">
          <div className="bg-accent rounded-3xl px-6 py-12 sm:px-12 sm:py-16">
            <h2
              id="contact"
              className={`${display.className} scroll-mt-28 max-w-2xl text-[clamp(1.9rem,5vw,3rem)] font-extrabold leading-tight`}
            >
              Have a project or a role in mind?
            </h2>
            <p className="mt-4 max-w-xl text-base opacity-90 sm:text-lg">
              I can help with a Next.js web app, a Shopify build or an AI feature. Send me a message and I will reply
              soon.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`mailto:${PROFILE.email}`}
                className="rounded-lg bg-[#0d1426] px-6 py-3 text-center text-sm font-bold text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Email me
              </a>
              <a
                href={`tel:${PROFILE.phones[0].replace(/\s/g, "")}`}
                className="rounded-lg border-2 border-current px-6 py-3 text-center text-sm font-bold transition hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Call {PROFILE.phones[0]}
              </a>
              <a
                href={PROFILE.resume}
                download
                className="rounded-lg border-2 border-current px-6 py-3 text-center text-sm font-bold transition hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Download resume
              </a>
            </div>
            <p className="mt-6 break-all text-sm opacity-90">{PROFILE.email}</p>
            <p className="mt-1 text-sm opacity-90">
              Second number:{" "}
              <a href={`tel:${PROFILE.phones[1].replace(/\s/g, "")}`} className="underline underline-offset-4">
                {PROFILE.phones[1]}
              </a>
            </p>
            {(PROFILE.github || PROFILE.linkedin) && (
              <p className="mt-4 flex gap-5 text-sm font-bold">
                {PROFILE.github && (
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    GitHub
                  </a>
                )}
                {PROFILE.linkedin && (
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    LinkedIn
                  </a>
                )}
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="border-line text-muted border-t py-8 text-center text-sm">
        &copy; {PROFILE.year} {PROFILE.name}. Built with Next.js and Tailwind CSS.
      </footer>
    </div>
  );
}