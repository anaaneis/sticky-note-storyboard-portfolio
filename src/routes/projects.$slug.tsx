import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, CalendarHeart, ClipboardCheck, Gamepad2,
  ImagePlus, Layers, Lightbulb, Map, MessageCircle, Palette, Search, ScanEye,
  Sparkles, Target, Trophy, Users, Workflow,
} from "lucide-react";
import type { ReactNode } from "react";
import { MultiCursor } from "@/components/canvas/MultiCursor";
import { DrawLayer } from "@/components/canvas/DrawLayer";
import { Section } from "@/components/canvas/Section";
import { Draggable } from "@/components/canvas/Draggable";
import { TopBar } from "@/components/canvas/TopBar";
import { VioletPathStudy } from "@/components/canvas/VioletPathStudy";
import { PROJECTS } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const i = PROJECTS.findIndex((p) => p.slug === params.slug);
    if (i < 0) throw notFound();
    return { index: i };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? PROJECTS[loaderData.index] : undefined;
    const title = p ? `${p.title} case study — Ana Luisa Silva` : "Case study — Ana Luisa Silva";
    const desc = p ? p.summary : "A case study by Ana Luisa Silva.";
    return { meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
      { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: CaseStudy,
  notFoundComponent: () => (
    <main className="grid min-h-screen place-items-center p-8 text-center">
      <div className="sticky-note bg-sticky-yellow p-8">
        <p className="font-hand text-3xl">This folder is empty</p>
        <Link to="/" className="mt-4 inline-block font-semibold underline">Back to the board</Link>
      </div>
    </main>
  ),
  errorComponent: () => <main className="p-8">Something went wrong. <Link to="/" className="underline">Back to the board</Link></main>,
});

