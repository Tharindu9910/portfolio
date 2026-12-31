/**
 * projects.js — Single source of truth for all project data.
 * Add a new object to this array to create a new project page.
 */

// Update this whenever the site content changes — shown in the footer.
export const LAST_UPDATED = "DEC 2026";

export const PROJECTS = [
  {
    id: "warehouse-wms",
    caseNumber: 1,
    title: "<accent>WAREHOUSE</accent> WORKFLOW PLATFORM",
    shortTitle: "Warehouse Workflow",
    tagline:
      "An event-sourced workflow platform that tracks every purchase order through 11 stages and 9 operational teams of a third-party logistics warehouse, replacing Excel tracking, a partial in-house tool and printed pick sheets marked up by hand with live tablet, desktop and overhead-screen workflows",
    role: "Software Engineer (Team Member)",
    timeline: "2026",
    techStack: ["Python", "FastAPI", "SQLAlchemy (async)", "PostgreSQL", "React", "TypeScript", "WebSockets", "RabbitMQ", "Docker", "Cloud Run"],
    heroImage: {
      src: "/projects/warehouse/workflow.svg",
      alt: "Purchase order workflow across warehouse teams",
    },
    architecture: {
      body: [
        "Before the platform, the workflow was split across Excel spreadsheets, a small in-house system that covered only one part of the process, and printed pick sheets that operators marked up with a pen. No single place showed where a purchase order sat on the floor. The platform gives every team the same lifecycle — <accent>Queue → Accepted → Ongoing → Finished</accent> — on tablet operator screens, desktop control panels, overhead TV boards and reports, all updated live over WebSockets.",
        "The backend is split into three services: a FastAPI <accent>api</accent> that runs the workflow engine and serves REST and WebSocket traffic, a <accent>worker</accent> that consumes RabbitMQ for notifications and background jobs, and an <accent>integration</accent> service that is the only component allowed to reach the internet. State is <accent>event-sourced</accent>: nothing is updated in place, every action is appended to an events table in PostgreSQL and current state is rebuilt by replaying it. The stages, their routing rules, preconditions and escalations live in a versioned <accent>YAML workflow definition</accent>, so changing the process is a config change, not a code change.",
      ],
    },
    techinical_decisions: {
      body: [
        "<accent>Partial releases.</accent> The unit that moves through the floor is a release of a purchase order, not the order itself, and the PO status is a rollup over its releases. One order can be in Pick, Split and Loading at the same time — the way the warehouse really works.",
        "<accent>Undo by appending, never deleting.</accent> Reversing a bad planning upload writes compensating events instead of UPDATE or DELETE, and a test asserts it. If the floor has already started the work, undo raises a reconciliation task instead of silently rewriting history.",
        "<accent>Idempotent spreadsheet ingest.</accent> During the parallel run, planning data still arrives as spreadsheets. Uploads are keyed by file hash, so a re-upload never creates duplicate work.",
        "<accent>Ping, then re-fetch.</accent> The server pushes a lightweight \"changed\" signal over WebSockets and screens re-fetch with debouncing, rather than streaming full payloads — keeping dozens of tablets and TV boards consistent with one source of truth. Workflow preconditions run through a whitelisted expression evaluator, never eval.",
      ],
      image: {
        src: "/projects/warehouse/architecture.svg",
        alt: "System architecture: React clients, FastAPI api service, PostgreSQL event store, RabbitMQ worker and integration service",
      },
    },
    contributions: [
      { title: "Requirements gathering", body: "Took part in requirements and planning meetings, translating operational pain points into system requirements." },
      { title: "Carton weight verification", body: "A FastAPI webhook service validating scale scans against per-carton baselines within a configurable tolerance — atomic, out-of-order-safe writes feeding live bay screens, quarantine for unregistered scales, config changes without redeploys, an offline test suite and a CLI simulator, on Cloud Run with structured logging." },
      { title: "Live bay screens", body: "React and TypeScript bay, carton-journey and history screens subscribed to Firebase RTDB against a 2-second scan-to-screen target, with the data layer isolated in one module so a future Azure move is a swap, not a rewrite." },
      { title: "Tablet operator screens", body: "React and TypeScript screens taking work from queue to finished, with hold and rollback — plus an FCA result flow requiring server-validated auditors and a sample size, and a done-PO drawer with result tabs, batch search and CSV export." },
      { title: "Bulk actions at floor scale", body: "Replaced a single 20–50s request that operators kept resubmitting with batches of 20, live progress, a single-run guard and a summary of every refused PO and why — while the backend replays each PO's state once instead of three times." },
      { title: "Team reports & exports", body: "FastAPI and PostgreSQL reports in the floor's local timezone with date windows, completions counted once per release per day, a filterable completed-PO list with streamed CSV and Excel export, and a guard so a slow response never overwrites a newer one." },
      { title: "Spreadsheet ingest integrity", body: "Fixed the planning-file parser to keep real availability over 0% duplicate snapshots and to read \"required/available\" size cells (910/910 rows), with a dry-run-first backfill script and a PO × upload readiness report with per-upload deltas and CSV export." },
    ],
    gallery: [],
    challenges: [
      {
        num: "01",
        title: "Running Beside the Old Process",
        body: "The platform goes live team by team while spreadsheets keep running. Idempotent uploads, reversible undo and reconciliation tasks keep both worlds consistent, so a team can adopt it without the rest of the floor changing how it works.",
      },
      {
        num: "02",
        title: "Live Screens Under Load",
        body: "Dozens of tablets and TV boards refresh at the same moment. A lighter endpoint, a short shared replay cache, a fallback poll and a warm minimum instance keep every screen responsive under peak floor activity.",
      },
      {
        num: "03",
        title: "Out-of-Order Scale Data",
        body: "Floor scales post weights over webhooks with no ordering guarantee. Writes are atomic and order-safe, and scans from unknown scales are quarantined rather than dropped — no data loss, no wrong reading on a bay screen.",
      },
    ],
    challengeImage: {
      src: "/projects/warehouse/workflow.svg",
      alt: "Purchase order workflow across warehouse teams with supervisor escalation",
    },
    metrics: [
      { value: "<1s", label: "Live Update Target" },
      { value: "0", label: "Destructive Writes" },
      { value: "11", label: "Stages Across 9 Teams" },
    ],
  },
  {
    id: "lumina",
    caseNumber: 2,
    title: "<accent>VOICE AI</accent> & FACIAL ENGINE",
    shortTitle: "Lumina Voice & Face",
    tagline:
      "The real-time voice agent and facial animation engine I built as one component of Lumina, a larger client platform. Users just talk, in any of 97 languages, and a 3D avatar answers with live lip-sync, emotion and gaze driven by the AI's streaming speech.",
    role: "Software Engineer — Voice Agent & Facial Engine (Lumina)",
    timeline: "2026",
    techStack: ["TypeScript", "React", "three.js", "Web Audio API", "Web Workers", "Gemini Live API", "Python", "FastAPI", "SQLModel", "PostgreSQL", "Cloud Run"],
    heroImage: {
      src: "/projects/lumina/card.svg",
      alt: "Audio waveform turning into facial animation channels",
    },
    architecture: {
      body: [
        "Every design choice starts from <accent>latency</accent>. Audio streams directly between the browser and the <accent>Gemini Live API</accent> with no server relay — relaying would have added roughly 280ms to every turn. The FastAPI backend only mints <accent>short-lived, single-use ephemeral tokens</accent> with the session configuration locked server-side, so the browser can talk to the model but cannot change who the model is. Nothing on the voice path is ever awaited, and a cold start can only ever land on the token request, never mid-conversation.",
        "Around that hot path the backend does the operational work: <accent>versioned prompts</accent> with an admin console (edit, history, restore), hashed API keys with origin allowlists and per-minute and monthly quotas, a transcript and metrics ingest that answers 202 immediately and is written in batches by a background writer, and <accent>per-turn cost tracking</accent> priced from the provider's real usage data. A WebSocket side channel streams the rolling transcript to a lightweight \"director\" model that returns affect and gaze cues for the face.",
      ],
    },
    techinical_decisions: {
      body: [
        "<accent>Phoneme-anchored lip-sync.</accent> Text supplies which sound is spoken; audio supplies when. Server-side grapheme-to-phoneme produces IPA phones, and a duration-explicit semi-Markov Viterbi forced aligner places them on the streaming audio. If alignment fails the engine degrades gracefully — acoustic-only, then neutral — instead of freezing the mouth.",
        "<accent>A mixer, not layers fighting each other.</accent> No layer writes final values. Lip-sync, emotion, gaze, blink and idle each contribute to 167 facial channels, and per-channel policies (additive-clamped, reflex-max, speech-dominant) resolve conflicts before constraints and spring smoothing — so a smile never breaks a lip closure.",
        "<accent>Avatar independence.</accent> The engine contains no three.js and no avatar-specific code. It talks to an AvatarAdapter contract, runs headless in Node, and every tunable lives in calibration data — a new character needs an adapter and a calibration file, not an engine change.",
        "<accent>Real-time discipline.</accent> The engine runs at 60Hz with zero per-frame allocation (preallocated typed arrays, dirty masks). Timing is sampled from the audio clock, not accumulated frame time, so the mouth never drifts from the voice. The debug UI reads a shared bus at 20Hz, keeping React off the hot path entirely.",
      ],
      image: {
        src: "/projects/lumina/architecture.svg",
        alt: "Architecture: browser streams audio directly to the Gemini Live API; FastAPI backend issues ephemeral tokens and handles prompts, keys, quotas, transcripts and cost",
      },
    },
    contributionsTitle: "Engineering Range",
    contributions: [
      { title: "Real-Time Audio & DSP", body: "16kHz PCM capture, gapless 24kHz playback scheduling, FFT feature extraction in a Web Worker ahead of playback, and VAD turn-taking tuned against latency budgets." },
      { title: "Speech & Linguistics", body: "IPA phonemization, a viseme taxonomy, coarticulation modelling with per-viseme resistance, and a forced aligner that works on streaming speech in any language." },
      { title: "3D Graphics & Animation", body: "three.js morph targets and bone routing, plus GLB tooling that inventories a rig, measures mouth and eye geometry in millimetres, and shrinks the model from 142 MiB to ~17 MB." },
      { title: "AI Integration", body: "Gemini Live API sessions with ephemeral tokens, a secondary director model for affect and gaze, context compression for long conversations, and latency-first configuration." },
      { title: "Backend & Data", body: "FastAPI and SQLModel services: prompt versioning with an admin UI, API keys and quotas, and a non-blocking transcript and metrics pipeline on PostgreSQL." },
      { title: "Cloud & Cost", body: "Cloud Run with secrets in Secret Manager, and per-turn cost reconciliation against the provider's billing data." },
      { title: "Automated Testing", body: "A 780-test suite covering latency, articulation accuracy and interrupt handling." },
    ],
    gallery: [],
    challenges: [
      {
        num: "01",
        title: "The Mouth Wasn't Speaking",
        body: "An early lip-sync looked busy but wrong. Measuring mouth aperture from rendered frames showed movement peaking around 1Hz while syllables arrive at 4–6Hz. That finding drove the rebuild around phoneme anchoring and coarticulation.",
      },
      {
        num: "02",
        title: "Interruptions Mid-Word",
        body: "When a user cuts in, audio playback, the viseme timeline and the five-state conversation machine all reset together, so the avatar stops speaking mid-word and visibly starts listening instead of mouthing words that were never played.",
      },
      {
        num: "03",
        title: "Animation State Bugs",
        body: "The three.js animation mixer snapped the rig back to a T-pose between clips — fixed by posing it at the clip's first keyframe before playback. A state-machine fall-through made the avatar look away mid-sentence; gaze is now driven explicitly per conversation state.",
      },
    ],
    challengeImage: {
      src: "/projects/lumina/engine.svg",
      alt: "Facial performance engine pipeline from audio and transcript to avatar adapter",
    },
    metrics: [
      { value: "97", label: "Languages" },
      { value: "60Hz", label: "Facial Performance" },
      { value: "~280ms", label: "Saved per Turn" },
    ],
  },
  {
    id: "epitoni",
    caseNumber: 3,
    title: "<accent>EPITONI</accent> SAAS PLATFORM",
    shortTitle: "Epitoni SaaS",
    tagline:
      "A serverless customer-engagement platform that lets local businesses publish promotions, run loyalty programs and reach opted-in customers — matched by interest through a Neo4j graph of tags. Live on the App Store and Google Play.",
    role: "Full Stack Developer (Primary Engineer)",
    timeline: "14 Months (Aug 2024 - Sep 2025)",
    techStack: ["React", "Redux Toolkit", "Python", "Cloud Functions", "API Gateway", "Firestore", "Neo4j", "Firebase Auth"],
    heroImage: {
      src: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1400&q=80",
      alt: "Abstract 3D network nodes with glowing gold paths on dark background",
    },
    architecture: {
      body: [
        "Epitoni is fully <accent>serverless</accent> on Google Cloud. A React business portal and a customer mobile app call a single <accent>API Gateway</accent> (OpenAPI 2.0 with Firebase JWT auth), which routes to 77 small Python Cloud Functions grouped by domain — auth, promotions, credits, loyalty, groups, get-notified, check-ins, interest graph and messaging — each deployed and scaled independently.",
        "Persistence is polyglot: <accent>Firestore</accent> holds transactional data split across 11 domain databases, while <accent>Neo4j Aura</accent> holds the interest graph that drives targeting. Functions also call each other — a promotion push calls the Credits service to check and deduct its fee, and OTP validation calls the graph service to create the new user's node.",
      ],
    },
    techinical_decisions: {
      body: [
        `Epitoni's targeting depends on an interest graph. Businesses, promotions and customers are tagged (malls, hobbies, shopping preferences) and linked in Neo4j, so "which offers are relevant to this user?" is a single Cypher traversal instead of an expensive multi-join query.`,
        `Main node types: (:User), (:Business), (:Promotion) and (:Tag). Main relationships: FOLLOWS, LOCKED, POSTED and tag links.`,
        `Graph writes are idempotent — tags and relationships use Cypher MERGE, so repeated calls never duplicate nodes or edges. A user's graph node is created as soon as their OTP sign-up is validated.`,
        `Only relationship-critical data lives in the graph. Profiles, promotions, loyalty points and logs stay in Firestore — keeping queries fast and the schema focused.`,
      ],
      image: {
        src: "/projects/epitoni/neo4j-graph.png",
        alt: "Graph database visualization with interconnected nodes and relationships",
      },
    },

    gallery: [
      {
        src: "/projects/epitoni/login.avif",
        alt: "Epitoni business portal sign-in screen",
        title: "Business Portal Sign-In",
        caption: "Email and Google sign-in backed by Firebase Authentication.",
      },
      {
        src: "/projects/epitoni/home.png",
        alt: "Epitoni business portal home page",
        title: "Business Portal Home",
        caption: "Entry point to register businesses, manage listings and create customer groups.",
      },
      {
        src: "/projects/epitoni/businessList.png",
        alt: "Grid of registered businesses with status badges",
        title: "Business Listings",
        caption: "All businesses an owner manages, with active and suspended status.",
      },
      {
        src: "/projects/epitoni/businessInfo.png",
        alt: "Business profile with promotion credits and promotions",
        title: "Promotions & Credits",
        caption: "General, personalized and spontaneous promos, paid for with pay-per-push credits.",
      },
      {
        src: "/projects/epitoni/dashboard1.png",
        alt: "Analytics dashboard with donut charts for promotion engagement",
        title: "Analytics Dashboard",
        caption: "Promotion locks, clicks and referral sources visualized with Nivo charts.",
      },
      {
        src: "/projects/epitoni/dashboard2.png",
        alt: "Line charts of follower growth and business clicks over time",
        title: "Growth Trends",
        caption: "Follower growth and business clicks tracked over time.",
      },
      {
        src: "/projects/epitoni/api1.png",
        alt: "Loyalty points API console with secret keys",
        title: "Loyalty Points API",
        caption: "Businesses manage API secrets and add or redeem customer points from their own systems.",
      },
      {
        src: "/projects/epitoni/api2.avif",
        alt: "Add Points API request and JSON response",
        title: "Try the API",
        caption: "Interactive console to send EARN requests and inspect the JSON response.",
      },
      {
        src: "/projects/epitoni/api3.png",
        alt: "Add Points API usage guide",
        title: "API Guide",
        caption: "Plain-language guide to required inputs and returned transaction data.",
      },
      {
        src: "/projects/epitoni/api4.jpg",
        alt: "Add Points API reference with endpoint, headers and JWT payload",
        title: "API Reference",
        caption: "Endpoint, headers and JWT payload for authenticated Cloud Function calls.",
      },
    ],
    challenges: [
      {
        num: "01",
        title: "Service-to-Service Billing",
        body: "Every promotion push had to be paid for. The push service calls the Credits service to check the business's balance and deduct its fee, handling FREE versus paid credit types and returning clear errors when the balance is insufficient.",
      },
      {
        num: "02",
        title: "Consistency Across 77 Functions",
        body: "Each function verifies the Firebase token, validates input with Pydantic models that reject unknown fields, raises typed errors and writes structured Cloud Logging. That common code was copied into each function — a shared package and a CI/CD pipeline are the next step.",
      },
    ],
    challengeImage: {
      src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900&q=80",
      alt: "Complex data structures with glowing network architecture",
    },
    metrics: [
      { value: "77", label: "Serverless Cloud Functions" },
      { value: "11", label: "Firestore Databases" },
      { value: "~50K", label: "Lines of Code Shipped" },
    ],
  },

  {
    id: "neo-ji-agentic-ai",
    caseNumber: 4,
    title: "<accent>NEO-JI</accent> AGENTIC AI",
    shortTitle: "Agentic AI",
    tagline:
      "A tool-calling AI support agent for a card and account business. Customers can check a card's status, block a card or report it lost over web chat, WhatsApp and voice, with security checks that run in code, not in the prompt.",
    role: "Full Stack Engineer",
    timeline: "2025",
    techStack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "OpenAI API",
      "Claude API",
      "Preact",
      "Shadow DOM",
      "WebSockets",
      "JWT",
      "Deepgram",
      "WhatsApp Cloud API",
      "pytest",
    ],
    heroImage: {
      src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80",
      alt: "Abstract circuit board visualization in dark tones",
    },
    architecture: {
      body: [
        "Neo-Ji has two layers: a lightweight chat widget that embeds in any website, and a <accent>FastAPI</accent> backend that runs the agent, its tools and the customer's session.",
        "The widget is built with <accent>Preact</accent> and uses <accent>Shadow DOM</accent> to isolate its styles from the host page. Site owners add it with a <accent>single script tag</accent>, with no build step or framework required.",
        "The backend holds <accent>WebSocket</accent> connections for live chat, uses <accent>Deepgram</accent> for voice and connects to the <accent>WhatsApp Cloud API</accent>. The agent loop is written by hand behind a <accent>provider-neutral interface</accent>, with limits on steps and time.",
        "<accent>PostgreSQL</accent> replaced an earlier Firestore backend. It also runs the WhatsApp job queue, so no separate message broker is needed.",
      ],
    },
    techinical_decisions: {
      body: [
        "<accent>Guardrails in code, not the prompt.</accent> Account tools need a verified session, and the code checks it before a tool runs. Whatever a user talks the model into saying, it cannot skip that check.",
        "<accent>Every tool call is recorded.</accent> Calls are written to an append-only audit log, so there is a record of what the agent did.",
        "<accent>A queue inside PostgreSQL.</accent> WhatsApp jobs are claimed using SKIP LOCKED leases and retried with backoff, so workers never pick up the same job at once and failed jobs are tried again.",
        "<accent>Preact and Shadow DOM for the widget.</accent> Preact keeps the embed small, and Shadow DOM keeps the host page's stylesheet from breaking the widget, or the widget from breaking the page.",
      ],
    },
    gallery: [
      {
        src: "/projects/widget/w2-center.png",
        alt: "Neo-Ji chat widget",
        title: "Chat Widget",
        caption: "The embeddable support widget.",
      },
    ],
    challenges: [
      {
        num: "01",
        title: "Letting an AI Touch Accounts",
        body: "Blocking a card is a real action, so a persuasive message must never be enough to trigger it. Permission checks sit in the tool layer, outside the model's control, and every call is logged.",
      },
      {
        num: "02",
        title: "Testing a Model-Driven System",
        body: "Live model replies vary from run to run, which makes tests unreliable. About 170 pytest tests use a scripted model against a real PostgreSQL database, so the agent loop, tools and queue are tested the same way every time. CI adds static analysis and secret scanning.",
      },
    ],
    challengeImage: {
      src: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=900&q=80",
      alt: "Abstract data flow visualization",
    },
    metrics: [
      { value: "~170", label: "Automated Tests" },
      { value: "3", label: "Channels: Web, WhatsApp, Voice" },
      { value: "100%", label: "Tool Calls Audit-Logged" },
    ],
  },

  {
    id: "realtime-messaging-mqtt",
    caseNumber: 5,
    title: "<accent>Real-Time</accent> Messaging System",
    shortTitle: "MQTT Chat Backend",
    tagline:
      "Low-latency, encrypted, production-grade chat infrastructure built on MQTT and Google Cloud.",
    role: "Tech Lead & Backend Architect",
    timeline: "2025",
    techStack: [
      "MQTT (Mosquitto)",
      "Google Compute Engine",
      "Google Cloud Run",
      "Python",
      "Flutter",
      "Firebase Authentication",
      "Firestore",
      "ECC + AES Cryptography",
      "TLS (port 8883)",
    ],
    heroImage: {
      src: "",
      alt: "MQTT real-time messaging system architecture on Google Cloud",
    },
    architecture: {
      body: [
        "The system is built on a <accent>publish-subscribe model</accent> using the <accent>MQTT protocol</accent>, chosen for its lightweight footprint and low-latency characteristics ideal for mobile chat applications.",

        "A <accent>Mosquitto MQTT broker</accent> is deployed on <accent>Google Compute Engine</accent> with a high-availability configuration, serving as the central message routing layer for all client communication.",

        "Mobile clients (Flutter — iOS and Android) connect to the broker over MQTT with <accent>TLS</accent> on port 8883, ensuring <accent>transport-level security</accent> for all connections.",

        "Topics are structured as <accent>users/{userId}/inbox</accent>, enabling direct message delivery to individual user inboxes with clean separation between conversations.",

        "A <accent>Python-based microservice</accent> deployed on <accent>Google Cloud Run</accent> acts as the backend API layer, handling message publishing, topic management, and business logic via REST endpoints.",

        "<accent>Firebase Authentication</accent> is used on the client side to manage user identity and secure access before any broker interaction.",

        "All messages are persisted to <accent>Firestore</accent>, providing a reliable message history layer decoupled from the broker's transient delivery model.",
      ],
    },
    techinical_decisions: {
      body: [
        "MQTT was chosen over WebSockets or HTTP long-polling due to its native pub-sub model, minimal protocol overhead, and proven performance in mobile-first, real-time communication scenarios.",
        "Mosquitto was selected as the broker for its lightweight resource footprint, mature TLS support, and straightforward deployment on Compute Engine without managed service overhead.",
        "Cloud Run was used for the microservice layer to keep the backend stateless and auto-scalable, avoiding the cost of always-on compute for API operations.",
        "The topic schema users/{userId}/inbox was deliberately kept flat and user-centric to simplify subscription management on mobile clients and avoid over-engineering topic hierarchies.",
        "Hybrid ECC + AES encryption was chosen for end-to-end security — ECC provides efficient asymmetric key exchange without the overhead of RSA, while AES handles fast symmetric encryption of message payloads, making the scheme both secure and performant on mobile devices.",
        "Firestore was selected as the persistence layer for its real-time sync capabilities, schemaless flexibility, and native integration with the Firebase ecosystem already used for authentication.",
      ],
      image: {
        src: "/projects/chat/chat-architecture.png",
        alt: "Technical architecture decision diagram for MQTT messaging system",
      },
    },
    gallery: [],
    challenges: [
      {
        num: "01",
        title: "ECC Key Exchange Between Mobile Clients",
        body: "The most technically demanding aspect of the project was implementing secure ECC key pair generation and exchange between two Flutter mobile clients. This required designing a flow where each client generates its own ECC key pair, securely shares the public key via the backend, and derives a shared secret to seed AES encryption — all without exposing private keys at any point in the pipeline. Achieving this correctly in Flutter required careful selection of cryptographic libraries and rigorous validation of the key exchange sequence.",
      },
      {
        num: "02",
        title: "Broker Security Without a Managed Auth Layer",
        body: "Integrating Firebase Authentication with Mosquitto required bridging two systems that don't natively communicate. Firebase handles client identity, but Mosquitto has no built-in Firebase plugin. The solution involved enforcing authentication at the Cloud Run API layer and securing broker access through TLS and credential management, creating a layered security model without modifying the broker core.",
      }
    ],
    challengeImage: {
      src: "",
      alt: "ECC key exchange flow diagram between Flutter mobile clients",
    },
    metrics: [
      {
        label: "Message Delivery Latency",
        value: "<100ms",
        description:
          "End-to-end message delivery latency measured in production across mobile clients.",
      },
      {
        label: "Encryption Standard",
        value: "ECC + AES",
        description:
          "Hybrid end-to-end encryption applied to all message payloads — zero plaintext transmission.",
      },
      {
        label: "Transport Security",
        value: "TLS 8883",
        description:
          "All broker connections secured via MQTT over TLS on port 8883.",
      },
    ],
  },
  {
    id: "sliit-attendance-system",
    caseNumber: 6,
    title: "<accent>Real-Time</accent> Attendance Management System",
    shortTitle: "Attendance System",
    tagline:
      "Real-time face recognition-driven attendance tracking with rule-based logic for 11 attendance scenarios",
    role: "Full-Stack Developer",
    timeline: "2026",
    techStack: [
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Python",
      "MongoDB",
      "Motor",
      "Pydantic",
      "Webhook Integration",
    ],
    heroImage: {
      src: "/projects/sliit-attendance/hero.png",
      alt: "SLIIT Attendance Management System dashboard overview",
    },
    architecture: {
      body: [
        "The system follows an <accent>event-driven architecture</accent> where a teammate's face recognition service pushes <accent>real-time recognition events</accent> to a webhook endpoint on the FastAPI backend. Each event is immediately ingested, validated via <accent>Pydantic models</accent>, and persisted to <accent>MongoDB</accent> through Motor — the async MongoDB driver — ensuring no blocking I/O on the main thread.",

        "The backend exposes 45+ <accent>async REST API endpoints</accent> organized around core domain entities: teachers, students, courses, groups, lecture halls, schedules, attendance, simulation, and reports. All endpoints use <accent>async/await</accent>, allowing the server to handle concurrent requests without thread contention.",

        "MongoDB stores 12 collections including raw attendance events, calculated attendance records, presence sessions, and simulation logs. <accent>Compound indexes</accent> on frequently queried fields (student ID, course code, date) were benchmarked before and after, resulting in approximately <accent>50% reduction in query response times</accent>.",

        "The <accent>Next.js (App Router)</accent> frontend communicates with the backend via REST, rendering 10 pages including a <accent>real-time attendance dashboard</accent>, a simulation module for hardware-free testing, and a comprehensive reports page with <accent>PDF/Excel export</accent> capabilities.",
      ],
    },

    techinical_decisions: {
      body: [
        "Motor over PyMongo: Since all FastAPI endpoints are async, using the synchronous PyMongo driver would have blocked the event loop on every database call. Motor provides a native async interface to MongoDB, keeping the entire request pipeline non-blocking.",
        "Rule-based logic engine over ML: Attendance classification (late arrival, early exit, unauthorized access, back-to-back lectures, multiple exits etc.) was implemented as a deterministic rule engine rather than a model. This made behavior predictable, auditable, and easy to adjust thresholds (e.g. grace period, late threshold) via environment config without retraining.",
        "Simulation module as a first-class feature: Rather than mocking data in tests, a dedicated simulation endpoint and frontend page were built to create attendance events without camera hardware. And also used 2 cameras during the POC phase and made stakeholder demonstrations straightforward.",
        "Webhook-based ingestion over polling: The face recognition service pushes events to the backend the moment a face is recognized, rather than the backend polling on an interval. This keeps attendance records up to date in real time and reduces unnecessary load.",
      ],
      image: {
        src: "/projects/sliit-attendance/architecture.png",
        alt: "Technical architecture diagram for SLIIT Attendance Management System",
      },
    },
    gallery: [],
    challenges: [
      {
        num: "01",
        title: "Handling 11 Attendance Scenarios Without Ambiguity",
        body: "Attendance is rarely binary. A student might arrive late, leave early, take a break, attend a back-to-back lecture, or enter an unauthorized hall. Each combination needed a distinct classification with clear, non-overlapping rules. The challenge was designing a logic engine where edge cases didn't bleed into each other — solved by processing events in strict chronological order per student per day, applying rule priority, and flagging ambiguous records for manual review.",
      },
      {
        num: "02",
        title: "Real-Time Webhook Ingestion Without Performance Degradation",
        body: "During active lecture periods, multiple cameras could push recognition events simultaneously. Using synchronous database writes would have created a bottleneck. By making every API endpoint async and using Motor for non-blocking MongoDB writes, the backend could process concurrent webhook payloads without queuing delays or dropped events.",
      },
    ],
    challengeImage: {
      src: "",
      alt: "Attendance scenario classification logic diagram",
    },
    metrics: [
      {
        label: "Query Time Reduction",
        value: "~50%",
        description:
          "Measured before and after adding compound MongoDB indexes on student ID, course code, and date fields",
      },
      {
        label: "Attendance Scenarios",
        value: "11",
        description:
          "Distinct scenarios handled by the rule-based logic engine including late arrivals, early exits, unauthorized access, and back-to-back lectures",
      },
      {
        label: "API Endpoints",
        value: "45+",
        description:
          "Async REST endpoints covering all domain entities — teachers, students, courses, halls, schedules, attendance, simulation, and reports",
      },
      {
        label: "Frontend Pages",
        value: "10",
        description:
          "Next.js App Router pages including real-time dashboard, simulation module, and comprehensive analytics reports",
      },
    ],
  },

  {
    id: "saniro-operations",
    caseNumber: 7,
    title: "<accent>SANIRO ERP</accent> MULTI-BRANCH OPERATIONS PLATFORM",
    shortTitle: "Saniro ERP",
    status: "Built · Preparing for launch",
    tagline:
      "A custom ERP for an eight-branch steel fabrication and roofing business, built to replace paper bills and a legacy desktop app. Workshop jobs, roofing orders, hardware sales, stock, cash and customer credit run in one system, with the first three branches set up.",
    role: "Freelance Full-Stack Engineer",
    timeline: "Jun 2026 – Present",
    techStack: ["TypeScript", "NestJS", "PostgreSQL", "TypeORM", "React 19", "TanStack Query", "TanStack Router", "TanStack Table", "Zustand", "Zod", "CASL", "SSE", "Jest", "Playwright", "Turborepo"],
    heroImage: {
      src: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1400&q=80",
      alt: "Abstract network nodes on dark background",
    },
    rolloutNote:
      "The core build is complete. Client testing and go-live come next.",
    rollout: [
      { state: "done", title: "Foundation, workshop & stock", body: "Jun – Nov 2026. Monorepo and shared contract, job cards and work orders, stock reservations, role queues, inter-branch transfers, petty cash and dashboards." },
      { state: "done", title: "Roofing, cash & customer credit", body: "Dec 2026. Roofing orders priced by coil and pattern, cashier shifts, goods receipts, customer credit accounts, a simpler checkout and a data-driven catalogue." },
      { state: "current", title: "Launch preparation", body: "Getting the finished build ready for client testing and go-live." },
      { state: "planned", title: "After launch", body: "Offline sync, a dedicated background job queue and server-side PDF generation." },
    ],
    architecture: {
      body: [
        "The platform is a <accent>TypeScript monorepo</accent> (pnpm workspaces + Turborepo) with a <accent>NestJS</accent> API, a <accent>React 19</accent> web app and a shared contract package. The shared package holds the enums, Zod schemas, state machines, permissions, error codes and <accent>pricing rules</accent>, so the order form and the API calculate a price with the same code.",
        "The API has 26 feature modules over a <accent>PostgreSQL</accent> model of 43 entities, covering orders, payments, ledger, inventory, transfers, cash shifts, customer credit, approvals and audit. Each follows controller, service and repository layers, request bodies are validated with Zod, and the UI responds to stable error codes instead of message text.",
        "A job card (the customer's order) holds many <accent>work orders</accent>, one per operation: cut, bend, pipe bending, sheet rolling or coil cutting. Roofing orders are priced by <accent>coil and sheet pattern</accent>, with lengths in the units the shop uses. Work with no standard price is flagged for a supervisor to price by hand.",
        "Seven roles, from cashier and supervisor to head-office auditor, work from screens filtered to their branch and permissions. Queues update live over <accent>Server-Sent Events</accent>, and PostgreSQL is the only infrastructure the system needs.",
      ],
    },
    techinical_decisions: {
      body: [
        `<accent>One database, no Redis.</accent> PostgreSQL is the only service to run. Live updates use in-process SSE and scheduled work uses in-process cron, which keeps hosting and maintenance simple for a business of this size.`,
        `<accent>Every payment balances.</accent> Money is stored as integer cents. A payment and its double-entry ledger postings are written in one transaction, the ledger is append-only, and a single service is allowed to write to it.`,
        `<accent>Safe against retries and concurrent edits.</accent> Orders and payments carry an idempotency key, so a repeated request returns the original record. Orders also carry a version number, so a stale edit is refused instead of overwriting newer work.`,
        `<accent>Branch isolation is enforced on the server.</accent> The API resolves which branch a user may act on. Head-office roles can view every branch, but any write they attempt on branch work is refused.`,
        `<accent>An audit trail captured by the database.</accent> Triggers record changes to audited tables with the person and their role at that moment. A daily job seals each day with a SHA-256 digest chained to the day before, so later edits show up as a mismatch.`,
      ],
    },
    contributions: [
      { title: "Requirements gathering", body: "Worked on-site with everyone from the owner to the cashier, turning paper bills and a legacy desktop app into system requirements." },
      { title: "Stock reservations", body: "Stock is held when an order is saved and enforced with PostgreSQL row locks and constraints, so two orders cannot claim the same steel." },
      { title: "Ledger & payments", body: "A double-entry ledger with atomic posting, idempotency keys and optimistic locking, making every payment traceable." },
      { title: "Access control", body: "Role-based access with 81 permissions, checked on the server together with branch isolation." },
      { title: "Live role queues", body: "Cashier, workshop, order and hardware queues that stay up to date across counters over SSE." },
      { title: "Shared schemas & pricing", body: "Zod schemas and pricing rules in one package, used by both the API and the UI." },
    ],
    gallery: [],
    challenges: [
      {
        num: "01",
        title: "Stock Promised Twice",
        body: "Stock was only checked when work started, so two paid orders could count on the same sheets. Stock is now held as soon as an order is saved (available = on hand − reserved) and consumed when work begins. The database refuses to reserve more than is on hand, and a genuine shortage needs an authorised, audited override.",
      },
      {
        num: "02",
        title: "Two Taps, One Payment",
        body: "Two quick taps could both pass the \"already made?\" check and create the same payment twice. Each request now carries a unique ID backed by a database index. If a second request loses the race, the API returns the record the first one created.",
      },
      {
        num: "03",
        title: "Rules That Kept Moving",
        body: "The shop's rules became clearer as the build went on; roofing pricing alone was revised several times. Each change was confirmed with the product owner and written up as one of 50 numbered decision records, so the reasoning is there for whoever maintains the system next.",
      },
    ],
    challengeImage: {
      src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=900&q=80",
      alt: "Complex data structures with glowing network architecture",
    },
    metrics: [
      { value: "390+", label: "Automated Tests" },
      { value: "81", label: "Permissions Across 7 Roles" },
      { value: "26", label: "Backend Modules" },
    ],
  },
];

/** Helper — look up a project by its URL id */
export function getProjectById(id) {
  return PROJECTS.find((p) => p.id === id) ?? null;
}

/** Helper — get next project (wraps around) */
export function getNextProject(currentId) {
  const idx = PROJECTS.findIndex((p) => p.id === currentId);
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
