'use strict';

/* ==========================================================================
   QUESTION DATA
   Parsed from CIS-DF_Drag_and_Drop_Questions.md

   Each question:
     items:   array of draggable item labels (may include distractors that
              have no correct target — "some options may not apply")
     targets: array of { label, correct } where `correct` is the item label
              that belongs in that drop zone, or null if the zone should be
              left empty for a correct answer.
   ========================================================================== */

const QUESTIONS = [
  {
    id: 1,
    question: `A CMDB Administrator seeks to understand the available tools for preventing, addressing, and remediating duplicate CIs. Drag and drop each feature with the corresponding outcome. Some options may not apply.`,
    items: ["Certification Tasks", "CMDB Health Dashboard", "De-Duplication Tasks", "De-Duplication Templates", "Duplicate CI Remediator"],
    targets: [
      { label: "Can be assigned to groups for resolving duplicate CIs", correct: "De-Duplication Tasks" },
      { label: "Offers insight into duplicate CIs within the CMDB", correct: "CMDB Health Dashboard" },
      { label: "Offers a solution to resolve de-duplication tasks in bulk", correct: "De-Duplication Templates" },
      { label: "Provides a wizard to resolve de-duplication tasks individually", correct: "Duplicate CI Remediator" }
    ],
    explanation: `In the CMDB Workspace, "De-Duplication Tasks" act as assignable work items to address identified duplicates. The "CMDB Health Dashboard Correctness Scorecard" surfaces duplicate metrics and insights. "De-Duplication Templates" automate the resolution logic for batches of records, whereas the "Duplicate CI Remediator" is an interactive wizard used to manually merge attributes and relationships for individual CIs. Certification tasks do not relate to duplicate remediation.`
  },
  {
    id: 3,
    question: `Drag and drop the application service type to the best description.`,
    items: ["Dynamic CI Group", "Service Mapping (Connection Suggestion)", "Service Mapping (Top-down)", "Tag-Based"],
    targets: [
      { label: "Recommended for mission-critical application services that require a precise approach using patterns", correct: "Service Mapping (Top-down)" },
      { label: "Best fit to map cloud-native, container-based, or virtual machine environments", correct: "Service Mapping (Connection Suggestion)" },
      { label: "Ideal for custom-built applications and leverages application fingerprinting to generate service maps in a timely manner", correct: "Tag-Based" },
      { label: "Ideal for small application services that can be easily grouped using filters and CMDB queries", correct: "Dynamic CI Group" }
    ],
    explanation: `Top-down Service Mapping is precise and pattern-based, making it ideal for high-priority mission-critical services. Connection Suggestion (Traffic-based) is better suited for highly dynamic or modern cloud environments where standard patterns might fail. Tag-Based mapping utilizes metadata key-value pairs (tags), offering an agile way to group cloud or custom assets. Finally, Dynamic CI Groups utilize CMDB query builder logic to filter and group smaller scale, closely related assets.`
  },
  {
    id: 4,
    question: `The CMDB Health Dashboard is based on three Key Performance Indicators (KPIs): Correctness, Compliance, and Completeness. Each KPI includes several sub-metrics. Drag the sub-metrics to the KPI. Some options may not apply.`,
    items: ["Audit", "Certify", "Stability", "Suggested", "Required", "Orphan"],
    targets: [
      { label: "Completeness", correct: "Required" },
      { label: "Compliance", correct: "Audit" },
      { label: "Correctness", correct: "Orphan" }
    ],
    explanation: `Completeness tracks whether CIs have the "Required" and "Recommended" (Suggested) data populated. Compliance checks if CIs adhere to established internal or external standards, tracked through "Audit" results. Correctness ensures the data is accurate and not duplicated, "Orphaned", or Stale.`
  },
  {
    id: 5,
    question: `A CMDB Administrator needs to set up CMDB 360/Multisource CMDB. Drag and drop the system property to the functionality. Some options may not apply.`,
    items: [
      "glide.identification_engine.multisource_enabled",
      "glide.identification_engine.multisource_cmdb_ci_enabled",
      "glide.cmdb.logger.source.cmdb_multisource",
      "glide.identification_engine.multisource.recompute.max.ci.limit"
    ],
    targets: [
      { label: "Enables CMDB 360", correct: "glide.identification_engine.multisource_enabled" },
      { label: "Enables capturing CMDB 360 data for CIs from CMDB classes", correct: "glide.identification_engine.multisource_cmdb_ci_enabled" },
      { label: "Enables logging for CMDB 360", correct: "glide.cmdb.logger.source.cmdb_multisource" },
      { label: "Maximum number of CIs that can be included in a CMDB 360 recompute operation", correct: "glide.identification_engine.multisource.recompute.max.ci.limit" },
      { label: "Enables capturing CMDB 360 data for CIs from non-CMDB classes", correct: null }
    ],
    explanation: `These system properties serve as the foundational configuration flags for Multisource CMDB. The base enabling property is multisource_enabled. Specifically targeting standard CI tracking requires multisource_cmdb_ci_enabled. To facilitate monitoring and troubleshooting, the logger.source property applies. Finally, the .max.ci.limit specifies operational batch limits during recalculations.`
  },
  {
    id: 6,
    question: `Drag and drop the product to its description.`,
    items: ["Agent Client Collector (ACC)", "ServiceNow Discovery", "Service Graph Connectors", "Service Mapping"],
    targets: [
      { label: "Automatically identifies devices and applications in the network, populating the CMDB with accurate and up-to-date information", correct: "ServiceNow Discovery" },
      { label: "Facilitates integration between ServiceNow and external systems to import and synchronize data", correct: "Service Graph Connectors" },
      { label: "Complete topology of the services and shows how they are supported by underlying infrastructure and applications", correct: "Service Mapping" },
      { label: "Provides real-time visibility into endpoint configurations, populating the CMDB with accurate and up-to-date information", correct: "Agent Client Collector (ACC)" }
    ],
    explanation: `ServiceNow Discovery performs agentless, horizontal infrastructure mapping. Service Graph Connectors use robust integrations to pull third-party data securely into the CMDB. Service Mapping takes a holistic view to map topological service dependencies. Agent Client Collector relies on agent-based installations to feed real-time configuration and event data.`
  },
  {
    id: 7,
    question: `ServiceNow provides a suite of CMDB management tools designed to effectively ingest, manage, and maintain CIs and relationships. Drag and drop the design architecture to its management tool. Some options may not apply.`,
    items: ["Organization-built solution using transform maps", "Automated agent-based solution running patterns", "Automated agentless solution running patterns", "Third-party integrations from other vendors", "Pre-built store integration solutions that require minimal customization"],
    targets: [
      { label: "Agent Client Collector", correct: "Automated agent-based solution running patterns" },
      { label: "Import Sets", correct: "Organization-built solution using transform maps" },
      { label: "Service Graph Connector", correct: "Pre-built store integration solutions that require minimal customization" },
      { label: "ServiceNow Discovery", correct: "Automated agentless solution running patterns" }
    ],
    explanation: `Agent Client Collector executes locally via an agent. Import Sets allow organizations to customize their own data transformations utilizing staging tables. Service Graph Connectors are certified, pre-built store applications designed for fast time-to-value. ServiceNow Discovery relies strictly on agentless horizontal patterns to gather hardware and software data.`
  },
  {
    id: 8,
    question: `A Platform Owner is building the governance team to support the CSDM. Drag the domain to the roles that make up the governance team.`,
    items: ["Design Domain", "Foundation Domain", "Portfolio Domain", "Technical Domain"],
    targets: [
      { label: "Service Owner(s), Platform Owner", correct: "Portfolio Domain" },
      { label: "Technology Service Owner(s), Application Service Owner(s), Platform Owner", correct: "Technical Domain" },
      { label: "Enterprise Architect(s), Platform Owner", correct: "Design Domain" },
      { label: "Enterprise Architect(s), Data Steward(s), Process Owner(s), Platform Owner", correct: "Foundation Domain" }
    ],
    explanation: `In the CSDM framework, governance aligns with specific domains. Portfolio Domain is logically managed by Service Owners tracking the catalog and offerings. The Technical Domain falls to the owners of specific tech stacks or applications. The Design Domain, managing broad modeling, relies on Enterprise Architects. The Foundation Domain, as the base structural data, requires the broadest coalition of Architects, Stewards, and Process Owners.`
  },
  {
    id: 9,
    question: `Drag and drop the CMDB Health Dashboard metric to the description.`,
    items: ["Audits", "Duplicate CIs", "Orphan CIs", "Recommended fields", "Required fields", "Stale CIs"],
    targets: [
      { label: "Use these to compare actual values with expected values", correct: "Audits" },
      { label: "Use of these should be minimized", correct: "Orphan CIs" },
      { label: "Certain attribute values are not set, or relationships are missing", correct: "Required fields" },
      { label: "Preferable for them to be populated, as they could be useful in troubleshooting issues", correct: "Recommended fields" },
      { label: "Have not been updated and may be outdated", correct: "Stale CIs" }
    ],
    explanation: `These represent the underlying definitions of the metrics rolling up into the CMDB Health Dashboard. Audits handle compliance against defined criteria. Orphan CIs (CIs missing parent relationships) hurt operational context. Completeness checks required vs. recommended attributes. Staleness indicates data decay based on update frequencies.`
  },
  {
    id: 10,
    question: `A manufacturing organization has implemented Incident Management in ServiceNow and wants to integrate additional products to enhance its functionality. Drag each ServiceNow product to the value it brings to supporting Incident Management.`,
    items: ["Discovery", "Hardware Asset Management", "Risk Management", "Service Portfolio Management"],
    targets: [
      { label: "Delivers asset actions and events for the management and maintenance of assets during incidents", correct: "Hardware Asset Management" },
      { label: "Supplies critical IT and financial risk data, enabling the team to assess the broader impact of incidents on business operations", correct: "Risk Management" },
      { label: "Offers detailed operational-level data on hardware and applications to improve incident resolution", correct: "Discovery" },
      { label: "Provides life cycle information about services, helping to align incidents with the status and history of services", correct: "Service Portfolio Management" }
    ],
    explanation: `Hardware Asset Management connects the incident to lifecycle and inventory contexts. Risk Management adds broader operational/financial impact context. Discovery provides the direct foundational configuration item details needed to resolve technical issues. Service Portfolio Management provides the service-level awareness to prioritize business-facing impacts.`
  },
  {
    id: 11,
    question: `A new ServiceNow customer is assembling a Configuration Management team to support their CMDB. Drag each role to its corresponding job description.`,
    items: ["CI Analyst", "CMDB Process Owner", "Configuration Manager/CMDB Admin", "Service or Product Owner"],
    targets: [
      { label: "Has read-only access to CMDB data and to basic user interface such as CMDB reports and dashboards", correct: "CI Analyst" },
      { label: "Accountable for managing all elements that make up a portfolio throughout their entire lifecycle", correct: "Service or Product Owner" },
      { label: "Manages assigned CI tables and keeps records updated and resolves tasks related to CMDB records", correct: "Configuration Manager/CMDB Admin" },
      { label: "Obtains highest level role for CMDB privileges", correct: "CMDB Process Owner" }
    ],
    explanation: `A CI Analyst typically only needs access to view reports and validate metrics without modifying structures. The Service/Product Owner oversees the lifecycle of offerings. The Configuration Manager handles the day-to-day tactical maintenance of data classes, and the CMDB Process Owner acts as the strategic authority with the highest-level schema permissions.`
  },
  {
    id: 12,
    question: `Some steps need to be taken to transition from using different status attributes in the CMDB to life cycle objects. Drag and drop the objects/attributes to the description.`,
    items: ["life_cycle_stage_status", "life_cycle_object", "life_cycle_mapping", "life_cycle_stage"],
    targets: [
      { label: "This table is pre-populated with mappings for legacy status values, based on its table, to the best-fit CSDM life-cycle value pair.", correct: "life_cycle_mapping" },
      { label: "This is a record attribute that reflects a meta-level state of the record life cycle.", correct: "life_cycle_stage" },
      { label: "This is a record attribute that reflects a sub-level state of the record life cycle.", correct: "life_cycle_stage_status" },
      { label: "This table uses the type of CI (hardware, document, logical, etc.) to determine which sub-level life cycle state values are available.", correct: "life_cycle_object" }
    ],
    explanation: `When aligning with CSDM, organizations migrate from legacy fields (like install_status) to strict life cycle pairs. life_cycle_mapping facilitates this transition automatically. The life_cycle_stage represents the macro-phase (e.g., 'Operate'), while life_cycle_stage_status is the exact condition (e.g., 'In Use'). The life_cycle_object binds specific states to specific CI types.`
  },
  {
    id: 13,
    question: `A CMDB Owner starts on the CSDM journey and needs to become familiar with the CSDM domains. Drag the CMDB objects to the correct CSDM domains.`,
    items: ["Application Service", "Business Application", "Business Process", "Business Service"],
    targets: [
      { label: "Design and Planning domain", correct: "Business Application" },
      { label: "Foundation domain", correct: "Business Process" },
      { label: "Service Delivery domain", correct: "Application Service" },
      { label: "Sell / Consume domain", correct: "Business Service" }
    ],
    explanation: `Business Applications are planning constructs used to manage architecture and roadmaps (Design & Planning). Business Processes form part of the foundational enterprise structure. Application Services represent deployed, active technology stacks (Service Delivery). Business Services represent the value being offered to consumers (Sell/Consume).`
  },
  {
    id: 76,
    question: `The CMDB Health Dashboard is based on three Key Performance Indicators (KPIs): Correctness, Compliance, and Completeness. Each KPI includes several sub-metrics. Drag the sub-metrics to the KPI. Some options may not apply.`,
    items: ["Audit", "Certify", "Stability", "Suggested", "Required", "Orphan"],
    targets: [
      { label: "Completeness", correct: "Required" },
      { label: "Compliance", correct: "Audit" },
      { label: "Correctness", correct: "Orphan" }
    ],
    explanation: `Completeness is evaluated based on whether records possess the "Required" and "Suggested" data. Compliance relies on the outcomes of "Audit" evaluations against predefined standards. Correctness checks if data accurately reflects reality, specifically monitoring for "Orphan" CIs, Staleness (Stability), and Duplicates.`
  },
  {
    id: 77,
    question: `A CMDB Administrator needs to set up CMDB 360/Multisource CMDB. Drag and drop the system property to the functionality. Some options may not apply.`,
    items: [
      "glide.identification_engine.multisource_enabled",
      "glide.identification_engine.multisource_cmdb_ci_enabled",
      "glide.cmdb.logger.source.cmdb_multisource",
      "glide.identification_engine.multisource.recompute.max.ci.limit"
    ],
    targets: [
      { label: "Enables CMDB 360", correct: "glide.identification_engine.multisource_enabled" },
      { label: "Enables capturing CMDB 360 data for CIs from CMDB classes", correct: "glide.identification_engine.multisource_cmdb_ci_enabled" },
      { label: "Enables logging for CMDB 360", correct: "glide.cmdb.logger.source.cmdb_multisource" },
      { label: "Maximum number of CIs that can be included in a CMDB 360 recompute operation", correct: "glide.identification_engine.multisource.recompute.max.ci.limit" },
      { label: "Enables capturing CMDB 360 data for CIs from non-CMDB classes", correct: null }
    ],
    explanation: `The core property that "Enables CMDB 360" is glide.identification_engine.multisource_enabled. Capturing standard Multisource data uses glide.identification_engine.multisource_cmdb_ci_enabled. Logging uses the logger.source.cmdb_multisource property. The batch limits for recomputations are set by glide.identification_engine.multisource.recompute.max.ci.limit.`
  },
  {
    id: 78,
    question: `Drag and drop the product to its description.`,
    items: ["Agent Client Collector (ACC)", "ServiceNow Discovery", "Service Graph Connectors", "Service Mapping"],
    targets: [
      { label: "Automatically identifies devices and applications in the network, populating the CMDB with accurate and up-to-date information", correct: "ServiceNow Discovery" },
      { label: "Facilitates integration between ServiceNow and external systems to import and synchronize data", correct: "Service Graph Connectors" },
      { label: "Complete topology of the services and shows how they are supported by underlying infrastructure and applications", correct: "Service Mapping" },
      { label: "Provides real-time visibility into endpoint configurations, populating the CMDB with accurate and up-to-date information", correct: "Agent Client Collector (ACC)" }
    ],
    explanation: `ServiceNow Discovery handles the automated identification of devices and applications in the network. Service Graph Connectors facilitate robust integrations between ServiceNow and external systems. Service Mapping outlines the complete topology of services and their underlying dependencies. Agent Client Collector provides real-time visibility into local endpoint configurations.`
  },
  {
    id: 79,
    question: `ServiceNow provides a suite of CMDB management tools designed to effectively ingest, manage, and maintain CIs and relationships. Drag and drop the design architecture to its management tool. Some options may not apply.`,
    items: ["Organization-built solution using transform maps", "Automated agent-based solution running patterns", "Automated agentless solution running patterns", "Third-party integrations from other vendors", "Pre-built store integration solutions that require minimal customization"],
    targets: [
      { label: "Agent Client Collector", correct: "Automated agent-based solution running patterns" },
      { label: "Import Sets", correct: "Organization-built solution using transform maps" },
      { label: "Service Graph Connector", correct: "Third-party integrations from other vendors" },
      { label: "ServiceNow Discovery", correct: "Automated agentless solution running patterns" }
    ],
    explanation: `The Agent Client Collector acts as the "Automated agent-based solution". Import Sets serve as the "Organization-built solution using transform maps" for custom data ingestion. Service Graph Connectors represent reliable "Third-party integrations from other vendors". ServiceNow Discovery is strictly an "Automated agentless solution".`
  },
  {
    id: 80,
    question: `A Platform Owner is building the governance team to support the CSDM. Drag the domain to the roles that make up the governance team.`,
    items: ["Design Domain", "Foundation Domain", "Portfolio Domain", "Technical Domain"],
    targets: [
      { label: "Service Owner(s), Platform Owner", correct: "Portfolio Domain" },
      { label: "Technology Service Owner(s), Application Service Owner(s), Platform Owner", correct: "Technical Domain" },
      { label: "Enterprise Architect(s), Platform Owner", correct: "Design Domain" },
      { label: "Enterprise Architect(s), Data Steward(s), Process Owner(s), Platform Owner", correct: "Foundation Domain" }
    ],
    explanation: `Governance of the "Portfolio Domain" requires Service Owners. The "Technical Domain" is governed by Technology and Application Service Owners. The "Design Domain" requires Enterprise Architects. The "Foundation Domain" requires the most structural oversight from Enterprise Architects, Data Stewards, and Process Owners.`
  },
  {
    id: 81,
    question: `Drag and drop the CMDB Health Dashboard metric to the description.`,
    items: ["Audits", "Duplicate CIs", "Orphan CIs", "Recommended fields", "Required fields", "Stale CIs"],
    targets: [
      { label: "Use these to compare actual values with expected values", correct: "Audits" },
      { label: "Use of these should be minimized", correct: "Orphan CIs" },
      { label: "Certain attribute values are not set, or relationships are missing", correct: "Required fields" },
      { label: "Preferable for them to be populated, as they could be useful in troubleshooting issues", correct: "Recommended fields" },
      { label: "Have not been updated and may be outdated", correct: "Stale CIs" }
    ],
    explanation: `"Audits" compare actual data against expected values. "Orphan CIs" indicate broken relationship chains that should be minimized. "Required fields" track critically missing attributes, whereas "Recommended fields" are preferable for troubleshooting. "Stale CIs" indicate data decay over time.`
  },
  {
    id: 82,
    question: `A manufacturing organization has implemented Incident Management in ServiceNow and wants to integrate additional products to enhance its functionality. Drag each ServiceNow product to the value it brings to supporting Incident Management.`,
    items: ["Discovery", "Hardware Asset Management", "Risk Management", "Service Portfolio Management"],
    targets: [
      { label: "Delivers asset actions and events for the management and maintenance of assets during incidents", correct: "Hardware Asset Management" },
      { label: "Supplies critical IT and financial risk data, enabling the team to assess the broader impact of incidents on business operations", correct: "Risk Management" },
      { label: "Offers detailed operational-level data on hardware and applications to improve incident resolution", correct: "Discovery" },
      { label: "Provides life cycle information about services, helping to align incidents with the status and history of services", correct: "Service Portfolio Management" }
    ],
    explanation: `Hardware Asset Management links physical asset lifecycle events directly into incident management. Risk Management provides critical IT and financial risk context. Discovery supplies the foundational operational data required to resolve incidents. Service Portfolio Management aligns the incident against the lifecycle of the actual service.`
  },
  {
    id: 83,
    question: `A new ServiceNow customer is assembling a Configuration Management team to support their CMDB. Drag each role to its corresponding job description.`,
    items: ["CI Analyst", "CMDB Process Owner", "Configuration Manager/CMDB Admin", "Service or Product Owner"],
    targets: [
      { label: "Has read-only access to CMDB data and to basic user interface such as CMDB reports and dashboards", correct: "CI Analyst" },
      { label: "Accountable for managing all elements that make up a portfolio throughout their entire lifecycle", correct: "Service or Product Owner" },
      { label: "Manages assigned CI tables and keeps records updated and resolves tasks related to CMDB records", correct: "Configuration Manager/CMDB Admin" },
      { label: "Obtains highest level role for CMDB privileges", correct: "CMDB Process Owner" }
    ],
    explanation: `A "CI Analyst" has standard read-only access for reporting. The "Service or Product Owner" is accountable for the entire lifecycle of a portfolio. The "Configuration Manager/CMDB Admin" handles the tactical updates and tasks associated with CI records. The "CMDB Process Owner" retains the highest level of privileges for the process.`
  },
  {
    id: 84,
    question: `Some steps need to be taken to transition from using different status attributes in the CMDB to life cycle objects. Drag and drop the objects/attributes to the description.`,
    items: ["life_cycle_stage_status", "life_cycle_object", "life_cycle_mapping", "life_cycle_stage"],
    targets: [
      { label: "This table is pre-populated with mappings for legacy status values, based on its table, to the best-fit CSDM life-cycle value pair.", correct: "life_cycle_mapping" },
      { label: "This is a record attribute that reflects a meta-level state of the record life cycle.", correct: "life_cycle_stage" },
      { label: "This is a record attribute that reflects a sub-level state of the record life cycle.", correct: "life_cycle_stage_status" },
      { label: "This table uses the type of CI (hardware, document, logical, etc.) to determine which sub-level life cycle state values are available.", correct: "life_cycle_object" }
    ],
    explanation: `The transition to CSDM uses life_cycle_mapping to automatically translate legacy status fields to the new format. The life_cycle_stage represents the broad "meta-level state" (e.g., 'Operate'). The life_cycle_stage_status provides the detailed "sub-level state" (e.g., 'In Use'). The life_cycle_object enforces which statuses belong to which CI types.`
  },
  {
    id: 85,
    question: `A CMDB Owner starts on the CSDM journey and needs to become familiar with the CSDM domains. Drag the CMDB objects to the correct CSDM domains.`,
    items: ["Application Service", "Business Application", "Business Process", "Business Service"],
    targets: [
      { label: "Design and Planning domain", correct: "Business Application" },
      { label: "Foundation domain", correct: "Business Process" },
      { label: "Service Delivery domain", correct: "Application Service" },
      { label: "Sell / Consume domain", correct: "Business Service" }
    ],
    explanation: `In CSDM, the "Business Application" resides in the Design and Planning domain for architectural roadmapping. The "Business Process" forms the organizational structure in the Foundation domain. The "Application Service" sits in the Service Delivery domain representing deployed technology. The "Business Service" exists in the Sell / Consume domain.`
  },
  {
    id: 131,
    question: `Some steps need to be taken to transition from using legacy CMDB status attributes to CSDM lifecycle objects. Drag and drop the objects / attributes to the correct descriptions.`,
    items: ["life_cycle_stage_status", "life_cycle_object", "life_cycle_mapping", "life_cycle_stage"],
    targets: [
      { label: "This table is pre-populated with mappings for legacy status based on its table, to the best-fit CSDM life-cycle value pair.", correct: "life_cycle_mapping" },
      { label: "This is a record attribute that reflects a meta-level state of the life cycle.", correct: "life_cycle_stage" },
      { label: "This is a record attribute that reflects a sub-level state of the life cycle.", correct: "life_cycle_stage_status" },
      { label: "This table uses the type of CI (hardware, document, logical) to determine which sub-level life cycle state values are available.", correct: "life_cycle_object" }
    ],
    explanation: `When transitioning to CSDM-aligned lifecycle management, ServiceNow introduces a structured lifecycle framework. life_cycle_stage represents the macro phase, life_cycle_stage_status refines that phase with granular states, life_cycle_object determines which stages apply based on the CI type, and life_cycle_mapping automatically translates legacy status fields into these new standardized values to avoid data loss.`
  }
];

