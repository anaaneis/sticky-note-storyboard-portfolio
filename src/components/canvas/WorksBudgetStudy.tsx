import { ArrowRight, Hammer, ImagePlus } from "lucide-react";
import { Section } from "@/components/canvas/Section";
import { Draggable } from "@/components/canvas/Draggable";
import { DesktopShot } from "@/components/canvas/DesktopShot";
import type { Project } from "@/data/projects";
import cover from "@/assets/works-budget/page-01-0.asset.json";
import affinity from "@/assets/works-budget/page-05-0.asset.json";
import tech from "@/assets/works-budget/page-06-0.asset.json";
import contractor from "@/assets/works-budget/page-06-1.asset.json";
import impatient from "@/assets/works-budget/page-07-0.asset.json";
import newbie from "@/assets/works-budget/page-07-1.asset.json";
import questions from "@/assets/works-budget/page-07-2.asset.json";
import moscow from "@/assets/works-budget/page-08-0.asset.json";
import competitors from "@/assets/works-budget/page-09-0.asset.json";
import palette from "@/assets/works-budget/page-11-0.asset.json";
import questionnaire from "@/assets/works-budget/page-12-0.asset.json";
import summary from "@/assets/works-budget/page-13-0.asset.json";
import choices from "@/assets/works-budget/page-14-0.asset.json";
import saved from "@/assets/works-budget/page-14-1.asset.json";
import estimate from "@/assets/works-budget/page-14-2.asset.json";
import guidance from "@/assets/works-budget/page-15-0.asset.json";

function Evidence({ label, src, width = 1440, height = 944 }: { label: string; src: string; width?: number; height?: number }) {
  return <figure className="min-w-0 rounded-lg bg-card p-3 shadow-sticky"><img src={src} alt={label} width={width} height={height} loading="lazy" className="h-auto w-full rounded-sm" /><figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">{label}</figcaption></figure>;
}
const COLORS = ["bg-sticky-yellow", "bg-sticky-blue", "bg-sticky-pink", "bg-sticky-green"];
const SEGMENTS = [
  { title: "The Tech Fan", description: "Comfortable with technology, values efficiency and wants a straightforward digital experience.", image: tech },
  { title: "The Contractor Obsessed", description: "Familiar with renovation work and wants detailed, reliable information to make informed decisions.", image: contractor },
  { title: "The Impatient One", description: "Wants quick answers, dislikes unnecessary steps and values simplicity.", image: impatient },
  { title: "The Newbie", description: "Has little or no renovation knowledge and needs guidance, reassurance and explanations.", image: newbie },
];

