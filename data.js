/* CSE276: Artificial Intelligence Foundations — Structured Syllabus & PPTX Notes
 * Strictly concise bullet points, key notes, formulas, comparisons, and examples.
 * Sources: CSE276 Syllabus (Session 2026-27) + Unit I–VI PowerPoint PDFs.
 */

const COURSE_META = {
  code: 'CSE276',
  title: 'Artificial Intelligence Foundations',
  session: 'Session 2026–27',
  credits: '3',
  ltp: 'L:2 · T:0 · P:2',
  subtitle: 'Exam-ready bullet points & key notes covering every syllabus topic across Units 1–6.',
  books: [
    {
      role: 'Text Book',
      title: 'Artificial Intelligence: A Modern Approach',
      author: 'Stuart Russell & Peter Norvig',
      publisher: 'Pearson'
    },
    {
      role: 'Reference Book',
      title: 'Artificial Intelligence and Intelligent Systems',
      author: 'N. P. Padhy',
      publisher: 'Oxford University Press'
    }
  ],
  outcomes: [
    { id: 'CO1', units: 'Unit I', text: 'Explain the foundations, evolution, characteristics and applications of Artificial Intelligence.' },
    { id: 'CO2', units: 'Unit II', text: 'Apply state-space formulation and classical search techniques for solving AI problems.' },
    { id: 'CO3', units: 'Unit II–III', text: 'Describe knowledge representation, reasoning techniques and intelligent agent models in AI.' },
    { id: 'CO4', units: 'Unit IV', text: 'Explain the evolution of Machine Learning, Deep Learning and modern AI paradigms.' },
    { id: 'CO5', units: 'Unit V', text: 'Apply prompt engineering principles and Responsible AI concepts for Generative AI and LLMs.' },
    { id: 'CO6', units: 'Unit VI', text: 'Describe the AI development ecosystem, emerging technologies and future trends.' }
  ],
  practicals: [
    { num: 'P1', unit: 'U1–U2', title: 'Intelligent Route Planner', note: 'BFS & DFS for campus/emergency navigation; compare path quality, explored states & time.' },
    { num: 'P2', unit: 'U2', title: 'AI-Based Puzzle Solver', note: '8-Puzzle or maze solver using Hill Climbing & A*; evaluate heuristic speedup.' },
    { num: 'P3', unit: 'U2', title: 'Medical Expert System', note: 'Rule-based preliminary diagnosis from symptoms using production rules & logic.' },
    { num: 'P4', unit: 'U2', title: 'Smart Decision Support System', note: 'Semantic nets, frames, propositional/predicate logic for admission, loan, or career guidance.' },
    { num: 'P5', unit: 'U3', title: 'Autonomous Agent Simulation', note: 'Robotic vacuum, warehouse robot, or traffic controller comparing agent architectures.' },
    { num: 'P6', unit: 'U3', title: 'Multi-Agent Simulation', note: 'Cooperative agents for warehouse, disaster response, or autonomous traffic coordination.' },
    { num: 'P7', unit: 'U4', title: 'Comparative ML Study', note: 'Supervised & unsupervised learning on public datasets vs classical AI methods.' },
    { num: 'P8', unit: 'U5', title: 'LLM-Based AI Assistant', note: 'Domain assistant (student, health, travel) via Ollama or Hugging Face with system prompts.' },
    { num: 'P9', unit: 'U5', title: 'Prompt Engineering Study', note: 'Compare zero-shot, few-shot, CoT & structured prompts across reasoning/creativity tasks.' },
    { num: 'P10', unit: 'U5', title: 'Responsible AI & XAI Lab', note: 'Audit fairness, bias, transparency & feature importance in health, edu, or finance.' },
    { num: 'P11', unit: 'U6', title: 'Modern AI Ecosystem App', note: 'Build an app using TensorFlow, PyTorch, Hugging Face, or Ollama (selection → inference).' },
    { num: 'P12', unit: 'All', title: 'Capstone: AI for Social Good', note: 'Crop disease, waste segregation, fake news, smart attendance, disaster, traffic, or edu AI.' }
  ]
};

/* Lightweight inline SVG diagrams (adapt automatically to light/dark CSS variables) */
const DIAGRAMS = {
  aiNested: {
    caption: 'AI contains ML, which contains Deep Learning; Data Science overlaps all three with statistics & domain insight.',
    svg: `<svg viewBox="0 0 560 220" width="560" role="img" aria-label="AI contains ML contains Deep Learning, overlapped by Data Science">
      <ellipse cx="205" cy="110" rx="185" ry="96" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <text x="80" y="54" fill="var(--accent)" font-size="13" font-weight="700" font-family="var(--font-sans)">AI (broad)</text>
      <text x="58" y="72" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-sans)">rules · search · logic</text>
      <ellipse cx="222" cy="124" rx="125" ry="66" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2"/>
      <text x="128" y="96" fill="var(--teal)" font-size="12.5" font-weight="700" font-family="var(--font-sans)">ML</text>
      <text x="115" y="112" fill="var(--text-muted)" font-size="10" font-family="var(--font-sans)">learns from data</text>
      <ellipse cx="242" cy="138" rx="68" ry="38" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="2"/>
      <text x="242" y="135" text-anchor="middle" fill="var(--violet)" font-size="12" font-weight="700" font-family="var(--font-sans)">Deep Learning</text>
      <text x="242" y="150" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-family="var(--font-sans)">multi-layer NNs</text>
      <ellipse cx="408" cy="110" rx="126" ry="74" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="448" y="96" text-anchor="middle" fill="var(--amber)" font-size="12.5" font-weight="700" font-family="var(--font-sans)">Data Science</text>
      <text x="448" y="114" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="var(--font-sans)">statistics · EDA</text>
      <text x="448" y="129" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="var(--font-sans)">domain insight</text>
    </svg>`
  },
  campusGraph: {
    caption: 'Unit II running example — Campus Delivery Graph (Gate S → Library G). Numbers on edges = cost; h = straight-line estimate.',
    svg: `<svg viewBox="0 0 600 220" width="600" role="img" aria-label="Campus delivery weighted graph from S to G with heuristic values">
      <g stroke="var(--border-strong)" stroke-width="2.2">
        <line x1="70" y1="110" x2="210" y2="52"/>
        <line x1="70" y1="110" x2="210" y2="168"/>
        <line x1="210" y1="52" x2="365" y2="34"/>
        <line x1="210" y1="52" x2="365" y2="110"/>
        <line x1="210" y1="168" x2="365" y2="110"/>
        <line x1="210" y1="168" x2="365" y2="186"/>
        <line x1="365" y1="34" x2="525" y2="110"/>
        <line x1="365" y1="110" x2="525" y2="110"/>
        <line x1="365" y1="186" x2="525" y2="110"/>
      </g>
      <g fill="var(--surface)" stroke="var(--border)" stroke-width="1">
        <rect x="128" y="64" width="22" height="18" rx="4"/><rect x="128" y="138" width="22" height="18" rx="4"/>
        <rect x="278" y="29" width="22" height="18" rx="4"/><rect x="278" y="69" width="22" height="18" rx="4"/>
        <rect x="278" y="129" width="22" height="18" rx="4"/><rect x="278" y="172" width="22" height="18" rx="4"/>
        <rect x="438" y="57" width="22" height="18" rx="4"/><rect x="436" y="101" width="22" height="18" rx="4"/>
        <rect x="438" y="142" width="22" height="18" rx="4"/>
      </g>
      <g fill="var(--text)" font-size="11" font-weight="700" text-anchor="middle" font-family="var(--font-mono)">
        <text x="139" y="77">2</text><text x="139" y="151">5</text>
        <text x="289" y="42">3</text><text x="289" y="82">4</text>
        <text x="289" y="142">2</text><text x="289" y="185">6</text>
        <text x="449" y="70">6</text><text x="447" y="114">3</text>
        <text x="449" y="155">2</text>
      </g>
      <g font-family="var(--font-sans)" text-anchor="middle">
        <circle cx="70" cy="110" r="24" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="2.5"/>
        <text x="70" y="114" font-size="13" font-weight="800" fill="var(--teal)">S</text>
        <text x="70" y="149" font-size="10.5" fill="var(--text-muted)">Gate · h=7</text>

        <circle cx="210" cy="52" r="21" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
        <text x="210" y="56" font-size="12.5" font-weight="700" fill="var(--text)">A</text>
        <text x="210" y="21" font-size="10" fill="var(--text-muted)">h=5</text>

        <circle cx="210" cy="168" r="21" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>
        <text x="210" y="172" font-size="12.5" font-weight="700" fill="var(--text)">B</text>
        <text x="210" y="205" font-size="10" fill="var(--text-muted)">h=6</text>

        <circle cx="365" cy="34" r="21" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>
        <text x="365" y="38" font-size="12.5" font-weight="700" fill="var(--text)">C</text>
        <text x="404" y="36" font-size="10" fill="var(--text-muted)">h=4</text>

        <circle cx="365" cy="110" r="21" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>
        <text x="365" y="114" font-size="12.5" font-weight="700" fill="var(--text)">D</text>
        <text x="365" y="145" font-size="10" fill="var(--text-muted)">h=2</text>

        <circle cx="365" cy="186" r="21" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>
        <text x="365" y="190" font-size="12.5" font-weight="700" fill="var(--text)">E</text>
        <text x="404" y="190" font-size="10" fill="var(--text-muted)">h=1</text>

        <circle cx="525" cy="110" r="24" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="2.5"/>
        <text x="525" y="114" font-size="13" font-weight="800" fill="var(--emerald)">G</text>
        <text x="525" y="149" font-size="10.5" fill="var(--text-muted)">Library · h=0</text>
      </g>
    </svg>`
  },
  agentCycle: {
    caption: 'Continuous Agent–Environment loop: Sensors gather percepts → Agent function decides → Actuators change environment.',
    svg: `<svg viewBox="0 0 560 155" width="560" role="img" aria-label="Agent and environment interaction cycle with sensors and actuators">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--violet)"/>
        </marker>
      </defs>
      <rect x="28" y="34" width="168" height="86" rx="14" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="2"/>
      <text x="112" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--violet)" font-family="var(--font-sans)">AGENT</text>
      <text x="112" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-muted)" font-family="var(--font-sans)">Architecture + Function</text>
      <text x="112" y="103" text-anchor="middle" font-size="10" fill="var(--text-muted)" font-family="var(--font-mono)">percept → action</text>

      <rect x="364" y="34" width="168" height="86" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>
      <text x="448" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--text)" font-family="var(--font-sans)">ENVIRONMENT</text>
      <text x="448" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-muted)" font-family="var(--font-sans)">Room, Road, Web, Grid</text>
      <text x="448" y="103" text-anchor="middle" font-size="10" fill="var(--text-muted)" font-family="var(--font-sans)">State updates on action</text>

      <path d="M 364 56 L 200 56" fill="none" stroke="var(--violet)" stroke-width="2.2" marker-end="url(#arr)"/>
      <text x="282" y="47" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)" font-family="var(--font-sans)">Percepts via Sensors</text>
      <text x="282" y="32" text-anchor="middle" font-size="9.5" fill="var(--text-muted)" font-family="var(--font-sans)">(cameras, bump, clicks)</text>

      <path d="M 196 100 L 360 100" fill="none" stroke="var(--violet)" stroke-width="2.2" marker-end="url(#arr)"/>
      <text x="282" y="121" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)" font-family="var(--font-sans)">Actions via Actuators</text>
      <text x="282" y="136" text-anchor="middle" font-size="9.5" fill="var(--text-muted)" font-family="var(--font-sans)">(wheels, brakes, screen)</text>
    </svg>`
  },
  aiStack: {
    caption: '6-Layer Modern AI Stack — from silicon hardware (bottom) up to end-user applications (top).',
    svg: `<svg viewBox="0 0 560 218" width="560" role="img" aria-label="Six layer AI stack diagram">
      <g font-family="var(--font-sans)">
        <rect x="40" y="8" width="480" height="29" rx="7" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.5"/>
        <text x="58" y="27" font-size="11" font-weight="700" fill="var(--emerald)">6. Applications</text>
        <text x="502" y="27" text-anchor="end" font-size="10.5" fill="var(--text-secondary)">Chatbots · Vision apps · Recommenders · Copilots</text>

        <rect x="40" y="43" width="480" height="29" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" stroke-width="1.5"/>
        <text x="58" y="62" font-size="11" font-weight="700" fill="var(--teal)">5. Orchestration</text>
        <text x="502" y="62" text-anchor="end" font-size="10.5" fill="var(--text-secondary)">LangChain · LangGraph · Agents · Vector DBs</text>

        <rect x="40" y="78" width="480" height="29" rx="7" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="1.5"/>
        <text x="58" y="97" font-size="11" font-weight="700" fill="var(--violet)">4. Models &amp; Hubs</text>
        <text x="502" y="97" text-anchor="end" font-size="10.5" fill="var(--text-secondary)">Hugging Face · Ollama · Open-weight &amp; API LLMs</text>

        <rect x="40" y="113" width="480" height="29" rx="7" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.5"/>
        <text x="58" y="132" font-size="11" font-weight="700" fill="var(--amber)">3. Frameworks</text>
        <text x="502" y="132" text-anchor="end" font-size="10.5" fill="var(--text-secondary)">TensorFlow / Keras · PyTorch · scikit-learn</text>

        <rect x="40" y="148" width="480" height="29" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="58" y="167" font-size="11" font-weight="700" fill="var(--accent)">2. Language &amp; Data</text>
        <text x="502" y="167" text-anchor="end" font-size="10.5" fill="var(--text-secondary)">Python · NumPy · Pandas · Matplotlib · Jupyter</text>

        <rect x="40" y="183" width="480" height="29" rx="7" fill="var(--surface-subtle)" stroke="var(--border-strong)" stroke-width="1.5"/>
        <text x="58" y="202" font-size="11" font-weight="700" fill="var(--text)">1. Hardware &amp; Cloud</text>
        <text x="502" y="202" text-anchor="end" font-size="10.5" fill="var(--text-secondary)">CPU · GPU · TPU · NPU · Colab · AWS / GCP / Azure</text>
      </g>
    </svg>`
  }
};