/* ==========================================================================
   STATE
   ========================================================================== */

let sessionQuestions = [];   // shuffled copy of QUESTIONS for the current session
let questionStates = [];     // per-question runtime state (shuffle order, placements, checked/correct)
let currentIndex = 0;
let quizLocked = false;      // true once the current question has been checked
let selectedCard = null;     // keyboard-selected item card

let drag = null;             // active pointer-drag context

/* ==========================================================================
   DOM REFERENCES
   ========================================================================== */

const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const totalQuestionsEl = document.getElementById('total-questions');
const startBtn = document.getElementById('start-btn');

const exitBtn = document.getElementById('exit-btn');
const progressLabelEl = document.getElementById('progress-label');
const progressFillEl = document.getElementById('progress-fill');
const questionTextEl = document.getElementById('question-text');
const itemsPoolEl = document.getElementById('items-pool');
const targetsListEl = document.getElementById('targets-list');
const explanationCardEl = document.getElementById('explanation-card');
const explanationTextEl = document.getElementById('explanation-text');
const checkBtn = document.getElementById('check-btn');
const navButtons = document.getElementById('nav-buttons');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const correctCountEl = document.getElementById('correct-count');
const incorrectCountEl = document.getElementById('incorrect-count');
const percentageEl = document.getElementById('percentage-number');
const practiceAgainBtn = document.getElementById('practice-again-btn');