/** A website MVP story, using only the stages and original artifacts in Ana's case study. */
export function WorksBudgetStudy({ project: p }: { project: Project }) {
  return <>
    <Section id="overview" title="📁 Works Budget" tab="bg-sticky-green">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div><p className="font-hand text-2xl text-cursor">Caixa Mágica · website MVP</p><h1 className="mt-3 text-5xl font-extrabold sm:text-6xl">Works Budget</h1><p className="mt-5 text-2xl font-semibold sm:text-3xl">Renovating homes, not bank accounts.</p><p className="mt-5 text-lg leading-relaxed text-muted-foreground">An intelligent construction budget generator, designed to make renovation planning clearer, more visual and less stressful.</p><ul aria-label="Tools and methods used" className="mt-6 flex flex-wrap gap-2">{p.stack.map(item => <li key={item} className="rounded-full bg-card px-3 py-2 text-xs font-semibold shadow-sticky">{item}</li>)}</ul></div>
        <figure className="relative -rotate-1 rounded-lg bg-card p-3 pb-5 shadow-float"><span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-sticky-yellow/70" /><img src={cover.url} alt="Works Budget website displayed on a desktop monitor" width={1280} height={864} fetchPriority="high" className="aspect-[40/27] w-full rounded-md object-cover" /><figcaption className="mt-3 text-center font-hand text-2xl">a little less guesswork</figcaption></figure>
      </div>
    </Section>
    <Section id="story" title="🏡 01 · The challenge" tab="bg-sticky-yellow">
      <div className="grid gap-8 lg:grid-cols-2"><div><h3 className="text-2xl font-bold">More than a budget calculator</h3><p className="mt-4 text-lg leading-relaxed">{p.intro}</p><p className="mt-5 leading-relaxed">Caixa Mágica challenged me to design an MVP that would complement an existing platform, allowing homeowners and individuals to create, manage and track construction and renovation budgets.</p><p className="mt-5 leading-relaxed">{p.problem}</p></div><Draggable label="Works Budget design question" rotate={2} className="bg-sticky-green p-6"><Hammer aria-hidden="true" className="size-7" /><p className="mt-4 font-hand text-3xl">the question that guided me</p><p className="mt-4 text-xl font-semibold leading-relaxed">{p.hmw}</p></Draggable></div>
    </Section>
    <Section id="context" title="🔎 02 · Understanding the context" tab="bg-sticky-blue">
      <h3 className="text-2xl font-bold">Make budgeting the main event</h3><p className="mt-4 max-w-3xl text-lg leading-relaxed">I explored the market to understand how other products approached construction, renovation planning and budgeting. Two dimensions helped make sense of their different approaches.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">{[["Contractor focus", "How much does the solution help users find, evaluate or work with contractors?"], ["Budget and decision support", "How well does it help users understand costs and make informed budgeting decisions?"]].map(([title, text], i) => <Draggable key={title} label={title ?? "Market dimension"} rotate={i ? 1 : -1} className={`${COLORS[i]} p-6`}><h3 className="font-hand text-3xl">{title}</h3><p className="mt-3 leading-relaxed">{text}</p></Draggable>)}</div>
      <p className="mt-8 border-l-4 border-primary pl-5 text-xl font-semibold leading-relaxed">Finding someone to do the work is one thing. Understanding what that work will cost—and why—is another.</p>
    </Section>
    <Section id="research" title="💬 03 · Getting to know the users" tab="bg-sticky-pink">
      <h3 className="text-2xl font-bold">Who are we actually designing for?</h3><p className="mt-4 max-w-3xl text-lg leading-relaxed">Some people arrive with a detailed spreadsheet and a clear vision. Others are just trying to figure out where to start. I conducted a survey to explore renovation experiences, expectations, behaviours and concerns.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[["Budget planning", "How people establish budgets and make spending decisions."], ["Materials and priorities", "Balancing quality, functionality and cost."], ["Pain points", "What makes renovation frustrating, confusing or difficult."], ["Technology and AI", "Trust in AI-generated budget estimates."], ["Communication", "How people interact with contractors and exchange information."]].map(([title, text], i) => <li key={title} className={`sticky-note p-5 ${COLORS[i % COLORS.length]}`}><h4 className="font-hand text-2xl">{title}</h4><p className="mt-3 text-sm leading-relaxed">{text}</p></li>)}</ul>
      <h3 className="mt-12 text-2xl font-bold">Connecting the dots</h3><p className="mt-4 max-w-3xl leading-relaxed">I used affinity mapping to organise the survey responses and spot recurring patterns. The research shifted the focus from simply calculating a budget to supporting the decisions behind it.</p>
      <div className="mt-6"><Evidence label="Original research synthesis · affinity mapping" src={affinity.url} /></div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">{[["Knowing the total isn’t enough", "People want to understand where their money goes and how choices affect the final estimate."], ["The cheapest option isn’t always best", "Experience, credibility, previous work and trust matter alongside price."], ["Too many decisions", "Clear, accessible information makes materials, quality and functionality easier to balance."], ["AI can help, but trust still matters", "People need to understand where estimates come from before relying on them."]].map(([title, text], i) => <Draggable key={title} label={title ?? "Research insight"} rotate={i % 2 ? 1 : -1} className={`${COLORS[i]} p-5`}><p className="font-hand text-2xl">{title}</p><p className="mt-3 leading-relaxed">{text}</p></Draggable>)}</div>
    </Section>
    <Section id="users" title="👥 04 · Four perspectives, one product" tab="bg-sticky-green">
      <p className="max-w-3xl text-lg leading-relaxed">Four segments shared the same goal but had different behaviours, expectations and frustrations. I explored all four perspectives to find common ground—not to create four separate experiences.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">{SEGMENTS.map((segment, i) => <article key={segment.title}><div className={`sticky-note mb-5 p-5 ${COLORS[i]}`}><h3 className="font-hand text-3xl">{segment.title}</h3><p className="mt-3 leading-relaxed">{segment.description}</p></div><Evidence label={`${segment.title} · user persona`} src={segment.image.url} width={1166} height={1202} /></article>)}</div>
    </Section>
    <Section id="journey" title="🧭 05 · From journeys to opportunities" tab="bg-sticky-violet">
      <p className="max-w-3xl text-lg leading-relaxed">User journey mapping helped me understand where uncertainty and frustration could appear while asking for a renovation estimate. Comparing the journeys turned pain points into How Might We questions.</p><div className="mt-8"><Evidence label="How Might We · opportunities from the user journeys" src={questions.url} width={1600} height={380} /></div>
    </Section>
    <Section id="ideation" title="✏️ 06 · Prioritising the MVP" tab="bg-sticky-orange">
      <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><h3 className="text-2xl font-bold">Ideas are easy. Choosing matters.</h3><p className="mt-4 text-lg leading-relaxed">{p.ideation}</p><p className="mt-5 leading-relaxed">The goal wasn’t to develop everything at once. I needed to identify the functionalities that mattered most for a first version.</p><ul className="mt-6 grid grid-cols-2 gap-3">{["Must Have", "Should Have", "Could Have", "Won’t Have"].map((name,i) => <li key={name} className={`sticky-note p-4 font-hand text-2xl ${COLORS[i]}`}>{name}</li>)}</ul></div><Evidence label="MoSCoW · original feature prioritisation" src={moscow.url} width={1114} height={1270} /></div>
    </Section>
    <Section id="visual-design" title="🎨 07 · Bringing Works Budget to life" tab="bg-sticky-blue">
      <h3 className="text-2xl font-bold">Familiar enough to feel intuitive</h3><p className="mt-4 max-w-3xl text-lg leading-relaxed">I revisited CasaViva, Fixando and Placemaker to understand common visual patterns and how information was presented. Works Budget needed a visual identity of its own, with budgeting at the centre.</p><div className="mt-8"><Evidence label="Visual competitive analysis · CasaViva, Fixando & Placemaker" src={competitors.url} width={1600} height={391} /></div>
      <div className="mt-12 grid items-start gap-8 md:grid-cols-[1fr_280px]"><div><h3 className="text-2xl font-bold">A palette with a purpose</h3><p className="mt-4 text-lg leading-relaxed">{p.visualDirection}</p><ul className="mt-6 space-y-4 leading-relaxed"><li><strong>Black, Platinum and Ash Grey:</strong> hierarchy, readability and separation.</li><li><strong>Cerulean (#3A819F):</strong> the calm, stable primary colour.</li><li><strong>Mint Leaf (#4CAF7D):</strong> a complementary secondary colour.</li><li><strong>Brick Red, Palm Leaf and Amber Gold:</strong> feedback and interface states.</li></ul><p className="mt-6 font-hand text-3xl">Personality, without a colourful construction site.</p></div><Evidence label="Works Budget · original colour palette" src={palette.url} width={536} height={940} /></div>
    </Section>
    <Section id="mid-fidelity" title="🖥️ 08 · Making budgeting manageable" tab="bg-sticky-yellow">
      <p className="max-w-3xl text-lg leading-relaxed">{p.solutionIntro}</p><ul aria-label="Renovation areas" className="mt-6 flex flex-wrap gap-3">{["Kitchen", "Floors", "Walls", "Doors", "Windows", "Ceilings"].map(area => <li key={area} className="sticky-note bg-sticky-blue px-4 py-2 font-hand text-xl">{area}</li>)}</ul>
      <div className="mt-10 grid gap-8 md:grid-cols-2"><DesktopShot label="Renovation questionnaire · mid-fidelity" img={questionnaire.url} /><DesktopShot label="Budget summary · mid-fidelity" img={summary.url} /></div><p className="mt-8 max-w-3xl text-lg leading-relaxed">A visible budget summary connects each selection to the bigger picture. Users can focus on one part of the renovation at a time while understanding how their choices affect the estimate.</p>
    </Section>
    <Section id="final-design" title="✨ 09 · Keeping the interface understandable" tab="bg-sticky-pink">
      <h3 className="text-2xl font-bold">Clarity before decoration</h3><p className="mt-4 max-w-3xl text-lg leading-relaxed">Repeated layouts and familiar navigation make the experience predictable. Accessibility was considered throughout: clear hierarchy, readable text, sufficient contrast, meaningful feedback and clearly labelled controls.</p>
      <div className="mt-10 grid gap-8 md:grid-cols-2">{[["From project details to choices", choices], ["Saved budgets users can return to", saved], ["A transparent view of projected costs", estimate], ["Measurement tips & visual material choices", guidance]].map(([label, image]) => typeof label === "string" && typeof image !== "string" && image && <DesktopShot key={label} label={label} img={image.url} />)}</div>
    </Section>
    <Section id="outcome" title="🌱 10 · A foundation for future validation" tab="bg-sticky-green">
      <div className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-card px-3 py-1.5 text-sm font-semibold"><ImagePlus className="size-4" aria-hidden="true" />Concept · not yet launched</div><p className="mt-5 max-w-3xl text-xl leading-relaxed">{p.outcomeSummary}</p><h3 className="mt-8 text-2xl font-bold">What I would measure after launch</h3>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">{[["Questionnaire completion", "Can users complete the process successfully?"], ["Time to estimate", "How quickly can users obtain a budget?"], ["User satisfaction", "Do users feel more confident making renovation decisions?"], ["Return engagement", "Do users revisit their saved budgets?"]].map(([title, text], i) => <li key={title}><Draggable label={title ?? "Future metric"} rotate={i % 2 ? 1 : -1} className={`${COLORS[i]} p-5`}><p className="font-hand text-3xl">{title}</p><p className="mt-3 leading-relaxed">{text}</p></Draggable></li>)}</ul>
      <p className="mt-10 font-hand text-3xl">Simpler. More visual. More transparent.</p>
    </Section>
  </>;
}