/** Screenshot slot: shows the image when given, otherwise a dashed drop-in frame. */
function Shot({ label, img, ratio = "aspect-video" }: { label: string; img?: string | undefined; ratio?: string }) {
  return (
    <figure>
      <div className={`${ratio} grid place-items-center overflow-hidden rounded-lg border-2 border-dashed border-ink/25 bg-card`}>
        {img ? <img src={img} alt={label} loading="lazy" className="size-full object-cover" /> : (
          <span className="flex flex-col items-center gap-1 p-3 text-center text-muted-foreground"><ImagePlus className="h-6 w-6" aria-hidden="true" /><span className="font-hand text-xl">{label}</span><span className="text-xs">screenshot here</span></span>
        )}
      </div>
      <figcaption className="mt-2 text-sm font-medium text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

function Heading({ Icon, children }: { Icon: typeof Target; children: ReactNode }) {
  return <h3 className="mb-4 flex items-center gap-2 text-xl font-bold"><Icon className="h-5 w-5" aria-hidden="true" />{children}</h3>;
}

function DesktopShot({ label, img }: { label: string; img?: string | undefined }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-lg border-2 border-ink bg-ink p-2 shadow-sticky">
        <div aria-hidden="true" className="mb-2 flex items-center gap-1.5 px-1 py-1">
          <span className="size-2 rounded-full bg-sticky-pink" />
          <span className="size-2 rounded-full bg-sticky-yellow" />
          <span className="size-2 rounded-full bg-sticky-green" />
          <span className="mx-auto h-2 w-1/2 rounded-sm bg-card/20" />
        </div>
        <div className="grid aspect-video place-items-center overflow-hidden rounded-sm bg-card">
          {img ? <img src={img} alt={label} loading="lazy" className="size-full object-contain" /> : <span className="flex flex-col items-center gap-2 p-4 text-center text-muted-foreground"><ImagePlus className="size-6" aria-hidden="true" /><span className="font-hand text-xl">{label}</span><span className="text-xs">screenshot here</span></span>}
        </div>
      </div>
      <div aria-hidden="true" className="mx-auto h-5 w-1/6 bg-ink" />
      <div aria-hidden="true" className="mx-auto h-2 w-1/3 rounded-t-md bg-ink shadow-sticky" />
      <figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

function Chapter({ number, children }: { number: string; children: ReactNode }) {
  return <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground"><span className="rounded-full bg-ink px-3 py-1 text-card">{number}</span>{children}</p>;
}

const NOTE_COLORS = ["bg-sticky-pink", "bg-sticky-green", "bg-sticky-blue", "bg-sticky-violet"];
const RESEARCH_ICONS = [Search, ScanEye, ClipboardCheck];

function CaseStudy() {
  const { index } = Route.useLoaderData();
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  if (!p || !next) return null;

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <MultiCursor />
      <DrawLayer />
      <TopBar name="Ana Luisa Silva" base="/" />

      <main id="main" className="mx-auto flex max-w-7xl flex-col gap-20 px-4 pb-32 pt-10 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link to="/" hash="projects" className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold shadow-sticky hover:-translate-y-0.5"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to projects</Link>
          <span className="font-hand text-2xl text-cursor">case study {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
        </div>

        {p.storyLayout === "violetpath" ? <VioletPathStudy project={p} /> : <>
        {/* Cover: one clear project snapshot before the process begins. */}
        <Section id="overview" title={`📁 ${p.client}`} tab={p.color}>
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="font-hand text-2xl text-cursor">{p.year} · UX case study</p>
              <h1 className="mt-2 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">{p.title}</h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{p.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools and methods used">{p.stack.map((s) => <li key={s} className="rounded-full bg-card px-3 py-1 text-xs font-semibold shadow-sticky">{s}</li>)}</ul>
            </div>
            <div className="relative mx-auto w-full max-w-xl rounded-lg bg-card p-3 pb-10 shadow-float">
              {p.prototypeVideoUrl ? <iframe src={p.prototypeVideoUrl} title={`${p.title} — prototype video`} width={960} height={540} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="aspect-video h-auto w-full rounded-md border-0" /> : <img src={p.img} alt={`Cover of ${p.title}`} width={944} height={704} className="aspect-[4/3] w-full rounded-md object-cover" />}
              <p className="mt-3 text-center font-hand text-2xl">the final experience ✨</p>
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 bg-sticky-blue/70" />
            </div>
          </div>
          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {[["My role", p.role], ["Timeline", p.timeline], ["Team", p.team]].map(([k, v], i) => (
              <div key={k} className={`sticky-note p-4 ${NOTE_COLORS[i]} ${i % 2 ? "rotate-1" : "-rotate-1"}`}><dt className="text-xs font-bold uppercase">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>
            ))}
          </dl>
        </Section>

        {/* The story in Ana's voice. */}
        <Section id="story" title="👋 The story behind it" tab="bg-sticky-violet">
          <div className="grid items-start gap-8 md:grid-cols-[1fr_0.8fr]">
            <p className="max-w-3xl text-xl leading-relaxed sm:text-2xl">{p.intro}</p>
            <Draggable label="The question that started the project" rotate={2} className="bg-sticky-yellow p-6">
              <p className="font-hand text-2xl">our starting question</p>
              <p className="mt-2 text-lg font-semibold">{p.researchQuestion}</p>
            </Draggable>
          </div>
        </Section>

        {/* Discovery: methods first, then the visual evidence. */}
        <Section id="discover" title="🔎 01 · Discover" tab="bg-sticky-blue">
          <Chapter number="01">Get to know the brand, market and people</Chapter>
          <div className="grid gap-5 md:grid-cols-3">
            {p.researchMethods.map((method, i) => {
              const Icon = RESEARCH_ICONS[i % RESEARCH_ICONS.length] ?? Search;
              return <article key={method.title} className={`sticky-note p-5 ${NOTE_COLORS[(i + 2) % NOTE_COLORS.length]}`}><Icon className="h-6 w-6" aria-hidden="true" /><h3 className="mt-3 text-lg font-bold">{method.title}</h3><p className="mt-2 text-sm leading-relaxed">{method.description}</p></article>;
            })}
          </div>

          <div className="mt-12">
            <Heading Icon={ScanEye}>Competitive analysis board</Heading>
            <div className="grid gap-6 sm:grid-cols-3"><Shot label="Competitor 01" /><Shot label="Competitor 02" /><Shot label="Competitor 03" /></div>
            <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
              <Shot label="Feature comparison & key takeaways" />
              <div className="grid grid-cols-2 gap-3" aria-label="SWOT analysis screenshot placeholders">
                {["Strengths", "Weaknesses", "Opportunities", "Threats"].map((label, i) => <div key={label} className={`sticky-note grid min-h-32 place-items-center p-4 text-center ${NOTE_COLORS[i]}`}><span className="font-hand text-2xl">{label}</span><span className="text-xs">add notes or image</span></div>)}
              </div>
            </div>
          </div>

          <div className="mt-12">
            <Heading Icon={ClipboardCheck}>Heuristic evaluation</Heading>
            <div className="grid gap-6 md:grid-cols-2"><Shot label="Evaluation findings & severity" /><Shot label="Annotated screens & recommendations" /></div>
          </div>
        </Section>

        {/* Two different kinds of evidence, deliberately separated. */}
        <Section id="interviews" title="💬 02 · Listen" tab="bg-sticky-pink">
          <Chapter number="02">Hear the people behind the product</Chapter>
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <article className="rounded-xl bg-card p-6 shadow-sticky">
              <Heading Icon={MessageCircle}>Stakeholder interview</Heading>
              <p className="text-sm font-semibold text-muted-foreground">{p.stakeholder.name} · {p.stakeholder.role}</p>
              <p className="mt-4 font-hand text-3xl leading-tight">{p.stakeholder.quote}</p>
              <div className="mt-5 border-l-4 border-primary pl-4"><p className="text-xs font-bold uppercase">What this told us</p><p className="mt-1 text-sm leading-relaxed">{p.stakeholder.takeaway}</p></div>
            </article>
            <article className="rounded-xl bg-card p-6 shadow-sticky">
              <div className="flex flex-wrap items-center justify-between gap-3"><Heading Icon={Users}>{p.slug === "project-one" ? "Player interviews" : "User interviews"}</Heading><span className="rounded-full bg-sticky-pink px-3 py-1 text-sm font-bold text-ink">{p.interviews.count}</span></div>
              <p className="w-fit rounded-full bg-secondary px-3 py-1 text-sm font-semibold">{p.interviews.audience}</p>
              <p className="mt-4 leading-relaxed">{p.interviews.summary}</p>
            </article>
          </div>
          <div className="mt-12">
            <Heading Icon={Lightbulb}>What we learned from users</Heading>
            <p className="mb-5 max-w-xl text-sm text-muted-foreground">A flexible space for interview notes, quotes and observations. Drag the notes around, or focus one and use the arrow keys.</p>
            <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {Array.from({ length: 8 }, (_, i) => <li key={i}><Draggable label={`User insight ${i + 1}`} rotate={i % 2 ? 1.5 : -1.5} className={`${NOTE_COLORS[i % NOTE_COLORS.length]} min-h-40 p-5`}><span className="sr-only">User insight {i + 1}</span></Draggable></li>)}
            </ul>
          </div>
        </Section>

        {/* Definition: problem, person and journey read as one connected board. */}
        <Section id="define" title="🎯 03 · Define" tab="bg-sticky-orange">
          <Chapter number="03">Turn what we heard into a clear direction</Chapter>
          <div className="grid gap-6 md:grid-cols-2">
            <Draggable label="Problem statement" rotate={-1.5} className="bg-sticky-orange p-6"><p className="font-hand text-2xl">the problem taking shape</p><p className="mt-2 text-lg font-semibold">{p.problem}</p></Draggable>
            <Draggable label="How might we question" rotate={1.5} className="bg-sticky-yellow p-6"><p className="font-hand text-2xl">how might we…</p><p className="mt-2 text-lg font-semibold">{p.hmw}</p></Draggable>
          </div>

          <div className="mt-12">
            <Heading Icon={Users}>Put a face to the insights</Heading>
            <div className="grid gap-6 md:grid-cols-2">
              {p.personas.map((persona) => <article key={persona.name} className="rounded-xl bg-card p-5 shadow-sticky">
                <div className="flex items-center gap-4"><div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full bg-muted font-hand text-lg text-muted-foreground">{persona.img ? <img src={persona.img} alt={persona.name} className="size-full object-cover" /> : "photo"}</div><div><h4 className="text-lg font-bold">{persona.name}</h4><p className="text-sm text-muted-foreground">{persona.age} · {persona.job}</p></div></div>
                <p className="mt-4 font-hand text-2xl">“{persona.quote}”</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="sticky-note bg-sticky-green p-3"><p className="text-xs font-bold uppercase">Goals</p><ul className="mt-1 list-disc pl-4 text-sm">{persona.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul></div><div className="sticky-note bg-sticky-pink p-3"><p className="text-xs font-bold uppercase">Frustrations</p><ul className="mt-1 list-disc pl-4 text-sm">{persona.frustrations.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
              </article>)}
              <Shot label="Full user persona" ratio="aspect-[4/3]" />
            </div>
          </div>

          <div className="mt-12">
            <Heading Icon={Map}>{p.slug === "project-one" ? "A typical game hunt, step by step" : "The experience, step by step"}</Heading>
            <div className="overflow-x-auto" tabIndex={0} aria-label="User journey table, scroll sideways">
              <table className="w-full min-w-[720px] border-separate border-spacing-2 text-sm">
                <thead><tr><th className="w-28" />{p.journey.map((j) => <th key={j.stage} scope="col" className="rounded-md bg-ink p-2 text-card">{j.stage}</th>)}</tr></thead>
                <tbody>{([["Doing", "doing", "bg-sticky-yellow"], ["Thinking", "thinking", "bg-sticky-blue"], ["Feeling", "feeling", "bg-card"], ["Opportunity", "opportunity", "bg-sticky-green"]] as const).map(([label, key, color]) => <tr key={key}><th scope="row" className="text-left font-bold">{label}</th>{p.journey.map((j) => <td key={j.stage} className={`sticky-note p-3 align-top ${color} ${key === "feeling" ? "text-center text-3xl" : ""}`}>{j[key]}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* Ideation and structure stay together, including a real Crazy 8s space. */}
        <Section id="ideate" title="✏️ 04 · Ideate" tab="bg-sticky-yellow">
          <Chapter number="04">From wild ideas to a workable skeleton</Chapter>
          <p className="max-w-3xl text-lg leading-relaxed">{p.ideation}</p>
          <div className="mt-8">
            <Heading Icon={Lightbulb}>Crazy 8s</Heading>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">{Array.from({ length: 8 }, (_, i) => <div key={i} className="grid aspect-square place-items-center rounded-md border-2 border-dashed border-ink/25 bg-card text-center"><span className="font-hand text-2xl">idea {i + 1}</span><span className="text-xs text-muted-foreground">sketch here</span></div>)}</div>
          </div>
          <div className="mt-12 grid gap-10">
            <div><Heading Icon={Workflow}>The main user flow</Heading><ol className="flex flex-wrap items-center gap-3">{p.flow.map((step, i) => <li key={step} className="flex items-center gap-3"><span className={`px-4 py-3 font-semibold shadow-sticky ${i === 0 || i === p.flow.length - 1 ? "rounded-full bg-sticky-violet" : "rounded-md bg-card"}`}>{step}</span>{i < p.flow.length - 1 && <ArrowRight className="h-5 w-5 text-muted-foreground" aria-hidden="true" />}</li>)}</ol><div className="mt-6"><Shot label="Full user flow diagram" /></div></div>
            <div><Heading Icon={Layers}>Mid-fidelity wireframes</Heading><div className="grid gap-8 md:grid-cols-2">{p.midfi.map((shot) => <DesktopShot key={shot.label} label={shot.label} img={shot.img} />)}</div></div>
          </div>
        </Section>

        {/* The solution gets two equal hero-sized boards rather than a small footer. */}
        <Section id="solution" title="🎮 05 · The solution" tab="bg-sticky-green">
          <Chapter number="05">Turn insights into key design decisions</Chapter>
          <p className="max-w-3xl text-lg leading-relaxed">{p.solutionIntro}</p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            {p.solutions.map((solution, i) => {
              const Icon = i === 0 ? CalendarHeart : Trophy;
              return <article key={solution.title} className={`rounded-2xl border-2 border-ink/10 p-5 shadow-sticky sm:p-7 ${i === 0 ? "bg-sticky-violet/45" : "bg-sticky-green/45"}`}>
                <div className="flex items-start gap-4"><span className="grid h-12 w-12 shrink-0 -rotate-3 place-items-center rounded-xl bg-ink text-card"><Icon className="h-6 w-6" aria-hidden="true" /></span><div><p className="font-hand text-2xl text-cursor">key feature {String(i + 1).padStart(2, "0")}</p><h3 className="text-2xl font-extrabold">{solution.title}</h3></div></div>
                <p className="mt-4 leading-relaxed">{solution.description}</p>
                <ul className="mt-5 grid gap-3">{solution.features.map((feature, j) => <li key={feature} className={`sticky-note p-3 pl-9 text-sm font-semibold ${NOTE_COLORS[(i + j) % NOTE_COLORS.length]} relative before:absolute before:left-3 before:top-1/2 before:h-2 before:w-2 before:-translate-y-1/2 before:rounded-full before:bg-ink`}>{feature}</li>)}</ul>
                <div className="mt-6"><Shot label={`${solution.title} screens`} img={solution.img} /></div>
              </article>;
            })}
          </div>
        </Section>

        {/* Visual direction is a board of its own, with dedicated image spaces. */}
        <Section id="visual-design" title="🎨 06 · Visual direction" tab="bg-sticky-violet">
          <Chapter number="06">Build a visual language with personality</Chapter>
          <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div><Heading Icon={Palette}>Moodboard & visual direction</Heading><p className="leading-relaxed">{p.visualDirection}</p><div className="mt-6"><Shot label="Moodboard" /></div></div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl bg-card p-5 shadow-sticky"><p className="font-hand text-2xl">colour palette</p><div className="mt-4 grid grid-cols-2 gap-3">{[["Brand primary", "bg-sticky-yellow"], ["Secondary", "bg-sticky-pink"], ["Accent", "bg-sticky-blue"], ["Surface", "bg-secondary"]].map(([name, color]) => <div key={name} className={`grid aspect-square place-items-end rounded-lg p-3 text-ink shadow-sticky ${color}`}><span className="text-xs font-bold">{name}</span></div>)}</div><div className="mt-5"><Shot label="Final colour palette" /></div></div>
              <div className="rounded-xl bg-card p-5 shadow-sticky"><p className="font-hand text-2xl">typography</p><p className="mt-6 text-4xl font-extrabold tracking-tight">Bold. Energetic.</p><p className="mt-2 text-lg text-muted-foreground">Full of personality, still easy to read.</p><div className="mt-5"><Shot label="Typography system" /></div></div>
            </div>
          </div>
        </Section>

        <Section id="final-design" title="✨ 07 · Final design" tab="bg-sticky-pink">
          <Chapter number="07">The project in its full, polished glory</Chapter>
          <Heading Icon={Gamepad2}>High-fidelity prototype</Heading>
          <div className="grid gap-8 md:grid-cols-2">{p.hifi.map((shot) => <DesktopShot key={shot.label} label={shot.label} img={shot.img} />)}</div>
          {p.prototypeUrl ? <a href={p.prototypeUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground shadow-sticky">Open the final prototype <ArrowUpRight className="h-4 w-4" aria-hidden="true" /><span className="sr-only">(opens in new tab)</span></a> : <div className="mt-8"><Shot label="Full final design or prototype preview" /></div>}
        </Section>

        <Section id="outcome" title="🏁 08 · The outcome" tab="bg-sticky-orange">
          <Chapter number="08">What changed and what I take with me</Chapter>
          <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div><Heading Icon={Sparkles}>More than a fresh coat of paint</Heading><p className="text-xl leading-relaxed">{p.outcomeSummary}</p><ul className="mt-6 grid gap-3">{p.outcomes.map((outcome, i) => <li key={outcome}><Draggable label={outcome} rotate={i % 2 ? 1 : -1} className="bg-sticky-green p-4">{outcome}</Draggable></li>)}</ul></div>
            <div className="rounded-xl bg-card p-6 shadow-sticky"><Heading Icon={Target}>What I learned</Heading><ul className="grid gap-4">{p.learnings.map((learning, i) => <li key={learning} className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sticky-yellow font-hand text-xl text-ink">{i + 1}</span><span>{learning}</span></li>)}</ul></div>
          </div>
        </Section>

        </>}
        <Link to="/projects/$slug" params={{ slug: next.slug }} className={`sticky-note group flex items-center justify-between gap-4 p-6 ${next.color}`}>
          <span><span className="font-hand text-2xl">Next folder</span><span className="block text-2xl font-bold">{next.title}</span></span>
          <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </main>
    </>
  );
}
