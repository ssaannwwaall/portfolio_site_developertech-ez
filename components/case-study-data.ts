export interface CaseStudy {
  slug: string
  /** matching id in WORK */
  workId: string
  client: string
  /** who the client is, in one line */
  clientType: string
  h1: string
  h1Italic: number
  lede: string
  /** short version used on the home page flagship band */
  summary: string
  /** 4 short capability labels */
  highlights: string[]
  /** [value, label] */
  stats: Array<[string, string]>
  /** the situation, in 3 paragraphs */
  challenge: string[]
  /** what was built */
  modules: Array<[string, string]>
  /** where it landed, in 2 paragraphs */
  outcome: string[]
  faqs: Array<[string, string]>
  /** contextual links out, [label, href, why] */
  related?: Array<[string, string, string]>
  /** fills the media slot where we hold no screenshot. Must carry information
   *  of its own: the body beside it already states the client and the type. */
  panel?: { label: string; chips: string[] }
  /** screenshots, [src, caption]. Omitted until real ones exist. */
  images?: Array<[string, string]>
  /** lead image for the flagship band. Falls back to a typographic panel. */
  shot?: string
  /** hero image at the top of the case study, when a different shot suits it
   *  better than the one used on the cards. Defaults to shot. */
  lead?: string
  link?: string
  ll?: string
  meta: { title: string; description: string; keywords: string[] }
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "khuzdar-levies-force",
    workId: "khuzdar",
    client: "Khuzdar Levies Force",
    clientType: "District levies force, Balochistan",
    h1: "Every guard, wing and duty record in one system.",
    h1Italic: 3,
    lede:
      "Khuzdar Levies Force manages its personnel, postings, training, special duties, commendations and disciplinary record through a single platform we built around the force's own structure.",
    summary:
      "A district levies force keeps its guard roster, wing structure, postings, special duties, commendations and disciplinary record in one place, searchable in seconds instead of reconstructed from registers.",
    highlights: [
      "Guard and wing registry",
      "Supervisor hierarchy",
      "Special duty assignment",
      "Rewards and discipline trail",
    ],
    stats: [
      ["06", "modules in one platform"],
      ["15+", "fields on every guard record"],
      ["2025", "in service"],
    ],
    challenge: [
      "A levies force keeps records that carry weight. Who is posted where, who answers to which supervisor, what training a man has completed, what he has been commended for and what he has been pulled up for. Kept in registers, that record is only as reliable as the book it sits in and the person who last wrote in it.",
      "The hard part was never storage. It is retrieval and accountability. A supervisor needs one guard's posting history before a transfer decision. An inquiry needs a disciplinary record with the context behind it, not just the headline. Paper gives you neither quickly, and it gives you nothing at all if the register is in another office.",
      "So we built the platform around the force's own structure rather than bending a generic HR template to fit. Wings, supervisors, postings, special duty, rewards and punishments are each a first class part of the system, because that is already how the force organises itself.",
    ],
    modules: [
      ["Guard registry", "A full record for every guard. Name, parentage, date of birth and address, alongside posting location and duration, and the physical and medical particulars a force actually keeps: height, chest, medical fitness and medical card status."],
      ["Wings and supervisors", "Guards are assigned to a wing and sit under a named supervisor, so the platform reflects the chain of command instead of flattening everyone into one employee list."],
      ["Training history", "Training name, centre and time period are held against the guard. Qualification becomes part of the personnel record rather than a separate file somebody has to go and find."],
      ["Special duty assignment", "Duties are raised against a named guard with start time, end time and a written description. Who was assigned what, and when, stops being a matter of recollection."],
      ["Commendations", "Rewards are logged against the guard with date, title and description, so good service is recorded in the same place as everything else rather than remembered informally."],
      ["Discipline with restricted notes", "Punishment entries carry title, date and description, plus a separate secret comments field for information that has no business sitting in the general description."],
      ["Search, sort and paging", "Every list is searchable and sortable with paging. A record system earns its keep only if the right entry can be found in seconds, in front of someone who is waiting."],
    ],
    outcome: [
      "The force has one place where a guard's full history lives. Posting, training, special duty, commendation and disciplinary record all sit against the same record and come up in a search, rather than being pieced together from separate registers.",
      "Work like this is held to a different standard than a consumer app. Personnel data on a law enforcement roster is sensitive by default and disciplinary notes more so, which is why restricted fields were part of the design from the start instead of something bolted on afterwards.",
    ],
    faqs: [
      ["Can this be adapted for another force or department?", "Yes. The structure of wings, supervisors, postings and duty assignment is common to most uniformed and field based organisations. The record fields, the hierarchy and the terminology change from one department to the next, and that is the part we build to fit rather than ask you to work around."],
      ["How do you handle sensitive personnel information?", "By deciding early what each role is allowed to see. The disciplinary module here keeps restricted notes in a field of their own precisely so that sensitive context is not exposed to everyone who can open a record. We would rather have that conversation at design stage than retrofit it."],
      ["Can a system like this run on our own servers?", "Yes. Where it is hosted is a decision we take with you rather than for you. Departments with a data residency requirement or an existing internal network can have the platform deployed inside it."],
      ["Do you work with government and public sector clients?", "We do. This platform was built for a district levies force. Public sector work tends to come with procurement steps, named approvers and a longer review cycle, and we plan the timeline around that rather than pretending it is not there."],
      ["Can it connect to attendance, payroll or biometric systems?", "In most cases yes, provided the other system exposes a way in. We would look at what you already run before proposing anything, because replacing a working attendance system is rarely the cheapest route to the result you want."],
      ["What does a platform like this take to build?", "It depends almost entirely on how many record types you need and how complicated the approval chain is. The fastest way to an honest answer is a call where you describe how the department works now. We will tell you what is straightforward, what is not, and what it should cost."],
    ],
    related: [
      ["Guard monitoring software", "/guard-monitoring-software", "GPS verified checkpoints, incident reporting and client dashboards for security operations."],
      ["Why patrols fail without signal", "/blog/guard-patrol-app-offline-mode", "What breaks in a patrol app when the phone has no bars, and how offline mode should work."],
      ["Public sector and US work", "/software-development-company-usa", "How engagements run where procurement and named approvers are part of the timeline."],
    ],
    images: [
      ["/khuzdar-guards.webp", "The guard registry, searchable and sortable with paging. Personnel details are blurred in this screenshot."],
      ["/khuzdar-record.webp", "The guard record, covering posting, training and medical particulars in one form."],
      ["/khuzdar-rewards.webp", "Commendations recorded against a named guard with date and description."],
      ["/khuzdar-discipline.webp", "Disciplinary entries, with restricted comments kept separate from the general description."],
    ],
    shot: "/khuzdar-guards.webp",
    lead: "/khuzdar-guards.webp",
    meta: {
      title: "Khuzdar Levies Force Guard Management",
      description:
        "A guard management platform for a district levies force. Personnel records, wing structure, special duty assignment and disciplinary history in one system.",
      keywords: [
        "Guard Management System",
        "Law Enforcement Software",
        "Police Personnel Management System",
        "Government Software Development",
        "Security Force Management Software",
        "Personnel Records System",
        "Public Sector Software Development",
      ],
    },
  },

  {
    slug: "jamgo-cee",
    workId: "jamgo",
    client: "Jamgo-Cee Learning",
    clientType: "International education organisation",
    h1: "An education platform built to cross borders.",
    h1Italic: 3,
    lede:
      "Jamgo-Cee Learning places students into Model UN delegations, study abroad pathways, STEM programmes and exchange schemes with partner institutions. The site is the front door to all of it.",
    summary:
      "An international education organisation running Model UN delegations, study abroad pathways, STEM programmes and student exchange needed one place where students, parents and partner institutions could find all of it.",
    highlights: [
      "Seven programme streams",
      "Events and notices",
      "Partner institutions",
      "Gallery and blog",
    ],
    stats: [
      ["07", "programme streams"],
      ["WFUNA", "affiliated Model UN"],
      ["Multi", "country partnerships"],
    ],
    challenge: [
      "An organisation that sends students abroad is asking for trust long before it asks for a decision. A parent weighing up whether to send a child to a Model UN conference overseas is not comparing feature lists. They are working out whether the organisation is real, whether the partnerships are real, and whether there is a person on the other end who will answer.",
      "Jamgo-Cee Learning runs several programme lines at once. Model UN delegations under the WFUNA banner, study abroad guidance and fairs, STEM and STEAM programmes, summer camps, student exchange, industrial and leadership training, and academic counselling. Each speaks to a slightly different audience, and all of them have to live on one site without burying each other.",
      "So each programme was treated as a destination of its own rather than a line on a services page, with the partner institutions, past events and photographs that make the claim credible sitting right next to it.",
    ],
    modules: [
      ["A page per programme", "Model UN, study abroad fairs, exchange, STEM and STEAM, summer programmes, leadership training and counselling each get a page written for the audience that actually enrols in it."],
      ["Partner institutions in view", "University and institutional partners are shown rather than listed in a sentence. For an organisation selling access, the names it can put on the page are the argument."],
      ["Events and notices", "Intakes, fairs and deadlines are published as they are announced, so the site reflects what is open now instead of what was running last season."],
      ["Gallery", "Photographs from past cohorts and conferences. Nothing persuades a hesitant parent like seeing students who already went."],
      ["Blog", "Long form guidance on applications, destinations and programme choice, which is also what brings people in from search before they have heard the name."],
      ["Contact that reaches a person", "A persistent WhatsApp route alongside the contact form, because in this market most first conversations start on a phone rather than in an inbox."],
      ["Editable without a developer", "Built so the team publishes notices, intakes and galleries themselves. An enrolment deadline should never be waiting on an agency to action a ticket."],
    ],
    outcome: [
      "Everything the organisation runs now sits under one domain, organised by programme, with the partners and past cohorts visible next to each one. A student who arrives looking for Model UN finds the study abroad pathway on the way through.",
      "This one was deliberately not a custom build. The client needed to publish quickly and keep publishing without going through us every time, and WordPress with Elementor does exactly that. We pick the tool to suit how a client actually works, which sometimes means writing less code, not more.",
    ],
    faqs: [
      ["Why WordPress here when you build custom platforms elsewhere?", "Because it was the right fit. The requirement was frequent publishing by a non technical team, across many programme pages, with no appetite for a developer in the loop for every notice. A custom build would have been slower to ship and more expensive to run, with no benefit the client would ever have felt."],
      ["Do you build education and student platforms beyond websites?", "Yes. Application and enrolment portals, student and cohort management, document collection, payment handling and counsellor dashboards are all work we take on. A site is often the first phase, not the whole engagement."],
      ["Can the team update programmes and notices themselves?", "That was a condition of the build. Programme pages, notices, galleries and blog posts are all editable in place by the client's own team."],
      ["Do you work with clients outside your own region?", "Routinely. This client operates internationally, and we work with teams across the UK, the United States, the UAE, Europe and Africa. We set a working overlap at the start so that approvals do not sit waiting a full day for a reply."],
      ["Can you add multiple languages?", "Yes, and it is far cheaper to plan for at the start than to retrofit. If an organisation is recruiting across countries, that question is worth settling before the structure is built rather than after."],
      ["Can you take over a site somebody else built?", "Often, yes. We would audit it first and tell you honestly whether it is worth keeping. Sometimes the right advice is to inherit and improve, and sometimes it is to rebuild, and we will say which one we think it is before you commit."],
    ],
    related: [
      ["Working with European clients", "/software-development-europe", "GDPR aware architecture and EU data residency for organisations operating across borders."],
      ["What we build", "/services", "Mobile, web, SaaS and AI work, and how we pick the tool to fit the client."],
      ["Offshore development, explained", "/offshore-software-development-company", "What an offshore team costs, and where it goes wrong."],
    ],
    shot: "/jamgo-programmes.webp",
    images: [
      ["/jamgo-hero.webp", "The homepage. Programmes, partners and intakes all sit a click from here."],
      ["/jamgo-programmes.webp", "Featured programmes, each opening onto a page written for the students who enrol in it."],
    ],
    link: "https://jamgocee.com",
    ll: "Visit site",
    meta: {
      title: "Jamgo-Cee Learning Education Platform",
      description:
        "A multi programme platform for an international education organisation running Model UN, study abroad, STEM and student exchange with partner institutions.",
      keywords: [
        "Education Website Development",
        "Study Abroad Website",
        "Student Management Platform",
        "Education Software Development Company",
        "WordPress Development Company",
        "International Education Platform",
        "School and University Web Development",
      ],
    },
  },
]

export const getCaseStudy = (slug: string) => CASE_STUDIES.find(c => c.slug === slug)
