# DESIGN.md: Ask My Work

Source of truth for the design and behaviour of the site. Copy lives in docs/ANSWERS.md.

---

## 1. Concept and decisions

The whole site is a conversation with me. A short hero opens it, and one scroll turns it into a full-screen chat. Visitors pick questions; each answer is built as a small custom interface made for that question (a diagram, a timeline, an incident replay, a chart), not a text bubble. This answers-as-interfaces pattern, called generative UI, is itself an applied-AI technique, so the site shows the skill as well as describing it.

| Decision | Choice |
| --- | --- |
| Answers | Scripted: written by me, rendered by a generative-UI engine. No live model, no API costs, no wrong answers. |
| Voice | First person: "I built…" |
| Look | Risograph inks: cream paper, saturated overprinted colours, print grain |
| Audiences | Two lanes, recruiters and managers vs engineers, with a Simpler / Deeper toggle on every answer |
| Stack | Next.js static export, TypeScript, CSS Modules, GSAP (ScrollTrigger, Flip, SplitText), Fuse.js, Vercel |

**Honesty line.** Because answers are scripted, the site never pretends a model is thinking. There are no fake "thinking" traces. The footer says: "Every answer here is written by me. The interface that assembles them is what I built." The "How does this site work?" question explains the engine properly.

**Free text.** There is an input box, but it searches the question bank (fuzzy matching as you type) instead of calling a model. If nothing matches, it suggests the three closest questions and offers my email for anything else.

---

## 2. Design system

It should look like a riso-printed zine that talks back: warm paper, a few saturated inks overprinted on each other, bold editorial type. Colour carries meaning. Each topic has its own ink, so a visitor learns that teal means engineering depth and red means impact.

### Inks

| Token | Hex | Meaning |
| --- | --- | --- |
| --paper | #F3EDE2 | Background |
| --ink | #1F1C19 | Text, rules (warm black, never pure #000) |
| --red | #E8413B | Impact, numbers, production work |
| --marigold | #FFB511 | Highlights, selected states, the hero |
| --teal | #00838A | Engineering, architecture, AWS |
| --pink | #FF48B0 | Projects, things I built |
| --blue | #0078BF | Data, ML, forecasting |
| --green | #00A95C | People, clients, availability |

Rules:
- Inks overlap with `mix-blend-mode: multiply`, so overlapping shapes make a third colour, the way real riso overprints do.
- Misregistration: coloured shapes are offset 1–2px from their outline, rarely and deliberately, never on text.
- Body text is always --ink on --paper. Text on marigold or pink fills is --ink, never white.
- Fixed print grain over everything (SVG noise, 5–7% opacity) plus a halftone dot pattern on large colour fills.
- At most two inks visible in one answer, plus --ink.
- One light theme only. No dark mode, no theme toggle.

### Type

- Display: Bricolage Grotesque, 700–800, tight tracking. Hero, answer leads.
- Body: Instrument Sans, 400/500, 18px, line height 1.55.
- Labels: JetBrains Mono, 12px, uppercase, 0.06em tracking. Question chips, metadata, sources.

### Shapes

Flat colour blocks, thick 2px --ink outlines, hard offset shadows (4px 4px 0 --ink, no blur), slightly rounded corners (6px). Hand-cut stickers and stamps for labels like SHIPPED or IN PROGRESS.

### Banned

Chat bubbles, avatars, typing dots, character-by-character typewriter text, sparkle icons, purple or blue-violet gradients, glowing blobs, robots, brains, neural-net meshes, glassmorphism, fake "thinking" traces, "As an AI", the words passionate, magic, cutting-edge.

---

## 3. Structure and interaction

There are two screens: the hero, and the chat, which is the whole rest of the site.

### 3.1 Hero

- Huge display line: "Ask me about my work." Under it: "Jaya Prabha — Applied AI Engineer, Bengaluru."
- Behind the text, the chat window sits as a printed card tilted in 3D (rotateX ~55deg, rotateZ ~-12deg, in perspective), half off the bottom of the screen. Three question chips are already visible on it, slightly misregistered in marigold and pink.
- Scroll cue in mono: "SCROLL TO START THE CONVERSATION".

### 3.2 The perspective shift

One scroll, pinned and scrubbed by ScrollTrigger: the hero text slides up and away, the tilted card rotates flat and scales to fill the viewport, its outline thickens into the chat frame, and the paper colour of the card becomes the page. When it lands, the first message appears. Scrolling back up reverses it. After that, page scroll is locked to the chat's own scroll area.

### 3.3 The chat

The layout is not a centred column of bubbles:
- **Top bar:** my name on the left; the audience switch in the centre, a two-sided riso sticker, **I'm hiring** / **I'm interviewing you**; a "Résumé PDF" link on the right.
- **Main stage:** the current answer fills the stage as a large composed card. Questions asked by the visitor appear as a short mono line above it ("YOU ASKED: How did you cut resolution time?"), never as a bubble.
- **History rail (left):** every previous answer shrinks into a small coloured thumbnail in its topic ink, stacked like index cards. Clicking one brings it back to the stage.
- **Ask bar (bottom):** 3–4 suggested question chips for the current audience, refreshed after each answer to suggest natural next questions, plus a text input that fuzzy-searches the question bank.
- **Opening message:** "Hi, I'm Jaya. I build custom AI for organisations. Pick a question, or type your own. Tell me who you are first, so I can pitch the answers right:" with the audience switch repeated inline.