/* ==========================================================================
   INIT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', init);

function init(){
  totalQuestionsEl.textContent = QUESTIONS.length;

  startBtn.addEventListener('click', startPractice);
  practiceAgainBtn.addEventListener('click', startPractice);
  exitBtn.addEventListener('click', onExit);
  checkBtn.addEventListener('click', checkAnswer);
  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);
}

/* ==========================================================================
   SCREEN NAVIGATION
   ========================================================================== */

function showScreen(name){
  homeScreen.classList.toggle('active', name === 'home');
  quizScreen.classList.toggle('active', name === 'quiz');
  resultsScreen.classList.toggle('active', name === 'results');
}

function onExit(){
  const ok = window.confirm('Leave practice? Your progress in this session will be lost.');
  if(ok) showScreen('home');
}

/* ==========================================================================
   SESSION LIFECYCLE
   ========================================================================== */

function startPractice(){
  sessionQuestions = shuffleArray(QUESTIONS.slice());
  questionStates = new Array(sessionQuestions.length);
  currentIndex = 0;
  showScreen('quiz');
  renderQuestion(0);
}

function finishSession(){
  let correct = 0;
  let incorrect = 0;
  questionStates.forEach(function(state){
    if(state && state.checked && state.correct){
      correct++;
    } else {
      incorrect++;
    }
  });
  const total = sessionQuestions.length;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

  correctCountEl.textContent = correct;
  incorrectCountEl.textContent = incorrect;
  percentageEl.textContent = pct + '%';

  showScreen('results');
}

