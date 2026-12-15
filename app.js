const topics = [
  {
    id: "foundations", label: "01", title: "Project management foundations", color: "green",
    short: "What makes a project, and how do you manage it?",
    objectives: ["Define a project and project management.", "Explain the project life cycle and competing constraints."],
    lesson: [
      { title: "Project or operation?", body: "A project is a temporary endeavour undertaken to create a unique product, service, or result. It has a beginning and an end; operations are ongoing and repetitive. Project management applies knowledge, skills, tools, and techniques to project activities to meet requirements." },
      { title: "The life cycle", body: "A useful high-level sequence is initiate → plan → execute → monitor and control → close. These process groups are not necessarily one-time phases: monitoring and control happens throughout execution, and planning is progressively refined." },
      { title: "Trade-offs and success", body: "Scope, schedule, cost, quality, resources, and risk interact. Changing one can affect the others. Success means meeting agreed objectives and acceptance criteria while delivering value to stakeholders—not simply finishing tasks." }
    ],
    cards: [["Project", "A temporary endeavour creating a unique product, service, or result."], ["Triple constraint", "Scope, time, and cost are interdependent; quality and value must also be managed."], ["Project life cycle", "The phases from project start through delivery and closure."]],
    quiz: [
      { q: "Which best distinguishes a project from an operation?", options: ["A project is temporary and creates a unique result", "A project has no defined objective", "An operation always has a fixed end date"], answer: 0, explain: "Projects are temporary and unique; operations are ongoing and repeatable." },
      { q: "A sponsor asks for a major new feature but the deadline cannot move. What should the manager assess?", options: ["Impacts on scope, cost, schedule, quality, resources and risk", "Only whether the team agrees", "Nothing; scope changes never affect other constraints"], answer: 0, explain: "Project constraints interact, so assess the change before approving it." },
      { q: "Which is true of monitoring and controlling?", options: ["It occurs throughout the project to compare progress with the plan", "It happens only after closure", "It replaces planning"], answer: 0, explain: "Monitoring and control tracks performance and guides corrective action throughout." }
    ],
    source: "INF 410 course outline; Watt, Project Management, Chapters 2–4."
  },
  {
    id: "initiation", label: "02", title: "Initiation & the project charter", color: "coral",
    short: "Authorise the project and establish its direction.",
    objectives: ["Explain why a project charter is created.", "Identify charter contents and stakeholder roles."],
    lesson: [
      { title: "Why a charter?", body: "The project charter formally authorises a project and gives the project manager authority to use organisational resources. It aligns the sponsor, manager, and team on why the project exists and what success means." },
      { title: "What belongs in it?", body: "Typical sections include project purpose/business need, measurable objectives, high-level scope and exclusions, key deliverables and milestones, assumptions and constraints, high-level risks, estimated budget, sponsor/project manager, stakeholders, and approval/acceptance." },
      { title: "Stakeholders", body: "Identify people or organisations that can affect, be affected by, or perceive themselves affected by the project. Understand their interests, influence, expectations, and communication needs; involve the right users in validation and acceptance." }
    ],
    cards: [["Charter", "The authorising document that states purpose, high-level scope, objectives, roles, and authority."], ["Sponsor", "Champions the project, provides direction/resources, and supports key decisions and acceptance."], ["Assumption", "A planning belief treated as true; validate it because it can create risk."]],
    quiz: [
      { q: "What is the primary purpose of a project charter?", options: ["Formally authorise the project and empower the project manager", "List every detailed activity and daily assignment", "Replace all stakeholder communication"], answer: 0, explain: "The charter authorises the project and gives the manager authority to apply resources." },
      { q: "Which item is most appropriate for a high-level charter?", options: ["Purpose, measurable objectives, scope boundaries, milestones, risks, and sponsor", "Every code line planned for the product", "A final defect log before development starts"], answer: 0, explain: "The charter provides high-level direction; detailed implementation planning follows." },
      { q: "Who usually provides project direction and supports authorisation and acceptance?", options: ["Project sponsor", "Every end user individually", "The project scheduler only"], answer: 0, explain: "The sponsor champions and supports the project and its major decisions." }
    ],
    source: "Watt, Project Management, §7.8; Marchewka, Information Technology Project Management, Chapter 3; Food Ordering System CAT 1 presentation."
  },
  {
    id: "scope-wbs", label: "03", title: "Scope, deliverables & WBS", color: "gold",
    short: "Turn agreed scope into a complete, manageable work structure.",
    objectives: ["Differentiate product scope and project scope.", "Explain WBS decomposition and the 100% rule."],
    lesson: [
      { title: "Define scope", body: "Product scope describes the features and functions of the product. Project scope is the work required to deliver that product. Make boundaries explicit: what is included, what is excluded, and how deliverables will be accepted." },
      { title: "Build a WBS", body: "A Work Breakdown Structure is a hierarchical decomposition of the total project scope into deliverables and manageable work packages. It can be organised by project phases (phased approach) or by product/deliverable components (product approach). Choose the structure that best clarifies the work." },
      { title: "The 100% rule", body: "At each level, child elements should account for all of the parent scope—and only that scope. Decompose until work packages can be estimated, assigned, scheduled, and controlled. The WBS describes what is included, not the sequence or dates; those come later." }
    ],
    cards: [["WBS", "Hierarchical decomposition of the total project scope into deliverables and work packages."], ["100% rule", "Children account for all and only the work represented by their parent."], ["Work package", "Lowest WBS level planned and managed as a unit."], ["WBS dictionary", "Supporting detail that defines WBS elements and work-package boundaries."]],
    quiz: [
      { q: "A WBS primarily answers which question?", options: ["What work and deliverables are in project scope?", "When does every activity start?", "Who is available on each day?"], answer: 0, explain: "The WBS decomposes scope; sequencing and dates belong to schedule planning." },
      { q: "A project WBS begins with Initiation, Planning, Design, Development, Testing, Deployment, and Closure. Which approach is this?", options: ["Phased approach", "Product approach", "Critical-path approach"], answer: 0, explain: "The top level is organised by project phases." },
      { q: "What does the 100% rule require?", options: ["Children represent all and only the work of their parent", "Every project must last 100 days", "Every activity must be on the critical path"], answer: 0, explain: "This guards against missing scope and adding unrelated work." }
    ],
    source: "Watt, Project Management, Chapter 9; Food Ordering System CAT 1 presentation (phased WBS)."
  },
  {
    id: "schedule", label: "04", title: "Activity definition & scheduling", color: "blue",
    short: "Build an activity list, dependencies, and a readable schedule.",
    objectives: ["Translate work packages into activities.", "Explain precedence, duration estimates, and Gantt charts."],
    lesson: [
      { title: "From WBS to activity list", body: "Activities are the specific units of work needed to complete WBS work packages. Record a clear ID, name, duration estimate, predecessor(s), and responsible resource. The WBS is the scope baseline; the activity list supports the schedule." },
      { title: "Sequence the work", body: "A predecessor must be completed (or reach a defined point) before a successor can start. Finish-to-start is common. Dependencies may be mandatory, discretionary, or external. Validate assumptions and use leads/lags only when justified." },
      { title: "Show the schedule", body: "A Gantt chart displays activities as bars on a time scale. It communicates planned start, finish, and duration; links or milestones can show dependencies and checkpoints. Keep the work calendar and units (for example working days) consistent." }
    ],
    cards: [["Predecessor", "An activity or event that must happen before a successor can proceed."], ["Finish-to-start", "The successor starts after its predecessor finishes."], ["Gantt chart", "A time-scaled bar chart showing activities and their planned durations."], ["Milestone", "A significant zero-duration event or checkpoint."]],
    quiz: [
      { q: "Which is the best next step after defining the WBS work packages?", options: ["Define activities, sequence them, estimate resources and durations", "Start drawing the Gantt chart without dependencies", "Close the project"], answer: 0, explain: "The schedule is built by defining and sequencing activities, then estimating resources and duration." },
      { q: "In a finish-to-start relationship, when can B start?", options: ["After A finishes", "At the same time A starts", "Only after the entire project closes"], answer: 0, explain: "A must finish before B starts." },
      { q: "What does a Gantt chart primarily communicate?", options: ["Activities plotted as bars against time", "Only project risks", "Only the organisation chart"], answer: 0, explain: "Gantt charts show the schedule over a time scale." }
    ],
    source: "Watt, Project Management, Chapter 10; Food Ordering System CAT 2 presentation."
  },
  {
    id: "cpm", label: "05", title: "Network diagrams & critical path", color: "coral",
    short: "Practise AON, AOA, project duration, and total float.",
    objectives: ["Distinguish AON from AOA.", "Calculate early/late dates, critical path, and float."],
    lesson: [
      { title: "AON and AOA", body: "In Activity-on-Node (AON), nodes represent activities and arrows represent dependencies. In Activity-on-Arrow (AOA), arrows represent activities and numbered nodes represent events; dummy arrows may be needed to express precedence. Both model the same logic." },
      { title: "Forward pass", body: "Start at time 0. For each activity, ES (earliest start) is the largest EF of its predecessors; EF = ES + duration. For parallel paths, wait for the latest predecessor. The project duration is the largest EF at completion." },
      { title: "Backward pass and float", body: "Start at project finish. LF (latest finish) is the smallest LS among successors; LS = LF − duration. Total float TF = LS − ES = LF − EF. Zero-float activities are critical; delaying one delays completion unless the schedule is recovered." },
      { title: "Task 2 example", body: "The supplied Food Ordering System schedule gives a 23-working-day duration and critical path A–B–C–D–F–H–I–J. E (UI/UX) and G (customer interface) each have 1 working day of total float. The 1–4 October dates are the assignment window, not the project duration." }
    ],
    cards: [["ES / EF", "Earliest start / finish. Forward pass: EF = ES + duration."], ["LS / LF", "Latest start / finish that does not delay the project. Backward pass: LS = LF − duration."], ["Total float", "TF = LS − ES = LF − EF. Zero float means critical."], ["Critical path", "Longest-duration path through the network; determines the shortest possible project duration."]],
    quiz: [
      { q: "In AON, what do the nodes represent?", options: ["Activities", "Events only", "Resources"], answer: 0, explain: "AON puts activities in nodes and dependencies on arrows." },
      { q: "An activity has duration 4 days and ES = 6. What is its EF?", options: ["10", "2", "24"], answer: 0, explain: "EF = ES + duration = 6 + 4 = 10." },
      { q: "An activity has ES = 7 and LS = 9. What is its total float?", options: ["2 days", "16 days", "0 days"], answer: 0, explain: "TF = LS − ES = 9 − 7 = 2." },
      { q: "According to the supplied Task 2 Food Ordering System presentation, what is the project duration?", options: ["23 working days", "4 calendar days", "10 working days"], answer: 0, explain: "The presentation explicitly distinguishes the 23-working-day project duration from the 1–4 October assignment window." },
      { q: "Which activities are non-critical in the Task 2 example?", options: ["E and G, each with 1 day float", "A and B, each with 0 float", "H and I, each with 0 float"], answer: 0, explain: "E (UI/UX) and G (customer interface) have 1 working day of float each." }
    ],
    source: "Watt, Project Management, Chapter 10; DOC-20261112-WA0003.pptx, Food Ordering System Task 2."
  },
  {
    id: "cost", label: "06", title: "Cost estimation & budgeting", color: "green",
    short: "Estimate resources and establish a cost baseline.",
    objectives: ["Distinguish estimating from budgeting.", "Recognise common estimation approaches and reserves."],
    lesson: [
      { title: "Estimate then budget", body: "Cost estimating develops an approximation of the resources and costs needed for activities or work packages. Budgeting aggregates estimates into an authorised, time-phased cost baseline. Include people, equipment, services, procurement, and relevant indirect costs." },
      { title: "Estimation approaches", body: "Analogous estimates use data from similar past work; parametric estimates use a measurable rate or model; bottom-up estimates aggregate detailed work-package estimates. Three-point estimates use optimistic, most likely, and pessimistic values to represent uncertainty." },
      { title: "Manage uncertainty", body: "Document assumptions, estimate basis, exclusions, and confidence. Contingency reserves address identified risks; management reserves cover unforeseen work within scope and require appropriate authorisation. Compare actual cost and forecast with the baseline." }
    ],
    cards: [["Analogous", "Estimate using comparable past projects; quick, but less detailed."], ["Parametric", "Apply a statistical/unit rate to a quantity, such as cost per unit."], ["Bottom-up", "Estimate detailed work packages and aggregate upward."], ["Cost baseline", "Approved time-phased budget used to measure cost performance."]],
    quiz: [
      { q: "Which method estimates detailed work packages and adds them together?", options: ["Bottom-up", "Analogous", "Random"], answer: 0, explain: "Bottom-up estimating aggregates lower-level estimates." },
      { q: "What is the cost baseline used for?", options: ["Comparing project cost performance against an approved time-phased budget", "Replacing the WBS", "Listing only stakeholder names"], answer: 0, explain: "The baseline is the approved reference for cost monitoring and control." },
      { q: "A project estimates cost per restaurant onboarded and multiplies by the target number. Which method?", options: ["Parametric", "Analogous only", "Delphi"], answer: 0, explain: "A measurable unit rate applied to quantity is parametric estimating." }
    ],
    source: "INF 410 course outline; Watt, Project Management, Chapters 8 and 11; Marchewka, Chapters 6–7."
  },
  {
    id: "quality", label: "07", title: "Quality management", color: "gold",
    short: "Plan quality in, assure processes, and verify deliverables.",
    objectives: ["Distinguish quality assurance and control.", "Connect acceptance criteria with testing."],
    lesson: [
      { title: "Quality means requirements met", body: "Project quality is the degree to which characteristics fulfil requirements. Define measurable quality and acceptance criteria early with stakeholders; quality should be built into processes and deliverables, not left to a final inspection." },
      { title: "Assurance and control", body: "Quality assurance evaluates whether project processes are suitable and followed, seeking confidence and process improvement. Quality control inspects or tests outputs, records results, and identifies defects or nonconformance." },
      { title: "Test to acceptance", body: "Use reviews and appropriate testing levels (unit, integration, system, and user acceptance). Track defects through resolution and retest. In the food ordering example, key journeys include customer ordering and restaurant order-status updates; acceptance requires agreed criteria and no unresolved critical defects." }
    ],
    cards: [["QA", "Process-focused activities that provide confidence quality requirements will be met."], ["QC", "Product-focused inspection/testing to identify whether deliverables conform."], ["Acceptance criteria", "Defined conditions a deliverable must satisfy to be accepted."]],
    quiz: [
      { q: "Which activity is quality control?", options: ["Testing checkout and recording defects", "Auditing whether the team follows its agreed development process", "Approving the project charter"], answer: 0, explain: "QC tests deliverables; process audits are quality assurance." },
      { q: "When should acceptance criteria be defined?", options: ["Early, with stakeholder agreement", "Only after a deliverable is rejected", "After the project is archived"], answer: 0, explain: "Clear, measurable criteria guide planning, validation, and acceptance." },
      { q: "A defect is fixed. What should the team do?", options: ["Retest and record the result", "Assume it is fixed without verification", "Delete the acceptance criteria"], answer: 0, explain: "Retesting verifies the fix and guards against regression." }
    ],
    source: "INF 410 course outline; Watt, Project Management, Chapter 4; Food Ordering System CAT 1 presentation."
  },
  {
    id: "risk", label: "08", title: "Risk management", color: "blue",
    short: "Identify uncertainty and plan responses before it becomes an issue.",
    objectives: ["Distinguish risk from issue.", "Select responses and monitor risk owners."],
    lesson: [
      { title: "Risk is uncertain", body: "A risk is an uncertain event or condition that, if it occurs, affects project objectives positively or negatively. An issue is something that has already happened and needs action. Record risks with causes, event, effect, probability, impact, owner, response, and status." },
      { title: "Assess and prioritise", body: "Identify risks throughout the project, analyse probability and impact, and prioritise attention. A probability-impact matrix can support qualitative analysis. Quantitative analysis may estimate combined effects when data and project complexity warrant it." },
      { title: "Plan responses", body: "For threats, common strategies are avoid, mitigate, transfer, or accept. For opportunities, exploit, enhance, share, or accept. Assign a risk owner, trigger, and contingency action; review the register regularly." }
    ],
    cards: [["Risk", "An uncertain event or condition that may affect objectives."], ["Issue", "A current, real condition that already requires action."], ["Mitigate", "Reduce a threat's probability or impact."], ["Risk register", "Living record of risks, analysis, owners, responses, and status."]],
    quiz: [
      { q: "A payment gateway might not be ready by integration. This is currently a…", options: ["Risk", "Issue", "Milestone"], answer: 0, explain: "It is uncertain; if it occurs, it can affect the project." },
      { q: "The gateway is unavailable now and blocks integration. It is now a…", options: ["Issue", "Assumption", "Work package"], answer: 0, explain: "It has occurred and requires immediate management." },
      { q: "The team adds early sandbox tests to reduce the chance/impact of gateway integration failure. Which response?", options: ["Mitigate", "Transfer", "Exploit"], answer: 0, explain: "Mitigation reduces the probability or impact of a threat." }
    ],
    source: "INF 410 course outline; Watt, Project Management, Chapter 14; Food Ordering System CAT 1 presentation."
  },
  {
    id: "procurement", label: "09", title: "Procurement management", color: "coral",
    short: "Plan external purchases and manage supplier agreements.",
    objectives: ["Explain make-or-buy analysis.", "Recognise procurement planning and contract responsibilities."],
    lesson: [
      { title: "Make or buy?", body: "Procurement management covers obtaining products or services from outside the project team. Analyse whether to make internally or buy, considering capability, total cost, time, risk, and strategic needs." },
      { title: "Plan and select", body: "Define what is needed, requirements, delivery/acceptance criteria, budget, schedule, and contract approach. Use fair, documented supplier evaluation against agreed criteria; clarify responsibilities, service levels, change process, and payment terms." },
      { title: "Manage and close", body: "Monitor supplier performance, manage changes and claims according to the contract, inspect deliverables, and document acceptance. Close procurement only after obligations, payments, records, and any claims are addressed." }
    ],
    cards: [["Make-or-buy", "Compare internal delivery with external procurement based on value, capability, cost, time, and risk."], ["SOW", "Statement of Work: describes the product/service and work expected from a seller."], ["Procurement closure", "Confirm deliverables accepted and contractual obligations completed."]],
    quiz: [
      { q: "Before selecting a supplier, the team should first…", options: ["Define need, requirements, evaluation criteria, and contract approach", "Award to the first vendor contacted", "Skip acceptance conditions"], answer: 0, explain: "Clear procurement planning makes selection and control accountable." },
      { q: "What does make-or-buy analysis compare?", options: ["Internal delivery and external procurement alternatives", "Two Gantt chart colours", "Only project team job titles"], answer: 0, explain: "The project evaluates whether to perform the work or acquire it externally." },
      { q: "When should a procurement be closed?", options: ["After deliverables and contractual obligations are addressed", "As soon as a purchase order is sent", "Before supplier delivery"], answer: 0, explain: "Closure includes acceptance and completion of contract obligations." }
    ],
    source: "INF 410 course outline; Watt, Project Management, Chapter 16."
  },
  {
    id: "execution", label: "10", title: "Execution, monitoring & control", color: "green",
    short: "Coordinate people, communicate progress, and control change.",
    objectives: ["Explain baselines and variance.", "Describe integrated change control and reporting."],
    lesson: [
      { title: "Execute the plan", body: "Direct and manage project work: coordinate people and resources, create deliverables, communicate, manage quality, and implement approved changes. The project manager supports the team and removes blockers while keeping stakeholders informed." },
      { title: "Monitor performance", body: "Compare actual results with approved scope, schedule, and cost baselines. Explain variances, forecast likely outcomes, and take corrective or preventive action. Use concise reports covering accomplishments, next steps, blockers, risks, decisions, and changes." },
      { title: "Control changes", body: "Record each change request, assess effects on scope, time, cost, quality, resources, and risk, obtain approval from the authorised decision-maker, then update relevant baselines and communicate the decision. Do not silently change the plan." }
    ],
    cards: [["Baseline", "Approved reference used to compare actual performance and manage changes."], ["Corrective action", "Action to bring future performance back in line with the plan."], ["Change control", "Document, assess, approve/reject, communicate, and update authorised changes."]],
    quiz: [
      { q: "A stakeholder asks developers to add a feature directly, bypassing approval. What is the correct response?", options: ["Submit a change request and assess impact before approval", "Add it immediately and hide the schedule change", "Reject every change automatically"], answer: 0, explain: "Use integrated change control; assess the impact and obtain authorised approval." },
      { q: "What does a baseline provide?", options: ["An approved reference for measuring performance and controlling change", "A list of unverified ideas", "A guarantee that no risk will occur"], answer: 0, explain: "Baselines provide comparison points for performance." },
      { q: "A useful progress report includes…", options: ["Progress, forecast, blockers, risks, decisions, and change status", "Only the project title", "Only completed work, with no upcoming work"], answer: 0, explain: "A concise report helps stakeholders take informed action." }
    ],
    source: "INF 410 course outline; Watt, Project Management, Chapters 4 and 17; Food Ordering System CAT 1 presentation."
  },
  {
    id: "agile", label: "11", title: "Agile vs plan-driven delivery", color: "gold",
    short: "Choose an approach that fits uncertainty, feedback, and governance.",
    objectives: ["Compare plan-driven and adaptive approaches.", "Explain iterative delivery and stakeholder feedback."],
    lesson: [
      { title: "Plan-driven", body: "Plan-driven approaches define scope, sequence, and baselines early, then manage delivery against the plan. They suit work with stable requirements, predictable dependencies, or formal approval needs. Change still can happen, but should be assessed and controlled." },
      { title: "Agile / adaptive", body: "Adaptive approaches deliver in short iterations, use frequent feedback, and refine requirements as learning grows. A prioritised backlog and working increments make progress visible. Agile is not 'no planning': planning occurs at multiple horizons." },
      { title: "Tailor the life cycle", body: "Choose and tailor based on requirements uncertainty, technical novelty, risk, regulation, stakeholder availability, and delivery constraints. Hybrid approaches combine predictive milestones/governance with iterative development where it helps." }
    ],
    cards: [["Iteration", "A time-boxed cycle that produces an increment and learning."], ["Backlog", "Prioritised, evolving list of work items."], ["Hybrid", "Combines predictive and adaptive practices to fit the project context."]],
    quiz: [
      { q: "A project has stable requirements and strict approval gates. Which approach may fit?", options: ["Plan-driven", "No planning", "An approach without acceptance criteria"], answer: 0, explain: "Stable requirements and formal gates can suit predictive planning." },
      { q: "What is a core adaptive practice?", options: ["Frequent delivery and stakeholder feedback", "Freeze all requirements before any discovery", "Avoid reviewing working increments"], answer: 0, explain: "Short iterations use feedback to refine the product and plan." },
      { q: "Does Agile mean no planning?", options: ["No; planning happens iteratively at different horizons", "Yes; teams should not plan", "Yes; scope and quality do not matter"], answer: 0, explain: "Adaptive teams plan continuously as more is learned." }
    ],
    source: "INF 410 course outline; Watt, Project Management, Chapter 18; Marchewka, Chapters 2 and 5."
  },
  {
    id: "closure", label: "12", title: "Closure, audit & lessons learned", color: "blue",
    short: "Finish responsibly, gain acceptance, and preserve learning.",
    objectives: ["Identify closure activities.", "Explain audit, handover, and lessons learned."],
    lesson: [
      { title: "Close the project", body: "Confirm deliverables meet acceptance criteria, obtain formal sign-off, transition the product/service to its owner, complete contracts, release resources, and archive key records. Communicate that the project is closed." },
      { title: "Evaluate and learn", body: "Compare outcomes with objectives and baselines. Capture what worked, what did not, and recommendations while knowledge is fresh. A project audit reviews performance, governance, compliance, and whether expected value was realised." },
      { title: "Exam technique", body: "For a scenario question: identify the objective and stakeholder, apply the relevant tool, show your reasoning, and state the outcome. For scheduling, show precedence, units, forward/backward pass, float formula, critical path, and duration. State assumptions." }
    ],
    cards: [["Formal acceptance", "Authorised confirmation that agreed deliverables meet acceptance conditions."], ["Lessons learned", "Reusable knowledge captured during and at the end of project work."], ["Audit", "Structured review of project performance, compliance, controls, and outcomes."]],
    quiz: [
      { q: "Which should happen before final closure?", options: ["Acceptance, handover, contract completion, records, and resource release", "Delete all project records", "Skip sponsor sign-off"], answer: 0, explain: "Closure completes formal acceptance, transition, obligations, and records." },
      { q: "When is the best time to capture lessons learned?", options: ["Throughout the project and at closure", "Only years later", "Never; they are not useful"], answer: 0, explain: "Capture learning while it is fresh, not just at the end." },
      { q: "What should a schedule solution state when estimates are uncertain?", options: ["Assumptions, units, and calendar basis", "Nothing about units", "Only a guessed finish date"], answer: 0, explain: "Clear assumptions make schedule calculations interpretable and reviewable." }
    ],
    source: "INF 410 course outline; Watt, Project Management, Chapters 17–18."
  }
];

