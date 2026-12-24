/** Asset-free case-study content shared by the site and its public MCP tools. */

export type FlowStep = { actor: string; title: string; detail: string };

export type Matrix = {
  title: string;
  caption: string;
  columns: string[];
  rows: { label: string; cells: string[] }[];
};

export type ScreenRow = { label: string; value: string; tone?: "ok" | "warn" | "bad" };

export type ScreenState = {
  /** e.g. "Empty state", "Error state", "Review screen" */
  state: string;
  title: string;
  kind: "empty" | "error" | "review";
  headline: string;
  body?: string;
  rows?: ScreenRow[];
  /** First action is the primary one. */
  actions?: string[];
  notes: string[];
};

export type Decision = {
  kind: "Trade-off" | "AI guardrail";
  title: string;
  chosen: string;
  rejected: string;
  why: string;
  cost: string;
};

export type CaseStudy = {
  slug: string;
  project: string;
  summary: string;
  flowTitle: string;
  flow: FlowStep[];
  matrix?: Matrix;
  screens: ScreenState[];
  decision: Decision;
};

/** Order projects appear in everywhere: same order as the resume, then projects not on it. */
export const PROJECT_ORDER = [
  "FlyBack",
  "TAXXY",
  "Dalynox",
  "Arcade Hub",
  "Who's Dat!",
  "Schooler",
] as const;

