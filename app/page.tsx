import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Dumbbell,
  FileText,
  Music,
  NotebookPen,
  Sparkles,
  Terminal,
} from "lucide-react";

type ProjectStatus = "Live" | "Beta" | "Open Source";

interface Project {
  name: string;
  tagline: string;
  description: string;
  url: string;
  badge: ProjectStatus;
  accentColor: string;
  icon: React.ReactNode;
  tags: string[];
}

const SAAS_PROJECTS: Project[] = [
  {
    name: "Beat2Vid",
    tagline: "Cover + beat to 1080p YouTube MP4",
    description:
      "Runs 100% in your browser with zero upload wait, no watermarks, blurred 16:9 framing for square art, and 320kbps AAC audio.",
    url: "https://beat2vid.vercel.app/",
    badge: "Live",
    accentColor: "bg-violet-500/10 text-violet-600 border-violet-200",
    icon: <Music className="h-5 w-5 text-violet-600" />,
    tags: ["Browser FFmpeg", "Audio/Video", "Free Tool"],
  },
  {
    name: "WorkoutNinja",
    tagline: "Train smarter, track every rep",
    description:
      "A streamlined workout tracker and training companion built for consistency, progressive overload, and distraction-free gym sessions.",
    url: "https://workout-ninja.vercel.app/",
    badge: "Live",
    accentColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
    icon: <Dumbbell className="h-5 w-5 text-emerald-600" />,
    tags: ["Fitness", "Tracking", "Web App"],
  },
];

const HOBBY_PROJECTS: Project[] = [
  {
    name: "Next.js Notes",
    tagline: "Fast, authenticated cloud notes",
    description:
      "Full-stack note-taking app with user authentication, instant workspace organization, and clean keyboard-first writing.",
    url: "https://nextjs-notes-app-hazel.vercel.app/",
    badge: "Live",
    accentColor: "bg-sky-500/10 text-sky-600 border-sky-200",
    icon: <NotebookPen className="h-5 w-5 text-sky-600" />,
    tags: ["Next.js", "Auth", "CRUD"],
  },
  {
    name: "AlgoVision",
    tagline: "Interactive algorithm visualizer",
    description:
      "Step-by-step visual sandbox for understanding sorting, pathfinding, and classic computer science algorithms in real time.",
    url: "https://algo-vision-seven.vercel.app/",
    badge: "Open Source",
    accentColor: "bg-amber-500/10 text-amber-600 border-amber-200",
    icon: <Code2 className="h-5 w-5 text-amber-600" />,
    tags: ["Algorithms", "Visualization", "CS"],
  },
  {
    name: "MarkNotes",
    tagline: "Live Markdown editor & previewer",
    description:
      "Lightweight browser scratchpad featuring real-time Markdown rendering, syntax cheatsheets, and emoji shortcodes.",
    url: "https://marknotes-blue.vercel.app/",
    badge: "Live",
    accentColor: "bg-rose-500/10 text-rose-600 border-rose-200",
    icon: <FileText className="h-5 w-5 text-rose-600" />,
    tags: ["Markdown", "Productivity", "Minimal"],
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
    >
      <div>
        {/* Top Row: Icon + Name + Badge */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${project.accentColor}`}
            >
              {project.icon}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-semibold tracking-tight text-zinc-900 group-hover:text-black">
                  {project.name}
                </h3>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900" />
              </div>
              <p className="text-xs font-medium text-zinc-500">
                {project.tagline}
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {project.badge}
          </span>
        </div>

        {/* Description */}
        <p className="mt-3.5 text-sm leading-relaxed text-zinc-600">
          {project.description}
        </p>
      </div>

      {/* Bottom Tags */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default function HomePage() {
  const totalApps = SAAS_PROJECTS.length + HOBBY_PROJECTS.length;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Sticky Indie-Maker Profile (Marc Lou layout) */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-12">
              {/* Avatar / Portrait */}
              <div className="relative h-28 w-28 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-sm ring-4 ring-white">
                <Image
                  src="/me.jpg"
                  alt="apetranov portrait"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="112px"
                />
              </div>

              {/* Name & Bio */}
              <div className="mt-5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-600 shadow-2xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Shipping web apps
                </div>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950">
                  Alexander Petranov
                </h1>

                <p className="mt-3 text-[15px] leading-relaxed text-zinc-600">
                  Builder &amp; software developer turning ideas into fast,
                  useful web apps. Focused on clean UX, browser-native tools,
                  and shipping relentlessly.
                </p>
              </div>

              {/* Quick Stats Pill Bar */}
              <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-zinc-200/90 bg-white p-3 text-center shadow-2xs">
                <div>
                  <div className="text-lg font-bold tracking-tight text-zinc-900">
                    {totalApps}
                  </div>
                  <div className="text-[11px] font-medium text-zinc-500">
                    Apps Built
                  </div>
                </div>
                <div className="border-x border-zinc-100">
                  <div className="text-lg font-bold tracking-tight text-zinc-900">
                    {SAAS_PROJECTS.length}
                  </div>
                  <div className="text-[11px] font-medium text-zinc-500">
                    SaaS
                  </div>
                </div>
                <div>
                  <div className="text-lg font-bold tracking-tight text-zinc-900">
                    {HOBBY_PROJECTS.length}
                  </div>
                  <div className="text-[11px] font-medium text-zinc-500">
                    Hobby
                  </div>
                </div>
              </div>

              {/* Social / Contact Links */}
              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href="https://github.com/apetranov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href="https://x.com/Shasho685"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  X / Twitter
                </a>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Categorized App Showcase */}
          <div className="space-y-12 lg:col-span-8">
            {/* CATEGORY 1: SAAS */}
            <section aria-labelledby="saas-heading">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <h2
                    id="saas-heading"
                    className="text-lg font-bold tracking-tight text-zinc-950"
                  >
                    SaaS
                  </h2>
                  <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 text-xs font-semibold text-zinc-700">
                    {SAAS_PROJECTS.length}
                  </span>
                </div>
                <span className="text-xs text-zinc-500">
                  Products &amp; creator tools
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SAAS_PROJECTS.map((project) => (
                  <ProjectCard key={project.name} project={project} />
                ))}
              </div>
            </section>

            {/* CATEGORY 2: HOBBY */}
            <section aria-labelledby="hobby-heading">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <h2
                    id="hobby-heading"
                    className="text-lg font-bold tracking-tight text-zinc-950"
                  >
                    Hobby
                  </h2>
                  <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 text-xs font-semibold text-zinc-700">
                    {HOBBY_PROJECTS.length}
                  </span>
                </div>
                <span className="text-xs text-zinc-500">
                  Side projects &amp; experiments
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {HOBBY_PROJECTS.map((project) => (
                  <ProjectCard key={project.name} project={project} />
                ))}
              </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-zinc-200/80 pt-6 text-xs text-zinc-400">
              © {new Date().getFullYear()} apetranov · Built with Next.js &amp;
              Tailwind CSS
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