const supplementalQuestions = {
  foundations: [
    ["Which is an operation rather than a project?", ["Repeated routine order processing", "A one-time system launch", "A temporary migration"], 0, "Operations are ongoing and repetitive."],
    ["What is a project deliverable?", ["A verifiable product, service, or result", "A meeting invitation", "An unapproved idea"], 0, "Deliverables are outputs produced by project work."],
    ["Who is a stakeholder?", ["A person or organisation that can affect or be affected by the project", "Only the project manager", "Only the supplier"], 0, "Stakeholders can affect or be affected by project decisions or outcomes."],
    ["What should define project success?", ["Agreed objectives and measurable acceptance criteria", "The number of meetings", "The size of the team"], 0, "Success criteria should be measurable and agreed with stakeholders."],
    ["What is progressive elaboration?", ["Refining plans as more information becomes available", "Adding scope without approval", "Repeating completed work"], 0, "Planning becomes more detailed as uncertainty is reduced."],
    ["A fixed completion date is an example of a…", ["Project constraint", "Deliverable", "Risk response"], 0, "A deadline limits the available scheduling choices."],
    ["Which process group coordinates work to create deliverables?", ["Executing", "Closing", "Initiating only"], 0, "Execution performs the work defined in the plan."],
    ["A project manager adds people to a delayed task. What else should be reviewed?", ["Cost, quality, risk, and coordination impacts", "Only the title", "Nothing; more people always shorten work"], 0, "Resource changes can affect other constraints and may not shorten dependent work."],
    ["Why communicate regularly with stakeholders?", ["To align expectations, decisions, and feedback", "To eliminate acceptance criteria", "To avoid documenting changes"], 0, "Communication supports alignment and timely decisions."]
  ],
  initiation: [
    ["Which document authorises the project and the project manager?", ["Approved project charter", "Draft activity list", "Lessons-learned register"], 0, "The charter formally authorises project work and managerial authority."],
    ["Which is a measurable objective?", ["90% of pilot users complete checkout within three minutes", "Make the app better", "Use modern technology"], 0, "A measurable objective has an observable success criterion."],
    ["Who champions the project and supports key decisions?", ["Project sponsor", "QA tester only", "Database"], 0, "The sponsor provides high-level support and direction."],
    ["A restaurant representative validates order workflows. They are a…", ["User stakeholder", "Cost baseline", "Project phase"], 0, "User representatives help validate requirements and workflows."],
    ["Where should high-level risks be considered during initiation?", ["Charter or initial risk documentation", "Only the final report", "Nowhere until they happen"], 0, "Early risk identification informs project authorisation and planning."],
    ["A belief treated as true for planning, pending verification, is a(n)…", ["Assumption", "Issue", "Deliverable"], 0, "Assumptions should be recorded and checked."],
    ["A sponsor-mandated budget ceiling is a(n)…", ["Constraint", "Assumption", "Opportunity"], 0, "A ceiling limits project choices; an assumption is a planning belief."],
    ["Why identify stakeholders early?", ["To understand influence, expectations, and engagement needs", "To guarantee there will be no change", "To avoid defining scope"], 0, "Early analysis surfaces requirements and decision roles."],
    ["What normally follows charter approval?", ["Detailed planning of scope, schedule, cost, risk, and resources", "Automatic project closure", "All risk disappears"], 0, "The charter authorises the project; detailed plans elaborate the work."]
  ],
  "scope-wbs": [
    ["Product scope describes…", ["Product features and functions", "All work to manage delivery", "Activity dates"], 0, "Product scope concerns the features and functions of the product."],
    ["Project scope describes…", ["Work required to deliver the agreed product", "Only the user interface", "Market value alone"], 0, "Project scope includes the work required to deliver the product."],
    ["Where should an excluded feature such as AI recommendations be listed?", ["Scope exclusions / out-of-scope boundary", "Activity duration", "Critical path formula"], 0, "Explicit exclusions reduce ambiguity and scope creep."],
    ["A WBS starts with customer app, dashboard, and payments. Which approach?", ["Product/deliverable", "Phased", "Backward pass"], 0, "A product WBS is organised by product components or deliverables."],
    ["The WBS omits required user training. Which rule is broken?", ["100% rule", "Finish-to-start", "Three-point estimate"], 0, "All project scope, including handover work, should be represented."],
    ["Why assign WBS codes such as 4.2.1?", ["Identify and trace hierarchy elements", "Calculate float", "Set quality grade"], 0, "WBS codes provide structured identifiers."],
    ["What detail does a WBS dictionary provide?", ["Definitions and boundaries of WBS components", "Only stakeholder names", "A substitute for scope approval"], 0, "The dictionary clarifies what each WBS element includes."],
    ["Should a WBS show that database design precedes API development?", ["No; sequencing belongs in the schedule", "Yes; every WBS is a Gantt chart", "Only on Agile projects"], 0, "WBS decomposes scope, not dependencies or dates."],
    ["Uncontrolled growth of project scope is called…", ["Scope creep", "Quality assurance", "Resource leveling"], 0, "Scope creep is uncontrolled expansion without proper approval."]
  ],
  schedule: [
    ["Which is an activity rather than a deliverable?", ["Run user acceptance tests", "Approved test report", "Deployed application"], 0, "An activity is work performed; reports and applications are outputs."],
    ["A dependency required by a legal approval is usually…", ["Mandatory", "Discretionary", "A resource estimate"], 0, "Mandatory dependencies arise from inherent or external requirements."],
    ["The team chooses to review designs before development as good practice. This is…", ["Discretionary dependency", "External dependency", "Milestone"], 0, "Discretionary dependencies reflect preferred practice."],
    ["Waiting for an external payment provider sandbox is a(n)…", ["External dependency", "WBS code", "Quality metric"], 0, "The dependency involves an entity outside the team's control."],
    ["Which relationship means the successor cannot finish until its predecessor starts?", ["Start-to-finish", "Finish-to-start", "Finish-to-finish"], 0, "Start-to-finish requires the predecessor to start before the successor finishes."],
    ["A planned waiting period between linked activities is a…", ["Lag", "Float", "Milestone"], 0, "A lag inserts waiting time between dependent activities."],
    ["What does a zero-duration milestone mark?", ["Significant event or decision point", "Long work package", "A resource estimate"], 0, "Milestones highlight important checkpoints."],
    ["Why state the schedule calendar basis?", ["Working days and weekends affect calculated dates", "It defines product scope", "It replaces dependencies"], 0, "Calendar assumptions affect the mapping from duration to dates."],
    ["How should duration estimates be treated?", ["Estimates with assumptions and uncertainty", "Guaranteed facts", "Always equal to effort"], 0, "Duration depends on resources, calendars, and uncertainty."]
  ],
  cpm: [
    ["In AOA, an arrow represents…", ["An activity", "A resource", "A sponsor"], 0, "AOA activities are arrows; nodes represent events."],
    ["Why might an AOA diagram use a dummy activity?", ["Show precedence without real work or duration", "Add cost to a critical task", "Extend the calendar"], 0, "A dummy arrow preserves logic and has zero duration."],
    ["Predecessors finish at 8 and 11; this activity lasts 3 days. ES and EF?", ["ES 11, EF 14", "ES 8, EF 11", "ES 3, EF 14"], 0, "ES is the largest predecessor EF; EF = 11 + 3."],
    ["An activity has LF 20 and duration 5. Its LS is…", ["15", "25", "4"], 0, "LS = LF − duration."],
    ["An activity has EF 12 and LF 15. Its total float is…", ["3 days", "27 days", "0 days"], 0, "TF = LF − EF = 3 days."],
    ["What does zero float indicate?", ["The activity is critical under this schedule", "It can be delayed indefinitely", "It has zero duration"], 0, "A delay to a zero-float activity delays completion unless recovered."],
    ["At a merge, what determines a successor's earliest start?", ["The latest finish among all predecessors", "The earliest branch only", "The average duration"], 0, "The successor waits until every predecessor is complete."],
    ["Why monitor a non-critical activity's float?", ["Delay can consume float and make it critical", "It can never affect completion", "It has no predecessor"], 0, "Once float is consumed, the activity may affect project finish."],
    ["The longest path through a network determines…", ["Minimum possible project duration", "Budget", "Stakeholder count"], 0, "The critical path is the longest-duration path."],
    ["UI/UX activity E has 1 day float. A one-day delay will…", ["Consume its float but may preserve the finish date", "Always delay the finish by one day", "Shorten the critical path"], 0, "A delay within total float need not move the project finish."],
    ["The Task 2 schedule duration of 23 is measured in…", ["Working days", "Calendar months", "Elapsed hours"], 0, "The presentation specifies working-day durations and a Monday–Friday calendar."]
  ],
  cost: [
    ["Estimating from a similar completed app is…", ["Analogous estimating", "Bottom-up estimating", "Quality control"], 0, "Analogous estimates compare with historical projects."],
    ["Applying a cost-per-user rate to a user count is…", ["Parametric estimating", "Analogous estimating", "Risk acceptance"], 0, "Parametric estimates apply a rate to a quantity."],
    ["Which estimate aggregates detailed work-package estimates?", ["Bottom-up", "Analogous", "Unsubstantiated"], 0, "Bottom-up estimates aggregate lower-level work."],
    ["Optimistic, most-likely, and pessimistic values help…", ["Represent estimate uncertainty", "Avoid estimating", "Define acceptance"], 0, "Three-point estimates describe a range of uncertainty."],
    ["Contingency reserve addresses…", ["Identified risks and uncertainty", "Unapproved scope", "Baseline replacement"], 0, "Contingency is planned for identified risks."],
    ["Management reserve is used for…", ["Unforeseen work within scope with proper authorisation", "Any unapproved feature", "Automatic spending"], 0, "Management reserve is controlled for unforeseen in-scope work."],
    ["A realistic estimate should include…", ["People, tools, services, procurement, and indirect costs", "Only coding time", "Only manager salary"], 0, "Include all resources and costs needed to complete the work."],
    ["What should accompany a cost estimate?", ["Basis, assumptions, exclusions, and confidence", "Only an unexplained number", "Final audit"], 0, "Documentation makes estimates interpretable and revisable."],
    ["After identifying cost variance, the manager should…", ["Analyse cause, forecast impact, and decide a controlled response", "Silently change the baseline", "Ignore it until closure"], 0, "Cost control requires analysis, forecast, and appropriate action."]
  ],
  quality: [
    ["Reviewing whether the development process is followed is…", ["Quality assurance", "Quality control", "Budgeting"], 0, "QA evaluates processes and provides confidence in quality."],
    ["Testing checkout and recording defects is…", ["Quality control", "Quality assurance", "Procurement"], 0, "QC evaluates deliverables through inspection and testing."],
    ["A deliverable flaw that fails a requirement is a…", ["Defect", "Stakeholder", "Milestone"], 0, "Defects are nonconformances that must be assessed and managed."],
    ["Which test checks that services work together?", ["Integration testing", "Unit testing only", "Audit"], 0, "Integration testing verifies interaction between components."],
    ["Which test validates business needs with representative users?", ["User acceptance testing", "Unit testing", "Resource leveling"], 0, "UAT evaluates whether the solution meets user/business needs."],
    ["After fixing a failed test, the team should…", ["Retest and record the result", "Delete the test case", "Accept every failure"], 0, "Retesting verifies the correction and helps find regressions."],
    ["Prevention differs from inspection because prevention…", ["Builds quality into processes before defects occur", "Only detects defects in outputs", "Is a cost estimate"], 0, "Prevention aims to avoid defects; inspection finds them."],
    ["Which is a measurable acceptance criterion?", ["No unresolved critical defects in agreed user journeys", "The system feels excellent", "The team worked hard"], 0, "A measurable criterion can be checked objectively."],
    ["Why involve users in testing?", ["Validate usability and requirements against real workflows", "Eliminate governance", "Prevent scope definition"], 0, "User feedback tests whether the solution works in practice."]
  ],
  risk: [
    ["A useful risk statement describes…", ["Cause, uncertain event, and potential effect", "Only a person's name", "A completed acceptance"], 0, "This structure makes a risk understandable and actionable."],
    ["Qualitative risk analysis often assesses…", ["Probability and impact", "Only spent cost", "Only duration"], 0, "Probability-impact analysis helps prioritise risks."],
    ["Who monitors a risk and its response?", ["Assigned risk owner", "Unrelated customer", "Gantt chart"], 0, "The named owner is accountable for monitoring and response."],
    ["Changing the design to remove a threat is…", ["Avoidance", "Acceptance", "Enhancement"], 0, "Avoidance changes the plan to eliminate the threat."],
    ["Insuring or contractually shifting exposure is…", ["Transfer", "Mitigate", "Exploit"], 0, "Transfer shifts some exposure to another party."],
    ["A documented fallback if a risk occurs is a…", ["Contingency response", "WBS dictionary", "Quality baseline"], 0, "Contingency plans state actions to take if a risk occurs."],
    ["When should the risk register be reviewed?", ["Throughout the project as conditions change", "Only after closure", "Never after identification"], 0, "Risk and response status evolve over time."],
    ["A possible early delivery that creates a benefit is a(n)…", ["Opportunity", "Issue", "Defect"], 0, "Positive uncertainty is an opportunity."],
    ["A warning sign that a risk may occur is its…", ["Trigger", "Baseline", "Float"], 0, "Triggers provide an early signal for response."]
  ],
  procurement: [
    ["Which document describes work expected from a seller?", ["Statement of Work", "Risk register", "WBS code"], 0, "A SOW describes the contracted work or deliverable."],
    ["Why set bid evaluation criteria before inviting suppliers?", ["Compare suppliers consistently and fairly", "Select by appearance", "Avoid documenting decisions"], 0, "Predefined criteria support transparent comparison."],
    ["A fixed-price contract primarily…", ["Sets a price for defined work and allocates more cost risk to seller", "Allows unlimited changes", "Removes acceptance"], 0, "Fixed price places more cost-overrun risk on the seller."],
    ["A contract should clarify…", ["Scope, deliverables, acceptance, price, roles, and change terms", "Only the supplier's logo", "Only a verbal promise"], 0, "Clear terms establish obligations and acceptance expectations."],
    ["A supplier misses an agreed service target. The manager should…", ["Record performance and follow contract terms/remedies", "Change the contract without authority", "Ignore it"], 0, "Supplier issues should be handled consistently with the agreement."],
    ["Make-or-buy analysis compares…", ["Internal delivery with external procurement", "Two Gantt colours", "User tests"], 0, "It informs whether work should be performed by the team or procured."],
    ["Why assess total cost of ownership?", ["Purchase price may omit operating and lifecycle costs", "Avoid requirements", "Calculate float"], 0, "A low purchase price may hide higher support costs."],
    ["Who accepts a procured deliverable?", ["Authorised representative against agreed criteria", "Anyone who sees the invoice", "Only the seller"], 0, "Acceptance should be performed by an authorised party."],
    ["Procurement closure confirms…", ["Obligations, payments, claims, acceptance, and records are complete", "A purchase order was sent", "No records are needed"], 0, "Formal closure confirms all contract work and obligations are addressed."]
  ],
  execution: [
    ["A baseline should change only through…", ["Approved change control", "An informal request", "A status meeting"], 0, "Baselines are changed through authorised control."],
    ["Action to reduce the chance of future negative performance is…", ["Preventive action", "A defect", "A charter"], 0, "Preventive action addresses potential future problems."],
    ["Action to bring performance back in line with the plan is…", ["Corrective action", "A procurement bid", "A milestone"], 0, "Corrective action addresses current variance."],
    ["A change request should be assessed for impacts on…", ["Scope, schedule, cost, quality, resources, and risk", "Only wording", "Nothing until closure"], 0, "Integrated change control considers the full project impact."],
    ["Why maintain a decision and change log?", ["Trace decisions, rationale, and approvals", "Replace all communication", "Hide scope changes"], 0, "Records support accountability and consistent implementation."],
    ["A status forecast estimates…", ["Likely future outcomes based on current performance", "Only the original estimate", "Unrelated risks"], 0, "Forecasts support action before a variance worsens."],
    ["A blocker stops a critical-path task. The manager should…", ["Remove/escalate it and assess schedule impact promptly", "Wait until closure", "Work only on non-critical tasks"], 0, "Critical work directly affects the finish date."],
    ["A configuration baseline is…", ["An approved product version controlled against changes", "A holiday calendar", "A supplier invoice"], 0, "Configuration baselines identify controlled product versions."],
    ["A communication plan defines…", ["Information, audience, channel, frequency, and responsibility", "Only project duration", "A replacement for scope"], 0, "Planned communication helps stakeholders receive relevant information."]
  ],
  agile: [
    ["An Agile product backlog is…", ["Prioritised, evolving product work", "Only closed defects", "The cost baseline"], 0, "The backlog is refined as priorities and learning change."],
    ["An increment is…", ["A usable integrated outcome from an iteration", "An unapproved change", "A vendor invoice"], 0, "Iterations aim to produce a potentially usable increment."],
    ["Why time-box iterations?", ["Create a predictable delivery and feedback cadence", "Guarantee scope never changes", "Skip testing"], 0, "Time-boxing supports focus and regular review."],
    ["Who orders the product backlog to maximise value?", ["Product owner", "Supplier", "Test environment"], 0, "The product owner prioritises work by value."],
    ["A retrospective is for…", ["Reflecting on team process and agreeing improvements", "Approving the charter", "Paying a supplier"], 0, "Retrospectives improve how the team works."],
    ["Adaptive delivery can fit well when…", ["Requirements are uncertain and users can give frequent feedback", "No change is possible", "No user is available"], 0, "Adaptive delivery benefits from uncertainty and rapid feedback."],
    ["What is a risk of predictive planning in a rapidly changing context?", ["The plan may become outdated before delivery", "It cannot define milestones", "It has no scope"], 0, "Changing conditions can invalidate early assumptions."],
    ["A hybrid life cycle…", ["Combines predictive governance with adaptive delivery where useful", "Has no schedule", "Has two sponsors only"], 0, "Hybrid tailoring combines approaches to fit context."],
    ["Choose a life cycle based on…", ["Uncertainty, regulation, novelty, risk, and stakeholder access", "Trend alone", "Team size alone"], 0, "Life-cycle choice should fit the project and organisation."]
  ],
  closure: [
    ["Handover means…", ["Transitioning an accepted product/service and support information to its owner", "Starting a new risk", "Changing the charter"], 0, "Handover enables the receiving organisation to operate or support the output."],
    ["Why archive project records?", ["Traceability, reference, compliance, and organisational learning", "Avoid acceptance", "Automatically close suppliers"], 0, "Records support accountability and future work."],
    ["A project audit may review…", ["Performance, governance, compliance, and outcomes", "Only chart colours", "Only attendance"], 0, "An audit evaluates whether work and outcomes met standards."],
    ["Why release resources at closure?", ["End commitments and allow reassignment", "Avoid sign-off", "Delete the schedule"], 0, "Resource release is a normal formal closure activity."],
    ["Formal sign-off is evidence of…", ["Authorised acceptance against agreed criteria", "A risk occurring", "A duration estimate"], 0, "Sign-off records acceptance by an authorised stakeholder."],
    ["A benefits review checks…", ["Whether expected value and outcomes were achieved", "The original WBS format", "Only unit tests"], 0, "Benefits may be measured after delivery."],
    ["Why close contracts?", ["Confirm obligations, payments, claims, acceptance, and records are complete", "Change scope without approval", "Reopen completed work"], 0, "Contract closure resolves outstanding commitments."],
    ["Useful lessons learned include…", ["Specific observations, causes, and actionable recommendations", "Blame without evidence", "Undocumented memory"], 0, "Actionable learning can improve future projects."],
    ["When should lessons learned be captured?", ["Throughout the project and consolidated at closure", "Only years later", "Only if the project failed"], 0, "Continuous capture preserves learning while it is fresh."]
  ]
};
const extra = (q, correct, wrongA, wrongB, explain) => [q, [correct, wrongA, wrongB], 0, explain];
supplementalQuestions.foundations.push(
  extra("What is a project portfolio?", "Projects/programmes managed to achieve strategic objectives", "A single work package", "A daily operations checklist", "Portfolio management aligns investments with strategy."),
  extra("What is the project manager accountable for?", "Leading the team toward project objectives", "Personally performing every task", "Owning all business operations", "The project manager integrates and leads project work."),
  extra("What is a phase gate?", "A review point to decide whether work may proceed", "A resource estimate", "An unapproved feature", "Phase gates support governance and decisions."),
  extra("A project creates its output but misses intended benefits. What is the concern?", "Value realisation", "Whether a WBS code exists", "The number of activities", "Outputs should contribute to intended outcomes and benefits."),
  extra("A collection of related projects coordinated to obtain shared benefits is a…", "Programme", "Portfolio only", "Operation", "A programme coordinates related projects for shared benefits."),
  extra("What does portfolio management focus on?", "Selecting and prioritising investments for strategic alignment", "Writing unit tests", "Sequencing one team's daily tasks", "Portfolios align investments with organisational strategy."),
  extra("Which organisational factor can influence project decisions?", "Culture, structure, and governance", "Only the chosen font", "Only the weather", "The organisational environment affects authority and resources."),
  extra("Does a project's temporary nature mean its product must be temporary?", "No; the product may continue after the project ends", "Yes, every product stops at closure", "Only if the project uses Agile", "Projects are temporary; their outputs may have a long life.")
);
supplementalQuestions.initiation.push(
  extra("What business need does a charter help communicate?", "Why the project is worth undertaking", "How to format every test case", "The final lessons learned", "The business need explains the project's rationale."),
  extra("Is the charter the same as the detailed project plan?", "No; the charter authorises at high level and the plan guides delivery", "Yes, they are identical", "Yes, but only for software", "The charter is high-level; detailed plans explain how to execute."),
  extra("Which is a high-level milestone?", "Sponsor approves the charter", "Developer edits one line of code", "A tester repeats one test", "Milestones mark major events, not detailed effort."),
  extra("Why record charter assumptions?", "They can be validated and managed as potential risks", "They replace objectives", "They guarantee the schedule", "Unverified assumptions can affect feasibility and plans."),
  extra("What does a charter scope boundary clarify?", "Included and excluded work at a high level", "Daily time sheets", "Every source-code module", "High-level boundaries set expectations."),
  extra("Who normally approves a project charter?", "Sponsor or authorised initiating authority", "Any member of the public", "The scheduling software", "Authorisation comes from the sponsor or designated authority."),
  extra("When may a charter need an authorised update?", "When material approved changes alter its high-level direction", "Whenever anyone suggests an idea", "Never, even if the project is cancelled", "Charter changes should be controlled and approved."),
  extra("What does a stakeholder register record?", "Stakeholder identities, interests, influence, and engagement information", "Total float", "A substitute for the charter", "The register supports stakeholder analysis.")
);
supplementalQuestions["scope-wbs"].push(
  extra("What is scope verification?", "Formal acceptance of completed deliverables", "Estimating duration", "Selecting suppliers", "Verification obtains formal acceptance."),
  extra("Scope validation focuses on whether…", "The product meets stakeholder needs and intended use", "The schedule is short", "Costs are low", "Validation checks fitness for intended use."),
  extra("Why decompose WBS elements?", "Make work manageable to estimate, assign, and control", "Hide work", "Calculate float without a schedule", "Decomposition improves planning and control."),
  extra("A deliverable-oriented WBS organises work mainly by…", "Outputs and components to produce", "Staff attendance", "Days of the week", "Deliverable-oriented structures focus on outputs."),
  extra("Can two WBS work packages include the same scope?", "No; assign scope once to avoid overlap", "Yes; overlap improves estimates", "Only if both are critical", "Clear boundaries prevent duplicated or unowned work."),
  extra("A scope baseline commonly includes…", "Scope statement, WBS, and WBS dictionary", "Only a Gantt chart", "Only a risk register", "These approved documents define and structure scope."),
  extra("A client requests a feature outside the agreed release. What should happen?", "Assess and approve through change control before adding it", "Quietly include it", "Remove unrelated work without approval", "Scope changes need impact analysis and authorisation."),
  extra("What is a control account?", "A point where scope, cost, and schedule are integrated for control", "A user login", "A supplier invoice", "Control accounts support integrated performance monitoring.")
);
supplementalQuestions.schedule.push(
  extra("What does activity sequencing establish?", "Logical order and dependencies among activities", "Product acceptance only", "Final project cost", "Sequencing determines how work should proceed."),
  extra("Resource leveling adjusts dates to…", "Resolve resource over-allocation", "Add scope without review", "Calculate product quality", "Leveling addresses resource constraints and can change dates."),
  extra("Resource smoothing aims to…", "Use available float to even resource use without changing the critical path", "Remove every dependency", "Increase scope", "Smoothing adjusts work within available float."),
  extra("What is crashing?", "Adding resources/cost to shorten schedule duration", "Reducing quality checks", "Moving all tasks to one date", "Crashing trades additional resources/cost for time."),
  extra("What is fast tracking?", "Performing activities in parallel that were planned sequentially", "Adding people to a task", "Delaying all approvals", "Fast tracking shortens the schedule but may increase risk/rework."),
  extra("What is schedule compression?", "Shortening duration without reducing project scope", "Deleting the baseline", "Replacing activities with milestones", "Crashing and fast tracking are schedule-compression techniques."),
  extra("Why model dependencies in a network?", "Make activity logic and precedence traceable", "Make every activity critical", "Remove estimate uncertainty", "Dependencies represent constraints on activity order."),
  extra("What does resource smoothing preserve?", "The critical path and completion date", "Unapproved scope", "Supplier contract terms", "Smoothing uses float rather than changing the critical path.")
);
supplementalQuestions.cpm.push(
  extra("Task 2 activity E has ES 7 and LS 8. Its total float is…", "1 working day", "15 working days", "0 working days", "TF = LS − ES = 8 − 7 = 1."),
  extra("Critical activities in the Task 2 schedule have…", "Zero total float", "One day float each", "Twenty-three days float", "Critical activities have zero total float."),
  extra("What is the main purpose of an AON network?", "Show activities as nodes and their precedence logic", "List costs only", "Replace the activity list", "AON visualises activities and dependencies."),
  extra("Before calculating CPM dates, you need…", "Activity durations, predecessors, and a consistent calendar basis", "A project logo", "No network logic", "CPM depends on valid logic, durations, and units.")
);
supplementalQuestions.cost.push(
  extra("A rough order-of-magnitude estimate is most useful for…", "Early high-level feasibility and planning", "Final invoice reconciliation only", "Acceptance testing", "Early rough estimates support initial decisions."),
  extra("Life-cycle costing considers…", "Costs over the product's full life, not only development", "Only the first developer's hours", "Only the charter", "Operation and support can dominate lifecycle costs."),
  extra("A project budget is usually built by…", "Aggregating estimates and authorised reserves", "Copying a competitor's price", "Adding unrelated scope", "Budgeting aggregates estimates into an authorised baseline."),
  extra("Cost variance in earned-value terms is…", "EV − AC", "AC − PV", "PV − EV", "Cost variance compares earned value with actual cost."),
  extra("A negative cost variance generally means…", "Actual cost exceeds the value earned", "The project is ahead of schedule", "There is no project risk", "Negative CV indicates an over-budget position."),
  extra("A direct cost is…", "Attributable to a specific project activity or deliverable", "General corporate overhead only", "A stakeholder opinion", "Direct costs can be linked to project work."),
  extra("An indirect cost is…", "Shared overhead not attributable to one project activity alone", "A specific work-package material", "A milestone", "Indirect costs support multiple activities or projects."),
  extra("When should cost estimates be revised?", "When approved changes or new information materially affect the forecast", "Every hour without cause", "Never, even after scope changes", "Forecasts should reflect approved changes and actuals.")
);
supplementalQuestions.quality.push(
  extra("Cost of quality includes…", "Costs of conformance and nonconformance", "Only software purchase price", "Only project duration", "Quality cost includes prevention/appraisal and failure costs."),
  extra("Developer training to prevent recurring defects is a…", "Prevention cost", "External failure cost", "Schedule reserve", "Training is a prevention activity."),
  extra("Fixing a defect after customers receive the product is an…", "External failure cost", "Prevention cost", "Internal appraisal", "External failures are discovered after release."),
  extra("A quality management plan defines…", "Standards, roles, activities, and measurement", "Only project dates", "Only supplier contacts", "The plan states how quality requirements will be met."),
  extra("Why use a quality checklist?", "Apply repeatable checks and reduce omissions", "Replace all judgement", "Avoid recording results", "Checklists make routine checks consistent."),
  extra("Regression testing checks whether…", "Existing functions still work after a change", "The project charter is authorised", "A supplier was selected fairly", "Regression tests detect unintended side effects."),
  extra("Continuous improvement seeks to…", "Use process feedback to improve future performance", "Freeze ineffective processes", "Remove acceptance criteria", "Quality management includes learning and improvement."),
  extra("A quality metric is…", "A defined measure of a quality characteristic", "A project sponsor", "An unapproved change", "Metrics make quality characteristics measurable.")
);
supplementalQuestions.risk.push(
  extra("Risk exposure is commonly assessed using…", "Probability and impact", "Only the project name", "Only staff count", "Exposure reflects likelihood and consequences."),
  extra("Risk acceptance means…", "A deliberate decision to take no proactive action unless needed", "Removing every risk", "Transferring project ownership", "Acceptance may include contingency planning."),
  extra("Which response targets a positive risk?", "Enhance its probability or benefit", "Avoid the opportunity", "Mitigate a threat only", "Enhancement increases positive probability or impact."),
  extra("A fallback plan is…", "A secondary response if the primary response is ineffective", "A WBS code", "A quality baseline", "Fallbacks provide another response option."),
  extra("Residual risk is…", "Risk remaining after a response is implemented", "A risk that never existed", "An accepted deliverable", "Responses may reduce but not eliminate risk."),
  extra("A secondary risk is…", "A new risk caused by implementing a response", "A risk that already occurred", "A project objective", "Risk responses can introduce new uncertainty."),
  extra("Why prioritise risks?", "Focus limited resources on significant threats and opportunities", "Treat every risk identically", "Remove the need for owners", "Prioritisation directs attention to important risks."),
  extra("A risk audit examines…", "Effectiveness of responses and the risk-management process", "Only attendance", "Only code formatting", "Audits evaluate process effectiveness and response outcomes.")
);
supplementalQuestions.procurement.push(
  extra("An RFP invites suppliers to…", "Submit proposals responding to stated needs and evaluation criteria", "Request a project audit", "Change scope informally", "A request for proposal solicits supplier solutions."),
  extra("A time-and-materials contract pays based on…", "Time worked and materials used", "A fixed total price in every circumstance", "A verbal promise", "T&M contracts charge agreed rates for labour and materials."),
  extra("Why manage procurement risks?", "Supplier performance and terms can affect project objectives", "Suppliers remove every risk", "Procurement is outside project scope", "External delivery creates cost, schedule, and quality risks."),
  extra("Seller selection should use…", "Documented criteria such as capability, cost, quality, and risk", "A random choice", "Only the first email", "Selection should compare relevant criteria."),
  extra("Why define contract acceptance criteria?", "Make deliverable acceptance objective and clear", "Allow silent scope changes", "Remove payment terms", "Criteria establish how contracted work is judged."),
  extra("A disputed contractual demand is a…", "Claim", "Milestone", "WBS leaf", "Claims are contractual matters requiring resolution."),
  extra("Buying may be preferable when…", "External expertise or capacity offers value at acceptable risk", "It is always preferred", "Scope is unknown", "Make-or-buy depends on capability, value, cost, timing, and risk."),
  extra("What should be considered beyond a supplier's purchase price?", "Operating, support, and lifecycle costs", "Only the logo", "Only the project manager's time", "Total cost of ownership can exceed purchase price.")
);
supplementalQuestions.execution.push(
  extra("Earned value (EV) is…", "Budgeted value of work actually completed", "Actual cost of all planned work", "The original budget only", "EV measures the budgeted value of completed work."),
  extra("Schedule variance in earned-value terms is…", "EV − PV", "AC − EV", "PV − AC", "SV compares earned value with planned value."),
  extra("A negative schedule variance generally indicates…", "Less work value completed than planned", "The project is under budget", "No critical path exists", "Negative SV indicates progress is behind planned value."),
  extra("A change control board…", "Reviews and decides change requests under governance", "Is a Gantt chart", "Is a supplier invoice", "A CCB provides governance for change decisions."),
  extra("Issue management focuses on…", "Assigning, tracking, and resolving problems that have occurred", "Only future uncertainties", "Creating WBS codes", "Issues are current conditions requiring action."),
  extra("Why capture lessons during execution?", "Enable immediate improvement instead of relying on memory", "Replace schedule updates", "Hide problems", "Continuous learning supports corrective action."),
  extra("An escalation threshold defines…", "When an issue or risk is raised to a higher authority", "A WBS level", "A procurement discount", "Thresholds specify when management attention is needed."),
  extra("A baseline is used to…", "Compare planned performance with actual performance", "Guarantee success", "Replace stakeholder approval", "Baselines provide reference points for monitoring.")
);
supplementalQuestions.agile.push(
  extra("A sprint review/demo is intended to…", "Inspect the increment with stakeholders and gather feedback", "Assign blame", "Close contracts", "Reviews support transparency and adaptation."),
  extra("A user story commonly expresses…", "A user need and value from the user's perspective", "A vendor invoice", "A critical path", "User stories communicate a feature need and value."),
  extra("A definition of done provides…", "Shared completion and quality criteria", "A project budget", "Only a risk list", "Common completion criteria support consistent quality."),
  extra("Backlog refinement…", "Clarifies, estimates, and reorders future work items", "Changes baselines without approval", "Replaces all testing", "Refinement prepares upcoming work."),
  extra("Can adaptive projects use milestones?", "Yes, for governance or delivery checkpoints", "No, Agile forbids milestones", "Only if there are no users", "Adaptive teams can still use milestones."),
  extra("Why deliver small increments?", "Get feedback early and reduce the risk of building the wrong thing", "Avoid all planning", "Guarantee zero defects", "Incremental delivery enables earlier learning."),
  extra("An impediment is…", "An obstacle that slows or blocks team progress", "A completed deliverable", "A cost reserve", "Teams identify and remove impediments."),
  extra("A product roadmap communicates…", "High-level product direction and expected evolution", "Exact daily assignments forever", "Only the risk register", "A roadmap provides strategic direction.")
);
supplementalQuestions.closure.push(
  extra("Operational transition may include…", "Support ownership, documentation, training, and service readiness", "Only project kickoff", "Only the budget", "Handover prepares the organisation to operate the result."),
  extra("Administrative closure means…", "Completing records, approvals, and formal closeout", "Starting procurement", "Creating new scope", "Administrative closure finalises documentation and approvals."),
  extra("Why compare actual outcomes to the business case?", "Assess whether intended benefits and value were realised", "Calculate activity IDs", "Remove stakeholder roles", "Evaluation checks the project's intended value."),
  extra("A post-implementation review evaluates…", "The delivered solution, operation, and outcomes", "WBS decomposition", "An activity predecessor", "Reviews assess performance and benefits after delivery."),
  extra("What should happen to open issues at closure?", "Resolve, transfer to an owner, or document a disposition", "Delete without review", "Rename them risks", "Outstanding matters need an explicit owner and disposition."),
  extra("Why release resources at closure?", "End commitments and allow reassignment", "Avoid sign-off", "Delete the schedule", "Formal release allows resources to move to other work."),
  extra("Why celebrate project completion?", "Recognise contributions and communicate formal closure", "Replace acceptance tests", "Avoid archiving", "Recognition and communication support clear closure."),
  extra("A closure report commonly documents…", "Objectives, outcomes, acceptance, open items, and lessons", "Only team birthdays", "Only the original estimate", "Closure records help stakeholders and future projects.")
);