/* ==========================================================================
   RENDERING A QUESTION
   ========================================================================== */

function renderQuestion(idx){
  currentIndex = idx;
  clearSelection();

  const q = sessionQuestions[idx];
  let state = questionStates[idx];

  if(!state){
    state = {
      itemOrder: shuffleArray(q.items.slice()),
      targetOrder: shuffleArray(q.targets.map(function(_, i){ return i; })),
      placements: {},
      checked: false,
      correct: false
    };
    questionStates[idx] = state;
  }

  quizLocked = state.checked;

  // Header / progress
  questionTextEl.textContent = q.question;
  progressLabelEl.textContent = 'Question ' + (idx + 1) + ' of ' + sessionQuestions.length;
  progressFillEl.style.width = (((idx + 1) / sessionQuestions.length) * 100) + '%';

  // Build target zones
  targetsListEl.innerHTML = '';
  state.targetOrder.forEach(function(tIdx){
    const target = q.targets[tIdx];

    const zone = document.createElement('div');
    zone.className = 'target-zone';

    const labelEl = document.createElement('div');
    labelEl.className = 'target-label';
    labelEl.textContent = target.label;

    const slotEl = document.createElement('div');
    slotEl.className = 'target-slot';
    slotEl.dataset.targetIndex = String(tIdx);
    slotEl.tabIndex = 0;
    slotEl.setAttribute('role', 'button');
    slotEl.setAttribute('aria-label', 'Drop zone: ' + target.label);
    slotEl.addEventListener('keydown', onSlotKeydown);

    zone.appendChild(labelEl);
    zone.appendChild(slotEl);
    targetsListEl.appendChild(zone);
  });

  // Build item pool + restore any existing placements
  itemsPoolEl.innerHTML = '';
  const placedLabels = new Set();
  Object.keys(state.placements).forEach(function(tIdx){
    const label = state.placements[tIdx];
    if(label) placedLabels.add(label);
  });

  state.itemOrder.forEach(function(label){
    if(placedLabels.has(label)) return;
    itemsPoolEl.appendChild(buildItemCard(label));
  });

  Object.keys(state.placements).forEach(function(tIdx){
    const label = state.placements[tIdx];
    if(!label) return;
    const slot = targetsListEl.querySelector('.target-slot[data-target-index="' + tIdx + '"]');
    if(slot) slot.appendChild(buildItemCard(label));
  });

  updateLockUI();

  if(state.checked){
    applyCheckStyles(q, state);
    showExplanation(q.explanation);
    checkBtn.classList.add('hidden');
    navButtons.classList.remove('hidden');
  } else {
    hideExplanation();
    checkBtn.classList.remove('hidden');
    navButtons.classList.add('hidden');
  }

  prevBtn.disabled = idx === 0;
  nextBtn.textContent = (idx === sessionQuestions.length - 1) ? 'Finish' : 'Next';
}

