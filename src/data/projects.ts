import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

/** Add real screenshots by importing images and setting the relevant `img` fields. */
export type Persona = { name: string; age: string; job: string; quote: string; goals: string[]; frustrations: string[]; img?: string };
export type JourneyStage = { stage: string; doing: string; thinking: string; feeling: "😀" | "🙂" | "😐" | "😕" | "😣"; opportunity: string };
export type ResearchMethod = { title: string; description: string };
export type Solution = { title: string; description: string; features: string[]; img?: string };

export type Project = {
  slug: string; title: string; year: string; img: string; summary: string; stack: string[]; color: string;
  role: string; timeline: string; team: string; client: string;
  intro: string; researchQuestion: string;
  researchMethods: ResearchMethod[];
  stakeholder: { name: string; role: string; quote: string; takeaway: string };
  interviews: { count: string; audience: string; summary: string };
  problem: string; hmw: string;
  personas: Persona[];
  journey: JourneyStage[];
  flow: string[];
  ideation: string;
  midfi: { label: string; img?: string }[];
  solutionIntro: string;
  solutions: Solution[];
  visualDirection: string;
  hifi: { label: string; img?: string }[];
  prototypeUrl?: string;
  prototypeVideoUrl?: string;
  outcomeSummary: string;
  outcomes: string[];
  learnings: string[];
};

const template = {
  role: "UX/UI Designer", timeline: "8 weeks", team: "Team project", client: "Client or organisation",
  intro: "Start with the story behind the project. Who was it for, what made it interesting, and why did it matter to you?",
  researchQuestion: "What did you need to understand before you could design the right thing?",
  researchMethods: [
    { title: "Secondary research", description: "What did you learn from the brand, market and existing products?" },
    { title: "Competitive analysis", description: "Which competitors did you compare, and what patterns did you find?" },
    { title: "Feature comparison & SWOT", description: "Where were the gaps, risks and opportunities?" },
  ],
  stakeholder: {
    name: "Stakeholder name", role: "Role or relationship to the project",
    quote: "Add the most important takeaway from your stakeholder conversation.",
    takeaway: "Explain how this conversation changed or confirmed your design direction.",
  },
  interviews: {
    count: "0 user interviews", audience: "Target audience",
    summary: "Summarise how people discover, use and return to the product. What patterns came up more than once?",
  },
  problem: "Describe the problem in one or two sentences: who is struggling, with what, and why it matters.",
  hmw: "How might we help [user] do [goal] without [pain point]?",
  personas: [
    { name: "Persona name", age: "28", job: "Occupation", quote: "A short statement that sums up what this person needs.", goals: ["Main goal", "Secondary goal"], frustrations: ["Main frustration", "Another one"] },
  ],
  journey: [
    { stage: "Discover", doing: "What they do", thinking: "What they think", feeling: "🙂", opportunity: "Design opportunity" },
    { stage: "Explore", doing: "What they do", thinking: "What they think", feeling: "😐", opportunity: "Design opportunity" },
    { stage: "Decide", doing: "What they do", thinking: "What they think", feeling: "😣", opportunity: "Design opportunity" },
    { stage: "Use", doing: "What they do", thinking: "What they think", feeling: "😕", opportunity: "Design opportunity" },
    { stage: "Return", doing: "What they do", thinking: "What they think", feeling: "😀", opportunity: "Design opportunity" },
  ] as JourneyStage[],
  flow: ["Open app", "Choose a task", "Complete the main action", "Confirm", "Done 🎉"],
  ideation: "Explain how you moved from research to ideas. Add your Crazy 8s, sketches, workshops or any other ideation method you used.",
  midfi: [{ label: "Home wireframe" }, { label: "Detail wireframe" }, { label: "Key flow wireframe" }],
  solutionIntro: "Introduce the main design decisions and explain how each one responds to the problem.",
  solutions: [
    { title: "Key feature one", description: "What is this feature and why does it matter?", features: ["Main benefit", "Important interaction", "User value"] },
    { title: "Key feature two", description: "What is this feature and why does it matter?", features: ["Main benefit", "Important interaction", "User value"] },
  ],
  visualDirection: "Explain the moodboard, colour and typography choices. How do they support the brand and the people using it?",
  hifi: [{ label: "Home screen" }, { label: "Detail screen" }, { label: "Success screen" }],
  outcomeSummary: "Bring the story home: what changed, how did the design improve the experience, and what did the client or users gain?",
  outcomes: ["A qualitative or quantitative result", "What users said in testing", "What shipped or was presented"],
  learnings: ["Something you would do differently", "A skill you grew", "A surprise from research"],
};