const UNITS = [
  /* ===================== UNIT 1 ===================== */
  {
    id: 'unit-1',
    num: '1',
    accent: 'u1',
    shortLabel: 'Unit 1',
    title: 'Foundations of AI & Problem Solving',
    navTitle: 'Foundations',
    subtitle: 'AI definitions, history, types, AI vs ML vs DL vs Data Science, lifecycle, 7 industry domains, state-space & performance measures.',
    co: 'CO1 — Explain the foundations, evolution, characteristics and applications of Artificial Intelligence.',
    parts: [
      {
        label: 'Part A · Foundations of Artificial Intelligence',
        topics: [
          {
            id: 'u1-intro',
            title: 'What is AI? (4 Approaches)',
            tag: 'Definition',
            lead: 'Building machines/programs that perform tasks normally requiring human intelligence — perceiving, reasoning, learning, and deciding.',
            cards: [
              { title: 'Thinking Humanly', text: 'Models human cognitive steps & thought processes.', eg: 'Cognitive architectures' },
              { title: 'Thinking Rationally', text: 'Uses formal logic & rules for valid reasoning.', eg: 'Theorem provers / logic engines' },
              { title: 'Acting Humanly', text: 'Behaves/responds indistinguishably from a human.', eg: 'Turing Test' },
              { title: 'Acting Rationally', text: 'Acts to achieve the best expected outcome — modern AI focus.', eg: 'Rational agents' }
            ]
          },
          {
            id: 'u1-history',
            title: 'History & Evolution of AI',
            tag: 'Timeline',
            timeline: [
              { year: '1950', text: 'Alan Turing proposes the Turing Test for machine intelligence.' },
              { year: '1956', text: 'Dartmouth Conference — term “Artificial Intelligence” coined.' },
              { year: '1960s', text: 'Early demos: ELIZA (dialogue) & SHRDLU (blocks world).' },
              { year: '1970s', text: 'Expert systems rise (e.g. MYCIN for medical diagnosis).' },
              { year: '1974–80', text: 'First AI Winter — hype outpaced compute; funding cut.' },
              { year: '1997', text: 'IBM Deep Blue defeats world chess champion Garry Kasparov.' },
              { year: '2006–12', text: 'Statistical ML era fueled by big data & industry adoption.' },
              { year: '2012', text: 'Deep Learning breakthrough — AlexNet wins ImageNet.' },
              { year: '2016', text: 'AlphaGo defeats Lee Sedol (RL masters Go).' },
              { year: '2020s', text: 'Generative AI & LLMs (ChatGPT, GPT-4, Gemini) go mainstream.' }
            ],
            callout: {
              type: 'teal',
              html: '<strong>3 Drivers (“Why AI, Why Now?”):</strong> (1) <strong>Big Data</strong> (web, sensors, devices), (2) <strong>Computing Power</strong> (GPUs, TPUs, cloud), (3) <strong>Advanced Algorithms</strong> (deep learning, Transformers, optimization).'
            }
          },
          {
            id: 'u1-chars-types',
            title: 'Characteristics & Types of AI',
            tag: 'Taxonomy',
            cards: [
              {
                title: '6 Characteristics of AI',
                bullets: [
                  'Learning — improves from data/experience',
                  'Reasoning — draws logical conclusions',
                  'Perception — interprets vision, speech, text',
                  'Problem-solving — searches complex spaces',
                  'Adaptability — adjusts to changing input',
                  'Autonomy — acts with minimal supervision'
                ]
              },
              {
                title: 'By Capability',
                bullets: [
                  '<strong>ANI (Narrow):</strong> one task well; all AI today (Siri, spam filters, recommenders)',
                  '<strong>AGI (General):</strong> human-level across any task; theoretical',
                  '<strong>ASI (Super):</strong> surpasses humans everywhere; hypothetical'
                ]
              },
              {
                title: 'By Functionality',
                bullets: [
                  '<strong>Reactive Machines:</strong> no memory; current input only (Deep Blue)',
                  '<strong>Limited Memory:</strong> uses recent past data (self-driving cars)',
                  '<strong>Theory of Mind:</strong> models emotions/beliefs/intent (research)',
                  '<strong>Self-Aware:</strong> conscious self-understanding (hypothetical)'
                ]
              }
            ]
          },
          {
            id: 'u1-ai-ml-dl-ds',
            title: 'AI vs ML vs DL vs Data Science',
            tag: 'Compare',
            diagram: 'aiNested',
            table: {
              headers: ['Aspect', 'Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Data Science'],
              rows: [
                ['Goal', 'Simulate intelligent behavior', 'Learn from data to predict', 'Learn hierarchical features', 'Extract insight & value from data'],
                ['Approach', 'Rules, search, logic, learning', 'Statistical algorithms', 'Multi-layer neural networks', 'Stats + analysis + domain skills'],
                ['Data Need', 'Varies', 'Moderate to large', 'Very large', 'Varies'],
                ['Example', 'Chess engine / rule system', 'Spam classifier', 'CNN image recognition', 'Business trend analysis']
              ]
            },
            callout: {
              html: '<strong>Key Rule:</strong> All ML is AI (not all AI is ML). All DL is ML. Data Science overlaps ML/AI using statistics, cleaning, and visualization.'
            }
          },
          {
            id: 'u1-intelligent-systems',
            title: 'Intelligent Systems & AI Lifecycle',
            tag: 'Lifecycle',
            lead: 'Intelligent system loop: continuously perceives environment via sensors, reasons, and acts via actuators with feedback.',
            flow: ['Perceive (Sensors)', 'Process & Reason', 'Act (Actuators)', 'Feedback Loop'],
            cards: [
              {
                title: '7 Core Functions',
                bullets: [
                  'Perception · Action Control',
                  'Interaction (shared language)',
                  'Reasoning · Self-Learning',
                  'Identification · Protection (security)'
                ]
              },
              {
                title: '6 Elementary Properties',
                bullets: [
                  'Sensors · Actuators',
                  'Specific Environment',
                  'Intelligence Core',
                  'User Interface (UI) · External Agents'
                ],
                eg: 'Example: Nest smart thermostat'
              }
            ],
            bullets: [
              '<strong>AI Lifecycle (7 stages, iterative):</strong>',
              '1. <strong>Problem Definition</strong> — goals & success criteria',
              '2. <strong>Data Acquisition & Preparation</strong> — collect, clean, transform',
              '3. <strong>Model Development & Training</strong> — pick algorithm, train model',
              '4. <strong>Evaluation & Refinement</strong> — measure metrics & tune',
              '5. <strong>Deployment</strong> — integrate into real-world app',
              '6. <strong>Monitoring & MLOps</strong> — track live performance & detect data drift',
              '7. <strong>Retraining / Improvement</strong> — update with fresh data (e.g. new fraud patterns)'
            ]
          },
          {
            id: 'u1-applications',
            title: 'Applications of AI (7 Syllabus Domains)',
            tag: 'Industries',
            cards: [
              { title: 'Healthcare', bullets: ['X-ray/MRI tumour detection', 'Predictive diagnostics', 'Drug discovery & robotic surgery'], eg: 'PathAI, IBM Watson Health' },
              { title: 'Agriculture', bullets: ['Drone/satellite crop monitoring', 'Leaf disease & pest detection', 'Yield prediction & auto tractors'], eg: 'Plantix, John Deere' },
              { title: 'Finance', bullets: ['Real-time fraud detection', 'Algorithmic trading', 'Credit scoring & robo-advisors'], eg: 'Mastercard Decision Intelligence' },
              { title: 'Education', bullets: ['Adaptive learning paths', 'Intelligent tutoring systems', 'Auto grading & plagiarism checks'], eg: 'Khan Academy Khanmigo' },
              { title: 'Manufacturing', bullets: ['Predictive maintenance', 'Visual quality inspection', 'Supply-chain & inventory planning'], eg: 'Siemens smart plants' },
              { title: 'Robotics', bullets: ['Collaborative robots (cobots)', 'Precision assembly & handling', 'Autonomous navigation & picking'], eg: 'FANUC, ABB cobots' },
              { title: 'Smart Cities', bullets: ['Adaptive traffic signals', 'Smart surveillance & safety', 'Energy grids, lighting & waste routes'], eg: 'Barcelona smart city program' }
            ]
          }
        ]
      },
      {
        label: 'Part B · AI Problem Solving',
        topics: [
          {
            id: 'u1-formulation',
            title: 'Problem Formulation (5 Components)',
            tag: 'Core',
            lead: 'Frames an AI task as finding an action sequence from a start state to a goal state.',
            table: {
              headers: ['Component', 'Meaning', '8-Puzzle Example', 'Campus Route Example'],
              rows: [
                ['Initial State', 'Starting configuration', 'Scrambled 3×3 tiles', 'Hostel / Gate'],
                ['Actions', 'Legal moves available', 'Slide blank up/down/left/right', 'Walk a connecting path'],
                ['Transition Model', 'Result of applying an action', 'New tile arrangement', 'New campus location'],
                ['Goal Test', 'Checks if state = goal', 'Tiles 1–8 in order', 'Reached Block-32 / Library'],
                ['Path Cost', 'Numeric cost of action sequence', 'Number of tile slides', 'Distance / minutes']
              ]
            }
          },
          {
            id: 'u1-statespace',
            title: 'State-Space Representation & Problem Characteristics',
            tag: 'Graph',
            bullets: [
              '<strong>State-Space:</strong> set of all states reachable from the initial state via any action sequence.',
              '<strong>Graph Model:</strong> <code>nodes = states</code>, <code>edges = actions</code>, <code>edge weights = path cost</code>.'
            ],
            table: {
              headers: ['Characteristic', 'Key Question', 'Example'],
              rows: [
                ['Decomposable', 'Split into independent sub-problems?', 'Solving separate sub-games'],
                ['Ignorable actions', 'Can a step be undone/ignored safely?', 'Theorem proving'],
                ['Recoverable actions', 'Can a bad step be reversed?', '8-Puzzle moves'],
                ['Predictable outcome', 'Fully observable & deterministic?', 'Puzzles vs real-world driving']
              ]
            }
          },
          {
            id: 'u1-spaces-measures',
            title: 'Search Space, Solution Space & Performance Measures',
            tag: 'Metrics',
            cards: [
              { title: 'Search Space', text: 'ALL states an algorithm may explore while searching — often huge.' },
              { title: 'Solution Space', text: 'ONLY the actual chosen path returned from start to goal.' }
            ],
            bullets: [
              '<strong>Completeness:</strong> guaranteed to find a solution if one exists?',
              '<strong>Optimality:</strong> finds the best (least-cost) solution?',
              '<strong>Time Complexity:</strong> how runtime grows with problem size',
              '<strong>Space Complexity:</strong> how much memory is needed during search'
            ]
          },
          {
            id: 'u1-approaches',
            title: 'AI Problem-Solving Approaches & Practical Tie-In',
            tag: 'Overview',
            cards: [
              { title: 'Search-Based', text: 'Explores a state-space to reach a goal.', eg: 'BFS, DFS, A*, Hill Climbing' },
              { title: 'Knowledge-Based', text: 'Uses stored facts & rules to infer conclusions.', eg: 'Expert systems, logic' },
              { title: 'Learning-Based', text: 'Learns patterns from data to decide/predict.', eg: 'ML, deep learning' }
            ],
            flow: ['1. Formulate Problem', '2. Build State-Space Graph', '3. Run BFS / DFS', '4. Compare Metrics']
          }
        ]
      }
    ],
    takeaways: [
      'Modern AI focuses on acting rationally across 4 views (think/act × human/rational).',
      'AI evolved from 1950 Turing Test & 1956 Dartmouth through winters to DL (2012) and GenAI (2020s).',
      'AI ⊃ ML ⊃ DL; Data Science overlaps all three for insight.',
      'AI lifecycle loops: Define → Data → Train → Evaluate → Deploy → Monitor/MLOps → Retrain.',
      'Formulate problems with 5 parts: Initial, Actions, Transition, Goal Test, Path Cost.',
      'Compare solvers via Completeness, Optimality, Time & Space complexity.'
    ]
  },

  /* ===================== UNIT 2 ===================== */
  {
    id: 'unit-2',
    num: '2',
    accent: 'u2',
    shortLabel: 'Unit 2',
    title: 'Search Techniques & Knowledge Representation',
    navTitle: 'Search & KR',
    subtitle: 'Uninformed & informed search (BFS, DFS, Greedy, Hill Climbing, A*), heuristics, semantic nets, frames, expert systems, logic & Bayes.',
    co: 'CO2 (Search & State-Space) & CO3 (Knowledge Representation & Reasoning).',
    parts: [
      {
        label: 'Part A · Problem Solving using Search Techniques',
        topics: [
          {
            id: 'u2-terms',
            title: 'Search Classification & Key Terms',
            tag: 'Setup',
            diagram: 'campusGraph',
            cards: [
              { title: 'Uninformed (Blind)', bullets: ['No goal-location clue', 'BFS, DFS', 'Variants: UCS, DLS, IDDFS, Bidirectional'] },
              { title: 'Informed (Heuristic)', bullets: ['Uses estimate h(n) as a compass', 'Greedy Best-First, Hill Climbing, A*', 'Variant: Beam Search'] }
            ],
            bullets: [
              '<strong>Node:</strong> state + parent + action + path cost.',
              '<strong>Frontier (Open List):</strong> generated nodes not yet explored.',
              '<strong>Explored Set (Closed List):</strong> already-expanded nodes (prevents repeats).',
              '<strong>b</strong> = branching factor · <strong>d</strong> = shallowest goal depth · <strong>m</strong> = max depth · <strong>g(n)</strong> = actual cost so far.'
            ]
          },
          {
            id: 'u2-bfs',
            title: 'Breadth-First Search (BFS)',
            tag: 'Uninformed',
            bullets: [
              '<strong>Strategy:</strong> expands level by level using a <strong>FIFO Queue</strong>.',
              '<strong>Campus Trace (S→G):</strong> expands S, A, B, C, D, E, G → <code>S → A → D → G</code> (cost 9).',
              '<strong>Note:</strong> optimizes <em>fewest edges</em>, NOT lowest weighted cost (needs UCS for weights).',
              '<strong>Complete:</strong> Yes (finite <code>b</code>) · <strong>Optimal:</strong> Yes* (equal step costs only).',
              '<strong>Time:</strong> <code>O(b^d)</code> · <strong>Space:</strong> <code>O(b^d)</code> — huge memory is main weakness.',
              '<strong>Applications:</strong> social network degrees, web crawling, unweighted GPS hops, network broadcasting, small puzzles, P2P lookup.'
            ]
          },
          {
            id: 'u2-dfs',
            title: 'Depth-First Search (DFS) & Other Variants',
            tag: 'Uninformed',
            bullets: [
              '<strong>Strategy:</strong> plunges down one branch before backtracking using a <strong>LIFO Stack</strong> (or recursion).',
              '<strong>Campus Trace (S→G):</strong> S → A → C → G (4 expansions, cost 11 — order-dependent!).',
              '<strong>Complete:</strong> No in infinite/cyclic spaces (unless visited check) · <strong>Optimal:</strong> No.',
              '<strong>Time:</strong> <code>O(b^m)</code> · <strong>Space:</strong> <code>O(bm)</code> — low memory is key advantage.',
              '<strong>Applications:</strong> mazes, topological sort (Maven/npm), cycle/deadlock detection, file traversal, game trees (minimax), connected components.'
            ],
            cards: [
              { title: 'UCS', text: 'Expands lowest g(n); optimal on weighted graphs (= Dijkstra’s).', eg: 'Network routing' },
              { title: 'DLS', text: 'DFS with fixed depth limit ℓ; avoids infinite branches.' },
              { title: 'IDDFS', text: 'Repeated DLS with increasing ℓ; DFS memory + BFS optimality.', eg: 'Game search' },
              { title: 'Bidirectional', text: 'Searches forward & backward simultaneously to meet in middle.', eg: 'Road planners' }
            ]
          },
          {
            id: 'u2-heuristics',
            title: 'Heuristic Functions h(n)',
            tag: 'Formula',
            formula: { label: 'Evaluation Function', text: 'f(n) = g(n) + h(n)\n• g(n) = actual cost so far (start → n)\n• h(n) = estimated remaining cost (n → goal)\n• Admissible:  h(n) ≤ actual cost to goal   (never overestimates → A* optimal)\n• Consistent:  h(n) ≤ cost(n, n′) + h(n′)   (triangle inequality ⇒ admissible)' },
            cards: [
              { title: 'Manhattan Distance', text: '|x1−x2| + |y1−y2|', eg: 'Grids, mazes, 8-puzzle, warehouse robots' },
              { title: 'Euclidean Distance', text: '√((x1−x2)² + (y1−y2)²)', eg: 'GPS straight-line, drones' },
              { title: 'Misplaced Tiles', text: 'Count of tiles not in goal position', eg: '8-puzzle / 15-puzzle' }
            ]
          },
          {
            id: 'u2-greedy',
            title: 'Greedy Best-First Search',
            tag: 'Informed',
            bullets: [
              '<strong>Rule:</strong> Priority Queue ordered by <code>f(n) = h(n)</code> only — ignores cost already spent <code>g(n)</code>.',
              '<strong>Campus Trace (S→G):</strong> S(h=7) → A(5) → D(2) → G(0) — 3 expansions, cost 9 (lucky here).',
              '<strong>Complete:</strong> No* (Yes w/ cycle check on finite graphs) · <strong>Optimal:</strong> No.',
              '<strong>Time / Space:</strong> <code>O(b^m)</code>.',
              '<strong>Trap:</strong> misleading heuristic (e.g. straight-line close across a mountain) lures it into costly detours.'
            ]
          },
          {
            id: 'u2-hill',
            title: 'Hill Climbing (Local Search)',
            tag: 'Local',
            bullets: [
              '<strong>Concept:</strong> moves to best immediate neighbour; stops when no neighbour improves objective. <strong>No frontier, no backtracking → O(1) space.</strong>',
              '<strong>Worked Example:</strong> max <code>f(x) = 9 − (x−5)²</code> from x=1: 1→2→3→4→5 (stops at peak 9).',
              '<strong>Variants:</strong> <em>Simple</em> (first better neighbour) · <em>Steepest-Ascent</em> (best neighbour) · <em>Stochastic</em> (random weighted uphill).'
            ],
            cards: [
              { title: 'Local Maximum', text: 'Lower peak traps search; no better neighbour.', eg: 'Fix: random restarts, simulated annealing' },
              { title: 'Plateau', text: 'Flat area; neighbours have equal value.', eg: 'Fix: limited sideways moves' },
              { title: 'Ridge', text: 'Series of local peaks hard for single-axis steps.', eg: 'Fix: multi-step / diagonal moves' }
            ],
            callout: {
              type: 'teal',
              html: '<strong>Uses:</strong> TSP route improvement, gradient optimization (NN training cousin), job-shop scheduling, VLSI circuit placement.'
            }
          },
          {
            id: 'u2-astar',
            title: 'A* Search',
            tag: 'Optimal',
            bullets: [
              '<strong>Rule:</strong> combines actual + estimated cost: <code>f(n) = g(n) + h(n)</code> (Priority Queue by min <code>f</code>).',
              '<strong>Campus Trace (S→G):</strong> S(f=7) → A(f=7) → D(f=8) → C(f=9) → G(f=9) — path <code>S → A → D → G</code>, cost <strong>9</strong>; skips B & E.',
              '<strong>Complete:</strong> Yes (finite graph, positive costs) · <strong>Optimal:</strong> Yes* if <code>h(n)</code> is <strong>admissible</strong>.',
              '<strong>Time / Space:</strong> <code>O(b^d)</code> worst case; storing all generated nodes is main limit.',
              '<strong>Applications:</strong> GPS (Google Maps/Waze), game NavMesh pathfinding, warehouse robots (Amazon Kiva), network routing, 15-puzzle, AI planning.'
            ]
          },
          {
            id: 'u2-compare',
            title: 'Master Comparison of Search Algorithms',
            tag: 'Exam Table',
            table: {
              headers: ['Algorithm', 'Strategy / DS', 'Complete', 'Optimal', 'Time', 'Space'],
              rows: [
                ['BFS', 'FIFO queue, level order', 'Yes', 'Yes*', 'O(b^d)', 'O(b^d)'],
                ['DFS', 'LIFO stack, deepest first', 'No*', 'No', 'O(b^m)', 'O(bm)'],
                ['UCS', 'Priority queue, min g(n)', 'Yes', 'Yes', 'O(b^d)', 'O(b^d)'],
                ['Greedy Best-First', 'Priority queue, min h(n)', 'No*', 'No', 'O(b^m)', 'O(b^m)'],
                ['Hill Climbing', 'Best local neighbour', 'No', 'No', 'Varies', 'O(1)'],
                ['A* Search', 'Priority queue, min g+h', 'Yes', 'Yes*', 'O(b^d)', 'O(b^d)']
              ]
            },
            callout: {
              html: '<strong>*Conditions:</strong> BFS optimal only for equal step costs · DFS complete only on finite graphs with visited check · Greedy complete only with cycle checking · A* optimal only with admissible <code>h(n)</code>.'
            }
          }
        ]
      },
      {
        label: 'Part B · Knowledge Representation & Reasoning',
        topics: [
          {
            id: 'u2-kr',
            title: 'Knowledge Representation (Types & Schemes)',
            tag: 'KR',
            lead: 'Encodes world facts into computer-usable forms so systems can reason intelligently.',
            cards: [
              { title: '5 Types of Knowledge', bullets: ['<strong>Declarative:</strong> facts (“what”)', '<strong>Procedural:</strong> steps (“how”)', '<strong>Meta-knowledge:</strong> reliability of facts', '<strong>Heuristic:</strong> rules of thumb', '<strong>Structural:</strong> hierarchies & sets'] },
              { title: '4 Major KR Schemes', bullets: ['<strong>Logical:</strong> propositional / FOL', '<strong>Semantic Networks:</strong> concept graphs', '<strong>Frames:</strong> slot-and-filler records', '<strong>Production Rules:</strong> IF–THEN rules'] }
            ]
          },
          {
            id: 'u2-semnet-frames',
            title: 'Semantic Networks & Frames',
            tag: 'Structured KR',
            table: {
              headers: ['Aspect', 'Semantic Networks', 'Frames'],
              rows: [
                ['Structure', 'Graph of nodes (concepts) & labelled edges (is-a, has-a)', 'Structured records with slots, fillers, defaults & facets'],
                ['Inheritance', 'Natural via is-a links', 'Natural via AKO / is-a parent frames'],
                ['Best For', 'Taxonomies & simple relationships', 'Rich, multi-attribute objects/situations'],
                ['Procedures?', 'No', 'Yes (procedural attachment: if-needed / if-added)'],
                ['Parallel', 'Mind-map / concept map', 'Class & objects in OOP']
              ]
            },
            bullets: [
              '<strong>Semantic Net Strengths:</strong> visual, intuitive, efficient <code>is-a</code> queries. <strong>Limits:</strong> weak quantifiers (all/some), hard negation/complex logic, scaling maintenance.',
              '<strong>Real-World Semantic Nets:</strong> WordNet (NLP), Google Knowledge Graph, SNOMED CT (medical EHR ontologies).',
              '<strong>Frame Uses:</strong> OOP classes (Car extends Vehicle), product catalogues, CRM records, chatbot slot-filling (origin/destination/date).'
            ]
          },
          {
            id: 'u2-production-expert',
            title: 'Production Systems & Expert Systems',
            tag: 'Rules',
            flow: ['Match (IF vs WM)', 'Select (conflict resolution)', 'Execute (update WM)', 'Repeat'],
            cards: [
              { title: 'Production System Parts', bullets: ['<strong>Working Memory:</strong> current dynamic facts', '<strong>Rule Base:</strong> fixed IF–THEN rules', '<strong>Inference Engine:</strong> matches & fires rules'] },
              { title: 'Expert System Extras', bullets: ['<strong>User Interface:</strong> query & answer', '<strong>Explanation Facility:</strong> “why/how” trace', '<strong>Knowledge Acquisition:</strong> updates rules'] },
              { title: 'Chaining Modes', bullets: ['<strong>Forward Chaining:</strong> data-driven (facts → goal)', '<strong>Backward Chaining:</strong> goal-driven (goal → prove facts)'] }
            ],
            bullets: [
              '<strong>Classic Examples:</strong> <strong>MYCIN</strong> (bacterial infections/antibiotics), <strong>DENDRAL</strong> (molecular structure), <strong>XCON / R1</strong> (DEC VAX configuration).',
              '<strong>Modern Examples:</strong> IBM Watson (oncology hybrid), bank credit-scoring rule engines, tax prep software (TurboTax).'
            ]
          },
          {
            id: 'u2-logic',
            title: 'Propositional Logic & First-Order Logic (FOL)',
            tag: 'Logic',
            cards: [
              {
                title: 'Propositional Logic',
                bullets: [
                  'Atomic true/false symbols (e.g. <code>P</code>, <code>Q</code>)',
                  'Connectives: <code>¬</code> NOT, <code>∧</code> AND, <code>∨</code> OR, <code>→</code> implies, <code>↔</code> iff',
                  'Inference via truth tables & rules (e.g. <strong>Modus Ponens</strong>: P, P→Q ⊢ Q)',
                  'Limit: cannot quantify or relate objects compactly'
                ]
              },
              {
                title: 'First-Order Predicate Logic (FOL)',
                bullets: [
                  'Adds objects/constants, variables, predicates, functions',
                  'Quantifiers: <code>∀</code> (for all) & <code>∃</code> (there exists)',
                  'Supports unification & resolution inference',
                  'Expressive enough for real-world relational facts'
                ]
              }
            ],
            formula: { label: 'FOL Example (Unit II Q4)', text: '“Every student who studies AI understands search algorithms.”\n∀x ( Student(x) ∧ Studies(x, AI) → Understands(x, SearchAlgorithms) )' }
          },
          {
            id: 'u2-bayes',
            title: 'Reasoning Under Uncertainty & Bayes’ Theorem',
            tag: 'Probability',
            formula: { label: 'Bayes’ Theorem', text: 'P(H | E) = [ P(E | H) · P(H) ] / P(E)\n• P(H)   = Prior probability of hypothesis H\n• P(E|H) = Likelihood of evidence E given H\n• P(E)   = Marginal evidence = P(E|H)·P(H) + P(E|¬H)·P(¬H)\n• P(H|E) = Posterior probability (updated belief after observing E)' },
            bullets: [
              '<strong>Why needed:</strong> real-world data is noisy, incomplete, or contradictory — pure true/false logic fails.',
              '<strong>Uses:</strong> Naive Bayes spam filtering, medical diagnostics, fault detection, probabilistic robotics.',
              '<strong>Base-Rate Fallacy (Unit II Q5):</strong> disease prevalence = 0.1%, test accuracy = 95% (sens = 0.95, false pos = 0.05) → <code>P(disease | +) ≈ 0.00095 / (0.00095 + 0.04995) ≈ 1.9%</code>! Most positives are false alarms because the prior is tiny.'
            ]
          }
        ]
      }
    ],
    takeaways: [
      'Search algorithms differ mainly by which frontier node gets expanded next.',
      'BFS (FIFO) = optimal for equal costs, high memory; DFS (LIFO) = low memory O(bm), not optimal.',
      'A* (f = g + h) is optimal when h(n) is admissible; Hill Climbing uses O(1) space but traps in local maxima.',
      'Semantic nets = graphs (is-a); Frames = OOP-like slots & fillers; Production/Expert systems = IF–THEN rules.',
      'FOL adds objects, predicates & quantifiers (∀, ∃) beyond propositional logic.',
      'Bayes’ theorem updates belief from prior + likelihood to handle uncertainty.'
    ]
  },

  /* ===================== UNIT 3 ===================== */
  {
    id: 'unit-3',
    num: '3',
    accent: 'u3',
    shortLabel: 'Unit 3',
    title: 'Intelligent Agents',
    navTitle: 'Agents',
    subtitle: 'Agent architecture, PEAS framework, rationality, task environments, 5 agent types, autonomous & multi-agent systems, human–AI collaboration.',
    co: 'CO3 — Describe knowledge representation, reasoning techniques and intelligent agent models in AI.',
    parts: [
      {
        label: 'Part A · Agent Foundations',
        topics: [
          {
            id: 'u3-foundations',
            title: 'What is an Intelligent Agent?',
            tag: 'Core',
            diagram: 'agentCycle',
            cards: [
              { title: 'Human Agent', text: 'Sensors: eyes, ears · Actuators: hands, legs' },
              { title: 'Robot Agent', text: 'Sensors: cameras, lidar · Actuators: motors, grippers' },
              { title: 'Software Agent', text: 'Sensors: keystrokes, files · Actuators: screen, API calls' }
            ],
            callout: {
              type: 'teal',
              html: '<strong>Rational Agent:</strong> chooses the action expected to maximize its performance measure — depends on <strong>(1) Performance Measure, (2) Percept Sequence, (3) Prior Knowledge, (4) Available Actions</strong>. <em>Rationality ≠ perfection or omniscience.</em>'
            }
          },
          {
            id: 'u3-peas',
            title: 'PEAS Framework',
            tag: 'Exam Table',
            table: {
              headers: ['Agent', 'P — Performance', 'E — Environment', 'A — Actuators', 'S — Sensors'],
              rows: [
                ['Vacuum Robot', 'Dirt cleaned, time, energy', 'Room / house floors', 'Wheels, brushes, suction', 'Bump, dirt, cliff sensors'],
                ['Self-Driving Car', 'Safety, speed, comfort', 'Roads, traffic, pedestrians', 'Steering, brakes, signals', 'Camera, GPS, radar/lidar'],
                ['Shopping Assistant', 'Relevant recs, sales', 'E-commerce website', 'Screen display, email', 'Clicks, searches, history']
              ]
            }
          },
          {
            id: 'u3-environments',
            title: '6 Dimensions of Task Environments',
            tag: 'Properties',
            table: {
              headers: ['Dimension', 'Easier Side', 'Harder Side', 'Chess', 'Vacuum', 'Self-Driving'],
              rows: [
                ['Observability', 'Fully observable', 'Partially observable', 'Fully', 'Partially', 'Partially'],
                ['Outcome', 'Deterministic', 'Stochastic', 'Deterministic', 'Stochastic', 'Stochastic'],
                ['Decisions', 'Episodic', 'Sequential', 'Sequential', 'Sequential', 'Sequential'],
                ['Change', 'Static', 'Dynamic', 'Static', 'Dynamic', 'Dynamic'],
                ['Values', 'Discrete', 'Continuous', 'Discrete', 'Discrete', 'Continuous'],
                ['Agents', 'Single-agent', 'Multi-agent', 'Multi', 'Single', 'Multi']
              ]
            },
            callout: {
              html: '<strong>Rule of thumb:</strong> More right-hand-side properties = harder agent design.'
            }
          }
        ]
      },
      {
        label: 'Part B · Agent Architectures',
        topics: [
          {
            id: 'u3-architectures',
            title: '5 Agent Architectures (Increasing Intelligence)',
            tag: 'Compare',
            table: {
              headers: ['Architecture', 'Memory?', 'Goal?', 'Compares?', 'Learns?', 'Key Idea & Example'],
              rows: [
                ['Simple Reflex', 'No', 'No', 'No', 'No', 'IF condition THEN action on current percept only (thermostat, auto door)'],
                ['Model-Based Reflex', 'Yes', 'No', 'No', 'No', 'Keeps internal state/world model for partial observability (vacuum w/ memory)'],
                ['Goal-Based', 'Yes', 'Yes', 'No', 'No', 'Checks which action moves closer to explicit goal; enables planning (GPS route)'],
                ['Utility-Based', 'Yes', 'Yes', 'Yes', 'No', 'Maximizes expected utility score (trade-off: time, cost, safety — ride-share)'],
                ['Learning Agent', 'Yes', 'Yes', 'Yes', 'Yes', 'Improves over time from feedback (spam filter, recommenders, AlphaGo)']
              ]
            }
          },
          {
            id: 'u3-learning-parts',
            title: 'Learning Agent — 4 Core Components',
            tag: 'Architecture',
            cards: [
              { title: 'Performance Element', text: 'Selects external actions (the underlying agent).' },
              { title: 'Critic', text: 'Judges how well agent acted via external feedback.' },
              { title: 'Learning Element', text: 'Updates the performance element using critic feedback.' },
              { title: 'Problem Generator', text: 'Suggests exploratory actions to find better strategies.' }
            ]
          }
        ]
      },
      {
        label: 'Part C · Agents in the Real World',
        topics: [
          {
            id: 'u3-autonomous',
            title: 'Autonomous Intelligent Systems',
            tag: 'Spectrum',
            lead: 'Operate and decide with little or no human intervention using live percepts and learned experience.',
            flow: ['Manual (basic dishwasher)', 'Assisted (cruise control)', 'Semi-Autonomous (lane-keep + auto-brake)', 'Fully Autonomous (no steering wheel)']
          },
          {
            id: 'u3-mas',
            title: 'Multi-Agent Systems (MAS): Cooperation & Coordination',
            tag: 'MAS',
            cards: [
              { title: 'Cooperative MAS', text: 'Shared goal; communicate & divide work.', eg: 'Delivery drones splitting city zones' },
              { title: 'Competitive MAS', text: 'Conflicting goals; one’s gain = other’s loss.', eg: 'Two chess programs' },
              { title: 'Coordination Mechanisms', text: 'Turn-taking, spatial zoning, or central coordinator to prevent clashes.' }
            ],
            callout: {
              type: 'teal',
              html: '<strong>Warehouse Example (Amazon-style):</strong> 3 packages arrive → coordinator assigns 1 per robot → parallel trips → robots broadcast positions to avoid aisle collisions.'
            }
          },
          {
            id: 'u3-human-ai',
            title: 'Human–AI Collaboration & Applications',
            tag: 'Real World',
            cards: [
              { title: 'AI Strengths', bullets: ['Speed & scale', 'Consistency', 'Pattern-spotting in big data'] },
              { title: 'Human Strengths', bullets: ['Judgement & empathy', 'Ethics & values', 'Legal accountability'] }
            ],
            bullets: [
              '<strong>Collaboration Pairs:</strong> Radiology X-ray highlights (doctor decides) · Aviation autopilot (pilot handles emergencies) · GPS routes (driver chooses) · Code assistants (dev reviews) · Chatbots (escalate complex cases) · Fraud flags (analyst decides) · Content moderation (humans review edge cases).',
              '<strong>Domains:</strong> Home/Robotics (vacuums, thermostats), Transport (AVs, GPS), E-Commerce (recs), Healthcare (diagnosis), Logistics (warehouses, drones), Everyday SW (spam filters, voice assistants).'
            ]
          }
        ]
      }
    ],
    takeaways: [
      'Agent = sensors → function → actuators loop; rational ≠ omniscient.',
      'PEAS defines Performance, Environment, Actuators, Sensors for any task.',
      '5 agent ladder: Simple Reflex → Model-Based → Goal-Based → Utility-Based → Learning.',
      'Learning agent needs Performance Element, Critic, Learning Element & Problem Generator.',
      'MAS coordinate cooperative or competitive agents via zones, turns, or coordinators.',
      'Human–AI teams pair AI speed/pattern-finding with human judgement & accountability.'
    ]
  },

  /* ===================== UNIT 4 ===================== */
  {
    id: 'unit-4',
    num: '4',
    accent: 'u4',
    shortLabel: 'Unit 4',
    title: 'Evolution of Modern AI & Foundation Models',
    navTitle: 'Modern AI',
    subtitle: 'Symbolic vs Statistical AI, Machine Learning, Deep Learning architectures, Foundation Models, Multimodal, Agentic, Edge & Tiny AI.',
    co: 'CO4 — Explain the evolution of Machine Learning, Deep Learning and modern AI paradigms.',
    parts: [
      {
        label: 'Part A · Evolution of Modern AI',
        topics: [
          {
            id: 'u4-evolution',
            title: 'Booms, Winters & Symbolic vs Statistical AI',
            tag: 'Paradigms',
            timeline: [
              { year: '1956–74', text: 'Boom 1: big early promises; computers too slow.' },
              { year: '1974–80', text: 'Winter 1: funding cut as hype outpaced results.' },
              { year: '1980s', text: 'Boom 2: commercial expert systems (MYCIN, XCON).' },
              { year: 'Late 80s–90s', text: 'Winter 2: high upkeep; special hardware collapsed.' },
              { year: '2000s+', text: 'Revival: big data + GPUs + better algorithms.' },
              { year: '2012 / 2017 / 2020s', text: 'AlexNet DL → Transformer → Foundation Models & Agents.' }
            ],
            table: {
              headers: ['Aspect', 'Symbolic AI (GOFAI)', 'Statistical AI (ML)'],
              rows: [
                ['Knowledge Source', 'Hand-written IF–THEN rules & logic', 'Learned patterns from data'],
                ['Reasoning', 'Exact logic / deduction', 'Probabilities & correlations'],
                ['Handles Noise?', 'Poorly (brittle)', 'Well (robust to fuzzy input)'],
                ['Explainability', 'High (transparent rules)', 'Lower (often black-box)'],
                ['Data Needed', 'Little', 'Large datasets'],
                ['Main Limit', 'Knowledge acquisition bottleneck', 'Needs data, compute & bias checks']
              ]
            },
            callout: {
              type: 'teal',
              html: '<strong>Hybrid / Neuro-Symbolic AI:</strong> neural part perceives (sees/hears/reads) + symbolic part enforces rules & safety (e.g. AV detects stop sign + rule mandates stop; chatbot LLM + compliance guardrails).'
            }
          },
          {
            id: 'u4-ml-overview',
            title: 'Machine Learning Overview & Workflow',
            tag: 'ML',
            bullets: [
              '<strong>Arthur Samuel (1959):</strong> learning from data without being explicitly programmed.',
              '<strong>Paradigm shift:</strong> Traditional = <code>Data + Rules → Answers</code> vs ML = <code>Data + Answers → Model (Rules)</code>.',
              '<strong>Key terms:</strong> Feature (input), Label/Target (output), Model <code>f(x)</code>, Training (adjust weights), Inference (predict new data), Parameters (learned weights).',
              '<strong>Data split:</strong> Train (~70%) · Validation (~15%, tune settings) · Test (~15%, locked final score).'
            ],
            flow: ['1. Collect', '2. Clean & Prep', '3. Choose Model', '4. Train', '5. Test/Eval', '6. Deploy & Monitor']
          },
          {
            id: 'u4-ml-types',
            title: 'Types of Machine Learning',
            tag: 'Core',
            cards: [
              {
                title: 'Supervised Learning',
                bullets: [
                  'Labelled data · direct feedback',
                  '<strong>Classification</strong> (category: spam/disease)',
                  '<strong>Regression</strong> (number: price, ETA)',
                  'Algos: Linear/Logistic Reg, Decision Tree, KNN, Naive Bayes, Random Forest, SVM'
                ]
              },
              {
                title: 'Unsupervised Learning',
                bullets: [
                  'Unlabelled data · discover structure',
                  '<strong>Clustering:</strong> K-Means (pick k → assign → recenter → repeat)',
                  '<strong>Dim. Reduction:</strong> PCA (compress features)',
                  '<strong>Association:</strong> bread → butter · <strong>Anomaly:</strong> fraud'
                ]
              },
              {
                title: 'Reinforcement Learning (RL)',
                bullets: [
                  'Trial & error · delayed reward/penalty',
                  'Agent → Action → State + Reward',
                  'Learns <strong>Policy</strong> (state → action); balances explore vs exploit'
                ],
                eg: 'AlphaGo, robots, data-center cooling, RLHF'
              },
              {
                title: 'Semi- & Self-Supervised',
                bullets: [
                  '<strong>Semi-supervised:</strong> few labels + many unlabelled (X-rays)',
                  '<strong>Self-supervised:</strong> auto labels from data (predict next/masked word — LLMs!)'
                ]
              }
            ]
          },
          {
            id: 'u4-eval',
            title: 'Overfitting, Underfitting & Evaluation Metrics',
            tag: 'Metrics',
            cards: [
              { title: 'Underfitting (High Bias)', text: 'Too simple; poor on train & test.', eg: 'Fix: richer model, add features, train longer' },
              { title: 'Overfitting (High Variance)', text: 'Memorizes noise; great on train, poor on test.', eg: 'Fix: more data, simpler model, regularization, dropout, early stopping, CV' }
            ],
            formula: { label: 'Confusion Matrix Metrics (Slide example: TP=40, FN=10, FP=5, TN=45)', text: 'Accuracy  = (TP + TN) / All      = 85/100 = 85%\nPrecision = TP / (TP + FP)       = 40/45  = 89%   (key for spam filter)\nRecall    = TP / (TP + FN)       = 40/50  = 80%   (key for cancer screening)\nF1 Score  = 2 · (P · R) / (P+R)  ≈ 84%            (balances Precision & Recall)' }
          },
          {
            id: 'u4-dl-intro',
            title: 'Deep Learning Basics & ML vs DL',
            tag: 'DL',
            formula: { label: 'Artificial Neuron & Training Loop', text: 'output = activation( Σ(xi · wi) + b )\nActivations:  ReLU = max(0,x)  |  Sigmoid ∈ (0,1)  |  Tanh ∈ (−1,1)  |  Softmax (sums to 100%)\nTraining:     Forward pass → Loss → Backpropagation → Gradient Descent update (× epochs)' },
            table: {
              headers: ['Aspect', 'Machine Learning', 'Deep Learning'],
              rows: [
                ['Features', 'Hand-engineered by humans', 'Automatically learned in layers'],
                ['Data / Hardware', 'Small–medium / CPU', 'Very large / GPU or TPU'],
                ['Best For', 'Structured tabular data', 'Images, audio, video, text'],
                ['Explainability', 'Easier to interpret', 'Black-box (harder to explain)']
              ]
            },
            callout: {
              html: '<strong>Post-2012 takeoff:</strong> Big Data + GPUs/TPUs (10–100× faster) + better algos (ReLU, dropout, Transformers) + PyTorch/TensorFlow. Milestone: <strong>AlexNet (2012)</strong>.'
            }
          },
          {
            id: 'u4-dl-types',
            title: 'Types & Applications of Deep Learning',
            tag: 'Architectures',
            table: {
              headers: ['Network', 'Core Mechanism', 'Key Applications'],
              rows: [
                ['ANN / MLP', 'Fully connected dense layers', 'Tabular data (churn, sales, credit)'],
                ['CNN', 'Convolution filters + pooling + FC', 'Face unlock, X-ray tumors, lane detection, crop disease'],
                ['RNN / LSTM / GRU', 'Step-by-step sequence memory & gates', 'Speech, time-series (mostly replaced by Transformers for text)'],
                ['Transformer', 'Parallel self-attention (“Attention Is All You Need”, 2017)', 'GPT, BERT, Gemini, Claude, Vision Transformers'],
                ['Autoencoder', 'Encoder → compact code → Decoder', 'Denoising, anomaly detection, compression'],
                ['GAN', 'Generator (forger) vs Discriminator (detective)', 'Synthetic faces, art, data augmentation'],
                ['Diffusion', 'Learn to reverse added noise + text prompt', 'Stable Diffusion, DALL·E, Midjourney']
              ]
            },
            callout: {
              type: 'rose',
              html: '<strong>DL Limitations:</strong> data-hungry, costly energy/compute, black-box, inherited bias, adversarial attacks (tiny pixel tweaks), hallucinations.'
            }
          }
        ]
      },
      {
        label: 'Part B · Foundation Models & Modern AI Paradigms',
        topics: [
          {
            id: 'u4-foundation',
            title: 'Foundation Models & LLMs',
            tag: 'Modern AI',
            lead: 'Coined by Stanford (2021): massive models pre-trained once on broad data, adapted to many tasks (GPT, Gemini, Claude, Llama, BERT, CLIP).',
            flow: ['1. Pre-train (next-token)', '2. Fine-tune (instructions)', '3. Align (RLHF)', '4. Deploy (API/prompts)'],
            bullets: [
              '<strong>Shift:</strong> one specialized model per task → one foundation model, many tasks.',
              '<strong>Adapting:</strong> Prompting (zero retraining) · <strong>RAG</strong> (ground with docs) · Fine-tuning (custom domain/style) · Tools/Agents.',
              '<strong>Core risks:</strong> hallucination, bias, privacy/copyright, high cost/energy, deepfakes/scams.'
            ]
          },
          {
            id: 'u4-multimodal',
            title: 'Multimodal AI',
            tag: 'Modalities',
            lead: 'Processes and generates across multiple data types — text, image, audio, and video — in a unified model.',
            cards: [
              { title: 'Image + Text → Text', text: 'Photo of leaf + question → disease ID & fix.' },
              { title: 'Text → Image / Video', text: 'Prompt → generated art or clips (DALL·E, Sora).' },
              { title: 'Speech ↔ Speech', text: 'Real-time cross-language voice translation.' },
              { title: 'Video → Summary', text: 'Meeting recording → concise action items.' }
            ]
          },
          {
            id: 'u4-agentic',
            title: 'Agentic AI',
            tag: 'Agents+',
            lead: 'Uses a foundation model as a “brain” to autonomously pursue goals: plans steps, calls tools/APIs, checks results, and adapts.',
            flow: ['Goal', 'Plan', 'Act (Tools/APIs)', 'Observe', 'Reflect & Retry'],
            bullets: [
              '<strong>Chatbot vs Agentic AI:</strong> chatbot answers 1 question (no action) vs agentic AI completes multi-step goals using external tools.',
              '<strong>6 Building Blocks:</strong> Brain (LLM) · Tools · Memory (short + long term) · Planner · Environment feedback · Guardrails (human sign-off for irreversible actions).',
              '<strong>Uses:</strong> coding agents, refund workflows, invoice matching, travel rebooking, meeting scheduling.'
            ]
          },
          {
            id: 'u4-edge-tiny',
            title: 'Edge AI & Tiny AI (TinyML)',
            tag: 'On-Device',
            table: {
              headers: ['Tier', 'Where It Runs', 'Memory', 'Power', 'Latency', 'Examples'],
              rows: [
                ['Cloud AI', 'Data center', 'GB–TB', 'kW+', 'Higher (network)', 'Large LLMs, training'],
                ['Edge AI', 'Phone, camera, car', 'MB–GB', 'Watts', 'Low (ms)', 'Face unlock, dashcam ADAS'],
                ['Tiny AI / TinyML', 'MCU (ESP32, Arduino BLE)', 'KBs RAM', 'Milliwatts', 'Very low (always-on)', 'Wake-word, fall/heart sensors']
              ]
            },
            cards: [
              { title: 'Quantization', text: 'Lower precision (32-bit → 8-bit, 4× smaller).' },
              { title: 'Pruning', text: 'Remove low-impact weights/connections.' },
              { title: 'Distillation', text: 'Large “teacher” trains small “student”.' },
              { title: 'Efficient Models', text: 'MobileNet, Small Language Models (SLMs).' }
            ],
            callout: {
              type: 'teal',
              html: '<strong>Why Edge/Tiny?</strong> Low latency, privacy (data stays local), works offline, lower bandwidth cost.'
            }
          }
        ]
      }
    ],
    takeaways: [
      'AI moved from brittle hand-coded Symbolic rules to data-driven Statistical ML & Deep Learning.',
      'ML types: Supervised (labelled), Unsupervised (unlabelled), Reinforcement (reward), plus Semi/Self-supervised.',
      'Balance Bias/Variance; judge classifiers via Precision, Recall & F1 (not Accuracy alone).',
      'Transformers (2017) unlocked Foundation Models, LLMs, Multimodal & Agentic AI.',
      'Compress models via Quantization, Pruning & Distillation to run on Edge/TinyML hardware.'
    ]
  },

  /* ===================== UNIT 5 ===================== */
  {
    id: 'unit-5',
    num: '5',
    accent: 'u5',
    shortLabel: 'Unit 5',
    title: 'Generative AI & Responsible AI',
    navTitle: 'GenAI & RAI',
    subtitle: 'Generative AI, LLMs, prompt engineering, RAG, hallucinations, Explainable AI (XAI), fairness, bias, privacy, security, governance & ethics.',
    co: 'CO5 — Apply prompt engineering principles and Responsible AI concepts for Generative AI & LLMs.',
    parts: [
      {
        label: 'Part A · Generative Artificial Intelligence',
        topics: [
          {
            id: 'u5-genai',
            title: 'Generative AI Concepts & Applications',
            tag: 'GenAI',
            table: {
              headers: ['Aspect', 'Discriminative AI', 'Generative AI'],
              rows: [
                ['Purpose', 'Decide / classify (“What is this?”)', 'Create new content (“Make me one”)'],
                ['Learns', 'Boundary between classes', 'Probability distribution of data'],
                ['Output', 'Label or number (spam / price)', 'Text, image, audio, video, code, 3D']
              ]
            },
            bullets: [
              '<strong>Model Families:</strong> Autoregressive Transformers (GPT, Gemini, Claude, Llama) · Diffusion (Stable Diffusion, DALL·E, Midjourney) · GANs · VAEs.',
              '<strong>Tools by Modality:</strong> Text (ChatGPT, Gemini, Claude) · Image (DALL·E, Firefly) · Audio (Suno, ElevenLabs) · Video (Sora, Veo, Runway) · Code (Copilot, Claude Code).',
              '<strong>Pros:</strong> fast drafts, personalization, creativity. <strong>Cons:</strong> hallucinations, bias, copyright/privacy, deepfakes, energy cost.'
            ]
          },
          {
            id: 'u5-llms',
            title: 'Large Language Models (LLMs)',
            tag: 'LLM',
            flow: ['Prompt', 'Tokenizer', 'Embeddings', 'Transformer Layers', 'Next-Token Probabilities'],
            cards: [
              { title: 'Tokens & Context Window', text: '~1 token ≈ ¾ English word. Window holds prompt + history + docs + reply; earlier info dropped if exceeded.' },
              { title: 'Embeddings', text: 'Dense vectors of meaning; similarity via cosine similarity. Powers semantic search & RAG.' },
              { title: 'Decoding Controls', bullets: ['<strong>Temp 0–0.3:</strong> factual/code', '<strong>Temp 0.5–0.8:</strong> balanced', '<strong>Temp &gt;1:</strong> creative/risky', '<strong>Top-p:</strong> nucleus sampling · <strong>Max tokens</strong>'] },
              { title: 'Closed API vs Open-Weight', text: 'Closed (GPT, Gemini, Claude): pay/token, cloud data. Open (Llama, Mistral, Qwen): self-host, local privacy, customizable.' }
            ],
            bullets: [
              '<strong>Strengths:</strong> summarizing, translating, drafting, coding, QA on given text. <strong>Weaknesses:</strong> exact math w/o tools, post-cutoff facts, private data, admitting uncertainty.'
            ]
          },
          {
            id: 'u5-prompt',
            title: 'Prompt Engineering Fundamentals & Techniques',
            tag: 'Prompting',
            lead: '5-part anatomy of a strong prompt: Role + Task + Context + Format + Constraints.',
            cards: [
              { title: 'Zero-Shot', text: 'Instruction only — simple tasks.' },
              { title: 'Few-Shot', text: 'Give input/output examples — style & classification.' },
              { title: 'Chain-of-Thought (CoT)', text: 'Ask for step-by-step reasoning — math/logic.' },
              { title: 'Role & System Prompt', text: 'Persona, tone, scope, safety rules.' },
              { title: 'Prompt Chaining', text: 'Multi-step pipeline (summarize → extract → report).' },
              { title: 'Self-Consistency', text: 'Run multiple times; pick majority answer.' },
              { title: 'ReAct', text: 'Reason + Act: think → tool → observe → repeat.' },
              { title: 'Tree of Thoughts / Reflection', text: 'Explore branches or critique & revise own draft.' }
            ],
            callout: {
              type: 'teal',
              html: '<strong>Best Practices:</strong> use delimiters (<code>###</code> / quotes), specify output format (JSON/table/bullets), allow “I don’t know”, iterate one change at a time. Avoid vague 1-word prompts or pasting secrets.'
            }
          },
          {
            id: 'u5-rag',
            title: 'Retrieval-Augmented Generation (RAG)',
            tag: 'Grounding',
            lead: '“Open-book exam” for LLMs — fixes frozen knowledge, missing private data, and hallucination.',
            flow: ['Index: Docs → Chunks (200–500w) → Embed → Vector DB', 'Query: Q → Embed → Top-k Retrieve → Prompt + Cite → LLM Answer'],
            table: {
              headers: ['Approach', 'Changes Weights?', 'Best For', 'Cost', 'Citations?'],
              rows: [
                ['Prompting', 'No', 'Tone, format, quick tasks', 'Lowest', 'No'],
                ['RAG', 'No', 'Fresh / private / factual docs', 'Low–Med', 'Yes'],
                ['Fine-tuning', 'Yes', 'Specialized style / domain skill', 'High', 'No']
              ]
            },
            bullets: [
              '<strong>Challenges:</strong> bad retrieval, awkward chunking (splitting tables), stale index, access control, long-context noise.'
            ]
          },
          {
            id: 'u5-hallucination',
            title: 'Hallucination in LLMs & Mitigation',
            tag: 'Safety',
            lead: 'Fluent, confident output that is false or unsupported — caused because LLMs predict likely tokens, not verified truth.',
            cards: [
              { title: '6 Types', bullets: ['Factual (wrong dates/numbers)', 'Fabricated sources/citations', 'Logical contradictions', 'Context/faithfulness drift', 'Instruction ignored', 'Visual (nonexistent objects)'] },
              { title: '6 Causes', bullets: ['Next-token prediction ≠ truth', 'Training data gaps/noise', 'Outdated cutoff', 'Pressure to always answer', 'Ambiguous prompts', 'High temperature'] }
            ],
            flow: ['1. Base Model Tuning', '2. Careful Prompt + Low Temp', '3. RAG & Tools', '4. Auto Citations/Checks', '5. Human Verification'],
            callout: {
              type: 'rose',
              html: '<strong>Real Cases:</strong> US lawyers fined for fake chatbot citations (2023); Canadian airline held liable for chatbot’s false refund policy (2024). Rule: <em>“AI drafts, humans verify.”</em>'
            }
          }
        ]
      },
      {
        label: 'Part B · Responsible & Explainable Artificial Intelligence',
        topics: [
          {
            id: 'u5-rai-principles',
            title: '6 Core Responsible AI Principles',
            tag: 'RAI',
            cards: [
              { title: 'Fairness', text: 'Equitable outcomes across groups.' },
              { title: 'Reliability & Safety', text: 'Works consistently & safely under edge cases.' },
              { title: 'Privacy & Security', text: 'Protects personal data & resists attacks.' },
              { title: 'Inclusiveness', text: 'Accessible & beneficial across diverse users.' },
              { title: 'Transparency & XAI', text: 'Discloses AI use & explains decisions.' },
              { title: 'Accountability', text: 'Humans remain legally & ethically responsible.' }
            ]
          },
          {
            id: 'u5-xai',
            title: 'Explainable AI (XAI)',
            tag: 'XAI',
            bullets: [
              '<strong>Why XAI?</strong> trust, debugging, fairness audits, legal compliance (GDPR “right to explanation”), safety.',
              '<strong>Inherently interpretable:</strong> Linear Regression, Decision Trees, IF–THEN rules (clear, sometimes less accurate).',
              '<strong>Post-hoc:</strong> explains black-box after training — <strong>Global</strong> (overall model) vs <strong>Local</strong> (single decision).'
            ],
            cards: [
              { title: 'LIME', text: 'Fits a simple local surrogate model around one prediction.' },
              { title: 'SHAP', text: 'Game-theory contribution score per feature (positive vs negative bars).' },
              { title: 'Grad-CAM / Saliency', text: 'CNN pixel heat-maps showing where a vision model looked.' },
              { title: 'Counterfactuals', text: '“If income were ₹5k higher, loan would be approved.”' }
            ]
          },
          {
            id: 'u5-fairness',
            title: 'Fairness, Bias & Transparency',
            tag: 'Ethics',
            bullets: [
              '<strong>Bias Sources:</strong> Data bias (under-representation) · Algorithmic bias (proxy features/objective) · Human/label bias.',
              '<strong>Real Cases:</strong> Amazon hiring tool (2018, male bias) · Face recognition (higher error on darker skin) · COMPAS recidivism · Pincode proxies.',
              '<strong>Fairness Metrics:</strong> <em>Demographic Parity</em> (equal approval rates; e.g. 60% vs 30% = 30-pt gap) · <em>Equal Opportunity</em> (equal TPR for qualified) · <em>Calibration</em> (same meaning of score). <em>Note: all 3 cannot always hold simultaneously.</em>',
              '<strong>Mitigation:</strong> Pre-process (balance/remove proxies) · In-process (fairness constraints) · Post-process (adjust thresholds) · Continuous monitoring.',
              '<strong>Transparency Tools:</strong> <strong>Model Cards</strong> (purpose/limits/data) · <strong>Datasheets for Datasets</strong> · <strong>User Disclosure</strong> (label AI content) · <strong>Audit Trails</strong>.'
            ]
          },
          {
            id: 'u5-privacy-security',
            title: 'Privacy & Security in AI',
            tag: 'Security',
            cards: [
              {
                title: 'Privacy Controls & Laws',
                bullets: [
                  'Data minimisation & consent',
                  'Anonymisation (re-ID risk remains)',
                  '<strong>Differential Privacy:</strong> add calibrated noise',
                  '<strong>Federated Learning:</strong> train on device; share updates only',
                  'Laws: <strong>India DPDP Act (2023)</strong>, <strong>EU GDPR</strong>'
                ]
              },
              {
                title: '5 Major AI Security Threats',
                bullets: [
                  '<strong>Adversarial examples:</strong> sticker flips stop sign',
                  '<strong>Data poisoning:</strong> corrupt training samples',
                  '<strong>Prompt injection:</strong> hidden text hijacks LLM',
                  '<strong>Model theft / leakage:</strong> clone or expose data',
                  '<strong>Deepfakes & scams:</strong> cloned voice/video fraud'
                ]
              }
            ]
          },
          {
            id: 'u5-governance',
            title: 'AI Governance & Ethical/Societal Implications',
            tag: 'Policy',
            table: {
              headers: ['EU AI Act (2024) Tier', 'Rule', 'Examples'],
              rows: [
                ['Unacceptable Risk', 'Banned', 'Social scoring, manipulative AI'],
                ['High Risk', 'Strict rules & audits', 'Hiring, credit, medical, exams'],
                ['Limited Risk', 'Transparency required', 'Chatbots, deepfake labels'],
                ['Minimal Risk', 'Free use', 'Spam filters, video games']
              ]
            },
            bullets: [
              '<strong>Key Frameworks:</strong> EU AI Act (2024) · NIST AI RMF (Govern, Map, Measure, Manage) · OECD AI Principles · India (DPDP Act 2023, IndiaAI Mission, MeitY) · ISO/IEC 42001.',
              '<strong>Org Governance:</strong> AI policy, ethics board, model inventory, impact assessment, human override, incident response.',
              '<strong>Societal Impacts:</strong> job displacement & reskilling · misinformation/deepfakes · copyright/creator rights · energy/water footprint · digital divide · over-reliance.',
              '<strong>5-Q Ethical Check:</strong> Who is affected? Any harm? Fair & explainable? Lawful data? Who is accountable?'
            ]
          }
        ]
      }
    ],
    takeaways: [
      'Generative AI creates new content (learns distribution); Discriminative AI labels/predicts.',
      'LLM pipeline: Prompt → Tokenize → Embed → Transformer → Next token; control with Temp & Top-p.',
      'Strong prompt = Role + Task + Context + Format + Constraints; use Few-Shot, CoT & ReAct.',
      'RAG grounds LLMs in private/fresh docs with citations — beats hallucination better than guessing.',
      'XAI tools: LIME, SHAP, Grad-CAM, Counterfactuals; check bias with parity/opportunity/calibration.',
      'Govern AI across lifecycle using EU AI Act risk tiers, NIST RMF, DPDP Act 2023 & GDPR.'
    ]
  },

  /* ===================== UNIT 6 ===================== */
  {
    id: 'unit-6',
    num: '6',
    accent: 'u6',
    shortLabel: 'Unit 6',
    title: 'AI Ecosystem & Future Trends',
    navTitle: 'Ecosystem',
    subtitle: '6-layer AI stack, Python libraries, TensorFlow vs PyTorch, Hugging Face, Ollama, LangChain, Vector DBs, MLOps workflow, AGI & Sustainable AI.',
    co: 'CO6 — Describe the AI development ecosystem, emerging technologies and future trends.',
    parts: [
      {
        label: 'Part A · Tools, Frameworks & Platforms',
        topics: [
          {
            id: 'u6-ecosystem',
            title: 'AI Development Ecosystem, Hardware & Cloud',
            tag: 'Stack',
            diagram: 'aiStack',
            cards: [
              { title: 'CPU', text: 'Few strong cores; data prep & small ML.' },
              { title: 'GPU', text: 'Thousands of parallel cores; DL & LLM matrix math.' },
              { title: 'TPU (Google)', text: 'Custom matrix ASIC for cloud training/serving.' },
              { title: 'NPU', text: 'Low-power phone/laptop AI block (face unlock, on-device).' }
            ],
            bullets: [
              '<strong>Stakeholders:</strong> universities, big tech (Google, Microsoft, Meta, OpenAI, Anthropic, Nvidia), open-source, startups, cloud providers, governments (IndiaAI Mission).',
              '<strong>Cloud & Compute:</strong> Google Colab (free GPU), Kaggle (notebooks/datasets), AWS SageMaker, Google Vertex AI, Azure ML, local Ollama.'
            ]
          },
          {
            id: 'u6-python',
            title: 'Python Ecosystem for AI',
            tag: 'Libraries',
            table: {
              headers: ['Library / Tool', 'Purpose'],
              rows: [
                ['NumPy', 'Fast N-D arrays & vectorized linear algebra (stack foundation)'],
                ['Pandas', 'DataFrames — load CSV/Excel, clean missing values, filter, groupby'],
                ['Matplotlib / Seaborn', 'Plots, histograms, scatter charts & confusion/correlation heat-maps'],
                ['scikit-learn', 'Classic ML (regression, trees, KNN, SVM, RF, K-Means, PCA, CV, metrics)'],
                ['TensorFlow / PyTorch', 'Deep learning & neural networks'],
                ['Transformers / NLTK / spaCy', 'NLP pipelines & LLM tooling'],
                ['OpenCV / torchvision', 'Image processing & computer vision'],
                ['Jupyter / Colab / pip / conda / Git', 'Notebooks, environments, packages & version control']
              ]
            }
          },
          {
            id: 'u6-tf-pytorch',
            title: 'TensorFlow vs PyTorch',
            tag: 'Frameworks',
            bullets: [
              '<strong>Shared Core:</strong> Tensors (0-D scalar → 1-D vector → 2-D matrix → 3-D RGB image → 4-D batch), auto-differentiation, layers, optimizers (Adam, SGD), GPU/TPU support.',
              '<strong>Static vs Dynamic Graphs:</strong> classic TF 1.x = static (define → compile → run). PyTorch & TF 2 eager = <strong>dynamic</strong> (Pythonic, easy debugging — modern default).',
              '<strong>Training Loop:</strong> Load batch → Forward pass → Loss → Backward pass (grads) → Optimizer update.'
            ],
            table: {
              headers: ['Aspect', 'TensorFlow (Google, 2015)', 'PyTorch (Meta / Linux Found., 2016)'],
              rows: [
                ['High-Level API', 'Keras (built-in, quick start)', 'Pythonic native modules / Lightning'],
                ['Strength', 'Production, TF Lite (mobile), TF.js (web), TFX', 'Research, LLMs, Hugging Face default, debugging'],
                ['Serving / Export', 'TF Serving, TF Lite, TF.js', 'TorchServe, ExecuTorch, ONNX']
              ]
            },
            callout: {
              type: 'teal',
              html: '<strong>Also know:</strong> <strong>JAX</strong> (fast NumPy-like autodiff), <strong>Keras 3</strong> (multi-backend), <strong>ONNX</strong> (portable model exchange format).'
            }
          },
          {
            id: 'u6-hf-ollama',
            title: 'Hugging Face & Ollama',
            tag: 'Hubs',
            cards: [
              {
                title: 'Hugging Face (Open AI Hub)',
                bullets: [
                  'Model Hub, Datasets, <code>transformers</code> lib, Spaces (demos), leaderboards',
                  'Pick model by: task, size/RAM, licence, model card, language (e.g. Hindi), feedback',
                  '<strong>Adaptation ladder:</strong> Prompt → RAG → PEFT/LoRA → Full fine-tuning'
                ]
              },
              {
                title: 'Ollama (Local LLMs)',
                bullets: [
                  'Runs Llama, Mistral, Gemma, Qwen locally on <code>localhost:11434</code>',
                  'CLI: <code>ollama pull llama3</code> · <code>ollama run llama3</code> · <code>ollama list</code>',
                  'Usually pre-<strong>quantised</strong> (16-bit → 8/4-bit) to fit laptop RAM'
                ]
              }
            ],
            table: {
              headers: ['Factor', 'Local (Ollama)', 'Cloud API'],
              rows: [
                ['Privacy / Internet', 'Data stays local · works offline', 'Sent to provider · internet required'],
                ['Cost', 'Free after hardware', 'Pay per token'],
                ['Quality / Scale', 'Smaller models, hardware-bound', 'Largest frontier models, elastic']
              ]
            }
          },
          {
            id: 'u6-langchain',
            title: 'LangChain & Orchestration Tools',
            tag: 'Orchestration',
            bullets: [
              '<strong>LangChain “LEGO blocks”:</strong> Model wrappers · Prompt templates · Chains (<code>prompt → model → parser</code>) · Memory (chat history) · Retrievers / vector stores · Tools & ReAct Agents.',
              '<strong>Campus Assistant Pattern:</strong> Web chat → LangChain → Chroma (Handbook PDFs) + Ollama (<code>llama3</code>) → cited answer + error log.',
              '<strong>Ecosystem Peers:</strong> <strong>LangGraph</strong> (stateful agent flows) · <strong>LlamaIndex</strong> (RAG/indexing) · <strong>Haystack</strong> (search/RAG) · <strong>CrewAI / AutoGen</strong> (multi-agent teams).'
            ]
          },
          {
            id: 'u6-vectordb',
            title: 'Vector Databases (Conceptual Overview)',
            tag: 'RAG Storage',
            bullets: [
              '<strong>What they store:</strong> high-dimensional <strong>embeddings</strong> (meaning vectors) instead of exact SQL rows/columns.',
              '<strong>Semantic vs Keyword:</strong> matches meaning via cosine/distance (“cheap hostel” finds “low-cost accommodation”).',
              '<strong>ANN Indexing (fast at scale):</strong> Approximate Nearest Neighbour — <strong>HNSW</strong> (layered graph), <strong>IVF</strong> (clustering), quantization + metadata filters (e.g. <code>year=2026</code>).',
              '<strong>Popular DBs:</strong> <strong>FAISS</strong> (Meta, fast local lib) · <strong>Chroma</strong> (easy open-source/LangChain) · <strong>Pinecone</strong> (managed cloud) · <strong>Milvus / Weaviate / Qdrant</strong> (open-source scale) · <strong>pgvector</strong> (PostgreSQL).',
              '<strong>Uses:</strong> RAG chatbots, semantic search, recommenders, image similarity, plagiarism/duplicate detection, anomaly detection.'
            ]
          }
        ]
      },
      {
        label: 'Part B · Workflow & Future Trends',
        topics: [
          {
            id: 'u6-workflow',
            title: 'AI Development Workflow & MLOps',
            tag: 'MLOps',
            flow: ['1. Define', '2. Collect', '3. Prepare', '4. Train Baseline', '5. Evaluate (fairness)', '6. Deploy', '7. Monitor Drift', '8. Retrain'],
            cards: [
              { title: 'Code & Data Versioning', text: 'Git/GitHub (code) · DVC & HF Hub (data/models).' },
              { title: 'Experiment Tracking', text: 'MLflow, Weights & Biases, TensorBoard.' },
              { title: 'Packaging & Deploy', text: 'Docker, FastAPI, Kubernetes, TF Lite / edge.' },
              { title: 'LLM Monitoring', text: 'LangSmith, prompt/output logs, drift checks.' }
            ],
            callout: {
              type: 'teal',
              html: '<strong>Crop-Disease Case Study:</strong> Leaf photo → 10k Kaggle images (Pandas) → fine-tune CNN (PyTorch/TF/HF) → evaluate unseen farms → deploy via TF Lite/Docker → seasonal retrain.'
            }
          },
          {
            id: 'u6-future-agi',
            title: 'Future Trends, Emerging Tech & AGI',
            tag: 'Future',
            cards: [
              {
                title: '6 Key AI Trends',
                bullets: ['Agentic & multi-agent teams', 'Multimodal unified models', 'SLMs & on-device NPU AI', 'AI + Robotics', 'AI for Science (drugs, climate)', 'Regulation & Trust']
              },
              {
                title: 'Emerging Tech Paired with AI',
                bullets: ['Quantum computing (optimization/chem)', 'Neuromorphic chips (brain-inspired)', 'Digital twins (virtual factory/city)', 'AIoT smart sensors', 'Drones/robotics · 6G edge cloud']
              }
            ],
            table: {
              headers: ['Type', 'Scope', 'Status'],
              rows: [
                ['ANI (Narrow AI)', 'Single or bounded tasks', 'All AI deployed today'],
                ['AGI (General AI)', 'Human-level across any intellectual task', 'Not achieved yet (research)'],
                ['ASI (Superintelligence)', 'Surpasses humans in all domains', 'Purely speculative']
              ]
            },
            bullets: [
              '<strong>Gaps vs AGI:</strong> few-shot generalization, reliable planning, common sense, cross-domain transfer, physical world grounding, autonomy.',
              '<strong>AGI Debate:</strong> Promise (science/medicine/tutors) vs Risks (misuse, jobs, misalignment) vs Safety (alignment, red-teaming, governance).'
            ]
          },
          {
            id: 'u6-sustainable',
            title: 'Sustainable AI (Green AI & AI for Sustainability)',
            tag: 'Green AI',
            cards: [
              {
                title: 'Environmental Footprint',
                bullets: ['Electricity (training + billions of queries)', 'Water (data-centre cooling)', 'Hardware mining & e-waste']
              },
              {
                title: 'Green AI (Make AI Greener)',
                bullets: ['Right-size models (SLMs when enough)', 'Reuse via RAG/pre-trained (don’t retrain)', 'Quantize, prune & distill', 'Clean energy, caching & efficient chips']
              },
              {
                title: 'AI for Sustainability (Greener World)',
                bullets: ['Smart grids & demand forecasting', 'Precision irrigation in farming', 'Flood/weather & emissions tracking', 'Traffic routing · wildlife/ocean monitoring']
              }
            ],
            callout: {
              html: '<strong>Unit VI Practical:</strong> Build an AI app with Ollama/HF + LangChain + Chroma/FAISS, evaluate on 20 test questions, and document bias, failures & sustainability trade-offs.'
            }
          }
        ]
      }
    ],
    takeaways: [
      '6-layer stack: Hardware → Python/Data → Frameworks → Models/Hubs → Orchestration/Vector DB → Apps.',
      'TensorFlow/Keras shines in production/edge (TF Lite); PyTorch dominates research, LLMs & HF.',
      'Hugging Face hosts open models; Ollama runs quantized LLMs locally with zero cloud leakage.',
      'LangChain orchestrates LLMs + tools + Vector DBs (FAISS, Chroma, Pinecone, HNSW/IVF ANN search).',
      'MLOps tracks code (Git), data (DVC), experiments (MLflow) & drift across an 8-stage loop.',
      'Sustainable AI balances footprint (energy/water/e-waste) via Green AI & AI for climate/grids.'
    ]
  }
];
