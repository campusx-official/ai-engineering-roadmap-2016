/**
 * CampusX One course cross-links, per CLAUDE.md §10.
 *
 * This mapping is editorial, not parsed from the level files — it is exactly
 * the mapping given in the brief. `status: 'soon'` marks catalog items the
 * brief flags as unreleased. Confirm titles and anchors against the live
 * catalog before launch; anything not listed here simply renders no card.
 */

export interface Course {
  title: string;
  status?: 'live' | 'soon';
  /** Note shown under the title (e.g. the brief's "notes" qualifier). */
  note?: string;
  /** Direct course link. Falls back to the CampusX One pricing page. */
  url?: string;
  /** Where the course lives, when it is not a CampusX One catalog item. */
  source?: string;
  /**
   * When set, clicking the card asks whether the learner is a CampusX One
   * member before sending them anywhere: members go to `memberUrl`, everyone
   * else to `guestUrl`.
   */
  gate?: { memberUrl: string; guestUrl: string };
}

export const CAMPUSX_ONE_URL = 'https://learnwith.campusx.in/#cxo-pricing';
export const CAMPUSX_URL = 'https://learnwith.campusx.in/';

/** Python, Git & GitHub and SQL are all covered by the DSMP 2.0 course. */
const DSMP_URL =
  'https://learnwith.campusx.in/courses/Data-Science-Mentorship-Program-DSMP-20-653f50d1e4b0d2eae855480a';

/** The agentic-coding curriculum behind M0.6 — free, on YouTube. */
const AGENTIC_CODING_URL =
  'https://www.youtube.com/playlist?list=PLKnIA16_RmvaYH3poI0oJvbDF4zEvpq8W';

/** Members open the course in their CampusX dashboard; non-members are pointed at CampusX One. */
const memberGate = (memberUrl: string) => ({ memberUrl, guestUrl: CAMPUSX_ONE_URL });
const ACTIVE_COURSE = 'https://learnwith.campusx.in/t/u/activeCourses/';