export function inFeaturedOrder<T extends { name: string }>(projects: T[]): T[] {
  const rank = (name: string) => {
    const i = (PROJECT_ORDER as readonly string[]).indexOf(name);
    return i === -1 ? PROJECT_ORDER.length : i;
  };
  return [...projects].sort((a, b) => rank(a.name) - rank(b.name));
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "flyback",
    project: "FlyBack",
    summary:
      "Three groups touch every surrendered item — checkpoint employees, airport operations and the passenger. The product is mostly about who is allowed to do what, and when.",
    flowTitle: "From checkpoint bin to the passenger's hands",
    flow: [
      {
        actor: "Employee portal",
        title: "Log the item",
        detail: "Checkpoint staff photograph the item, attach a custody tag and record the flight.",
      },
      {
        actor: "Airport ops",
        title: "Review eligibility",
        detail: "Ops confirms the item is legal to return and approves or rejects it.",
      },
      {
        actor: "Passenger",
        title: "File a claim",
        detail: "The passenger describes the item and enters flight details to start recovery.",
      },
      {
        actor: "Airport ops",
        title: "Match and verify",
        detail: "Ops compares the claim against the logged item and checks identity.",
      },
      {
        actor: "Employee portal",
        title: "Release and close",
        detail: "Staff hand over or ship the item and the custody log is closed.",
      },
    ],
    matrix: {
      title: "Role permissions",
      caption: "Each role only sees the step it is accountable for.",
      columns: ["Airport ops", "Employee portal", "Passenger"],
      rows: [
        { label: "Log a surrendered item", cells: ["View", "Create", "—"] },
        { label: "Approve or reject eligibility", cells: ["Decide", "—", "—"] },
        { label: "Chain of custody log", cells: ["Full history", "Own entries", "Status only"] },
        { label: "Submit a recovery claim", cells: ["View", "—", "Create"] },
        { label: "Release or ship an item", cells: ["Approve", "Carry out", "—"] },
        { label: "Analytics", cells: ["Full", "—", "—"] },
      ],
    },
    screens: [
      {
        state: "Empty state",
        title: "Ops review queue",
        kind: "empty",
        headline: "No items waiting for review",
        body: "New items logged at a checkpoint appear here.",
        actions: ["View approved items"],
        notes: [
          "An empty queue reads as “all caught up”, not as a broken page.",
          "The one action points to the next most useful place instead of a dead end.",
        ],
      },
      {
        state: "Error state",
        title: "Employee — log an item",
        kind: "error",
        headline: "This custody tag is already in use",
        body: "Scan a new tag or open the existing record.",
        rows: [
          { label: "Custody tag", value: "FB-2041", tone: "bad" },
          { label: "Item photo", value: "Added", tone: "ok" },
          { label: "Flight", value: "Missing", tone: "warn" },
        ],
        actions: ["Scan new tag", "Open existing record"],
        notes: [
          "The error names the exact field and offers the two ways out.",
          "What the employee already entered stays on screen — nothing is retyped.",
        ],
      },
      {
        state: "Approval screen",
        title: "Ops — claim review",
        kind: "review",
        headline: "Claim vs. logged item",
        rows: [
          { label: "Description", value: "Matches", tone: "ok" },
          { label: "Flight and date", value: "Matches", tone: "ok" },
          { label: "Identity check", value: "Pending", tone: "warn" },
        ],
        actions: ["Approve release", "Request more info", "Reject"],
        notes: [
          "Claim and item sit side by side so the decision takes seconds.",
          "Approve stays unavailable until the identity check is complete.",
          "“Request more info” gives ops a third option besides yes or no.",
        ],
      },
      {
        state: "Status screen",
        title: "Passenger — recovery status",
        kind: "review",
        headline: "Your claim is under review",
        rows: [
          { label: "Claim received", value: "Done", tone: "ok" },
          { label: "Airport review", value: "In progress", tone: "warn" },
          { label: "Ready for return", value: "Not yet" },
        ],
        actions: ["Update contact details"],
        notes: [
          "Passengers see progress, never internal notes or staff names.",
          "Plain steps replace operations language like “custody” and “eligibility”.",
        ],
      },
    ],
    decision: {
      kind: "Trade-off",
      title: "A person approves every release",
      chosen: "Airport ops must approve each item before it leaves custody, even when a claim matches perfectly.",
      rejected: "Releasing automatically as soon as a claim matches the logged item.",
      why: "Handing an item to the wrong person is far worse than a slower return, and airports need a named approver in the custody record.",
      cost: "Returns take longer and ops carries a review queue.",
    },
  },
  {
    slug: "taxxy",
    project: "TAXXY",
    summary:
      "It began as an AI-enabled extraction and review workflow. The live version reads documents entirely in the browser tab. The design question was how to earn trust with private documents: keep them on the device, show where every figure came from, and delete everything at the end.",
    flowTitle: "From private file to checked figures",
    flow: [
      { actor: "User", title: "Start a session", detail: "No account or API key. A timer shows how long the session has left." },
      { actor: "User", title: "Add a document", detail: "A PDF, photo, Excel, CSV or text file up to 10 MB, or one of the example files." },
      { actor: "Browser", title: "Read it locally", detail: "Text is parsed in the tab. Scanned pages and photos go through OCR on the device." },
      { actor: "User", title: "Check the figures", detail: "Each date and amount links back to its page, sheet or row in the file." },
      { actor: "User", title: "Export and end", detail: "Download a report, then end the session and everything is deleted." },
    ],
    matrix: {
      title: "Where the data goes",
      caption: "Documents stay on the device. Only the topic of a news question goes out.",
      columns: ["Stays in the tab", "Leaves the device"],
      rows: [
        { label: "Uploaded documents", cells: ["Read and held in memory", "Never"] },
        { label: "Text recognition (OCR)", cells: ["Runs in the browser", "Never"] },
        { label: "Questions about a document", cells: ["Answered by searching it", "Never"] },
        { label: "News questions", cells: ["Checked for private details", "Topic only, to public sources"] },
        { label: "Exported reports", cells: ["Created in the browser", "Saved by the user"] },
      ],
    },
    screens: [
      {
        state: "Empty state",
        title: "Workspace — add a document",
        kind: "empty",
        headline: "Add a document",
        body: "PDF (text or scanned), photo, Excel, CSV or text, up to 10 MB.",
        actions: ["Choose a file", "Try an example file"],
        notes: [
          "Supported formats and the size limit are shown before anyone picks a file.",
          "Invented example files let a visitor try it without risking a real document.",
        ],
      },
      {
        state: "Error state",
        title: "Reading a photo",
        kind: "error",
        headline: "Couldn't read any text in this image",
        body: "Try a sharper, well-lit photo taken straight on.",
        actions: ["Try again"],
        notes: [
          "An unreadable file gets a plain explanation and a fix, never an invented figure.",
          "Text that OCR reads with low confidence is marked instead of hidden.",
        ],
      },
      {
        state: "Review screen",
        title: "Breakdown",
        kind: "review",
        headline: "text-invoice.pdf",
        rows: [
          { label: "Payment due · 2026-12-02", value: "Source A2", tone: "ok" },
          { label: "Subtotal · $1,234.56", value: "Source A1", tone: "ok" },
          { label: "Sales tax · $98.76", value: "Source A2", tone: "ok" },
          { label: "Invoice total · $1,333.32", value: "Source A2", tone: "ok" },
        ],
        actions: ["Breakdown", "Ask", "Export"],
        notes: [
          "Every figure carries a source tag that opens the exact passage it was copied from.",
          "Values are copied as written; nothing is estimated or added up.",
        ],
      },
      {
        state: "End state",
        title: "Session ended",
        kind: "review",
        headline: "Everything was deleted",
        rows: [
          { label: "Documents", value: "Gone", tone: "ok" },
          { label: "Answers and questions", value: "Gone", tone: "ok" },
        ],
        actions: ["Start a private session"],
        notes: [
          "Closing or reloading the tab, 15 idle minutes or 60 minutes in total also ends the session.",
          "Deletion is confirmed on screen, so the privacy promise is visible rather than assumed.",
        ],
      },
    ],
    decision: {
      kind: "Trade-off",
      title: "Read on the device, not with a cloud AI",
      chosen: "The public version reads documents with parsers and OCR in the browser, and copies figures exactly as written.",
      rejected: "Sending each document to an AI model through a server or a visitor's own API key.",
      why: "People hesitate to upload financial documents. Keeping files on the device removes that worry, along with accounts, keys and server costs.",
      cost: "It can't interpret a document the way a large model can, and OCR on long scans takes longer.",
    },
  },
  {
    slug: "dalynox",
    project: "Dalynox",
    summary:
      "Four kinds of users share responsibility for the same cold shipment. The design work was deciding who acts at each handoff, who gets alerted, and what each organization is allowed to see.",
    flowTitle: "From supplier to medical store",
    flow: [
      { actor: "Supplier", title: "Prepare the shipment", detail: "The supplier records the shipment and its required temperature range." },
      { actor: "Transporter", title: "Accept custody", detail: "The transporter confirms pickup, and responsibility moves with the goods." },
      { actor: "System", title: "Watch the temperature", detail: "A reading outside the range raises an alert for the people responsible." },
      { actor: "Medical store", title: "Receive and check", detail: "The store confirms the handoff and reviews any alerts from the trip." },
      { actor: "Administrator", title: "Oversee", detail: "Administrators manage organizations, roles and access." },
    ],
    matrix: {
      title: "Portal permissions",
      caption: "Each organization works with its own shipments, not everyone's.",
      columns: ["Supplier", "Transporter", "Medical store", "Administrator"],
      rows: [
        { label: "Create a shipment", cells: ["Create", "—", "—", "View"] },
        { label: "Custody handoff", cells: ["Hand over", "Accept, hand over", "Accept", "View"] },
        { label: "Temperature alerts", cells: ["Own shipments", "In custody", "Incoming", "All"] },
        { label: "Organizations and roles", cells: ["—", "—", "—", "Manage"] },
      ],
    },
    screens: [
      {
        state: "Empty state",
        title: "Transporter — pickups",
        kind: "empty",
        headline: "No pickups assigned",
        body: "Shipments ready for you to collect appear here.",
        actions: ["View past deliveries"],
        notes: [
          "Each portal opens on the one task its role is there to do.",
          "An empty list explains what will show up instead of looking broken.",
        ],
      },
      {
        state: "Alert state",
        title: "Shipment — temperature alert",
        kind: "error",
        headline: "Temperature out of range",
        body: "Check the shipment before the next handoff.",
        rows: [
          { label: "Custody", value: "Transporter", tone: "warn" },
          { label: "Temperature", value: "Out of range", tone: "bad" },
        ],
        actions: ["Record action taken", "Contact supplier"],
        notes: [
          "The alert names who holds the shipment, so it is clear who should act.",
          "The problem stays attached to the shipment for the next person to see.",
        ],
      },
      {
        state: "Review screen",
        title: "Medical store — confirm handoff",
        kind: "review",
        headline: "Confirm delivery",
        rows: [
          { label: "Shipment", value: "Matches", tone: "ok" },
          { label: "Custody record", value: "Complete", tone: "ok" },
          { label: "Temperature alerts", value: "1 to review", tone: "warn" },
        ],
        actions: ["Accept handoff", "Report a problem"],
        notes: [
          "Alerts from the trip are shown before the store accepts, not after.",
          "Both sides of a handoff are recorded, so custody is never unclear.",
        ],
      },
    ],
    decision: {
      kind: "Trade-off",
      title: "Four portals instead of one shared dashboard",
      chosen: "Each role gets its own portal, and data access is limited to the user's organization.",
      rejected: "One dashboard for everyone with extra controls hidden by role.",
      why: "Suppliers, transporters and stores do different jobs and belong to different organizations. Separate portals keep each task short and keep one organization's data away from another.",
      cost: "There are more screens to design and keep consistent.",
    },
  },
  {
    slug: "arcade-hub",
    project: "Arcade Hub",
    summary:
      "A team project for EECS 581. My part was the frontend: game interfaces, navigation, the contextual chatbot and a Breakout game.",
    flowTitle: "A player's path through the hub",
    flow: [
      { actor: "Hub", title: "Pick a game", detail: "The home screen lists every game in one place." },
      { actor: "Game", title: "Play", detail: "Each game opens with the same controls for pause and exit." },
      { actor: "Chatbot", title: "Ask for help", detail: "The chatbot answers in the context of the game being played." },
      { actor: "Hub", title: "Return", detail: "One consistent way back to the hub from anywhere." },
    ],
    matrix: {
      title: "Contribution map",
      caption: "What I built, and what was shared across the team.",
      columns: ["My part", "With the team"],
      rows: [
        { label: "Game interfaces and navigation", cells: ["Built, incl. my own frontend draft", "Feature integration"] },
        { label: "Contextual chatbot", cells: ["Integrated", "—"] },
        { label: "Breakout game", cells: ["Built in Python / Pygame", "—"] },
        { label: "Software architecture", cells: ["—", "Collaborated"] },
        { label: "Testing", cells: ["—", "Functional testing via GitHub branches"] },
      ],
    },
    screens: [
      {
        state: "Start state",
        title: "Breakout — before the first serve",
        kind: "empty",
        headline: "Press space to launch",
        body: "Move the paddle with the arrow keys.",
        actions: ["Start"],
        notes: [
          "Controls are shown before play begins, so nobody loses a life learning them.",
          "The game waits for the player instead of starting on a timer.",
        ],
      },
      {
        state: "Error state",
        title: "Chatbot — no answer",
        kind: "error",
        headline: "I can't help with that here",
        body: "Try asking about the game you're playing.",
        actions: ["Show game controls", "Back to hub"],
        notes: [
          "A question outside the current game gets a clear redirect, not a guess.",
          "Suggested actions keep the player moving.",
        ],
      },
      {
        state: "End state",
        title: "Breakout — game over",
        kind: "review",
        headline: "Game over",
        rows: [
          { label: "Score", value: "Shown" },
          { label: "Lives", value: "0", tone: "bad" },
        ],
        actions: ["Play again", "Back to hub"],
        notes: [
          "Replay is the primary action; leaving is always one step away.",
          "The same two exits appear at the end of every game.",
        ],
      },
    ],
    decision: {
      kind: "Trade-off",
      title: "A chatbot that knows which game you're in",
      chosen: "The chatbot answers in the context of the current game.",
      rejected: "One general-purpose chatbot for the whole hub.",
      why: "A player mid-game wants help with that game. Context keeps answers short and relevant.",
      cost: "The chatbot is less useful for broad questions about the platform.",
    },
  },
  {
    slug: "whos-dat",
    project: "Who's Dat!",
    summary:
      "A prototype that identifies animals from uploaded audio. Most of the design work went into the moments when the recording or the AI doesn't cooperate.",
    flowTitle: "From a sound to a species",
    flow: [
      { actor: "User", title: "Upload audio", detail: "The user adds a recording of an animal call." },
      { actor: "AI", title: "Identify", detail: "The recording is analysed for a species match." },
      { actor: "App", title: "Show the result", detail: "The match is shown with a confidence level and species information." },
      { actor: "App", title: "Save to history", detail: "Each identification is kept for later." },
    ],
    screens: [
      {
        state: "Empty state",
        title: "History",
        kind: "empty",
        headline: "No identifications yet",
        body: "Sounds you identify are saved here.",
        actions: ["Upload a sound"],
        notes: [
          "The empty history points straight to the app's core action.",
          "Short copy that reads at a glance outdoors.",
        ],
      },
      {
        state: "Error state",
        title: "Upload",
        kind: "error",
        headline: "That recording is too short",
        body: "Add a longer clip so the sound can be identified.",
        actions: ["Choose another file"],
        notes: [
          "The message says what to do differently, not just what went wrong.",
          "The fix is one tap away on the same screen.",
        ],
      },
      {
        state: "Result screen",
        title: "Identification",
        kind: "review",
        headline: "Species match",
        rows: [
          { label: "Match", value: "Found", tone: "ok" },
          { label: "Species info", value: "Available", tone: "ok" },
          { label: "Saved to history", value: "Yes", tone: "ok" },
        ],
        actions: ["View history", "Identify another"],
        notes: [
          "The result leads with the answer, then the detail.",
          "Saving happens automatically — there is no save button to forget.",
        ],
      },
      {
        state: "Uncertain state",
        title: "Identification — no clear match",
        kind: "error",
        headline: "We're not sure what that was",
        body: "Background noise can make sounds hard to identify.",
        actions: ["Try another clip", "Save anyway"],
        notes: ["An honest “not sure” replaces a confident wrong answer."],
      },
    ],
    decision: {
      kind: "AI guardrail",
      title: "Say “not sure” instead of guessing",
      chosen: "When the AI has no clear match, the app says so and offers to try another clip.",
      rejected: "Always showing the closest species, however weak the match.",
      why: "A wrong identification teaches the user something false, and one bad answer is enough to stop trusting the app.",
      cost: "Some uploads end without an answer.",
    },
  },
  {
    slug: "schooler",
    project: "Schooler",
    summary:
      "One product with five surfaces. The design problem was making them feel like a single place rather than five tools sharing a login.",
    flowTitle: "A student's path through one assignment",
    flow: [
      {
        actor: "Dashboard",
        title: "See what's due",
        detail: "The day starts with deadlines and unread messages across every course.",
      },
      {
        actor: "Course workspace",
        title: "Open the assignment",
        detail: "Files, instructions and discussion for that course live together.",
      },
      {
        actor: "AI Study Assistant",
        title: "Get unstuck",
        detail: "The student asks about the material without leaving the course.",
      },
      {
        actor: "Study groups",
        title: "Work with classmates",
        detail: "A group forms around the course and shares notes.",
      },
      {
        actor: "Messaging",
        title: "Follow up",
        detail: "Questions go to classmates in the same place, tied to the course.",
      },
    ],
    matrix: {
      title: "Surface map",
      caption: "Every surface has to earn its place by replacing a tool students already juggle.",
      columns: ["Replaces", "Main action"],
      rows: [
        { label: "Dashboard", cells: ["Canvas + calendar", "See what's due today"] },
        { label: "Course workspaces", cells: ["Canvas + shared drives", "Open files and assignments"] },
        { label: "Messaging", cells: ["Email + group chats", "Message classmates by course"] },
        { label: "AI Study Assistant", cells: ["Separate AI tabs", "Ask about course material"] },
        { label: "Study groups", cells: ["Ad-hoc group chats", "Form a group, share notes"] },
      ],
    },
    screens: [
      {
        state: "Empty state",
        title: "Dashboard — new student",
        kind: "empty",
        headline: "Add your first course",
        body: "Your deadlines, messages and groups show up here once you join a course.",
        actions: ["Add a course"],
        notes: [
          "A first-time dashboard explains what will appear rather than showing blank widgets.",
          "One action only — everything else in the product depends on having a course.",
        ],
      },
      {
        state: "Error state",
        title: "Messaging",
        kind: "error",
        headline: "Message not sent",
        body: "You're offline. Your draft is saved.",
        rows: [{ label: "Draft", value: "Saved", tone: "ok" }],
        actions: ["Try again", "Keep as draft"],
        notes: [
          "The first thing a student needs to know is that their words are not lost.",
          "Retry sits next to the message, not in a banner at the top of the page.",
        ],
      },
      {
        state: "Review screen",
        title: "AI Study Assistant",
        kind: "review",
        headline: "Explanation with course sources",
        rows: [
          { label: "Answer type", value: "Explanation", tone: "ok" },
          { label: "Based on", value: "Course material", tone: "ok" },
          { label: "Label", value: "AI-generated", tone: "warn" },
        ],
        actions: ["Quiz me on this", "Open the source"],
        notes: [
          "Every answer is labelled as AI-generated and points back to course material.",
          "Follow-up actions push toward practice, not copy-paste.",
        ],
      },
      {
        state: "Loaded state",
        title: "Assignments",
        kind: "review",
        headline: "This week",
        rows: [
          { label: "Lab report", value: "Due today", tone: "bad" },
          { label: "Problem set 4", value: "Due Friday", tone: "warn" },
          { label: "Reading response", value: "Submitted", tone: "ok" },
        ],
        actions: ["Open assignment"],
        notes: [
          "Urgency is shown with a label and colour together, never colour alone.",
          "Submitted work stays visible so students can confirm it went through.",
        ],
      },
    ],
    decision: {
      kind: "AI guardrail",
      title: "The assistant teaches, it doesn't hand in",
      chosen: "The AI Study Assistant explains concepts, quizzes the student and points to course material.",
      rejected: "A general chatbot that writes finished answers to assignment prompts.",
      why: "The product is for learning. An assistant that completes assignments would undermine trust with the instructors the platform depends on.",
      cost: "It feels less magical in a first demo than a write-it-for-me button.",
    },
  },
];

export function caseStudyForProject(name: string) {
  return CASE_STUDIES.find((study) => study.project === name);
}

export function caseStudyBySlug(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