### 3.4 Audience and depth

- The audience switch changes the suggested questions and each answer's default depth.
- Every answer has a **Simpler / Deeper** toggle. Switching re-renders the same answer at the other depth with a morph, not a reload.
- Deep links: every answer has a URL (`/?q=concierge-architecture`) so a recruiter or interviewer can be sent straight to an answer.

### 3.5 Motion

- Answer arrival: the visitor's question line prints first, then the answer's blocks assemble in order (lead, then visual, then supporting text, then sources), each sliding in on a slight offset like layers of a print run. Total under 1.2s.
- The previous answer shrinks into the history rail with GSAP Flip.
- The chosen chip lifts and flies into the YOU ASKED line (Flip).
- The stage background shifts to the new answer's ink at very low opacity.
- Visual blocks animate their own content: diagrams draw, numbers count, log lines replay, chart bars grow.
- Hover on chips and cards: hard offset shadow grows from 4px to 6px and the card lifts 2px. No glow.
- Hard eases (power3.out, expo.out). Nothing bouncy. Nothing slower than 0.6s per element.
- prefers-reduced-motion: no 3D, no GSAP motion; final states shown directly.

### 3.6 Mobile

The hero card tilt is milder. The chat becomes one column: the history rail turns into a horizontal strip of thumbnails at the top, and chips scroll horizontally above the input. Visual blocks have simplified vertical layouts.

---

## 4. Answer system

Every answer is data, not a page. A question maps to an answer object; the answer is a list of typed blocks; a renderer looks up each block type in a component registry and draws it. This is how real generative-UI agents work (the model returns structured output, the client renders components), minus the model. Adding answers later is a data edit.

```ts
type Audience = "hiring" | "engineer";
type Ink = "red" | "marigold" | "teal" | "pink" | "blue" | "green";

interface Question {
  id: string;            // also the deep-link slug
  text: string;          // what the chip says
  audience: Audience;
  aliases: string[];     // extra phrasings for fuzzy search
  next: string[];        // ids of 2-3 follow-up questions
}

interface Answer {
  questionId: string;
  ink: Ink;
  simple: Block[];       // recruiter depth
  deep: Block[];         // engineer depth
  sources?: { label: string; href: string }[];
}

type Block =
  | { type: "lead"; text: string }
  | { type: "prose"; text: string }
  | { type: "timeline"; items: { when: string; title: string; note: string }[] }
  | { type: "metrics"; items: { value: string; label: string }[] }
  | { type: "cards"; items: { title: string; tag: "SHIPPED" | "IN PROGRESS" | "COURSE PROJECT"; body: string; href?: string }[] }
  | { type: "agentFlow"; nodes: string[]; edges: [string, string][]; caption: string }
  | { type: "logReplay"; lines: { t: string; text: string; flag?: "cause" | "fix" }[]; outcome: string }
  | { type: "forecast"; months: string[]; values: number[]; low: number[]; high: number[]; baseline: number[]; note: string }
  | { type: "awsDiagram"; nodes: { id: string; label: string; group: string }[]; edges: [string, string][]; caption: string }
  | { type: "skillsMap"; groups: { name: string; skills: { name: string; depth: "shipped" | "built" | "studied" }[] }[] }
  | { type: "compare"; left: { title: string; points: string[] }; right: { title: string; points: string[] } }
  | { type: "credentials"; items: { title: string; org: string; when: string; badge?: string }[] }
  | { type: "contact"; email: string; links: { label: string; href: string }[] };
```

### Components

| Block | What it looks like | Motion |
| --- | --- | --- |
| lead | One large display sentence in --ink, a short underline in the answer's ink | Words rise in by line (SplitText) |
| prose | Body text, max 60ch, key phrases highlighted with a marker swipe in the ink colour | Fades up as a block |
| timeline | Horizontal track with stamped stops; each stop is a small riso card | Track draws, stops stamp in |
| metrics | Big numbers in Bricolage on ink blocks, labels in mono | Count up |
| cards | Project cards with sticker tags and offset shadows | Deal in like cards on a table |
| agentFlow | Nodes as thick-outlined boxes, edges as hand-drawn-feeling lines; a marigold dot travels the path | Lines draw, the dot runs once |
| logReplay | A printed receipt: timestamped log lines feed out; the cause line gets a red marker swipe, the fix line green | Lines print one by one |
| forecast | 12 bars in blue with whisker ranges and a dashed baseline | Bars grow Jan to Dec |
| awsDiagram | Grouped services in teal panels, text labels only (no AWS icons) | Panels slide in, arrows draw |
| skillsMap | Skill chips in three bands: shipped (solid), built (outline), studied (dotted outline) | Chips drop into their band |
| compare | Two columns side by side, e.g. support vs AI | Split from the centre |
| credentials | Certificate cards; the AWS card shows the official badge (public/aws-saa-badge.png) | Stamp in |
| contact | A composed email card with To, Subject and body already filled, plus Copy and Open buttons | Fields appear whole, quickly, never per character |

All visual blocks are hand-built SVG + CSS (no chart or diagram libraries), readable as static images, and have a text equivalent for screen readers.

---

## 5. Assets

- public/Jaya-Prabha-Resume.pdf
- public/aws-saa-badge.png
- Fonts via next/font/google: Bricolage Grotesque, Instrument Sans, JetBrains Mono.
