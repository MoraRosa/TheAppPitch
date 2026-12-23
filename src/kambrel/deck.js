// ─── KAMBREL INVESTOR DECK: SLIDE LIST ────────────────────────────────────────
// Order, labels and speaker notes. Each slide is its own component in ./slides
// and draws the whole 1920 x 1080 stage, so layouts can differ.
// `beat` is the short label (the eyebrow); `autoMs` is how long auto mode stays.

import Hook from './slides/Hook.jsx';
import Problem from './slides/Problem.jsx';
import Solution from './slides/Solution.jsx';
import Differentiator from './slides/Differentiator.jsx';
import Market from './slides/Market.jsx';
import BusinessModel from './slides/BusinessModel.jsx';
import Traction from './slides/Traction.jsx';
import Roadmap from './slides/Roadmap.jsx';
import NeverClocksOut from './slides/NeverClocksOut.jsx';
import Competition from './slides/Competition.jsx';
import Ask from './slides/Ask.jsx';
import Team from './slides/Team.jsx';
import Close from './slides/Close.jsx';

export const KAMBREL_SLIDES = [
  { id: 'introduction', beat: 'Introduction', Component: Hook, autoMs: 15000,
    notes: 'Ask it, then wait. Let the alerts pile up before you say a word about the product.' },
  { id: 'problem', beat: 'The problem', Component: Problem, autoMs: 13000,
    notes: 'Legacy software hands the owner a kit. Read two or three items off the list, then the last line.' },
  { id: 'solution', beat: 'The solution', Component: Solution, autoMs: 10000,
    notes: 'One login, every part of the business, working from day one. Nothing to connect.' },
  { id: 'differentiator', beat: 'The differentiator', Component: Differentiator, autoMs: 13000,
    notes: 'Done for you, not do it yourself. A form in, a working business out.' },
  { id: 'market', beat: 'Market opportunity', Component: Market, autoMs: 13000,
    notes: 'Every dot is 10,000 Canadian businesses. The blue ones are ours: sole operators and micro employers. Then name the range.' },
  { id: 'model', beat: 'Business model', Component: BusinessModel, autoMs: 11000,
    notes: 'Free is the way in. Paid plans are where the problem gets solved. All five paying customers chose Starter.' },
  { id: 'traction', beat: 'Traction', Component: Traction, autoMs: 20000,
    notes: 'Walk the line: launch, then each business on the day it started paying. Every one came from meeting them in person.' },
  { id: 'roadmap', beat: 'Roadmap', Component: Roadmap, autoMs: 11000,
    notes: 'What is live today, what is next (Connect, then the Market Report: honest, verified reports on craft and farmers markets, free for vendors, a way in for the businesses we serve), what comes later (the agent).' },
  { id: 'vision', beat: 'The vision', Component: NeverClocksOut, autoMs: 19000,
    notes: 'This is the future, say so. One day of a nail tech\'s business, handled while she sleeps.' },
  { id: 'competition', beat: 'Competition', Component: Competition, autoMs: 11000,
    notes: 'Legacy tools cover a lot but the owner does the work. Newer tools are easy but do one job. We are the corner nobody holds.' },
  { id: 'ask', beat: 'The ask', Component: Ask, autoMs: 12000,
    notes: '$100K in grants gets us to 40-400 paying. $1M pre-seed gets us to 4,000.' },
  { id: 'team', beat: 'The team', Component: Team, autoMs: 10000,
    notes: 'Built it, runs a business, sells in person. The raise pays for the first three hires.' },
  { id: 'close', beat: 'The close', Component: Close, autoMs: 12000,
    notes: 'Repeat the opening question. Answer it. Say the name. Leave the QR code up.' },
];