export const PROJECTS: Project[] = [
  {
    ...template,
    slug: "project-one", title: "Designing for impact", year: "E-commerce redesign", img: p1,
    summary: "An e-commerce makeover for Kafi Games, designed to bring players closer to the studio and keep co-op play fresh.",
    stack: ["Figma", "User research", "Prototyping"], color: "bg-sticky-yellow",
    client: "Kafi Games · Indie game studio",
    intro: "Our team redesigned an e-commerce website for Kafi Games, an indie game studio close to our hearts. As a video game lover, supporting indie developers felt like the perfect brief: help the studio show its heart while making its games easier to discover and buy.",
    researchQuestion: "Where can players discover and buy Kafi’s games without feeling like they’re navigating a maze?",
    researchMethods: [
      { title: "Secondary research", description: "We explored Kafi’s brand, social media and online presence to understand who they are, what they make and how they speak to the world." },
      { title: "Competitive analysis", description: "We looked at other game companies to find shared patterns, market positions and opportunities for Kafi to stand out." },
      { title: "Feature comparison & SWOT", description: "A feature comparison and SWOT analysis helped us separate what was working from what was missing—and find the golden opportunities." },
    ],
    stakeholder: {
      name: "Kafi Games CEO", role: "Stakeholder interview",
      quote: "A team that genuinely cares about its players—and wants to connect with its community.",
      takeaway: "The CEO spent ages reading negative reviews and thoughtfully answering each one. That empathy became the missing ingredient we wanted the new website to communicate.",
    },
    interviews: {
      count: "5 player interviews", audience: "Co-op players · ages 25–30",
      summary: "Friends’ recommendations spark interest, but players need to feel a connection within the first 30 minutes. They return when the game keeps offering updates and new content; repetitive tasks slowly erode that interest.",
    },
    problem: "Co-op players need the experience to stay exciting and engaging over time, because repetitive tasks reduce their long-term interest.",
    hmw: "How might we keep co-op gameplay feeling fresh and engaging over time?",
    personas: [
      { name: "Diego Bonito", age: "25", job: "Graphic designer · Lisbon", quote: "I want a game that’s worth my time, keeps me engaged and makes hanging out with friends easy.", goals: ["Find games worth his time", "Stay engaged with friends"], frustrations: ["Repetitive or confusing gameplay", "Games without a strong community"] },
    ],
    journey: [
      { stage: "Discover", doing: "Asks friends and browses social media", thinking: "Would my friends enjoy this?", feeling: "🙂", opportunity: "Make recommendations and community visible" },
      { stage: "Research", doing: "Checks YouTube, Twitch and reviews", thinking: "Does this look worth my time?", feeling: "😐", opportunity: "Show the game’s personality clearly" },
      { stage: "Decide", doing: "Chooses and downloads a game", thinking: "I hope we connect with it quickly", feeling: "🙂", opportunity: "Set clear expectations and reduce friction" },
      { stage: "Play together", doing: "Plays the first sessions with friends", thinking: "Are we having fun together?", feeling: "😀", opportunity: "Support shared goals and memories" },
      { stage: "Return", doing: "Looks for updates and new content", thinking: "Is there something new for us?", feeling: "😐", opportunity: "Keep challenges and progress fresh" },
    ],
    flow: ["Discover Kafi", "Explore a game", "Connect Steam", "See monthly wrap-up", "Join a challenge", "Play together 🎮"],
    ideation: "After the research deep dive, we used Crazy 8s to turn our mixed-up ideas into concrete plans. The strongest ideas moved into sketches and then a mid-fidelity skeleton for the new website.",
    midfi: [{ label: "Website structure" }, { label: "Monthly wrap-up wireframe" }, { label: "Challenge board wireframe" }],
    solutionIntro: "The old website had contact information and a press kit, but it missed Kafi’s heart. Two new concepts brought the studio’s empathy into the experience while giving players reasons to return.",
    solutions: [
      { title: "The monthly wrap-up", description: "Players connect their Steam account and turn a month of playing together into something personal, visual and worth sharing.", features: ["Gaming memories brought to life in photos", "A gamer archetype and personal insights dashboard", "Playstyle preferences, completed goals and dominant roles"] },
      { title: "The challenge board", description: "Daily, weekly and monthly goals make progress visible and add a little friendly competition to the co-op experience.", features: ["Track challenge progress", "Celebrate achievements together", "See who completes each challenge first"] },
    ],
    visualDirection: "A moodboard helped us explore styles, colours and the overall gaming vibe. Kafi’s recognisable yellow stayed front and centre, paired with bold, energetic typography that feels at home in a gaming world without sacrificing readability.",
    hifi: [{ label: "Final home page" }, { label: "Monthly wrap-up" }, { label: "Challenge board" }],
    prototypeUrl: "https://youtu.be/3a602sVm-84",
    prototypeVideoUrl: "https://www.youtube-nocookie.com/embed/3a602sVm-84",
    outcomeSummary: "The redesign became more than a fresh coat of paint. Clearer navigation, stronger visual hierarchy and the two engagement concepts made the platform feel more modern and approachable, while helping players discover content, connect with the brand and complete key actions.",
    outcomes: ["Clearer navigation and visual hierarchy", "A more modern, approachable platform", "New ways for players to engage with the community"],
    learnings: ["A visual refresh works harder when it carries the client’s values", "Community and empathy can be designed into the experience", "Fresh content matters as much as a strong first impression"],
  },
  { ...template, slug: "project-two", title: "Project Two", year: "2025", img: p2, summary: "A friendly wellness app designed mobile-first.", stack: ["Figma", "Tailwind"], color: "bg-sticky-pink" },
  { ...template, slug: "project-three", title: "Project Three", year: "2025", img: p3, summary: "A full brand identity for a small sustainable business.", stack: ["Figma", "Photography"], color: "bg-sticky-green" },
  { ...template, slug: "project-four", title: "Project Four", year: "2024", img: p4, summary: "Turning messy data into clear, accessible charts.", stack: ["React", "Node.js", "Git"], color: "bg-sticky-blue" },
];