for (const topic of topics) {
  for (const [q, options, answer, explain] of supplementalQuestions[topic.id] || []) {
    topic.quiz.push({ q, options, answer, explain, concept: `${topic.id}-extra-${topic.quiz.length}` });
  }
  topic.quiz.forEach((question, index) => {
    question.concept ||= `${topic.id}-core-${index}`;
    question.id = index;
  });
}

const state = {
  xp: Number(localStorage.getItem("pq-xp") || 0),
  completed: JSON.parse(localStorage.getItem("pq-completed") || "[]"),
  quizRuns: JSON.parse(localStorage.getItem("pq-quiz-runs") || "{}"),
  mastered: JSON.parse(localStorage.getItem("pq-mastered") || "{}"),
  variantCounts: JSON.parse(localStorage.getItem("pq-variant-counts") || "{}"),
  theme: localStorage.getItem("pq-theme") || "light",
  flashIndex: 0
};
const $ = (selector) => document.querySelector(selector);
const dashboard = $("#dashboardView");
const detail = $("#detailView");

function persist() {
  localStorage.setItem("pq-xp", String(state.xp));
  localStorage.setItem("pq-completed", JSON.stringify(state.completed));
  localStorage.setItem("pq-quiz-runs", JSON.stringify(state.quizRuns));
  localStorage.setItem("pq-mastered", JSON.stringify(state.mastered));
  localStorage.setItem("pq-variant-counts", JSON.stringify(state.variantCounts));
}
function setStats() {
  $("#xpValue").textContent = state.xp;
  const today = new Date().toDateString();
  const last = localStorage.getItem("pq-last-study");
  let streak = Number(localStorage.getItem("pq-streak") || 0);
  if (last !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    streak = last === yesterday ? streak + 1 : 1;
    localStorage.setItem("pq-streak", String(streak));
    localStorage.setItem("pq-last-study", today);
  }
  $("#streakValue").textContent = streak;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function topicProgress(topic) {
  const run = state.quizRuns[topic.id];
  const total = run?.items.length || Math.min(10, topic.quiz.length);
  const correct = run ? Object.values(run.answers).filter((answer) => answer.correct).length : 0;
  return { correct, total, done: state.completed.includes(topic.id) };
}
function createQuizRun(topic) {
  const previous = state.quizRuns[topic.id];
  const selected = [];
  const selectedIds = new Set();
  const seen = new Set(previous?.seen || []);
  const mastered = new Set(state.mastered[topic.id] || []);
  const add = (bankIndex, variant = 0) => {
    if (selected.length >= 10 || selectedIds.has(bankIndex)) return;
    selected.push({ bankIndex, variant });
    selectedIds.add(bankIndex);
    seen.add(bankIndex);
  };

  if (previous) {
    previous.items.forEach((item, index) => {
      if (previous.answers[index]?.correct === false) {
        const key = `${topic.id}-${item.bankIndex}`;
        const variant = (state.variantCounts[key] || 0) + 1;
        state.variantCounts[key] = variant;
        add(item.bankIndex, variant);
      }
    });
  }

  topic.quiz.forEach((question, index) => {
    if (!seen.has(index) && !mastered.has(index)) add(index);
  });

  if (selected.length < 10) {
    const masteredItems = topic.quiz
      .map((question, index) => index)
      .filter((index) => mastered.has(index) && !selectedIds.has(index));
    masteredItems.forEach((index) => {
      const key = `${topic.id}-${index}`;
      const variant = (state.variantCounts[key] || 0) + 1;
      state.variantCounts[key] = variant;
      add(index, variant);
    });
  }

  if (selected.length < 10) {
    topic.quiz.forEach((_, index) => {
      if (!selectedIds.has(index)) add(index, 1);
    });
  }

  state.quizRuns[topic.id] = {
    round: (previous?.round || 0) + 1,
    items: selected,
    answers: {},
    seen: [...seen]
  };
  persist();
  return state.quizRuns[topic.id];
}
function getQuizRun(topic, advance = false) {
  let run = state.quizRuns[topic.id];
  const isComplete = run && Object.keys(run.answers).length === run.items.length;
  if (!run || (advance && isComplete)) run = createQuizRun(topic);
  return run;
}
function getPresentedQuestion(topic, item) {
  const original = topic.quiz[item.bankIndex];
  if (!item.variant) return original;
  const options = original.options.map((option, index) => ({ option, index }));
  const shift = item.variant % options.length;
  const reordered = options.slice(shift).concat(options.slice(0, shift));
  const prefix = item.variant % 2
    ? "Try this concept again: "
    : "In a different wording, choose the best answer: ";
  return {
    ...original,
    q: `${prefix}${original.q}`,
    options: reordered.map(({ option }) => option),
    answer: reordered.findIndex(({ index }) => index === original.answer)
  };
}
function renderDashboard() {
  const done = topics.filter((topic) => state.completed.includes(topic.id)).length;
  const percent = Math.round(done / topics.length * 100);
  dashboard.innerHTML = `
    <section class="hero">
      <div class="hero-copy"><span class="eyebrow">INF 410 · EXAM SPRINT</span>
        <h1>Plan your way to a<br>confident exam.</h1>
        <p>Fast, focused revision across the course outline—with extra practice for your Food Ordering System charter, WBS, and critical-path schedule.</p>
        <div class="hero-action"><button class="button-primary" data-open="${topics[0].id}">Start revising <span aria-hidden="true">→</span></button><button class="button-light" data-action="review">Quick review</button></div>
      </div>
      <div class="hero-visual" aria-hidden="true"><div class="orbit"><div class="orbit-inner">PM<span>✓</span></div><i class="orbit-dot"></i></div></div>
    </section>
    <section class="progress-panel"><div class="progress-ring" style="--progress:${percent}%"><span>${percent}%</span></div><div class="progress-copy"><strong>Your revision path</strong><span>${done} of ${topics.length} topics marked complete · progress saves on this device</span></div><div class="progress-numbers">${done}<small> / ${topics.length}</small></div></section>
    <div class="section-heading"><div><span class="eyebrow">THE COURSE OUTLINE</span><h2>Choose a revision topic</h2></div><button class="text-button" data-action="path">View all topics →</button></div>
    <section class="course-grid">${topics.map((topic) => topicCard(topic)).join("")}</section>
    <section class="lower-grid"><article class="lower-card"><span class="eyebrow">HIGH-YIELD CHECKPOINT</span><h3>Task 1 + Task 2 · Food Ordering System</h3><div class="next-row"><div class="next-icon">⚑</div><div><strong>Charter → WBS → schedule → CPM</strong><span>Review the supplied presentation figures and avoid mixing the assignment window with project duration.</span></div><button class="button-small" data-open="cpm">Practise</button></div></article>
    <article class="lower-card"><span class="eyebrow">STUDY BADGES</span><h3>Earn as you revise</h3><div class="badge-row"><div class="badge ${done > 0 ? "earned" : ""}"><span class="badge-icon">✦</span>First topic</div><div class="badge ${state.xp >= 100 ? "earned" : ""}"><span class="badge-icon">⚡</span>100 XP</div><div class="badge ${done === topics.length ? "earned" : ""}"><span class="badge-icon">🏁</span>Course clear</div></div></article></section>`;
}
function topicCard(topic) {
  const progress = topicProgress(topic);
  return `<button class="topic-card" data-open="${topic.id}"><span class="card-accent ${topic.color}"></span><span class="card-top"><span class="topic-number">${topic.label} · TOPIC</span><span class="week-status ${progress.done ? "complete" : ""}">${progress.done ? "Complete" : "Start here"}</span></span><h3>${escapeHtml(topic.title)}</h3><p>${escapeHtml(topic.short)}</p><span class="card-bottom"><span>10-question round · ${topic.quiz.length} concepts</span><strong>${progress.correct}/${progress.total} correct →</strong></span></button>`;
}
function renderPath() {
  dashboard.innerHTML = `<section class="page-heading"><span class="eyebrow">12 HIGH-YIELD TOPICS</span><h1>Course path</h1><p>Follow the official INF 410 outline from initiation through closure. Jump straight to a topic for a rapid pass.</p></section><section class="course-grid">${topics.map(topicCard).join("")}</section>`;
}
function renderTopic(topic, advance = false) {
  const run = getQuizRun(topic, advance);
  const progress = topicProgress(topic);
  detail.innerHTML = `<section class="detail-header"><div><span class="eyebrow">TOPIC ${topic.label} · ${progress.done ? "COMPLETE" : "REVISION"}</span><h1>${escapeHtml(topic.title)}</h1><p>${escapeHtml(topic.short)}</p></div><button class="button-light" data-action="home">← Dashboard</button></section>
    <div class="learning-layout"><div class="lesson-list">${topic.lesson.map((lesson, i) => `<article class="lesson-card"><span class="lesson-kicker">QUICK NOTE ${i + 1}</span><h2>${escapeHtml(lesson.title)}</h2><p>${escapeHtml(lesson.body)}</p></article>`).join("")}
    <section class="quiz-card"><div class="quiz-title"><div><span class="eyebrow">ROUND ${run.round} · RETRIEVAL PRACTICE</span><h2>10-question quiz</h2><p class="adaptive-note">Correct concepts make room for unseen questions next round. Missed concepts return in a reworded form.</p></div><span>${progress.correct}/${progress.total} correct</span></div>${run.items.map((item, i) => questionMarkup(topic, getPresentedQuestion(topic, item), i, run)).join("")}
    <div class="quiz-footer"><span class="quiz-result">Correct answers earn <strong>10 XP</strong></span><button class="button-primary" data-complete="${topic.id}">${progress.done ? "Topic complete ✓" : "Mark topic complete"}</button></div></section></div>
    <aside class="learning-side"><section class="side-panel"><h3>Learning objectives</h3>${topic.objectives.map((obj) => `<p class="objective"><span>✓</span><span>${escapeHtml(obj)}</span></p>`).join("")}</section>
    <section class="side-panel flash-panel"><h3>Flashcard</h3><button class="flashcard" data-action="flip" data-topic="${topic.id}"><span class="flash-label">TAP TO FLIP</span><span class="flash-text" id="flashText">${escapeHtml(topic.cards[0][0])}</span><span class="flash-hint">Click for answer · click next to continue</span></button><button class="button-small next-flash" data-action="next-flash" data-topic="${topic.id}">Next card →</button></section>
    <section class="side-panel"><h3>Source note</h3><p class="source-note">${escapeHtml(topic.source)}</p></section></aside></div>`;
  detail.dataset.topic = topic.id;
  detail.classList.remove("hidden");
  dashboard.classList.add("hidden");
  $("#topbarTitle").textContent = topic.title;
  state.flashIndex = 0;
  updateNav("path");
}
function questionMarkup(topic, question, index, run) {
  const answer = run.answers[index];
  const answered = Boolean(answer);
  return `<article class="quiz-question" data-question="${topic.id}-${index}"><p>${index + 1}. ${escapeHtml(question.q)}</p><div class="answer-list">${question.options.map((option, i) => {
    const correct = i === question.answer;
    let classes = "answer-option";
    if (answered && correct) classes += " correct";
    else if (answered && answer.option === i) classes += " incorrect";
    return `<button class="${classes}" data-answer="${index}" data-topic="${topic.id}" data-option="${i}" ${answered ? "disabled" : ""}><span class="option-letter">${String.fromCharCode(65 + i)}</span>${escapeHtml(option)}</button>`;
  }).join("")}</div>${answered ? `<p class="answer-feedback ${answer.correct ? "good" : "bad"}">${answer.correct ? "Correct!" : "Not quite."} ${escapeHtml(question.explain)}</p>` : ""}</article>`;
}
function renderReview() {
  const cards = topics.flatMap((topic) => topic.cards.map(([front, back]) => ({ front, back, topic: topic.title })));
  const index = state.flashIndex % cards.length;
  const current = cards[index];
  dashboard.innerHTML = `<section class="page-heading"><span class="eyebrow">ACTIVE RECALL</span><h1>Quick review</h1><p>Flip through high-yield definitions. Say the answer before revealing it.</p></section><section class="review-layout"><article class="review-card"><span class="eyebrow">${escapeHtml(current.topic)}</span><button class="big-flashcard" id="reviewFlip"><span class="flash-label">CARD ${index + 1} / ${cards.length}</span><strong id="reviewText">${escapeHtml(current.front)}</strong><small>Click to reveal answer</small></button><div class="review-controls"><button class="button-outline" data-review="prev">← Previous</button><button class="button-primary" data-review="next">Next card →</button></div></article><aside class="side-panel sprint-panel"><h3>Last-minute sprint</h3><ol><li>Define the term in one sentence.</li><li>Give one relevant project example.</li><li>For CPM, show the formula and units.</li><li>State assumptions; don't confuse project duration with CAT dates.</li></ol><button class="button-small" data-open="cpm">Open Task 2 practice</button></aside></section>`;
  dashboard.dataset.reviewFront = current.front;
  dashboard.dataset.reviewBack = current.back;
  detail.classList.add("hidden");
  dashboard.classList.remove("hidden");
  $("#topbarTitle").textContent = "Quick review";
  updateNav("review");
}
function renderSources() {
  dashboard.innerHTML = `<section class="page-heading"><span class="eyebrow">STUDY GUIDE</span><h1>Sources &amp; exam focus</h1><p>Revision is based on your INF 410 course folder and the two CAT presentations. Use the original files for full context.</p></section><div class="sources-layout"><article class="lesson-card"><h2>Course outline</h2><p><strong>INF 410: Project Management</strong> aims to develop skills for managing informatics projects. Topics include initiation and planning, scheduling, cost estimation, quality, risk, procurement, execution/control, Agile vs plan-driven approaches, closure/audit, and case studies.</p><p>Learning outcomes include applying PM competencies and techniques, selecting life-cycle models, identifying and mitigating risks, and using project management software.</p></article><article class="lesson-card"><h2>CAT 1 · Task 1 presentation</h2><p>The Food Ordering System is a digital platform connecting customers and restaurants. The presentation includes its purpose, objectives, scope boundaries, stakeholders, deliverables, phased WBS, indicative phases, risks, assumptions, governance, and change control.</p><p><strong>Task 1:</strong> choose a group project, develop a project charter, and create a WBS using a phased or product approach.</p></article><article class="lesson-card"><h2>CAT 1 · Task 2 presentation</h2><p>The schedule uses 10 activities, a Monday–Friday calendar, working-day estimates, and finish-to-start dependencies. It shows a Gantt chart, AON and AOA networks, CPM values, and the critical route.</p><p><strong>Answer check:</strong> duration 23 working days; path A–B–C–D–F–H–I–J; E and G each have 1 day float. The 01/10/26–04/10/26 dates are the assignment period—not the project duration.</p></article><article class="lesson-card"><h2>Textbooks &amp; practice</h2><ul><li>Adrienne Watt, <em>Project Management</em>: charter (§7.8), WBS (Chapter 9), scheduling and critical path (Chapter 10), risks, procurement, and closure.</li><li>Marchewka, <em>Information Technology Project Management</em>: project charter (Chapter 3), scope/WBS (Chapters 5–6), schedule/budget (Chapter 7), risk, execution, and closure.</li><li>Use Kerzner and the supplied project-management references for broader concepts; prioritise the course outline and your lecturer's examples.</li></ul></article><article class="lesson-card"><h2>Source files in INF410</h2><p><code>inf_410_COURSE_OUTLINe_ACADEMIC_YEAR_SEP_DEC_2026_2027_1st_SEMESTER.pdf</code></p><p><code>DOC-20261112-WA0004.pptx</code> · Task 1, charter and WBS</p><p><code>DOC-20261112-WA0003.pptx</code> · Task 2, schedule and CPM</p><p><code>FoodOrder.pod</code> · ProjectLibre project schedule</p><p class="source-note">This site is a study aid, not a substitute for checking your lecturer's exact instructions or the original files.</p></article></div>`;
  detail.classList.add("hidden");
  dashboard.classList.remove("hidden");
  $("#topbarTitle").textContent = "Sources & guide";
  updateNav("sources");
}
function updateNav(action) {
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.action === action));
}
function navigate(action, id) {
  if (action === "home") {
    renderDashboard(); dashboard.classList.remove("hidden"); detail.classList.add("hidden");
    $("#topbarTitle").textContent = "Dashboard"; updateNav("home");
  } else if (action === "path") {
    renderPath(); dashboard.classList.remove("hidden"); detail.classList.add("hidden");
    $("#topbarTitle").textContent = "Course path"; updateNav("path");
  } else if (action === "review") renderReview();
  else if (action === "sources") renderSources();
  else if (id) {
    const topic = topics.find((item) => item.id === id);
    if (topic) renderTopic(topic, true);
  }
  $("#sidebar").classList.remove("open");
  $("#mobileMenu").setAttribute("aria-expanded", "false");
}
document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;
  if (target.dataset.action) {
    event.preventDefault();
    const act = target.dataset.action;
    if (act === "flip") {
      const topic = topics.find((item) => item.id === target.dataset.topic);
      const card = topic.cards[state.flashIndex % topic.cards.length];
      const text = $("#flashText");
      const showingBack = text.dataset.back === "true";
      text.textContent = showingBack ? card[0] : card[1];
      text.dataset.back = String(!showingBack);
    } else if (act === "next-flash") {
      const topic = topics.find((item) => item.id === target.dataset.topic);
      state.flashIndex = (state.flashIndex + 1) % topic.cards.length;
      const text = $("#flashText"); text.textContent = topic.cards[state.flashIndex][0]; text.dataset.back = "false";
    } else navigate(act);
    if (act === "flip") return;
  }
  if (target.dataset.open) navigate("open", target.dataset.open);
  if (target.dataset.week) {
    const week = target.dataset.week;
    navigate("open", week === "4" ? "scope-wbs" : week === "8" ? "cpm" : "foundations");
  }
  if (target.dataset.answer !== undefined) {
    const topicId = target.dataset.topic;
    const topic = topics.find((item) => item.id === topicId);
    const slot = Number(target.dataset.answer);
    const run = topic && state.quizRuns[topicId];
    if (!topic || !run || Object.prototype.hasOwnProperty.call(run.answers, slot)) return;
    const item = run.items[slot];
    const question = getPresentedQuestion(topic, item);
    const option = Number(target.dataset.option);
    const correct = option === question.answer;
    run.answers[slot] = { correct, option };
    if (correct) {
      state.mastered[topicId] ||= [];
      if (!state.mastered[topicId].includes(item.bankIndex)) state.mastered[topicId].push(item.bankIndex);
    }
    if (correct) state.xp += 10;
    persist(); setStats(); renderTopic(topic);
  }
  if (target.dataset.complete) {
    const id = target.dataset.complete;
    if (!state.completed.includes(id)) {
      state.completed.push(id); state.xp += 20; persist(); setStats();
    }
    renderTopic(topics.find((item) => item.id === id));
  }
  if (target.dataset.review) {
    const total = topics.reduce((sum, topic) => sum + topic.cards.length, 0);
    state.flashIndex = (state.flashIndex + (target.dataset.review === "next" ? 1 : total - 1)) % total;
    renderReview();
  }
  if (target.id === "reviewFlip") {
    const text = $("#reviewText");
    const isBack = text.dataset.back === "true";
    text.textContent = isBack ? dashboard.dataset.reviewFront : dashboard.dataset.reviewBack;
    text.dataset.back = String(!isBack);
  }
});
$("#mobileMenu").addEventListener("click", () => {
  const open = $("#sidebar").classList.toggle("open");
  $("#mobileMenu").setAttribute("aria-expanded", String(open));
});
$("#themeToggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = state.theme;
  localStorage.setItem("pq-theme", state.theme);
  const dark = state.theme === "dark";
  $("#themeIcon").textContent = dark ? "☀" : "☾";
  $("#themeToggle").setAttribute("aria-pressed", String(dark));
  $("#themeToggle").setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
});
document.documentElement.dataset.theme = state.theme;
if (state.theme === "dark") {
  $("#themeIcon").textContent = "☀";
  $("#themeToggle").setAttribute("aria-pressed", "true");
  $("#themeToggle").setAttribute("aria-label", "Switch to light mode");
}
setStats();
renderDashboard();
