import { ArrowRight, ImagePlus, MapPin, MessageCircle, Navigation, ShieldCheck, Users } from "lucide-react";
import { Draggable } from "@/components/canvas/Draggable";
import { Section } from "@/components/canvas/Section";
import type { Project } from "@/data/projects";

function Artifact({ label, phone = false }: { label: string; phone?: boolean }) {
  return (
    <figure className={phone ? "mx-auto w-full max-w-60" : "w-full"}>
      <div className={phone ? "rounded-[2rem] border-2 border-ink bg-ink p-2 shadow-sticky" : "rounded-lg border-2 border-dashed border-ink/25 bg-card p-3"}>
        {phone && <div aria-hidden="true" className="mx-auto mb-2 h-1 w-12 rounded-full bg-card/40" />}
        <div className={`grid place-items-center bg-card p-5 text-center text-muted-foreground ${phone ? "aspect-[9/16] rounded-[1.4rem]" : "aspect-video rounded-md"}`}>
          <span className="flex flex-col items-center gap-2"><ImagePlus className="size-6" aria-hidden="true" /><span className="font-hand text-2xl">{label}</span><span className="text-xs">screenshot here</span></span>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

const FEATURE_COLORS = ["bg-sticky-blue", "bg-sticky-yellow", "bg-sticky-pink", "bg-sticky-green"];
const FEATURE_ICONS = [Navigation, ShieldCheck, MapPin, Users];

/** Only the artifacts and stages documented in the VioletPath case study. */
export function VioletPathStudy({ project: p }: { project: Project }) {
  return (
    <>
      <Section id="overview" title="📁 VioletPath" tab="bg-sticky-violet">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_240px]">
          <div>
            <p className="font-hand text-2xl text-cursor">2026 · native iOS navigation</p>
            <h1 className="mt-3 text-5xl font-extrabold sm:text-6xl">{p.title}</h1>
            <p className="mt-5 max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">What if navigation apps cared about women’s safety?</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">Community-powered navigation. Not just how to get there, but whether you’ll feel safe getting there.</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools and methods used">{p.stack.map((item) => <li key={item} className="sticky-note bg-card px-3 py-2 text-xs font-semibold">{item}</li>)}</ul>
          </div>
          <figure className="relative mx-auto w-full max-w-60 rounded-lg bg-card p-3 shadow-float">
            <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-sticky-pink/70" />
            {p.prototypeVideoUrl && <iframe src={p.prototypeVideoUrl} title="VioletPath — prototype video" width={270} height={480} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="aspect-[9/16] h-auto w-full rounded-md border-0" />}
            <figcaption className="mt-3 text-center font-hand text-2xl">meet VioletPath</figcaption>
          </figure>
        </div>
      </Section>

      <Section id="story" title="💬 01 · Text me when you get home" tab="bg-sticky-pink">
        <div className="grid items-start gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <Draggable label="Text me when you get home" rotate={-2} className="bg-sticky-yellow p-6">
            <MessageCircle className="size-7" aria-hidden="true" />
            <p className="mt-4 font-hand text-4xl">“Text me when you get home.”</p>
            <p className="mt-4 leading-relaxed">Not because someone is curious about their plans. Because someone wants to know they made it home safely.</p>
          </Draggable>
          <div className="space-y-5 text-lg leading-relaxed"><p>{p.intro}</p><p className="font-semibold">They’re so common that we’ve started treating them as normal. This became the foundation of this app.</p></div>
        </div>
      </Section>

      <Section id="research" title="🔎 02 · From travel to precaution" tab="bg-sticky-blue">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold">It started with a different direction</h3>
            <p className="mt-4 text-lg leading-relaxed">Our original idea was lighter and more optimistic: help women meet other women while traveling. Solo travel was becoming increasingly popular, and we thought the biggest challenge was loneliness.</p>
            <div className="mt-6 flex items-center gap-4"><span className="font-hand text-6xl">40</span><p className="font-semibold">women surveyed<br /><span className="text-sm font-normal text-muted-foreground">to validate our original concept</span></p></div>
            <p className="mt-5 leading-relaxed">But good design doesn’t start with assumptions. It starts with listening. The research changed our direction: we weren’t researching travel anymore. We were researching precaution.</p>
          </div>
          <Artifact label="Survey results & research findings" />
        </div>
        <div className="mt-10 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          <Draggable label="Original direction" rotate={-1} className="bg-sticky-pink p-5"><p className="font-hand text-2xl">where we started</p><p className="mt-2 font-semibold">Connection while traveling</p></Draggable>
          <ArrowRight aria-hidden="true" className="mx-auto size-6 rotate-90 md:rotate-0" />
          <Draggable label="New direction" rotate={1} className="bg-sticky-green p-5"><p className="font-hand text-2xl">what listening revealed</p><p className="mt-2 font-semibold">Safety before something goes wrong</p></Draggable>
        </div>
        <div className="mt-10 border-l-4 border-primary pl-6"><p className="font-hand text-3xl">{p.researchQuestion}</p><p className="mt-3 max-w-3xl text-lg leading-relaxed">Unlike emergency apps that react after something goes wrong, {p.hmw.charAt(0).toLowerCase() + p.hmw.slice(1)}</p></div>
      </Section>

      <Section id="define" title="🎯 03 · Understanding the real problem" tab="bg-sticky-yellow">
        <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
          <div className="sticky-note bg-sticky-pink p-6"><p className="font-hand text-5xl">1 in 3</p><p className="mt-3 leading-relaxed">women in the EU has experienced physical violence, sexual violence or threats during adulthood.</p><p className="mt-4 text-xs text-muted-foreground">Source cited in the case study: European Union Agency for Fundamental Rights.</p></div>
          <div><h3 className="text-2xl font-bold">Behind every statistic is a routine</h3><p className="mt-4 text-lg leading-relaxed">Stress doesn’t begin when something dangerous happens. It begins while choosing a destination, deciding which streets to walk through and wondering if that poorly lit shortcut is worth the risk.</p><p className="mt-5 text-lg font-semibold leading-relaxed">{p.problem}</p></div>
        </div>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold">Meet Beatriz</h3>
            {p.personas.map((persona) => <div key={persona.name} className="mt-5"><p className="font-hand text-3xl">{persona.name} · {persona.age} years old</p><p className="mt-3 text-lg">{persona.quote}</p><p className="mt-4 leading-relaxed">She checks the route, shares her location, tells someone where she is going and searches for reviews. None of this feels unusual anymore.</p></div>)}
          </div>
          <Artifact label="Beatriz · user persona" />
        </div>
        <div className="mt-12">
          <h3 className="text-2xl font-bold">An everyday journey</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">This isn’t only Beatriz’s journey. It’s the preparation so many women do before every night out.</p>
          <ol className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">{p.journey.map((stage, i) => <li key={stage.stage} className={`sticky-note p-5 ${FEATURE_COLORS[i]}`}><p className="font-hand text-2xl">0{i + 1} · {stage.stage}</p><p className="mt-3 text-sm leading-relaxed">{stage.doing}</p><p className="mt-3 text-sm font-semibold">“{stage.thinking}”</p></li>)}</ol>
          <div className="mt-8"><Artifact label="Full user journey" /></div>
        </div>
      </Section>

      <Section id="market" title="🧭 04 · Looking at the market" tab="bg-sticky-green">
        <div className="grid gap-8 lg:grid-cols-2">
          <div><h3 className="text-2xl font-bold">The missing piece</h3><p className="mt-4 text-lg leading-relaxed">There were navigation apps, emergency apps, panic buttons and location-sharing tools. But most existing products activated only after a woman already felt unsafe. They assumed danger had already arrived.</p><p className="mt-5 text-lg leading-relaxed">Our research identified an opportunity to combine navigation with community-driven safety insights. That empty space became our design opportunity.</p><div className="mt-6 flex flex-wrap gap-2">{["Navigation", "Community knowledge", "Prevention"].map((item) => <span key={item} className="sticky-note bg-sticky-yellow px-3 py-2 font-hand text-xl">{item}</span>)}</div></div>
          <Artifact label="Market positioning map" />
        </div>
      </Section>

      <Section id="solution" title="📍 05 · Designing VioletPath" tab="bg-sticky-violet">
        <p className="max-w-3xl text-xl leading-relaxed">{p.solutionIntro}</p>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">{p.solutions.map((solution, i) => {
          const Icon = FEATURE_ICONS[i] ?? ShieldCheck;
          return <article key={solution.title} className={`sticky-note p-5 sm:p-7 ${FEATURE_COLORS[i]}`}><Icon className="size-7" aria-hidden="true" /><h3 className="mt-4 text-2xl font-bold">{solution.title}</h3><p className="mt-4 leading-relaxed">{solution.description}</p>{i === 2 ? <ul className="mt-5 flex flex-wrap gap-2">{solution.features.map((badge) => <li key={badge} className="rounded-md border border-ink/20 px-3 py-1.5 text-sm font-semibold">{badge}</li>)}</ul> : <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed">{solution.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}</article>;
        })}</div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">{p.solutions.map((solution) => <Artifact key={solution.title} label={solution.title} phone />)}</div>
      </Section>

      <Section id="visual-design" title="🎨 06 · Designing for calm" tab="bg-sticky-pink">
        <div className="grid gap-8 lg:grid-cols-2">
          <div><h3 className="text-2xl font-bold">The interface can’t add stress</h3><p className="mt-4 text-lg leading-relaxed">Safety apps often feel stressful: bright warnings, aggressive colors, constant alerts. When a woman uses VioletPath, she may already be managing a stressful situation.</p><p className="mt-5 text-lg leading-relaxed">{p.visualDirection}</p></div>
          <Artifact label="VioletPath · design system & color palette" />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{[
          ["A calmer palette", "Vintage lavender and soft pinkish white, kept deliberately simple.", "bg-sticky-violet"],
          ["Warm, approachable controls", "Rounded buttons that feel welcoming and reduce cognitive load.", "bg-sticky-pink"],
          ["Accessibility from the start", "Designing for women, with accessibility as a principle—not an extra.", "bg-sticky-green"],
        ].map(([title, description, color]) => <Draggable key={title} label={title ?? "Design principle"} rotate={1} className={`${color} p-5`}><p className="font-hand text-2xl">{title}</p><p className="mt-3 text-sm leading-relaxed">{description}</p></Draggable>)}</div>
        <div className="mt-12 grid items-start gap-8 md:grid-cols-[1fr_240px]"><div><h3 className="text-2xl font-bold">A quick welcome</h3><p className="mt-4 max-w-2xl text-lg leading-relaxed">A short onboarding welcomes people into a complex, information-dense app, making it easier to navigate from the start.</p></div><Artifact label="Onboarding" phone /></div>
      </Section>

      <Section id="outcome" title="🌱 07 · Looking ahead" tab="bg-sticky-green">
        <p className="max-w-3xl text-xl leading-relaxed">{p.outcomeSummary}</p>
        <div className="mt-10 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]"><div><p className="text-sm font-semibold text-muted-foreground">The usual question</p><p className="mt-3 font-hand text-3xl">“How do I get there?”</p></div><ArrowRight aria-hidden="true" className="size-6 rotate-90 md:rotate-0" /><Draggable label="The question VioletPath answers" rotate={-1} className="bg-sticky-violet p-6"><p className="text-sm font-semibold">The question we wanted to answer</p><p className="mt-3 font-hand text-3xl">“Will I feel safe getting there?”</p></Draggable></div>
      </Section>
    </>
  );
}