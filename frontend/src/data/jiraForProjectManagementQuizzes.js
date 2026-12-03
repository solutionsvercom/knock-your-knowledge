/** Authored quizzes from KYK Jira for Project Management module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const JB_INTRO = [
  q(
    "t01-v01-q1",
    "What is the primary operational distinction between Jira and a simple to-do list application?",
    [
      "A to-do list can only be accessed on desktop computers, whereas Jira is strictly mobile.",
      "A to-do list tracks isolated tasks; Jira tracks work in context—including ownership, dependencies, broader business goals, and historical progress across workflow stages.",
      "Jira requires writing Python scripts to mark tasks as completed.",
      "A to-do list automatically generates Velocity and Burndown charts.",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "In Jira's core architectural hierarchy, which issue type represents a large body of work that is broken down into multiple user stories spanning several sprints?",
    ["Sub-task", "Bug / Defect", "Epic", "Component"],
    2
  ),
  q(
    "t01-v01-q3",
    "What is the primary operational difference between a Scrum board and a Kanban board in Jira?",
    [
      "Scrum boards organize work into fixed-length timeboxed sprints with committed scope; Kanban boards visualize continuous work flow with Work-in-Progress (WIP) limits.",
      "Scrum boards cannot display user stories; Kanban boards only display software bugs.",
      "Kanban boards require Jira Enterprise licensing; Scrum boards are included in Jira Free.",
      "Scrum boards only track hours; Kanban boards only track story points.",
    ],
    0
  ),
  q(
    "t01-v01-q4",
    "In Jira Cloud, how does a 'Team-Managed' project differ from a 'Company-Managed' project?",
    [
      "Team-managed projects are configured and maintained centrally by Jira system administrators.",
      "Team-managed projects empower individual teams to configure their own workflows and fields in self-contained spaces; Company-managed projects use standardized schemes governed by Jira admins.",
      "Team-managed projects can only contain up to 5 total issues.",
      "Company-managed projects cannot connect to Confluence or Slack.",
    ],
    1
  ),
  q(
    "t01-v01-q5",
    "What is the role of an issue's 'Component' field in Jira project management?",
    [
      "It permanently locks an issue from further editing.",
      "It acts as a project subsection to group related issues by technical module, service, or feature (e.g., UI, Database, API), and can assign a default component lead.",
      "It tracks the financial currency used to invoice the client.",
      "It converts the issue into an automated GitHub pull request.",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "Which Agile report in Jira tracks the total remaining work within an active sprint against an ideal guideline, helping teams identify if they will achieve their sprint goal?",
    ["Velocity Chart", "Burndown Chart", "Cumulative Flow Diagram", "Version Workload Report"],
    1
  ),
  q(
    "t01-v01-q7",
    "What is the standard format used by Business Analysts when authoring User Stories in Jira?",
    [
      "'IF [Condition] THEN [Execute] ELSE [Abort]'",
      "'As a [user type], I want to [action/goal] so that [business benefit/value]'",
      "'SELECT [Fields] FROM [Table] WHERE [Status] = Done'",
      "'Task: [Assignee] Must Finish By: [Date]'",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "What is the operational function of Jira Query Language (JQL)?",
    [
      "A programming language used to develop machine learning algorithms in Python.",
      "A powerful query syntax consisting of fields, operators, and values that enables users to filter, search, and generate custom cross-project issue reports and dashboard gadgets.",
      "A script used to format HTML text styling in Confluence documents.",
      "A protocol used to encrypt database backups on Atlassian Cloud servers.",
    ],
    1
  ),
  q(
    "t01-v01-q9",
    "In a Jira workflow, what is the conceptual difference between a 'Status' and a 'Transition'?",
    [
      "Status represents an issue type; Transition represents a project permission.",
      "Status represents the current state of an issue (e.g., 'In Progress'); Transition represents the allowed directional movement from one status to another, governed by conditions and post-functions.",
      "Status tracks time spent; Transition tracks story point estimation.",
      "Status is only visible to managers; Transition is visible only to developers.",
    ],
    1
  ),
  q(
    "t01-v01-q10",
    "Why is Jira increasingly adopted by non-technical business teams such as Marketing, HR, and Operations?",
    [
      "Jira forces non-technical users to write automated code scripts.",
      "Jira provides flexible work management templates, customizable list/board/calendar/timeline views, forms, and automation that streamline workflows without coding.",
      "Jira eliminates the need for any corporate email accounts.",
      "Non-technical teams are legally required by Atlassian to migrate from spreadsheets.",
    ],
    1
  ),
];

const JB_CORE = [
  q(
    "t01-v02-q1",
    "In Jira Company-Managed projects, what is the architectural function of a 'Scheme'?",
    [
      "It is a Python script that exports project data into Microsoft Excel spreadsheets automatically.",
      "It is a modular configuration blueprint that maps reusable settings (workflows, screens, permissions) to projects, enabling centralized enterprise governance.",
      "It is an Atlassian billing tier that determines cloud user license fees.",
      "It is a security firewall rule that prevents external users from logging into Jira.",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "What is the fundamental difference between an issue's 'Status' and its 'Resolution' in Jira?",
    [
      "Status represents priority; Resolution represents estimated story points.",
      "Status represents where an issue currently sits in the workflow (e.g., In Progress, Done); Resolution represents why and how the issue closed (e.g., Fixed, Won't Do).",
      "Status is only visible to developers; Resolution is only visible to Jira administrators.",
      "There is no difference; they are interchangeable fields referring to the same database column.",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "An agile team transitions a user story to the 'Done' status on their board, but the story still appears as 'Unresolved' on their sprint burndown chart and in JQL queries. What is the root cause?",
    [
      "The user story was estimated in hours instead of story points.",
      "The workflow transition to 'Done' failed to execute a post-function or screen that populated the Resolution field.",
      "The user story has uncompleted sub-tasks assigned to external contractors.",
      "The Jira Cloud instance exceeded its daily indexing cache threshold.",
    ],
    1
  ),
  q(
    "t01-v02-q4",
    "In Jira workflow configuration, what is the operational purpose of a 'Condition' on a transition?",
    [
      "It validates user form input before execution and halts if fields are empty.",
      "It automatically sends a notification email to all watchers after an issue transitions.",
      "It determines whether the transition button is visible and accessible to the current user (e.g., restricting transitions to specific roles).",
      "It connects Jira to external GitHub code repositories.",
    ],
    2
  ),
  q(
    "t01-v02-q5",
    "What is the enterprise best practice for managing user access in Jira Permission Schemes?",
    [
      "Grant permissions directly to individual user accounts by name.",
      "Grant permissions to Project Roles (e.g., Developers, QA Lead), and assign users/groups to those roles per project.",
      "Make every project member an Organization Administrator to avoid permission errors.",
      "Create a brand-new custom permission scheme for every single project.",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "In Kanban board management, what is the primary operational effect of configuring 'Work-in-Progress (WIP) Limits' on a board column?",
    [
      "It permanently prevents users from dragging any new tickets onto the board.",
      "It highlights operational bottlenecks by turning column headers red when tickets exceed capacity, encouraging the team to finish in-progress work before pulling new tasks.",
      "It deletes all tickets that have remained in the column for more than 5 days.",
      "It automatically assigns all column tickets to the Scrum Master.",
    ],
    1
  ),
  q(
    "t01-v02-q7",
    "Which Jira report visualizes the cumulative volume of work items in each workflow status over time, helping analysts detect widening bottlenecks in delivery pipelines?",
    ["Velocity Chart", "Sprint Burndown Chart", "Cumulative Flow Diagram (CFD)", "Version Workload Report"],
    2
  ),
  q(
    "t01-v02-q8",
    "Which JQL query correctly identifies all high-priority unresolved bugs across the 'PAY' and 'ACC' projects that were updated within the last 7 days?",
    [
      "SELECT * FROM Bugs WHERE project = 'PAY' OR 'ACC' AND priority = High",
      "project in (PAY, ACC) AND issueType = Bug AND priority = High AND resolution is EMPTY AND updated >= -7d",
      "project = PAY, ACC AND status != Closed AND date < 7 days",
      "FIND bugs IN project(PAY, ACC) WITH priority(High)",
    ],
    1
  ),
  q(
    "t01-v02-q9",
    "Why do Agile teams estimate user stories using Story Points and the modified Fibonacci sequence (1, 2, 3, 5, 8, 13, 21) rather than exact developer hours?",
    [
      "Jira cannot record numeric hours in any database field.",
      "Story points reflect relative effort, technical complexity, and uncertainty, decoupling estimation from individual developer speed and avoiding false precision.",
      "Story points are legally mandated by Atlassian certification guidelines.",
      "Story points automatically convert into financial cost in project invoices.",
    ],
    1
  ),
  q(
    "t01-v02-q10",
    "How do Business Analysts maintain bidirectional requirement traceability in Jira?",
    [
      "By pasting Word document links into Jira issue comment sections.",
      "By utilizing Issue Linking (e.g., 'is child of', 'blocks', 'is caused by') to connect user stories back to strategic Epics and forward to QA defect bugs.",
      "By naming all project tickets with the exact same summary title.",
      "By exporting project boards to PDF twice per sprint.",
    ],
    1
  ),
];

const JB_HANDS_ON = [
  q(
    "t01-v03-q1",
    "When provisioning a new Jira project for an enterprise cross-functional initiative, why should an organization select a 'Company-Managed Project' instead of a 'Team-Managed Project'?",
    [
      "Team-managed projects can only hold a maximum of 25 total issues.",
      "Company-managed projects inherit centralized enterprise schemes (workflows, screens, permissions, fields), ensuring consistent governance across multiple departments.",
      "Team-managed projects require writing raw SQL scripts to create custom fields.",
      "Company-managed projects automatically disable Jira administrator oversight.",
    ],
    1
  ),
  q(
    "t01-v03-q2",
    "In Lab 1, a Business Analyst structures a User Story's Acceptance Criteria using the Gherkin syntax ('Given, When, Then'). What is the primary operational advantage of this practice?",
    [
      "It allows Jira to automatically deploy code to production servers without human review.",
      "It establishes unambiguous, behavior-driven test scenarios shared between business stakeholders, developers, and QA engineers.",
      "It converts story point estimates directly into financial invoices.",
      "It bypasses the need for any technical code reviews or unit testing.",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "In Lab 2, what type of Jira workflow rule should an administrator configure to PREVENT a developer from transitioning an issue to 'Done' if the 'Fix Version/s' field is empty?",
    ["Condition", "Post-Function", "Validator", "Trigger"],
    2
  ),
  q(
    "t01-v03-q4",
    "A team notices that issues in the 'Done' column of their board continue to appear as 'Unresolved' in their Sprint Burndown chart and JQL queries. How should this be fixed in the workflow editor?",
    [
      "Change the issue priority to Highest.",
      "Add a Post-Function to the incoming transition into 'Done' that sets the 'Resolution' field to 'Done'.",
      "Add a Condition that restricts the Done status to Jira Administrators only.",
      "Switch the project template from Scrum to Kanban.",
    ],
    1
  ),
  q(
    "t01-v03-q5",
    "During sprint planning in Lab 3, why does the agile team estimate user stories using Story Points and the modified Fibonacci sequence (1, 2, 3, 5, 8, 13) instead of developer hours?",
    [
      "Jira database schemas cannot store decimal numbers or integer hours.",
      "Story points evaluate relative effort, complexity, and uncertainty, avoiding false precision and decoupling estimates from individual developer speeds.",
      "Story points are legally mandated by Atlassian certification requirements.",
      "Fibonacci points automatically recalculate whenever a developer takes sick leave.",
    ],
    1
  ),
  q(
    "t01-v03-q6",
    "In Lab 3, what occurs visually on an active Kanban board when the number of issues in the 'In Progress' column exceeds its configured Maximum Work-in-Progress (WIP) limit?",
    [
      "Jira automatically deletes the excess issues from the database.",
      "The column header turns bold red, visually alerting the team to an operational bottleneck.",
      "All issues in the column are reassigned to the Scrum Master automatically.",
      "The board locks and prevents any further ticket editing across the organization.",
    ],
    1
  ),
  q(
    "t01-v03-q7",
    "Which JQL query correctly isolates all unresolved high-priority bugs in the 'MBT' project that belong to an active sprint?",
    [
      "SELECT * FROM MBT WHERE type = 'Bug' AND status != 'Done'",
      "project = MBT AND issuetype = Bug AND priority = High AND sprint in openSprints() AND resolution is EMPTY",
      "project in (MBT) AND issue = Bug AND priority = High AND sprint = active AND status = Open",
      "FIND bugs IN project(MBT) WITH priority(High) WHERE sprint = current",
    ],
    1
  ),
  q(
    "t01-v03-q8",
    "In Lab 4, what is the operational purpose of utilizing the dynamic JQL function 'currentUser()' in a saved filter (e.g., 'assignee = currentUser()')?",
    [
      "It permanently reassigns all project tickets to the Jira site administrator.",
      "It allows a single shared dashboard gadget or filter to dynamically adapt to whoever is logged in and viewing the screen.",
      "It encrypts the user's password using Atlassian Guard security protocols.",
      "It restricts dashboard viewing permissions exclusively to licensed project managers.",
    ],
    1
  ),
  q(
    "t01-v03-q9",
    "In Lab 5, which Jira dashboard gadget displays a cross-tabulated matrix of issues by Assignee on one axis and Status on the other, helping managers spot workload imbalances?",
    [
      "Sprint Burndown Gadget",
      "Two-Dimensional Filter Statistics Gadget",
      "Pie Chart Gadget",
      "Roadmaps Portfolio Planner",
    ],
    1
  ),
  q(
    "t01-v03-q10",
    "When reviewing a 'Created vs. Resolved Chart' gadget on an executive dashboard, what trend indicates that a software delivery project is accumulating technical debt?",
    [
      "The green 'Resolved' line trends steadily above the red 'Created' line.",
      "The red 'Created' line consistently diverges above the green 'Resolved' line over time.",
      "Both the Created and Resolved lines drop to zero simultaneously.",
      "The chart displays only unresolved tasks created within the last 24 hours.",
    ],
    1
  ),
];

const JB_PROJECT = [
  q(
    "t01-v04-q1",
    "In Jira Company-Managed projects, what is the primary architectural purpose of utilizing modular 'Schemes'?",
    [
      "To export database tables into Microsoft Access format automatically.",
      "To act as reusable configuration blueprints (workflows, screens, permissions) mapped across multiple projects, enabling centralized enterprise governance and scalability.",
      "To calculate financial tax liabilities for remote agile contract developers.",
      "To convert user story points into hours within MySQL database schemas.",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "What is the fundamental difference between an issue's 'Status' and its 'Resolution' in Jira?",
    [
      "Status represents priority; Resolution represents estimated story points.",
      "Status indicates where an issue sits in the active workflow (e.g., In Progress, Done); Resolution records why and how the issue closed (e.g., Fixed, Won't Do, Duplicate).",
      "Status is only visible to managers; Resolution is visible only to external clients.",
      "Status is stored in Cloud databases; Resolution is stored only in local browser cookies.",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "A Scrum Master observes that tickets in the 'Done' column still show up as open work in the Sprint Burndown chart and JQL queries. What is the root cause and remedy?",
    [
      "The issues were estimated in hours; convert estimates to Fibonacci story points.",
      "The workflow transition into 'Done' lacks a post-function to populate the 'Resolution' field; add a post-function to set Resolution = Done.",
      "The developers forgot to comment on the tickets before closing.",
      "The Jira Cloud site has run out of index storage space.",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "In Jira workflow governance, what is the operational purpose of configuring a 'Validator' on a transition?",
    [
      "It hides the transition button from users who do not belong to the QA role.",
      "It validates input data after the user clicks the transition button but before execution, aborting the transition with an error if criteria (such as required fields) are not met.",
      "It automatically emails external stakeholders when an issue transitions.",
      "It connects Jira to external GitHub code repositories via webhooks.",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "What is the enterprise best practice for managing user access within Jira Permission Schemes?",
    [
      "Grant permissions directly to individual user accounts by name.",
      "Grant project permissions to Project Roles (e.g., Developers, QA Lead), allowing project leads to assign users/groups locally without altering centralized schemes.",
      "Grant Organization Administrator access to all project members.",
      "Create a separate custom permission scheme for every individual project.",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "In Kanban board management, what occurs when the number of issues in a column exceeds its configured Maximum Work-in-Progress (WIP) limit?",
    [
      "Jira automatically reassigns the excess tickets to the project manager.",
      "The column header turns bold red, visually alerting the team to an operational bottleneck so they swarm and finish existing work before pulling new tasks.",
      "All excess tickets are permanently deleted from the backlog.",
      "The board locks and disables drag-and-drop actions across the company.",
    ],
    1
  ),
  q(
    "t01-v04-q7",
    "Which Jira report visualizes the cumulative volume of work items in each workflow status over time, helping analysts detect widening bottlenecks in delivery pipelines?",
    ["Sprint Velocity Chart", "Cumulative Flow Diagram (CFD)", "Control Chart", "Version Workload Report"],
    1
  ),
  q(
    "t01-v04-q8",
    "Which JQL query correctly isolates all unresolved high-priority bugs across the 'PAY' and 'ACC' projects that were updated within the last 7 days?",
    [
      "SELECT * FROM Bugs WHERE project = 'PAY' OR 'ACC' AND priority = High",
      "project in (PAY, ACC) AND issuetype = Bug AND priority in (High, Highest) AND resolution is EMPTY AND updated >= -7d ORDER BY priority DESC",
      "project = PAY, ACC AND status != Closed AND date < 7 days",
      "FIND bugs IN project(PAY, ACC) WITH priority(High)",
    ],
    1
  ),
  q(
    "t01-v04-q9",
    "Why do Agile teams estimate user stories using Story Points and the modified Fibonacci sequence (1, 2, 3, 5, 8, 13) rather than exact developer hours?",
    [
      "Jira database schemas cannot record numeric integer hours.",
      "Story points evaluate relative effort, technical complexity, and uncertainty, avoiding false precision and decoupling estimates from individual developer speeds.",
      "Story points are legally mandated by Atlassian compliance standards.",
      "Story points automatically convert into financial cost in project invoices.",
    ],
    1
  ),
  q(
    "t01-v04-q10",
    "How do Business Analysts maintain bidirectional requirement traceability in Jira?",
    [
      "By pasting Word document links into Jira issue comment sections.",
      "By utilizing Issue Linking (e.g., 'is child of', 'blocks', 'is caused by') to connect user stories back to strategic Epics and forward to QA defect bugs.",
      "By naming all project tickets with the exact same summary title.",
      "By exporting project boards to PDF twice per sprint.",
    ],
    1
  ),
];

export const JIRA_FOR_PROJECT_MANAGEMENT_MODULE1_QUIZZES = {
  "t01-v01": JB_INTRO,
  "t01-v02": JB_CORE,
  "t01-v03": JB_HANDS_ON,
  "t01-v04": JB_PROJECT,
};

const SK_INTRO = [
  q(
    "t02-v01-q1",
    "What are the three empirical process control pillars upon which the Scrum framework is founded?",
    [
      "Scope, Time, and Budget",
      "Transparency, Inspection, and Adaptation",
      "Individuals, Interactions, and Tools",
      "Planning, Execution, and Verification",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "In the Scrum framework, which role is uniquely accountable for managing and ordering the Product Backlog to maximize product value?",
    [
      "The Scrum Master",
      "The Product Owner",
      "The Lead Developer",
      "The Project Management Office (PMO) Director",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "What is the primary operational difference between Scrum and Kanban regarding the delivery cadence and iteration structure?",
    [
      "Scrum delivers work continuously without timeboxes; Kanban divides work into fixed 2-week sprints.",
      "Scrum organizes delivery into fixed-length timeboxes (Sprints of 1 month or less); Kanban operates on a continuous flow of work pulled based on capacity.",
      "Scrum only tracks software bugs; Kanban only tracks executive financial roadmaps.",
      "Kanban mandates a 4-hour sprint planning meeting every Monday morning.",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "Where did the Kanban method originally originate before being adapted to software engineering and knowledge work by David J. Anderson?",
    [
      "The Xerox Palo Alto Research Center (PARC) in California",
      "The Toyota Production System (TPS) developed by Taiichi Ohno in the late 1940s/1950s",
      "The Department of Defense Waterfall guidelines of 1970",
      "The Harvard Business Review research team in 1995",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "In The Kanban Method, what is the core purpose of establishing explicit Work-in-Progress (WIP) Limits on board columns?",
    [
      "To ensure all team members work a mandatory 60 hours per week.",
      "To prevent system overburdening, reduce multitasking context switching, and establish a pull system ('stop starting, start finishing').",
      "To prevent developers from viewing Jira reports without admin permission.",
      "To automatically delete stale user stories from the database after 48 hours.",
    ],
    1
  ),
  q(
    "t02-v01-q6",
    "What occurs visually on a Jira Software Kanban board when the number of issues in a column exceeds its configured Maximum WIP Limit?",
    [
      "The entire Jira project is immediately archived.",
      "The column header turns bold red to visually alert the team of an operational bottleneck.",
      "Excess issues are automatically reassigned to the Product Owner.",
      "Jira disables drag-and-drop functionality across all boards.",
    ],
    1
  ),
  q(
    "t02-v01-q7",
    "Which of the following correctly pairs each Scrum Artifact with its formal Commitment as defined in the 2020 Scrum Guide?",
    [
      "Product Backlog = Velocity; Sprint Backlog = Story Points; Increment = Burnup Chart",
      "Product Backlog = Product Goal; Sprint Backlog = Sprint Goal; Increment = Definition of Done",
      "Product Backlog = Business Case; Sprint Backlog = Project Charter; Increment = User Manual",
      "Product Backlog = Epic; Sprint Backlog = Task; Increment = Sub-task",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "What is the primary difference in role prescription between the Scrum framework and the Kanban method?",
    [
      "Scrum has zero prescribed roles; Kanban strictly mandates four certified roles.",
      "Scrum prescribes three specific accountabilities (Product Owner, Scrum Master, Developers); Kanban has no mandatory roles and starts by respecting existing titles.",
      "Scrum requires a dedicated Project Manager; Kanban forbids any managers on the team.",
      "Both frameworks mandate identical job titles and organizational reporting lines.",
    ],
    1
  ),
  q(
    "t02-v01-q9",
    "Which Agile report is primarily used by Kanban teams to visualize work item distribution across workflow statuses over time and detect widening bottlenecks?",
    [
      "Sprint Burndown Chart",
      "Cumulative Flow Diagram (CFD)",
      "Epic Velocity Matrix",
      "Release Burnup Guideline",
    ],
    1
  ),
  q(
    "t02-v01-q10",
    "What is 'Scrumban', and under what operational circumstances is it typically implemented by business analytics teams?",
    [
      "A legacy software tool discontinued by Atlassian in 2012.",
      "A hybrid model combining Scrum's sprint cadences and retrospectives with Kanban's WIP limits and flow focus, ideal for teams balancing new feature builds with continuous operational support.",
      "A mathematical formula used to compute Fibonacci sequence intervals in Planning Poker.",
      "An automated Jira cloud script used to migrate database schemas.",
    ],
    1
  ),
];

const SK_CORE = [
  q(
    "t02-v02-q1",
    "In empirical process control theory, what are the three fundamental pillars upon which the Scrum framework is anchored?",
    [
      "Scope, Time, and Budget",
      "Transparency, Inspection, and Adaptation",
      "Individuals, Interactions, and Comprehensive Documentation",
      "Planning, Execution, and Post-Mortem Verification",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "According to Little's Law in queuing theory and Lean manufacturing, what is the mathematical relationship between Work-in-Progress (WIP), Throughput, and Cycle Time?",
    [
      "WIP = Throughput / Cycle Time",
      "Cycle Time = WIP / Throughput (or WIP = Throughput × Cycle Time)",
      "Throughput = WIP × Cycle Time",
      "Cycle Time = Throughput - WIP",
    ],
    1
  ),
  q(
    "t02-v02-q3",
    "What is the fundamental difference between an individual User Story's 'Acceptance Criteria' and the team's 'Definition of Done (DoD)'?",
    [
      "Acceptance Criteria are defined by developers; the Definition of Done is defined by the Scrum Master.",
      "Acceptance Criteria specify story-specific functional rules; the Definition of Done is an overarching quality checklist applied to every increment.",
      "Acceptance Criteria are only used in Kanban; the Definition of Done is only used in Scrum.",
      "There is no difference; they are interchangeable terms referring to the same document.",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "Why do Agile Scrum teams estimate User Stories using relative Story Points and the modified Fibonacci sequence (1, 2, 3, 5, 8, 13, 21) rather than exact developer hours?",
    [
      "Jira database schemas cannot record integer or decimal hours.",
      "Story points account for relative effort, technical complexity, and uncertainty, avoiding false precision and decoupling estimates from individual developer speeds.",
      "Story points are legally mandated by Atlassian cloud compliance certifications.",
      "Story points automatically convert into financial cost in client billing invoices.",
    ],
    1
  ),
  q(
    "t02-v02-q5",
    "What occurs visually on an active Jira Software Kanban board when the number of issues in a column exceeds its configured Maximum Work-in-Progress (WIP) limit?",
    [
      "Jira automatically deletes the excess issues from the database.",
      "The column header turns bold red to visually alert the team of an operational bottleneck.",
      "Excess issues are automatically reassigned to the Product Owner.",
      "The board locks and disables drag-and-drop actions across the organization.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "In Kanban delivery governance, what is the operational distinction between 'Lead Time' and 'Cycle Time'?",
    [
      "Lead Time measures time in code review; Cycle Time measures time in QA testing.",
      "Lead Time measures elapsed time from customer request creation to final delivery; Cycle Time measures elapsed time from when work actively begins until completion.",
      "Lead Time only applies to hardware; Cycle Time only applies to software.",
      "Lead Time is measured in story points; Cycle Time is measured in calendar days.",
    ],
    1
  ),
  q(
    "t02-v02-q7",
    "On a Cumulative Flow Diagram (CFD) in Jira, what does a rapidly widening vertical color band for a specific workflow status (e.g., 'In Review') indicate?",
    [
      "The team's overall velocity has increased by 50%.",
      "Work is accumulating in that status faster than downstream stages can process it, signaling an active process bottleneck.",
      "The sprint goal has been completed ahead of schedule.",
      "Jira has experienced a database indexing synchronization failure.",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "Under what circumstances can the scope of an active Scrum Sprint be modified after Sprint Planning has concluded?",
    [
      "Any stakeholder can add new user stories to the sprint board at any time without consulting the team.",
      "Scope may be re-negotiated between the Product Owner and Developers as more is learned, provided the changes do not endanger the Sprint Goal.",
      "The Scrum Master has unilateral authority to double the sprint story point commitment mid-iteration.",
      "Sprint scope can never be modified under any circumstances under penalty of framework invalidation.",
    ],
    1
  ),
  q(
    "t02-v02-q9",
    "In Kanban flow management, what is a 'Class of Service' (CoS), and how is an 'Expedite' class typically implemented on an agile board?",
    [
      "A formal university training certification for project managers.",
      "A set of routing and queuing policies based on cost-of-delay, where 'Expedite' items represent critical emergencies that bypass WIP limits and receive dedicated top-lane swarming.",
      "A pricing tier for purchasing Atlassian Jira Cloud licenses.",
      "An automated workflow trigger that archives inactive user stories.",
    ],
    1
  ),
  q(
    "t02-v02-q10",
    "Which criteria does the INVEST framework recommend Business Analysts use when slicing large, complex Epics into effective User Stories?",
    [
      "Integrated, Normalized, Verified, Executable, Structured, Technical",
      "Independent, Negotiable, Valuable, Estimable, Small, Testable",
      "Immediate, Non-blocking, Variable, Estimated, Sequential, Terminated",
      "Iterative, Numeric, Validated, Encapsulated, Standard, Traceable",
    ],
    1
  ),
];

const SK_HANDS_ON = [
  q(
    "t02-v03-q1",
    "In Lab 1, a Business Analyst writes Acceptance Criteria using the Gherkin syntax ('Given, When, Then'). What is the primary operational benefit of this structure?",
    [
      "It allows Jira to automatically execute code deployments to cloud servers without developer review.",
      "It establishes unambiguous, behavior-driven test scenarios shared equally between business stakeholders, developers, and QA engineers.",
      "It automatically converts estimated story points into financial cost invoices in client billing.",
      "It bypasses the requirement for any manual unit testing or code review.",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "Why does an Agile Scrum team estimate User Stories using Story Points and the modified Fibonacci sequence (1, 2, 3, 5, 8, 13) rather than exact developer hours?",
    [
      "Jira database schemas cannot record integer or decimal numbers in time tracking fields.",
      "Story points evaluate relative effort, technical complexity, and uncertainty, avoiding false precision and decoupling estimates from individual developer speeds.",
      "Story points are legally mandated by Atlassian cloud compliance certifications.",
      "Story points automatically convert into hourly wages on corporate payroll systems.",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "In Lab 2, what occurs visually on an active Jira Kanban board when the number of cards in the 'In Development' column exceeds its configured Maximum Work-in-Progress (WIP) limit?",
    [
      "Jira automatically reassigns the excess tickets to the Scrum Master.",
      "The column header turns bold red, visually alerting the team to an operational bottleneck so they swarm and finish existing work before pulling new tasks.",
      "All excess tickets are permanently deleted from the active backlog.",
      "The board locks and disables drag-and-drop actions across the company.",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "According to Little's Law in Lean queuing theory, what happens to average Cycle Time if a development team increases their Work-in-Progress (WIP) while Throughput remains constant?",
    [
      "Average Cycle Time decreases proportionally, accelerating feature delivery.",
      "Average Cycle Time increases directly (Cycle Time = WIP / Throughput), delaying delivery and increasing multitasking friction.",
      "Cycle Time drops to zero because multitasking maximizes developer utilization.",
      "Throughput automatically doubles to compensate for the additional WIP.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "In Lab 3, why is a dedicated 'Expedite / Blocker (P0)' horizontal Swimlane configured at the very top of a Kanban board using JQL?",
    [
      "To hide critical production defects from executive stakeholders.",
      "To allow critical production outages to bypass standard column WIP limits with maximum visibility and immediate team swarming.",
      "To archive completed user stories at the end of each fiscal quarter.",
      "To restrict board editing permissions strictly to certified Jira Administrators.",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "When reviewing a Sprint Burndown Chart in Lab 4, what operational pattern is indicated by an upward vertical spike in the remaining work line mid-sprint?",
    [
      "The development team completed 5 user stories ahead of schedule.",
      "Mid-sprint scope creep occurred because unplanned work items or story points were added to the active sprint.",
      "The Scrum Master reduced the team velocity threshold by 20%.",
      "The live database connection timed out during sprint execution.",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "On a Cumulative Flow Diagram (CFD) in Jira, what does a rapidly widening vertical color band for the 'In Review' status indicate over time?",
    [
      "The team's overall velocity has doubled over the last two iterations.",
      "Work is accumulating in code review faster than downstream testing can process it, signaling an active bottleneck.",
      "The sprint goal has been completed ahead of schedule.",
      "All developers have successfully checked in their code commits.",
    ],
    1
  ),
  q(
    "t02-v03-q8",
    "In Lab 4, why do mature Kanban teams rely on the 85th percentile Cycle Time from a Control Chart rather than the arithmetic average when communicating Service Level Expectations (SLE)?",
    [
      "Arithmetic averages are legally prohibited by Agile certification standards.",
      "Averages are skewed by extreme outliers, whereas the 85th percentile provides an empirical probability that 85% of items complete in X days or less.",
      "The Control Chart only displays data when percentile metrics are enabled.",
      "Percentiles automatically convert calendar days into story points.",
    ],
    1
  ),
  q(
    "t02-v03-q9",
    "In Lab 5, what type of Jira workflow rule should be configured to prevent an engineer from closing an issue if the 'Fix Version/s' field is empty?",
    ["Condition", "Validator", "Post-Function", "Trigger"],
    1
  ),
  q(
    "t02-v03-q10",
    "A team notices that issues in the 'Done' column of their board still show up as open work in JQL queries ('resolution is EMPTY') and Burndown reports. What workflow configuration is missing?",
    [
      "A Condition restricting Done transitions to Jira Administrators only.",
      "A Post-Function on the incoming transition to 'Done' that sets the 'Resolution' field to 'Done'.",
      "A Quick Filter that hides tickets created more than 30 days ago.",
      "An automation rule that converts user stories into technical sub-tasks.",
    ],
    1
  ),
];

const SK_PROJECT = [
  q(
    "t02-v04-q1",
    "What are the three empirical process control pillars upon which the Scrum framework is anchored?",
    [
      "Scope, Time, and Budget",
      "Transparency, Inspection, and Adaptation",
      "Individuals, Interactions, and Comprehensive Documentation",
      "Planning, Execution, and Post-Mortem Verification",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "According to Little's Law in Lean queuing theory, what happens to average Cycle Time if a team increases Work-in-Progress (WIP) while Throughput remains constant?",
    [
      "Average Cycle Time decreases proportionally, accelerating delivery speed.",
      "Average Cycle Time increases directly (Cycle Time = WIP / Throughput), causing delivery delays and multitasking friction.",
      "Cycle Time drops to zero because multitasking maximizes developer utilization.",
      "Throughput automatically doubles to compensate for the additional WIP.",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "Which of the following correctly pairs each Scrum Artifact with its formal Commitment as defined in the 2020 Scrum Guide?",
    [
      "Product Backlog = Velocity; Sprint Backlog = Story Points; Increment = Burndown Chart",
      "Product Backlog = Product Goal; Sprint Backlog = Sprint Goal; Increment = Definition of Done",
      "Product Backlog = Business Case; Sprint Backlog = Project Charter; Increment = User Manual",
      "Product Backlog = Epic; Sprint Backlog = Task; Increment = Sub-task",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "Why do Agile teams estimate User Stories using relative Story Points and the modified Fibonacci sequence (1, 2, 3, 5, 8, 13) rather than exact developer hours?",
    [
      "Jira database schemas cannot record integer or decimal numbers in time tracking fields.",
      "Story points evaluate relative effort, technical complexity, and uncertainty, avoiding false precision and decoupling estimates from individual developer speeds.",
      "Story points are legally mandated by Atlassian cloud compliance certifications.",
      "Story points automatically convert into financial cost in client billing invoices.",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "What occurs visually on an active Jira Software Kanban board when the number of issues in a column exceeds its configured Maximum Work-in-Progress (WIP) limit?",
    [
      "Jira automatically deletes the excess issues from the database.",
      "The column header turns bold red, visually alerting the team to an operational bottleneck so they swarm and finish existing work before pulling new tasks.",
      "Excess issues are automatically reassigned to the Product Owner.",
      "The board locks and disables drag-and-drop actions across the company.",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "In Kanban delivery governance, what is the operational distinction between 'Lead Time' and 'Cycle Time'?",
    [
      "Lead Time measures time in code review; Cycle Time measures time in QA testing.",
      "Lead Time measures total elapsed time from customer request creation to final delivery; Cycle Time measures elapsed time from when work actively begins until completion.",
      "Lead Time only applies to hardware; Cycle Time only applies to software.",
      "Lead Time is measured in story points; Cycle Time is measured in calendar days.",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "On a Cumulative Flow Diagram (CFD) in Jira, what does a rapidly widening vertical color band for a specific workflow status (e.g., 'Quality Review') indicate?",
    [
      "The team's overall velocity has doubled over the last two iterations.",
      "Work is accumulating in that status faster than downstream stages can process it, signaling an active bottleneck.",
      "The sprint goal has been completed ahead of schedule.",
      "Jira has experienced a database indexing synchronization failure.",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "When reviewing a Sprint Burndown Chart in Jira, what operational pattern is indicated by an upward vertical spike in the remaining work line mid-sprint?",
    [
      "The development team completed 5 user stories ahead of schedule.",
      "Mid-sprint scope creep occurred because unplanned work items or story points were added to the active sprint.",
      "The Scrum Master reduced the team velocity threshold by 20%.",
      "The live database connection timed out during sprint execution.",
    ],
    1
  ),
  q(
    "t02-v04-q9",
    "A team notices that issues in the 'Done' column of their board still show up as open work in JQL queries ('resolution is EMPTY') and Burndown reports. What workflow configuration is missing?",
    [
      "A Condition restricting Done transitions to Jira Administrators only.",
      "A Post-Function on the incoming transition to 'Done' that sets the 'Resolution' field to 'Done'.",
      "A Quick Filter that hides tickets created more than 30 days ago.",
      "An automation rule that converts user stories into technical sub-tasks.",
    ],
    1
  ),
  q(
    "t02-v04-q10",
    "Which criteria does the INVEST framework recommend Business Analysts use when slicing large, complex Epics into effective User Stories?",
    [
      "Integrated, Normalized, Verified, Executable, Structured, Technical",
      "Independent, Negotiable, Valuable, Estimable, Small, Testable",
      "Immediate, Non-blocking, Variable, Estimated, Sequential, Terminated",
      "Iterative, Numeric, Validated, Encapsulated, Standard, Traceable",
    ],
    1
  ),
];

export const JIRA_FOR_PROJECT_MANAGEMENT_MODULE2_QUIZZES = {
  "t02-v01": SK_INTRO,
  "t02-v02": SK_CORE,
  "t02-v03": SK_HANDS_ON,
  "t02-v04": SK_PROJECT,
};

const BS_INTRO = [
  q(
    "t03-v01-q1",
    "What is the fundamental architectural difference between a Product Backlog and a Sprint Backlog?",
    [
      "The Product Backlog only contains software bugs; the Sprint Backlog only contains feature user stories.",
      "The Product Backlog is owned by the Scrum Master; the Sprint Backlog is owned by the Project Sponsor.",
      "The Product Backlog is a dynamic, long-term list of all product requirements owned by the Product Owner; the Sprint Backlog is a short-term, committed subset of work owned by the Developers for a single sprint.",
      "The Product Backlog exists only in Jira Cloud; the Sprint Backlog is exclusively tracked on physical office whiteboards.",
    ],
    2
  ),
  q(
    "t03-v01-q2",
    "Which role in the Scrum framework is uniquely accountable for managing, refining, and ordering the Product Backlog to maximize business value?",
    ["The Scrum Master", "The Lead Developer", "The Product Owner", "The Quality Assurance Lead"],
    2
  ),
  q(
    "t03-v01-q3",
    "Why was the traditional agile terminology 'Backlog Grooming' officially transitioned to 'Backlog Refinement' in modern agile standards?",
    [
      "Atlassian trademarked the word grooming, prohibiting other companies from using it.",
      "'Refinement' more accurately captures the ongoing, collaborative process of polishing, clarifying, and sizing backlog items rather than merely tidying up administrative records.",
      "Backlog grooming was permanently deprecated by IEEE software engineering standards in 2018.",
      "The transition was mandated by Jira database schema migrations to shorten character counts.",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "According to the DEEP framework for backlog health, what does the letter 'P' signify?",
    [
      "Planned — all items must have exact developer calendar deadlines attached.",
      "Permanent — items in the backlog cannot be deleted once created.",
      "Prioritized — items are ordered sequentially by business value and urgency, with the highest-priority work at the top.",
      "Programmatic — backlog items must be written in automated Python scripts.",
    ],
    2
  ),
  q(
    "t03-v01-q5",
    "What is the operational distinction between a 'Definition of Ready' (DoR) and a 'Definition of Done' (DoD)?",
    [
      "DoR is defined by the Scrum Master; DoD is defined by external customers.",
      "DoR is an input gate ensuring backlog items are sufficiently understood, sized, and unblocked before entering sprint planning; DoD is an output gate ensuring the increment meets quality standards to be releasable.",
      "DoR applies only to Kanban boards; DoD applies only to Scrum sprints.",
      "DoR determines developer salaries; DoD determines client billing invoicing.",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "What is the recommended maximum timebox for a Sprint Planning meeting for a standard two-week sprint?",
    [
      "Exactly 30 minutes during morning standup",
      "Maximum 4 hours (based on the standard guideline of up to 2 hours per week of sprint length)",
      "A minimum of two full 8-hour working days",
      "Sprint Planning has no timebox and continues until every team member reaches 100% consensus",
    ],
    1
  ),
  q(
    "t03-v01-q7",
    "In Jira Software, what action explicitly establishes the priority ranking of issues within the Backlog view?",
    [
      "Sorting the project issues by alphabetical order of their issue summary titles",
      "Dragging and dropping issues vertically up or down within the backlog list",
      "Assigning all tickets to the developer with the highest seniority",
      "Converting user story descriptions into uppercase text",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "When starting a planned sprint in Jira Software ('Start Sprint'), which four parameters must be verified in the modal dialog?",
    [
      "Database host IP, Git branch name, AWS region, and API secret key",
      "Sprint Name, Duration, Start Date/End Date, and Sprint Goal",
      "Scrum Master billing rate, developer vacation hours, client tax ID, and Jira license tier",
      "Hardware MAC address, browser version, operating system, and monitor resolution",
    ],
    1
  ),
  q(
    "t03-v01-q9",
    "On a Jira Sprint Burndown Chart, what operational pattern is indicated by an upward vertical spike in remaining work during the middle of an active sprint?",
    [
      "The development team completed 5 user stories ahead of schedule.",
      "Mid-sprint scope creep occurred because unplanned user stories or re-estimated story points were added to the active sprint.",
      "The Scrum Master officially canceled the sprint container.",
      "Jira encountered a database synchronization timeout.",
    ],
    1
  ),
  q(
    "t03-v01-q10",
    "When clicking 'Complete Sprint' in Jira Software, what occurs to work items that remain incomplete in the 'In Progress' or 'To Do' columns?",
    [
      "Jira permanently deletes the incomplete tickets from the system database.",
      "The incomplete tickets are marked as 'Won't Fix' and archived permanently.",
      "A dialog prompts the user to roll incomplete issues over to the next planned sprint or move them back to the Product Backlog.",
      "Incomplete tickets are automatically converted into executive Confluence wiki pages.",
    ],
    2
  ),
];

const BS_CORE = [
  q(
    "t03-v02-q1",
    "In the Weighted Shortest Job First (WSJF) prioritization framework, what is the mathematical formula used to rank competing backlog items?",
    [
      "WSJF = (Story Points × Developer Hours) / Financial Budget",
      "WSJF = Cost of Delay (CoD) / Job Duration (Size)",
      "WSJF = Net Present Value (NPV) - Risk Exposure Index",
      "WSJF = Total User Stories / Number of Available Sprints",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "Under the MoSCoW prioritization model, what operational rule of thumb is recommended for the allocation of 'Must Have' stories within a sprint commitment?",
    [
      "'Must Have' stories should comprise 100% of total sprint capacity to ensure maximum output.",
      "'Must Have' stories should comprise no more than approximately 60% of total capacity, reserving 40% for Should/Could items to provide contingency buffer.",
      "'Must Have' stories should be delayed until the final sprint of the fiscal quarter.",
      "'Must Have' stories are exclusively estimated in developer hours rather than story points.",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "According to the DEEP backlog heuristic (Roman Pichler & Mike Cohn), what does 'Detailed Appropriately' mean for healthy backlog management?",
    [
      "Every ticket in the entire backlog must contain comprehensive technical architecture diagrams and test scripts.",
      "User stories scheduled for the upcoming 1–2 sprints are granular with full acceptance criteria, while items 6 months out remain high-level concepts.",
      "All user stories must have their code written before entering sprint planning.",
      "The backlog must never contain more than 20 total items at any given time.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "Why should a user story estimated at 13 or 21 Fibonacci story points NOT be pulled directly into an active sprint backlog?",
    [
      "Jira database schemas reject any story point number exceeding 10.",
      "Oversized stories carry excessive variance, hidden complexity, and risk violating the rule of thumb that no story should exceed half a sprint's duration.",
      "Scrum teams are legally prohibited from estimating stories with odd numbers.",
      "Epics with 13 points automatically convert into Kanban swimlanes in Jira.",
    ],
    1
  ),
  q(
    "t03-v02-q5",
    "What is the fundamental operational distinction between team 'Velocity' and team 'Capacity' during Sprint Planning?",
    [
      "Velocity measures forward availability in hours; Capacity measures past story point completion.",
      "Velocity measures historical average output in story points completed per sprint; Capacity measures future available working hours accounting for vacations and ceremony overhead.",
      "Velocity only applies to Kanban boards; Capacity only applies to Scrum sprints.",
      "There is no difference; they are interchangeable terms referring to story point delivery.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "In Software Engineering Insights (SEI) sprint metrics, what does the 'Commit Done Ratio' specifically measure?",
    [
      "Total tickets created divided by total tickets closed across the company.",
      "The proportion of story points committed at official sprint start that were successfully completed and delivered by sprint end.",
      "The percentage of developer time spent attending daily standup meetings.",
      "The ratio of bugs resolved by QA compared to bugs introduced by developers.",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "During an active sprint, a senior executive requests that an urgent new user story (estimated at 8 story points) be added to the team's sprint board. How should the team handle this request under Agile governance?",
    [
      "Automatically add the 8-point story to the sprint and force developers to work uncompensated overtime.",
      "The Product Owner and Developers negotiate a trade-off: if the 8-point story must enter to protect the Sprint Goal, an equivalent 8 points of low-priority scope must be removed back to the Product Backlog.",
      "Immediately cancel the active sprint and restart a new 4-week sprint from scratch.",
      "The Scrum Master unilaterally rejects the request without informing the Product Owner.",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "Under what formal condition does a Scrum team execute an 'Abnormal Sprint Termination' (canceling an active sprint prematurely)?",
    [
      "Whenever a single developer takes an unscheduled sick day.",
      "When the team fails to achieve 100% of their daily standup attendance.",
      "Solely when the Product Owner determines that the overarching Sprint Goal has become completely obsolete due to business, market, or technological shifts.",
      "When the burndown chart experiences a minor 2-point scope creep spike.",
    ],
    2
  ),
  q(
    "t03-v02-q9",
    "On a Jira Sprint Burndown Chart, what operational antipattern is signaled by a 'horizontal flatline' that persists for 6 consecutive days during a 10-day sprint?",
    [
      "The team is delivering user stories with unprecedented rapid velocity.",
      "Work items are completely stalled due to unaddressed blockers, external dependencies, or work being batched without incremental status updates.",
      "The Jira server has achieved 100% database compression efficiency.",
      "All user stories in the sprint have satisfied the Definition of Done.",
    ],
    1
  ),
  q(
    "t03-v02-q10",
    "In Agile story slicing taxonomy, what is the 'Happy vs. Exception Path' decomposition pattern?",
    [
      "Assigning easy tasks on Mondays and difficult tasks on Fridays.",
      "Slicing an epic so that the primary successful end-to-end user workflow is delivered in Story 1, while edge-case error recovery and exception handling are separated into subsequent stories.",
      "Writing user stories that only contain positive customer feedback reviews.",
      "Splitting a feature based on the emotional happiness rating of the product manager.",
    ],
    1
  ),
];

const BS_HANDS_ON = [
  q(
    "t03-v03-q1",
    "In Lab 1, a Business Analyst structures Acceptance Criteria using the Gherkin syntax ('Given, When, Then'). What is the primary operational advantage of this structure in Jira?",
    [
      "It automatically executes automated code deployments to AWS servers without developer intervention.",
      "It establishes unambiguous, behavior-driven test scenarios shared equally between business stakeholders, developers, and QA engineers.",
      "It converts story point estimates directly into financial invoices for client billing.",
      "It bypasses the requirement for any manual unit testing or code reviews.",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "In Lab 1, how is the operational priority of issues established within the Jira Backlog view?",
    [
      "By sorting tickets alphabetically by their summary titles.",
      "By dragging and dropping issues vertically up or down within the backlog list.",
      "By assigning all tickets to the developer with the highest seniority.",
      "By converting issue descriptions into uppercase text.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "In Lab 2, why should an agile team reject a 13-story-point user story from entering an active 2-week sprint during backlog refinement?",
    [
      "Jira database schemas reject any story point number exceeding 10.",
      "An individual user story should never exceed half a sprint's duration (5 days in a 10-day sprint); 13 points carries excessive variance and must be sliced into smaller INVEST stories.",
      "Scrum teams are legally prohibited from estimating stories with odd numbers.",
      "Stories with 13 points automatically convert into Kanban swimlanes.",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "In Lab 2, what story slicing pattern was utilized to decompose the complex cross-border settlement engine into two independent user stories?",
    [
      "Slicing by frontend developer vs. backend developer.",
      "Happy Path vs. Exception / Error-Handling Path.",
      "Daytime operations vs. Nighttime operations.",
      "Authoring separate stories for each letter of the alphabet.",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "In Lab 3, why does the sprint capacity calculation apply a 'Focus Factor' of 0.70–0.75 (70%–75%) to gross developer hours?",
    [
      "To account for unplanned developer sickness and mandatory corporate legal training.",
      "To realistically account for non-project overhead (email, meetings, context-switching, operational distractions), ensuring teams do not overcommit based on 100% theoretical capacity.",
      "Because developers are only legally permitted to work 30 hours per week.",
      "To automatically convert developer hours into Fibonacci story points.",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "In Lab 3, which four parameters must be verified in the modal dialog when clicking 'Start Sprint' in Jira Software?",
    [
      "Database host IP, Git branch name, AWS region, and API secret key.",
      "Sprint Name, Duration, Start Date/End Date, and Sprint Goal.",
      "Scrum Master billing rate, developer vacation hours, client tax ID, and Jira license tier.",
      "Hardware MAC address, browser version, operating system, and monitor resolution.",
    ],
    1
  ),
  q(
    "t03-v03-q7",
    "In Lab 4, what occurs visually on an active Jira board when the number of tickets in the 'In Progress' column exceeds its configured Maximum Work-in-Progress (WIP) limit?",
    [
      "Jira automatically reassigns the excess tickets to the Scrum Master.",
      "The column header highlights in bold crimson red, visually signaling a bottleneck so the team swarms and finishes active work before pulling new tasks.",
      "All excess tickets are permanently deleted from the database.",
      "The board locks and disables drag-and-drop actions across the company.",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "During sprint execution in Lab 4, an executive demands that an urgent 5-point feature (Apple Pay) be added to the active board. Under agile scope governance, how should this be handled?",
    [
      "Automatically add the 5-point feature and mandate developer weekend overtime.",
      "Execute a '1-In, 1-Out' trade-off: negotiate with the Product Owner to remove an equivalent 5 story points of low-priority scope back to the Product Backlog to protect the Sprint Goal and team capacity.",
      "Immediately cancel the active sprint and restart a new 4-week iteration.",
      "The Scrum Master unilaterally rejects the request without informing the Product Owner.",
    ],
    1
  ),
  q(
    "t03-v03-q9",
    "In Lab 4, what operational pattern is indicated on a Jira Sprint Burndown Chart by a horizontal flatline persisting for 5 consecutive days?",
    [
      "The development team completed 5 user stories ahead of schedule.",
      "Work items are completely stalled due to unaddressed blockers, external dependencies, or work being batched without incremental status updates.",
      "The Jira server has achieved 100% database compression efficiency.",
      "All user stories in the sprint have satisfied the Definition of Done.",
    ],
    1
  ),
  q(
    "t03-v03-q10",
    "In Lab 5, what occurs to work items that remain incomplete when clicking 'Complete Sprint' in Jira Software?",
    [
      "Jira permanently deletes the incomplete tickets from the system database.",
      "The incomplete tickets are marked as 'Won't Fix' and archived permanently.",
      "A dialog prompts the user to roll incomplete issues over to the next planned sprint or move them back to the Product Backlog.",
      "Incomplete tickets are automatically converted into executive Confluence wiki pages.",
    ],
    2
  ),
];

const BS_PROJECT = [
  q(
    "t03-v04-q1",
    "What is the fundamental architectural and governance distinction between a Product Backlog and a Sprint Backlog?",
    [
      "The Product Backlog contains only bugs; the Sprint Backlog contains only feature user stories.",
      "The Product Backlog is owned by the Scrum Master; the Sprint Backlog is owned by the Project Sponsor.",
      "The Product Backlog is a dynamic, long-term inventory of all product requirements owned by the Product Owner; the Sprint Backlog is a tactical, committed subset of work owned by the Developers for a single sprint.",
      "The Product Backlog exists only in Jira Cloud; the Sprint Backlog is exclusively tracked on physical office whiteboards.",
    ],
    2
  ),
  q(
    "t03-v04-q2",
    "In the Weighted Shortest Job First (WSJF) economic prioritization framework, what is the mathematical formula used to rank competing backlog items?",
    [
      "WSJF = (Story Points × Developer Hours) / Financial Budget",
      "WSJF = Cost of Delay (CoD) / Job Duration (Size)",
      "WSJF = Net Present Value (NPV) − Risk Exposure Index",
      "WSJF = Total User Stories / Number of Available Sprints",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "Under the MoSCoW prioritization model, what operational rule of thumb is recommended for the allocation of 'Must Have' stories within a sprint commitment?",
    [
      "'Must Have' stories should comprise 100% of total sprint capacity to ensure maximum output.",
      "'Must Have' stories should comprise no more than approximately 60% of total capacity, reserving ~40% for Should/Could items to provide contingency buffer.",
      "'Must Have' stories should be delayed until the final sprint of the fiscal quarter.",
      "'Must Have' stories are exclusively estimated in developer hours rather than story points.",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "According to the DEEP backlog heuristic (Roman Pichler & Mike Cohn), what does 'Detailed Appropriately' mean for healthy backlog management?",
    [
      "Every ticket in the entire backlog must contain comprehensive technical architecture diagrams and test scripts.",
      "User stories scheduled for the upcoming 1–2 sprints are granular with full acceptance criteria, while items 6 months out remain high-level concepts.",
      "All user stories must have their code written before entering sprint planning.",
      "The backlog must never contain more than 20 total items at any given time.",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "Why should a user story estimated at 13 or 21 Fibonacci story points NOT be pulled directly into an active sprint backlog?",
    [
      "Jira database schemas reject any story point number exceeding 10.",
      "Oversized stories carry excessive variance, hidden complexity, and risk violating the rule of thumb that no story should exceed half a sprint's duration.",
      "Scrum teams are legally prohibited from estimating stories with odd numbers.",
      "Epics with 13 points automatically convert into Kanban swimlanes in Jira.",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "What is the fundamental operational distinction between team 'Velocity' and team 'Capacity' during Sprint Planning?",
    [
      "Velocity measures forward availability in hours; Capacity measures past story point completion.",
      "Velocity measures historical average output in story points completed per sprint; Capacity measures future available working hours accounting for vacations and ceremony overhead.",
      "Velocity only applies to Kanban boards; Capacity only applies to Scrum sprints.",
      "There is no difference; they are interchangeable terms referring to story point delivery.",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "In Software Engineering Insights (SEI) sprint metrics, what does the 'Commit Done Ratio' specifically measure?",
    [
      "Total tickets created divided by total tickets closed across the company.",
      "The proportion of story points committed at official sprint start that were successfully completed and delivered by sprint end.",
      "The percentage of developer time spent attending daily standup meetings.",
      "The ratio of bugs resolved by QA compared to bugs introduced by developers.",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "During an active sprint, a senior executive requests that an urgent new user story (estimated at 8 story points) be added to the team's sprint board. How should the team handle this request under Agile governance?",
    [
      "Automatically add the 8-point story to the sprint and force developers to work uncompensated overtime.",
      "The Product Owner and Developers negotiate a trade-off: if the 8-point story must enter to protect the Sprint Goal, an equivalent 8 points of low-priority scope must be removed back to the Product Backlog.",
      "Immediately cancel the active sprint and restart a new 4-week sprint from scratch.",
      "The Scrum Master unilaterally rejects the request without informing the Product Owner.",
    ],
    1
  ),
  q(
    "t03-v04-q9",
    "On a Jira Sprint Burndown Chart, what operational antipattern is signaled by a 'horizontal flatline' that persists for 6 consecutive days during a 10-day sprint?",
    [
      "The team is delivering user stories with unprecedented rapid velocity.",
      "Work items are completely stalled due to unaddressed blockers, external dependencies, or work being batched without incremental status updates.",
      "The Jira server has achieved 100% database compression efficiency.",
      "All user stories in the sprint have satisfied the Definition of Done.",
    ],
    1
  ),
  q(
    "t03-v04-q10",
    "According to recent empirical research on GenAI-enabled backlog grooming (Oftebro et al., arXiv), what performance improvement was achieved when using LLM vector embeddings for duplicate detection in Jira?",
    [
      "Zero improvement, as artificial intelligence produced 80% false positives.",
      "A 45% reduction in backlog grooming time-to-completion, while maintaining 100% precision in interactive expert sessions.",
      "Complete replacement of all human Scrum Masters with autonomous AI agents.",
      "Conversion of all Jira user stories into raw C++ source code files automatically.",
    ],
    1
  ),
];

export const JIRA_FOR_PROJECT_MANAGEMENT_MODULE3_QUIZZES = {
  "t03-v01": BS_INTRO,
  "t03-v02": BS_CORE,
  "t03-v03": BS_HANDS_ON,
  "t03-v04": BS_PROJECT,
};

const RP_INTRO = [
  q(
    "t04-v01-q1",
    "What is the fundamental operational difference between 'Reporting' and 'Analytics' in business analytics?",
    [
      "Reporting only applies to financial accounting; Analytics only applies to software development.",
      "Reporting summarizes historical data to answer 'What happened?'; Analytics investigates root causes and trends to answer 'Why did it happen and what will happen next?'.",
      "Reporting is performed exclusively by AI agents; Analytics is performed exclusively by human managers.",
      "There is no distinction; Reporting and Analytics are identical synonyms for database querying.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "How does 'Enterprise Reporting' differ from standard departmental reporting?",
    [
      "Enterprise reporting is restricted to a single team's ad-hoc spreadsheets.",
      "Enterprise reporting consolidates cross-departmental data into a single governed view with certified metric definitions aligned to companywide strategic goals.",
      "Enterprise reporting can only be viewed by the Chief Executive Officer.",
      "Enterprise reporting requires migrating all corporate databases to Microsoft Access.",
    ],
    1
  ),
  q(
    "t04-v01-q3",
    "On an Agile Scrum board, which native Jira report tracks the total work remaining in an active sprint against an ideal guideline slope?",
    [
      "Cumulative Flow Diagram (CFD)",
      "Sprint Burndown Chart",
      "Version Workload Report",
      "Control Chart",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "What operational danger is signaled on a Jira Sprint Burndown Chart when the remaining work line experiences an upward vertical spike mid-sprint?",
    [
      "The development team completed 5 user stories ahead of schedule.",
      "Mid-sprint scope creep occurred due to newly added issues or increased story point re-estimations.",
      "The Scrum Master officially canceled the active sprint.",
      "The Jira Cloud database completed an automated backup indexing cycle.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "Which native Jira report is primarily utilized by Kanban teams to analyze workflow bottlenecks by displaying the cumulative volume of issues in each status over time?",
    [
      "Sprint Velocity Chart",
      "Cumulative Flow Diagram (CFD)",
      "Epic Burndown Report",
      "Single Level Group By Report",
    ],
    1
  ),
  q(
    "t04-v01-q6",
    "In the native Jira Control Chart, what metric is being plotted for individual issues across time to evaluate delivery predictability?",
    [
      "Story point estimation accuracy",
      "Lead Time or Cycle Time",
      "Daily developer code commits",
      "Customer satisfaction survey scores",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "On a Jira 'Created vs. Resolved Issues' report, what does it indicate if the red 'Created' curve consistently trends above the green 'Resolved' curve over a 90-day window?",
    [
      "The team's delivery capacity has improved by 40%.",
      "The team is accumulating technical debt and backlog debt because work is entering faster than it is being completed.",
      "The sprint goal has been met ahead of the target release date.",
      "The project has achieved zero defect escape rates.",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "In Jira Dashboards, which gadget enables an analyst to create a cross-tabulated matrix of issues displaying, for example, Assignee on the X-axis and Status on the Y-axis?",
    [
      "Two-Dimensional Filter Statistics Gadget",
      "Pie Chart Gadget",
      "Filter Results Gadget",
      "Sprint Burndown Gadget",
    ],
    0
  ),
  q(
    "t04-v01-q9",
    "A project manager creates a custom Jira dashboard and shares it with the entire organization, but team members report seeing error messages on several gadget tiles. What is the most common cause?",
    [
      "The team members are using Google Chrome instead of Safari.",
      "The underlying saved JQL filter used by the gadgets was left with 'Private' viewer permissions rather than shared with the organization.",
      "Dashboards in Jira can only hold a maximum of one single gadget.",
      "The Jira instance has run out of cloud storage space.",
    ],
    1
  ),
  q(
    "t04-v01-q10",
    "Why do enterprise organizations connect Jira data to external Business Intelligence tools like Microsoft Power BI or Tableau using dedicated BI Connectors?",
    [
      "Because Jira Software is being permanently discontinued by Atlassian.",
      "To combine operational project delivery data from Jira with broader enterprise data (such as ERP costs, sales revenue, and business outcomes) for executive decision-making.",
      "To convert all Jira user stories into raw C++ code files.",
      "Because BI tools eliminate the need for project managers to assign tasks in Jira.",
    ],
    1
  ),
];

const RP_CORE = [
  q(
    "t04-v02-q1",
    "In business analytics theory, what is the fundamental architectural distinction between 'Reporting' and 'Analytics'?",
    [
      "Reporting is executed only by external consultants, whereas Analytics is executed only by internal managers.",
      "Reporting is descriptive, organizing historical data to present 'What happened?'; Analytics is diagnostic and predictive, evaluating 'Why did it happen and what should be done next?'.",
      "Reporting is strictly restricted to financial accounting, while Analytics applies solely to software bugs.",
      "There is no distinction; they are identical synonyms for SQL database queries.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "According to Little's Law in queuing theory, what is the mathematical formula governing flow in a delivery pipeline?",
    [
      "Work-in-Progress (WIP) = Throughput × Average Cycle Time (Cycle Time = WIP / Throughput)",
      "Cycle Time = Throughput / Work-in-Progress",
      "Throughput = Average Cycle Time × WIP",
      "WIP = Throughput + Average Cycle Time",
    ],
    0
  ),
  q(
    "t04-v02-q3",
    "Why do mature agile teams evaluate delivery performance using Cycle Time percentiles (50th, 85th, 95th) rather than the arithmetic mean (average)?",
    [
      "Jira database schemas cannot calculate arithmetic averages.",
      "Cycle times follow skewed distributions with long right tails; arithmetic averages are distorted by outliers, whereas percentiles provide empirical probabilities for Service Level Expectations (SLE).",
      "Percentiles are legally mandated by Scrum certification standards.",
      "Averages can only be calculated when Jira issues are estimated in hours rather than story points.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "On a Jira Sprint Burndown Chart, what operational pattern is indicated when the remaining work line exhibits an upward vertical spike mid-sprint?",
    [
      "The development team completed 5 user stories ahead of schedule.",
      "Mid-sprint scope creep occurred because unplanned user stories or re-estimated story points were injected into the active sprint.",
      "The Scrum Master officially aborted the sprint container.",
      "Jira completed an automated cloud backup indexing cycle.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "Which native Jira report provides an area chart mapping work items across statuses over time, where a vertically widening band pinpoints an accumulating process bottleneck?",
    [
      "Sprint Velocity Chart",
      "Cumulative Flow Diagram (CFD)",
      "Release Workload Report",
      "Single Level Group By Report",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "In the native Jira Control Chart, what metric is plotted for individual issues across time to evaluate process stability and detect outliers?",
    [
      "Story point estimation variance",
      "Lead Time or Cycle Time",
      "Daily developer code commits",
      "Customer satisfaction survey rating",
    ],
    1
  ),
  q(
    "t04-v02-q7",
    "When reviewing a 'Created vs. Resolved Issues' report in Jira, what operational risk is indicated if the red 'Created' curve consistently trends above the green 'Resolved' curve over a 90-day window?",
    [
      "Team delivery throughput has doubled.",
      "The team is accumulating technical debt and backlog debt because work items are entering faster than they are being completed.",
      "The release has achieved zero defect escape rates.",
      "All active sprint goals have been successfully attained.",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "In Jira Dashboards, which gadget enables an analyst to construct a cross-tabulated matrix displaying, for example, Assignee on the X-axis and Status on the Y-axis?",
    [
      "Two-Dimensional Filter Statistics Gadget",
      "Filter Results Gadget",
      "Pie Chart Gadget",
      "Sprint Burndown Gadget",
    ],
    0
  ),
  q(
    "t04-v02-q9",
    "An administrator configures a shared executive dashboard for leadership, but stakeholders report seeing error tiles on several gadgets. What is the root cause?",
    [
      "The stakeholders are using modern web browsers instead of legacy Internet Explorer.",
      "The underlying saved JQL filter used by the gadgets was left with 'Private' viewer permissions rather than shared with the organization.",
      "Dashboards in Jira Cloud can only contain a single gadget.",
      "The Jira Cloud instance exceeded its daily API query limit.",
    ],
    1
  ),
  q(
    "t04-v02-q10",
    "Why do enterprise organizations connect Jira to external BI tools like Microsoft Power BI or Tableau using dedicated BI Connectors?",
    [
      "Because Jira Software is scheduled to be permanently deprecated by Atlassian.",
      "To combine operational project delivery data from Jira with broader enterprise data (such as ERP costs, sales revenue, and business outcomes) for executive decision-making.",
      "To convert all Jira user stories into raw C++ source files.",
      "Because BI tools eliminate the need for project managers to assign tasks in Jira.",
    ],
    1
  ),
];

const RP_HANDS_ON = [
  q(
    "t04-v03-q1",
    "In Lab 1, which JQL clause correctly identifies all unresolved high-priority bugs across the 'PAY' and 'OPH' projects that were created within the last 14 days?",
    [
      "SELECT * FROM Bugs WHERE project = 'PAY, OPH' AND priority = High AND date < 14d",
      "project in (PAY, OPH) AND issuetype = Bug AND priority = High AND resolution is EMPTY AND created >= -14d",
      "project = PAY OR OPH AND issue = Bug AND priority = High AND status != Closed",
      "FIND bugs IN project(PAY, OPH) WITH priority(High) WHERE age <= 14",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "In Lab 1, what is the primary operational cause when team members report seeing error messages on gadget tiles embedded within a newly shared executive dashboard?",
    [
      "Team members are using outdated web browser versions.",
      "The underlying saved JQL filter used by the gadget was left with 'Private' viewer permissions rather than shared with the organization.",
      "Jira dashboards can only display a maximum of one single gadget at any time.",
      "The Jira Cloud instance exceeded its daily indexing storage threshold.",
    ],
    1
  ),
  q(
    "t04-v03-q3",
    "In Lab 1, why is an automated Filter Subscription configured to email team members daily at 08:30 AM (30 minutes prior to morning standup)?",
    [
      "To legally verify employee clock-in timestamps for payroll accounting.",
      "To provide developers and the Scrum Master with an immediate, proactive summary of active blockers and impediments before standup begins.",
      "To automatically delete stale user stories from the database.",
      "To trigger code compilation scripts on production servers.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "In Lab 2, which Jira dashboard gadget displays a cross-tabulated matrix of issues by Assignee on one axis and Status on the other, helping managers spot workload imbalances?",
    [
      "Filter Results Gadget",
      "Two-Dimensional Filter Statistics Gadget",
      "Pie Chart Gadget",
      "Activity Stream Gadget",
    ],
    1
  ),
  q(
    "t04-v03-q5",
    "On a Jira Sprint Burndown Chart in Lab 3, what operational pattern is indicated when the remaining work line exhibits an upward vertical spike mid-sprint?",
    [
      "The development team completed 5 user stories ahead of schedule.",
      "Mid-sprint scope creep occurred because unplanned user stories or re-estimated story points were added to the active sprint.",
      "The Scrum Master officially canceled the sprint container.",
      "The live database connection timed out during sprint execution.",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "In Lab 3, what does a persistent 'horizontal flatline' lasting 5 consecutive days on a 10-day sprint burndown chart signal?",
    [
      "The team is delivering user stories with unprecedented velocity.",
      "Work items are completely stalled due to unaddressed blockers, external dependencies, or work being batched without incremental status updates.",
      "All user stories in the sprint have satisfied the Definition of Done.",
      "The Jira server has achieved 100% database compression efficiency.",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "On a Cumulative Flow Diagram (CFD) in Lab 3, what operational condition is indicated when the vertical band for 'In Review' steadily widens over a 30-day window?",
    [
      "The development team doubled its overall throughput capacity.",
      "Tasks are entering code review faster than downstream testing can process them, pinpointing an active process bottleneck.",
      "The sprint goal has been completed ahead of schedule.",
      "The Jira Cloud instance encountered a database indexing synchronization failure.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "In Lab 3, why do mature agile teams rely on the 85th percentile Cycle Time from a Control Chart rather than the arithmetic average when communicating Service Level Expectations (SLE)?",
    [
      "Arithmetic averages are legally prohibited by Agile certification standards.",
      "Cycle times follow skewed distributions with long right tails; arithmetic averages are distorted by outliers, whereas the 85th percentile provides a realistic empirical commitment.",
      "The Control Chart only displays data when percentile metrics are enabled.",
      "Percentiles automatically convert calendar days into story points.",
    ],
    1
  ),
  q(
    "t04-v03-q9",
    "In Lab 4, what operational risk is revealed when reviewing a 'Created vs. Resolved Issues' report where the red 'Created' curve consistently trends above the green 'Resolved' curve over a 90-day window?",
    [
      "Team delivery throughput has doubled.",
      "The team is accumulating technical debt and backlog debt because work items are entering faster than they are being completed.",
      "The release has achieved zero defect escape rates.",
      "All active sprint goals have been successfully attained.",
    ],
    1
  ),
  q(
    "t04-v03-q10",
    "In Lab 5, what is the primary business value of connecting Jira data to external Business Intelligence tools like Microsoft Power BI or Tableau using dedicated BI Connectors?",
    [
      "Because Jira Software is scheduled to be permanently deprecated by Atlassian.",
      "To combine operational project delivery data from Jira with broader enterprise data (such as ERP financial costs, sales revenue, and business outcomes) for executive decision-making.",
      "To convert all Jira user stories into raw C++ source files.",
      "Because BI tools eliminate the need for project managers to assign tasks in Jira.",
    ],
    1
  ),
];

const RP_PROJECT = [
  q(
    "t04-v04-q1",
    "In business analytics theory, what is the fundamental architectural distinction between 'Reporting' and 'Analytics'?",
    [
      "Reporting is executed only by external management consultants; Analytics is executed only by internal engineers.",
      "Reporting is descriptive, organizing historical data to present 'What happened?'; Analytics is diagnostic and predictive, evaluating 'Why did it happen and what should be done next?'.",
      "Reporting is strictly restricted to financial accounting; Analytics applies solely to software bug tracking.",
      "There is no distinction; Reporting and Analytics are identical synonyms for database querying.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "According to Little's Law in Lean queuing theory, what is the mathematical formula governing delivery flow in a system?",
    [
      "Work-in-Progress (WIP) = Throughput × Average Cycle Time (Cycle Time = WIP / Throughput)",
      "Cycle Time = Throughput / Work-in-Progress",
      "Throughput = Average Cycle Time × Work-in-Progress",
      "Work-in-Progress = Throughput + Average Cycle Time",
    ],
    0
  ),
  q(
    "t04-v04-q3",
    "Why do mature agile teams evaluate delivery performance using Cycle Time percentiles (50th, 85th, 95th) rather than the arithmetic average?",
    [
      "Jira database schemas cannot record integer or decimal numbers in calculation fields.",
      "Cycle times follow skewed distributions with long right tails; arithmetic averages are distorted by outliers, whereas percentiles provide empirical probabilities for Service Level Expectations (SLE).",
      "Percentiles are legally mandated by Atlassian cloud compliance certifications.",
      "Averages can only be calculated when Jira issues are estimated in hours rather than story points.",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "On a Jira Sprint Burndown Chart, what operational pattern is indicated when the remaining work line exhibits an upward vertical spike mid-sprint?",
    [
      "The development team completed 5 user stories ahead of schedule.",
      "Mid-sprint scope creep occurred because unplanned user stories or re-estimated story points were injected into the active sprint.",
      "The Scrum Master officially canceled the sprint container.",
      "Jira completed an automated cloud backup indexing cycle.",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "Which native Jira report provides an area chart mapping work items across statuses over time, where a vertically widening band pinpoints an accumulating process bottleneck?",
    [
      "Sprint Velocity Chart",
      "Cumulative Flow Diagram (CFD)",
      "Release Workload Report",
      "Single Level Group By Report",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "In the native Jira Control Chart, what metric is plotted for individual completed issues across time to evaluate process stability and detect outliers?",
    [
      "Story point estimation variance",
      "Lead Time or Cycle Time",
      "Daily developer code commits",
      "Customer satisfaction survey rating",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "When reviewing a 'Created vs. Resolved Issues' report in Jira, what operational risk is indicated if the red 'Created' curve consistently trends above the green 'Resolved' curve over a 90-day window?",
    [
      "Team delivery throughput has doubled.",
      "The team is accumulating technical debt and backlog debt because work items are entering faster than they are being completed.",
      "The release has achieved zero defect escape rates.",
      "All active sprint goals have been successfully attained.",
    ],
    1
  ),
  q(
    "t04-v04-q8",
    "In Jira Dashboards, which gadget enables an analyst to construct a cross-tabulated matrix displaying, for example, Assignee on the X-axis and Status on the Y-axis?",
    [
      "Two-Dimensional Filter Statistics Gadget",
      "Filter Results Gadget",
      "Pie Chart Gadget",
      "Sprint Burndown Gadget",
    ],
    0
  ),
  q(
    "t04-v04-q9",
    "An administrator configures a shared executive dashboard for leadership, but stakeholders report seeing error tiles on several gadgets. What is the root cause?",
    [
      "The stakeholders are using modern web browsers instead of legacy Internet Explorer.",
      "The underlying saved JQL filter used by the gadgets was left with 'Private' viewer permissions rather than shared with the organization.",
      "Dashboards in Jira Cloud can only contain a single gadget.",
      "The Jira Cloud instance exceeded its daily API query limit.",
    ],
    1
  ),
  q(
    "t04-v04-q10",
    "Why do enterprise organizations connect Jira to external BI tools like Microsoft Power BI or Tableau using dedicated BI Connectors?",
    [
      "Because Jira Software is scheduled to be permanently deprecated by Atlassian.",
      "To combine operational project delivery data from Jira with broader enterprise data (such as ERP financial costs, sales revenue, and business outcomes) for executive decision-making.",
      "To convert all Jira user stories into raw C++ source files.",
      "Because BI tools eliminate the need for project managers to assign tasks in Jira.",
    ],
    1
  ),
];

export const JIRA_FOR_PROJECT_MANAGEMENT_MODULE4_QUIZZES = {
  "t04-v01": RP_INTRO,
  "t04-v02": RP_CORE,
  "t04-v03": RP_HANDS_ON,
  "t04-v04": RP_PROJECT,
};

const TW_INTRO = [
  q(
    "t05-v01-q1",
    "What is the primary definition and operational purpose of a 'team workflow' in project management?",
    [
      "A mandatory legal contract signed between software vendors and client procurement offices.",
      "The structured coordination of roles, responsibilities, and sequential tasks across team members to establish clear accountability and deliver value predictably.",
      "A specialized Python script used exclusively to automate database backups on cloud servers.",
      "A formal performance evaluation conducted annually by human resources to determine employee bonuses.",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "According to the Scrum Alliance Process Mapping Guide, what is the fundamental purpose of conducting process mapping before implementing process changes?",
    [
      "To immediately terminate employees whose tasks can be automated.",
      "To create a decorative executive poster for office hallway display.",
      "To create a shared, accurate picture of how work actually moves through a system (current state) in order to reveal bottlenecks, redundant steps, and ownership gaps.",
      "To convert all team communications from English to standard ISO binary code.",
    ],
    2
  ),
  q(
    "t05-v01-q3",
    "Which type of process map is recommended when a workflow crosses boundaries between multiple roles, departments, or systems?",
    [
      "Basic Linear Flowchart",
      "Swimlane (Cross-Functional) Map",
      "Gantt Milestone Chart",
      "Pie Chart Diagram",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "In the process mapping example of a development intake bottleneck, what caused the full intake duration to take upwards of 35 business days?",
    [
      "The development servers crashed due to excessive electrical power surges.",
      "Requests arrived via unstructured email, the team lead batched reviews weekly, and vague requirements caused rework loops.",
      "Jira Software Cloud service experienced an international service outage.",
      "The Product Owner was legally prohibited from reading user stories without legal counsel approval.",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "According to the ActivTrak 8 Best Practices for Team Workflow Management, why is workflow automation considered essential?",
    [
      "It completely eliminates the need for human software engineers and project managers.",
      "It minimizes repetitive administrative tasks, freeing team members' focus time for critical thinking and high-value innovation.",
      "It allows companies to run projects without defining business requirements.",
      "It ensures that every team member receives a minimum of 200 automated emails per day.",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "What common mistake do organizations make when transitioning from current-state to future-state workflow design?",
    [
      "Involving the direct contributors who actually execute the daily work.",
      "Designing the future state based on idealized assumptions without first thoroughly mapping the actual, messy current state.",
      "Keeping workflow statuses simple and readable on visual boards.",
      "Utilizing swimlane diagrams to clarify cross-departmental handoffs.",
    ],
    1
  ),
  q(
    "t05-v01-q7",
    "Which Agile workflow framework is characterized by continuous pull flow, work-in-progress (WIP) limits, and zero mandatory timeboxed sprint cycles?",
    [
      "Scrum Framework",
      "The Kanban Method",
      "Extreme Programming (XP)",
      "Waterfall SDLC",
    ],
    1
  ),
  q(
    "t05-v01-q8",
    "In the 6-Step Agile Workflow Process, what is the primary objective of Step 6 (Retrospect and Improve)?",
    [
      "Publicly assigning blame to individual developers who missed velocity estimates.",
      "A team reflection session focused on systematically identifying process friction and generating concrete improvement experiments for future iterations.",
      "Resetting all Jira database passwords to comply with quarterly security audits.",
      "Reviewing financial profit margins with client procurement executives.",
    ],
    1
  ),
  q(
    "t05-v01-q9",
    "In Atlassian Jira Software, what is the architectural difference between an issue's 'Status' and its 'Resolution'?",
    [
      "Status represents priority; Resolution represents estimated story points.",
      "Status indicates where an issue sits in the active workflow (e.g., In Progress); Resolution records why and how the issue closed (e.g., Done, Fixed, Won't Fix).",
      "Status is visible only to developers; Resolution is visible only to external clients.",
      "Status is stored in Jira Cloud; Resolution is stored only in local browser cookies.",
    ],
    1
  ),
  q(
    "t05-v01-q10",
    "What is the recommended best practice when designing workflow statuses for a new team in Jira Software?",
    [
      "Create 25 specialized statuses to cover every possible theoretical edge case on day one.",
      "Start with a simple 4-to-6 status flow (e.g., To Do → In Progress → Review → Done) and add statuses only when a proven operational bottleneck requires formal tracking.",
      "Eliminate all workflow statuses and manage tasks exclusively via free-form text comments.",
      "Restrict workflow transition permissions exclusively to external third-party auditors.",
    ],
    1
  ),
];

const TW_CORE = [
  q(
    "t05-v02-q1",
    "What is the fundamental architectural relationship between 'Statuses' and 'Transitions' in a Jira workflow?",
    [
      "Statuses represent user permissions; Transitions represent project billing codes.",
      "Statuses represent the current state of work in the lifecycle; Transitions are directional paths that move an issue from one status to another.",
      "Statuses only apply to Scrum projects; Transitions only apply to Kanban boards.",
      "Statuses and Transitions are identical synonyms referring to Jira board column headers.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "What are the three immutable global 'Status Categories' in Jira, and what is their primary operational purpose?",
    [
      "Low, Medium, High; they calculate financial risk.",
      "To Do (Blue), In Progress (Yellow), Done (Green); they standardize reporting, board grouping, and progress rollups across diverse workflows.",
      "New, Assigned, Deleted; they regulate database disk space.",
      "Frontend, Backend, QA; they designate developer departments.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "A Scrum Master notices that tickets moved to the 'Done' column still appear as open work in sprint burndowns and JQL queries ('resolution is EMPTY'). What is the root cause?",
    [
      "The developers failed to add a comment before moving the ticket.",
      "The workflow transition into the 'Done' status lacks a Post-Function to populate the 'Resolution' field.",
      "Jira requires issues to be estimated in hours rather than story points to register as closed.",
      "The Jira Cloud server ran out of indexing memory.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "In Jira workflow governance, what is the specific operational function of a 'Condition' on a transition?",
    [
      "It verifies that custom fields are filled out after the user clicks the button.",
      "It controls transition button visibility before rendering; if evaluated to false, the user cannot see or trigger the transition.",
      "It automatically emails external stakeholders when work completes.",
      "It integrates Jira with third-party code repositories via webhooks.",
    ],
    1
  ),
  q(
    "t05-v02-q5",
    "What is the fundamental operational difference between a 'Condition' and a 'Validator'?",
    [
      "Conditions apply to bugs; Validators apply only to user stories.",
      "Conditions hide the transition button before rendering; Validators check inputs after the button is clicked, aborting the transition with an error if rules fail.",
      "Conditions are written in Python; Validators are written in SQL.",
      "Conditions execute after the transition; Validators execute before issue creation.",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "Which workflow rule category is utilized to automatically update issue fields (such as setting Resolution = Done or assigning to a component lead) immediately after a transition succeeds?",
    ["Trigger", "Condition", "Validator", "Post-Function"],
    3
  ),
  q(
    "t05-v02-q7",
    "How do 'Triggers' streamline developer workflows in Jira Software?",
    [
      "They automatically delete developer accounts after 30 days of inactivity.",
      "They execute workflow transitions automatically in response to external developer events, such as creating a Git branch or merging a pull request.",
      "They prevent developers from viewing Jira reports without admin permission.",
      "They convert story point estimates into hourly wages on payroll systems.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "What is the enterprise benefit of configuring 'Workflow Schemes' in Company-Managed projects?",
    [
      "To force all teams to use identical hardware laptops.",
      "To map distinct issue types within a project to specialized workflows (e.g., Bugs follow an escalated QA flow while Tasks follow a lean 3-status flow), managed centrally for reuse across projects.",
      "To calculate corporate tax liabilities for remote agile contractors.",
      "To eliminate the need for project roles and user permissions.",
    ],
    1
  ),
  q(
    "t05-v02-q9",
    "When analyzing a Cumulative Flow Diagram (CFD) for a development team, what does a vertically widening band for the 'In Review' status indicate?",
    [
      "Overall team throughput has doubled over the past iteration.",
      "Work items are entering the review stage faster than downstream stages can complete them, pinpointing code review as an operational bottleneck.",
      "The sprint goal has been completed ahead of schedule.",
      "The Jira server encountered a database indexing synchronization failure.",
    ],
    1
  ),
  q(
    "t05-v02-q10",
    "In Jira board configuration, what is the relationship between agile board 'Columns' and workflow 'Statuses'?",
    [
      "Columns and Statuses must always have identical names and cannot differ.",
      "Columns are visual containers on the board, whereas Statuses represent the underlying database state; multiple statuses can be mapped into a single column.",
      "Columns only exist in Kanban; Statuses only exist in Scrum.",
      "Moving a card into a column deletes its underlying workflow status.",
    ],
    1
  ),
];

const TW_HANDS_ON = [
  q(
    "t05-v03-q1",
    "In Lab 1, why must every custom status created in Jira Software be mapped to one of the three global Status Categories (To Do, In Progress, Done)?",
    [
      "Status categories determine the hourly billing rate for developers working in that state.",
      "Status categories standardize progress tracking, sprint burndowns, release rollups, and board column logic regardless of custom status naming.",
      "Jira database schemas will automatically delete any custom status not mapped to a category within 24 hours.",
      "Status categories are required only if the team uses Jira on mobile smartphone devices.",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "In Lab 2, why is it considered an engineering anti-pattern to check the box 'Allow all statuses to transition to this one' on every status?",
    [
      "It increases Jira Cloud monthly subscription costs by $5 per user.",
      "It destroys process governance and data integrity by allowing developers to bypass required intermediate stages (such as Code Review and QA).",
      "It disables the drag-and-drop capability on all Scrum and Kanban boards.",
      "It converts all user story descriptions into read-only PDF attachments.",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "In Lab 3, what is the specific operational difference between a workflow 'Condition' and a workflow 'Validator'?",
    [
      "Conditions apply only to sub-tasks; Validators apply only to parent epics.",
      "Conditions control button visibility before UI rendering; Validators evaluate input data after the button is clicked, halting execution if rules fail.",
      "Conditions are written in JavaScript; Validators are written in raw SQL.",
      "Conditions execute after the database updates; Validators execute before the user logs into Jira.",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "A team configures a workflow Condition: 'Only users in project role QA Engineers can execute transition Approve QA'. What happens when a software developer views this issue?",
    [
      "The transition button appears grayed out with a lock icon.",
      "The transition button is completely hidden from the developer's user interface.",
      "Clicking the button triggers an automated security alert to Atlassian technical support.",
      "The developer's Jira account is immediately downgraded to guest viewer status.",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "In Lab 3, a Validator is configured requiring 'Fix Version/s' on the 'Deploy to Live' transition. What occurs if an engineer clicks the button with an empty Fix Version field?",
    [
      "Jira assigns the issue to the default project release manager automatically.",
      "The transition is blocked, the issue status remains unchanged, and Jira displays a red error message requiring the field to be populated.",
      "The issue is automatically moved back to the To Do column.",
      "Jira creates an emergency bug ticket in the active sprint backlog.",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "What is the operational root cause of the 'Unresolved Done' defect, where tickets in the Done column appear as open work in JQL and burndown charts?",
    [
      "The developer failed to add a final comment before closing the issue.",
      "The incoming transition into the terminal 'Done' status lacked a Post-Function to populate the 'Resolution' field.",
      "Jira Cloud requires all issues to be estimated in developer hours rather than story points.",
      "The project's permission scheme was configured with public viewing access.",
    ],
    1
  ),
  q(
    "t05-v03-q7",
    "In Lab 3, why is a Post-Function configured on the 'Reject QA' transition (moving from QA Verification back to In Development) to clear the Resolution field?",
    [
      "To delete the developer's git commit history from the database.",
      "To reset the ticket back to an unresolved state so it correctly registers as active work in burndown charts, velocity metrics, and JQL queries.",
      "To prevent the QA engineer from logging future defects on the issue.",
      "To reset the issue's priority rating from High to Low.",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "In Lab 4, what is the architectural role of a 'Workflow Scheme' in Jira Company-Managed projects?",
    [
      "It enforces identical hardware laptop specifications across all engineering contractors.",
      "It maps distinct issue types (e.g., Stories vs. Bugs) to specialized workflows within a project, enabling centralized reuse across multiple teams.",
      "It calculates annual payroll bonuses based on story point completion.",
      "It automatically archives inactive projects at the end of each fiscal quarter.",
    ],
    1
  ),
  q(
    "t05-v03-q9",
    "In Lab 5, what occurs visually on an active Jira Scrum board when the number of issues in the 'In Development' column exceeds its configured Maximum WIP limit of 4?",
    [
      "All excess tickets are automatically moved back to the Backlog view.",
      "The column header turns bold crimson red, visually signaling a work bottleneck so the team stops pulling new work and swarms active blockers.",
      "Jira disables the user's mouse drag-and-drop functionality across the entire project.",
      "The Scrum Master is automatically removed from the project administrator role.",
    ],
    1
  ),
  q(
    "t05-v03-q10",
    "When analyzing a Cumulative Flow Diagram (CFD) in Lab 5, what operational condition is indicated by a vertically widening band for the 'In Review / QA' status over a 30-day window?",
    [
      "The QA testing team has completed all pending work ahead of schedule.",
      "Work items are entering the review/test stage faster than QA capacity can verify them, isolating code review and testing as the system bottleneck.",
      "The sprint goal has been completed with zero defect escape rate.",
      "The Jira server experienced a database indexing synchronization failure.",
    ],
    1
  ),
];

const TW_PROJECT = [
  q(
    "t05-v04-q1",
    "In Jira Software workflow architecture, what is the fundamental relationship between 'Statuses' and 'Transitions'?",
    [
      "Statuses represent user permissions; Transitions represent financial billing codes.",
      "Statuses represent the current state of work in the lifecycle; Transitions are directed, one-way paths that move an issue from one status to another.",
      "Statuses only exist in Kanban boards; Transitions only exist in Scrum boards.",
      "Statuses and Transitions are identical synonyms referring to board column headers.",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "Why must every custom status in Jira Software be mapped to one of the three immutable Status Categories (To Do, In Progress, Done)?",
    [
      "Status categories determine the hourly billing rate for developers working in that state.",
      "Status categories standardize progress tracking, sprint burndowns, release rollups, and board column logic regardless of custom status naming.",
      "Jira database schemas will automatically delete any custom status not mapped to a category within 24 hours.",
      "Status categories are required only if the team accesses Jira on mobile devices.",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "What is the operational root cause of the 'Unresolved Done' defect in Jira reporting?",
    [
      "The developer failed to enter a comment before moving the ticket.",
      "The incoming transition into the terminal 'Done' status lacked a Post-Function to populate the 'Resolution' field.",
      "Jira requires issues to be estimated in hours rather than story points to register as closed.",
      "The project's permission scheme was configured with public viewing access.",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "In Jira workflow governance, what is the specific operational function of a 'Condition' on a transition?",
    [
      "It verifies that custom fields are filled out after the user clicks the button.",
      "It controls transition button visibility before UI rendering; if evaluated to false, the user cannot see or trigger the transition.",
      "It automatically emails external stakeholders when work completes.",
      "It integrates Jira with third-party code repositories via webhooks.",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "What is the fundamental operational distinction between a workflow 'Condition' and a workflow 'Validator'?",
    [
      "Conditions apply only to sub-tasks; Validators apply only to parent epics.",
      "Conditions control button visibility before UI rendering; Validators evaluate input data after the button is clicked, halting execution with an error if rules fail.",
      "Conditions are written in JavaScript; Validators are written in raw SQL.",
      "Conditions execute after the database updates; Validators execute before the user logs into Jira.",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "Which workflow rule category is utilized to automatically update issue fields (such as setting Resolution = Done or assigning to a component lead) immediately after a transition succeeds?",
    ["Trigger", "Condition", "Validator", "Post-Function"],
    3
  ),
  q(
    "t05-v04-q7",
    "How do 'Triggers' streamline developer workflows in Jira Software?",
    [
      "They automatically delete developer accounts after 30 days of inactivity.",
      "They execute workflow transitions automatically in response to external developer events, such as creating a Git branch or merging a pull request.",
      "They prevent developers from viewing Jira reports without admin permission.",
      "They convert story point estimates into hourly wages on payroll systems.",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "What is the enterprise benefit of configuring 'Workflow Schemes' in Company-Managed projects?",
    [
      "To force all teams to use identical hardware laptop models.",
      "To map distinct issue types (e.g., Stories vs. Bugs) to specialized workflows within a project, managed centrally for reuse across multiple teams.",
      "To calculate corporate tax liabilities for remote agile contractors.",
      "To eliminate the need for project roles and user permissions.",
    ],
    1
  ),
  q(
    "t05-v04-q9",
    "When analyzing a Cumulative Flow Diagram (CFD) for a development team, what does a vertically widening band for the 'In Review' status indicate?",
    [
      "Overall team throughput has doubled over the past iteration.",
      "Work items are entering the review stage faster than downstream stages can complete them, pinpointing code review as an operational bottleneck.",
      "The sprint goal has been completed ahead of schedule.",
      "The Jira server encountered a database indexing synchronization failure.",
    ],
    1
  ),
  q(
    "t05-v04-q10",
    "In the IIBA BABOK® Guide v3, what is the distinction between 'Definitional Rules' and 'Behavioural Rules' in Business Rules Analysis (Technique 10.9)?",
    [
      "Definitional rules govern employee salaries; Behavioural rules govern office dress codes.",
      "Definitional rules represent structural truths and inferences (e.g., customer tier definitions); Behavioural rules govern people actions and enforce compliance (e.g., mandatory two-person review gates).",
      "Definitional rules apply only to databases; Behavioural rules apply only to hardware servers.",
      "There is no distinction; they are interchangeable terms for software code comments.",
    ],
    1
  ),
];

export const JIRA_FOR_PROJECT_MANAGEMENT_MODULE5_QUIZZES = {
  "t05-v01": TW_INTRO,
  "t05-v02": TW_CORE,
  "t05-v03": TW_HANDS_ON,
  "t05-v04": TW_PROJECT,
};

export const JIRA_FOR_PROJECT_MANAGEMENT_QUIZZES = {
  ...JIRA_FOR_PROJECT_MANAGEMENT_MODULE1_QUIZZES,
  ...JIRA_FOR_PROJECT_MANAGEMENT_MODULE2_QUIZZES,
  ...JIRA_FOR_PROJECT_MANAGEMENT_MODULE3_QUIZZES,
  ...JIRA_FOR_PROJECT_MANAGEMENT_MODULE4_QUIZZES,
  ...JIRA_FOR_PROJECT_MANAGEMENT_MODULE5_QUIZZES,
};