function buildItemCard(label){
  const card = document.createElement('div');
  card.className = 'item-card';
  card.textContent = label;
  card.dataset.item = label;
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'Draggable item: ' + label);
  card.addEventListener('pointerdown', onPointerDown);
  card.addEventListener('keydown', onCardKeydown);
  return card;
}

/* ==========================================================================
   POINTER-BASED DRAG AND DROP
   ========================================================================== */

function onPointerDown(e){
  if(quizLocked) return;
  if(e.button !== undefined && e.button !== 0) return;

  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();

  drag = {
    el: card,
    pointerId: e.pointerId,
    startX: e.clientX,
    startY: e.clientY,
    offsetX: e.clientX - rect.left,
    offsetY: e.clientY - rect.top,
    width: rect.width,
    dragging: false
  };

  document.addEventListener('pointermove', onPointerMove);
  document.addEventListener('pointerup', onPointerUp);
  document.addEventListener('pointercancel', onPointerUp);
}

function onPointerMove(e){
  if(!drag) return;
  const dx = e.clientX - drag.startX;
  const dy = e.clientY - drag.startY;

  if(!drag.dragging){
    if(Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    drag.dragging = true;
    clearSelection();
    try { drag.el.setPointerCapture(drag.pointerId); } catch(err){ /* ignore */ }
    drag.el.classList.add('dragging');
    drag.el.style.width = drag.width + 'px';
    document.body.appendChild(drag.el);
    drag.el.style.position = 'fixed';
  }

  drag.el.style.left = (e.clientX - drag.offsetX) + 'px';
  drag.el.style.top = (e.clientY - drag.offsetY) + 'px';

  document.querySelectorAll('.target-slot.drag-over').forEach(function(z){
    z.classList.remove('drag-over');
  });

  const hoverTarget = findElementUnderPointer(e.clientX, e.clientY, drag.el);
  const slot = hoverTarget ? hoverTarget.closest('.target-slot') : null;
  if(slot) slot.classList.add('drag-over');
}

function onPointerUp(e){
  if(!drag) return;

  document.removeEventListener('pointermove', onPointerMove);
  document.removeEventListener('pointerup', onPointerUp);
  document.removeEventListener('pointercancel', onPointerUp);

  const card = drag.el;

  if(drag.dragging){
    card.classList.remove('dragging');
    card.style.position = '';
    card.style.left = '';
    card.style.top = '';
    card.style.width = '';
    try { card.releasePointerCapture(drag.pointerId); } catch(err){ /* ignore */ }

    document.querySelectorAll('.target-slot.drag-over').forEach(function(z){
      z.classList.remove('drag-over');
    });

    const dropTarget = findElementUnderPointer(e.clientX, e.clientY, card);
    const slot = dropTarget ? dropTarget.closest('.target-slot') : null;
    const inPool = dropTarget ? dropTarget.closest('#items-pool') : null;

    if(slot){
      placeItemInSlot(card, slot);
    } else if(inPool){
      returnItemToPool(card);
    } else {
      // Dropped outside any valid area — send it back to the pool.
      returnItemToPool(card);
    }
  } else {
    // Tap without drag: remove from a slot back to the pool.
    if(card.parentElement && card.parentElement.classList.contains('target-slot')){
      returnItemToPool(card);
    }
  }

  drag = null;
}

// Temporarily hide the dragged element from hit-testing so elementFromPoint
// can see what's underneath it.
function findElementUnderPointer(x, y, ignoreEl){
  const prevPointerEvents = ignoreEl.style.pointerEvents;
  ignoreEl.style.pointerEvents = 'none';
  const el = document.elementFromPoint(x, y);
  ignoreEl.style.pointerEvents = prevPointerEvents;
  return el;
}

function placeItemInSlot(card, slot){
  const existing = slot.querySelector('.item-card');
  if(existing && existing !== card){
    itemsPoolEl.appendChild(existing);
  }
  slot.appendChild(card);
  saveCurrentPlacements();
}

function returnItemToPool(card){
  itemsPoolEl.appendChild(card);
  saveCurrentPlacements();
}

function saveCurrentPlacements(){
  const state = questionStates[currentIndex];
  if(!state) return;
  const placements = {};
  targetsListEl.querySelectorAll('.target-slot').forEach(function(slot){
    const card = slot.querySelector('.item-card');
    placements[slot.dataset.targetIndex] = card ? card.dataset.item : null;
  });
  state.placements = placements;
}

/* ==========================================================================
   KEYBOARD SUPPORT (desktop)
   ========================================================================== */

function onCardKeydown(e){
  if(e.key !== 'Enter' && e.key !== ' ') return;
  e.preventDefault();
  if(quizLocked) return;

  const card = e.currentTarget;

  if(card.parentElement && card.parentElement.classList.contains('target-slot')){
    returnItemToPool(card);
    clearSelection();
    return;
  }

  if(selectedCard === card){
    clearSelection();
  } else {
    clearSelection();
    selectedCard = card;
    card.classList.add('selected');
  }
}

function onSlotKeydown(e){
  if(e.key !== 'Enter' && e.key !== ' ') return;
  e.preventDefault();
  if(quizLocked) return;

  const slot = e.currentTarget;

  if(selectedCard){
    placeItemInSlot(selectedCard, slot);
    clearSelection();
  } else {
    const card = slot.querySelector('.item-card');
    if(card) returnItemToPool(card);
  }
}

function clearSelection(){
  if(selectedCard) selectedCard.classList.remove('selected');
  selectedCard = null;
}

/* ==========================================================================
   CHECK ANSWER
   ========================================================================== */

function checkAnswer(){
  const q = sessionQuestions[currentIndex];
  const state = questionStates[currentIndex];

  saveCurrentPlacements();
  clearSelection();

  let allCorrect = true;

  targetsListEl.querySelectorAll('.target-zone').forEach(function(zone){
    const slot = zone.querySelector('.target-slot');
    const tIdx = slot.dataset.targetIndex;
    const target = q.targets[tIdx];
    const card = slot.querySelector('.item-card');
    const placedLabel = card ? card.dataset.item : null;
    const expected = target.correct || null;
    const isCorrect = placedLabel === expected;

    zone.classList.remove('zone-correct', 'zone-incorrect');
    zone.classList.add(isCorrect ? 'zone-correct' : 'zone-incorrect');
    if(card){
      card.classList.remove('card-correct', 'card-incorrect');
      card.classList.add(isCorrect ? 'card-correct' : 'card-incorrect');
    }
    if(!isCorrect) allCorrect = false;
  });

  state.checked = true;
  state.correct = allCorrect;
  quizLocked = true;
  updateLockUI();

  showExplanation(q.explanation);
  checkBtn.classList.add('hidden');
  navButtons.classList.remove('hidden');
}

function applyCheckStyles(q, state){
  targetsListEl.querySelectorAll('.target-zone').forEach(function(zone){
    const slot = zone.querySelector('.target-slot');
    const tIdx = slot.dataset.targetIndex;
    const target = q.targets[tIdx];
    const card = slot.querySelector('.item-card');
    const placedLabel = card ? card.dataset.item : null;
    const expected = target.correct || null;
    const isCorrect = placedLabel === expected;

    zone.classList.add(isCorrect ? 'zone-correct' : 'zone-incorrect');
    if(card){
      card.classList.add(isCorrect ? 'card-correct' : 'card-incorrect');
    }
  });
}

function updateLockUI(){
  itemsPoolEl.classList.toggle('locked', quizLocked);
  targetsListEl.classList.toggle('locked', quizLocked);
}

function showExplanation(text){
  explanationTextEl.textContent = text;
  explanationCardEl.classList.remove('hidden');
}

function hideExplanation(){
  explanationCardEl.classList.add('hidden');
}

/* ==========================================================================
   NAVIGATION
   ========================================================================== */

function goPrev(){
  if(currentIndex === 0) return;
  saveCurrentPlacements();
  renderQuestion(currentIndex - 1);
}

function goNext(){
  saveCurrentPlacements();
  if(currentIndex === sessionQuestions.length - 1){
    finishSession();
  } else {
    renderQuestion(currentIndex + 1);
  }
}

/* ==========================================================================
   UTILITIES
   ========================================================================== */

function shuffleArray(arr){
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}