export const coursesByLevel: Record<number, Course[]> = {
  0: [
    { title: 'Python', status: 'live', url: DSMP_URL, gate: memberGate(`${ACTIVE_COURSE}68131aa175c10911ed4a1571`) },
    { title: 'Git & GitHub', status: 'live', url: DSMP_URL, gate: memberGate(`${ACTIVE_COURSE}6835e7644ecea51b14a38eca`) },
    { title: 'SQL', status: 'live', url: DSMP_URL, gate: memberGate(`${ACTIVE_COURSE}6813a64f52e5360f6c0ea19a`) },
    {
      title: 'Docker',
      status: 'live',
      url: 'https://learnwith.campusx.in/courses/Docker-for-Machine-Learning-68a022773f7a067efc5df47e',
    },
    {
      title: 'Advanced FastAPI',
      status: 'live',
      url: 'https://learnwith.campusx.in/courses/FastAPI-6873cb2075f40c2715c809fe',
    },
    {
      title: 'Flask',
      status: 'live',
      url: 'https://learnwith.campusx.in/courses/Web-and-API-Development-using-Flask-6839ae3fb109825d2ca6526d',
    },
    {
      title: 'Agentic Coding using Claude Code',
      status: 'live',
      url: AGENTIC_CODING_URL,
      source: 'YouTube playlist',
    },
  ],
  1: [{ title: 'LLM 101', status: 'soon' }],
  2: [
    {
      title: 'GenAI using LangChain',
      status: 'live',
      gate: memberGate(`${ACTIVE_COURSE}6914618bbb9f4434b9a63317`),
    },
    {
      title: 'GenAI using Ollama',
      status: 'live',
      gate: memberGate('https://learnwith.campusx.in/courses/GenAI-using-Ollama-68eec843d5d88122b615c7f5'),
    },
    {
      title: 'GenAI using Gemini',
      status: 'live',
      gate: memberGate('https://learnwith.campusx.in/courses/Gemini-68bdfc5cf3c1fb6f1ccffa17'),
    },
  ],
  3: [
    {
      title: 'Prompt Engineering',
      status: 'live',
      gate: memberGate('https://learnwith.campusx.in/courses/Prompt-Engineering-69c6bfb7057c030804e79414'),
    },
  ],
  4: [
    {
      title: 'Advanced RAG',
      status: 'live',
      url: 'https://learnwith.campusx.in/courses/Advanced-RAG-69d8037290a183fe36833265',
    },
  ],
  5: [
    {
      title: 'LangGraph',
      status: 'live',
      url: 'https://www.youtube.com/watch?v=yC36gN-rqjo&list=PLKnIA16_RmvYsvB8qkUQuJmJNuiCUJFPL',
      source: 'YouTube playlist',
    },
    {
      title: 'CrewAI',
      status: 'live',
      url: 'https://learnwith.campusx.in/courses/Crew-AI-69429a87572d8008545948a0',
    },
    {
      title: 'Agno',
      status: 'live',
      url: 'https://learnwith.campusx.in/courses/Agno-6919701d4f18c62af9889827',
    },
    {
      title: 'MCP',
      status: 'live',
      url: 'https://www.youtube.com/watch?v=3_TN1i3MTEU&list=PLKnIA16_Rmva_oZ9F4ayUu9qcWgF7Fyc0',
      source: 'YouTube playlist',
    },
    { title: 'Building Multi-Agent Systems', status: 'soon' },
    {
      title: 'AI Agents using Google ADK',
      status: 'live',
      url: 'https://www.youtube.com/playlist?list=PLC9glLK7aJd4',
      source: 'YouTube playlist',
    },
    {
      title: 'Memory in LLMs',
      status: 'live',
      url: 'https://www.youtube.com/playlist?list=PLKnIA16_RmvbtL3dyYE7s-GFna48trwfK',
      source: 'YouTube playlist',
    },
  ],
  6: [
    {
      title: 'Context Engineering',
      status: 'live',
      url: 'https://learnwith.campusx.in/courses/Context-Engineering-6a685f079fdb4b9863274003',
    },
  ],
  7: [
    {
      title: 'LLM Evaluations',
      status: 'live',
      url: 'https://www.youtube.com/watch?v=6W92_t9FveA&list=PLEneLIDJFpcA',
      source: 'YouTube playlist',
    },
  ],
  8: [
    {
      title: 'AI Security & Guardrails',
      status: 'live',
      url: 'https://learnwith.campusx.in/courses/AI-Security--Guardrails-6ad0c6fb17f468ce3c894053',
    },
  ],
  9: [{ title: 'AI System Design', status: 'soon' }],
  10: [
    {
      title: 'LLMOps',
      status: 'live',
      url: 'https://learnwith.campusx.in/courses/Large-Language-Model-Operations--LLMOps-6ae5a578384da1c0291e95ea',
    },
  ],
  /* Level 12 is LLM 101 for the other modalities, so it maps to the same course. */
  12: [{ title: 'LLM 101', status: 'soon' }],
  15: [
    {
      title: 'AI Engineer Interview Prep',
      status: 'live',
      gate: memberGate(`${ACTIVE_COURSE}6aa3e8bbe3fb312a250aa9d3`),
    },
  ],
};

export const coursesFor = (level: number): Course[] => coursesByLevel[level] ?? [];

/**
 * Recommended reading. Deliberately separate from `Course`: these are not
 * CampusX catalog items, so they must not carry the "On CampusX One" label or
 * link to the pricing page. `url` is optional — a reference with no link still
 * renders, just without the outbound affordance.
 */
export interface Book {
  title: string;
  author: string;
  url?: string;
}

export const booksByLevel: Record<number, Book[]> = {
  9: [
    {
      title: 'AI Engineering',
      author: 'Chip Huyen',
      url: 'https://www.amazon.in/AI-Engineering-Building-Applications-Foundation/dp/9355426666',
    },
  ],
};

export const booksFor = (level: number): Book[] => booksByLevel[level] ?? [];
