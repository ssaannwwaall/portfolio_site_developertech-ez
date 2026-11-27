export interface WorkItem {
  id: string
  t: string
  cat: string
  /** omit when we hold no real screenshot; the card falls back to a TypePanel */
  img?: string
  alt?: string
  tone: string
  d: string
  metric: string
  stack: string[]
  /** external link shown on the card */
  link?: string
  /** label for that link */
  ll?: string
  /** promoted to the flagship band on the home page */
  flagship?: boolean
  /** internal case study route */
  href?: string
}

export const WORK: WorkItem[] = [
  { id:"khuzdar", t:"Khuzdar Levies Force", cat:"Government · Public Safety",
    img:"/khuzdar-guards.webp", alt:"/khuzdar-record.webp", tone:"#101722",
    d:"Guard management system for a district levies force in Balochistan. Personnel records, wing structure, supervisor oversight, special duty assignment and a full rewards and discipline trail in one place.",
    metric:"Government deployment", stack:["Web Platform","Role Based Access","Records Management"],
    flagship:true, href:"/work/khuzdar-levies-force" },
  // No screenshot of the live site yet, so the card renders a TypePanel rather
  // than borrowing an unrelated stock image. Add img once a real one exists.
  { id:"jamgo", t:"Jamgo-Cee Learning", cat:"International Education",
    tone:"#2A3B47",
    d:"Programme platform for an international education organisation running Model UN, study abroad, STEM and exchange pathways with partner universities across borders.",
    metric:"Seven programme streams", stack:["WordPress","Elementor","Responsive Build"],
    link:"https://jamgocee.com", ll:"Visit site",
    flagship:true, href:"/work/jamgo-cee" },
  { id:"softpatrol", t:"Softpatrol", cat:"Security Operations",
    img:"/softpatrol-dashboard.webp", alt:"/softpatrol-tracking.webp", tone:"#1B2F3E",
    d:"Guard patrol platform with live GPS tracking, patrol scheduling and incident reporting. Deployed to security firms across the UK.",
    metric:"1,000+ downloads", stack:["Flutter","Firebase","Google Maps"],
    link:"https://play.google.com/store/apps/details?id=com.computerfriends.soft.patrol", ll:"Google Play" },
  { id:"tbms", t:"TBMS Driver", cat:"Transport Dispatch",
    img:"/tbms-dashboard.webp", alt:"/tbms-jobs.webp", tone:"#233240",
    d:"Taxi dispatch system for a UK operator. Real time job allocation, driver management and automated earnings reporting.",
    metric:"Live in UK operations", stack:["Flutter","WebSockets","Payments"] },
  { id:"ai", t:"AI Support Platform", cat:"Artificial Intelligence",
    img:"/social-reviews-ratings.png", alt:"/team-collaboration-interface.png", tone:"#141F29",
    d:"Multi tenant AI assistant with custom knowledge bases, conversation memory and multi channel deployment.",
    metric:"60% fewer support tickets", stack:["OpenAI","Node.js","React"] },
  { id:"restaurant", t:"Restaurant OS", cat:"Hospitality",
    img:"/food-delivery-app-screen.png", alt:"/ar-menu-scanning-interface.png", tone:"#2C4A5E",
    d:"QR table ordering, kitchen display system and real time order tracking with full POS integration.",
    metric:"Multi location rollout", stack:["Flutter","Firebase","POS"] },
  { id:"chauffeur", t:"Chauffeur Booking", cat:"Luxury Transport",
    img:"/tbms-tablet.webp", alt:"/restaurant-discovery-map.png", tone:"#3A5468",
    d:"Premium chauffeur booking with live driver tracking, dynamic pricing and corporate account management.",
    metric:"4.8 star rating", stack:["Flutter","Stripe","Maps"] },
  { id:"fitness", t:"FitLife Pro", cat:"Health & Fitness",
    img:"/fitness-app-interface.png", alt:"/fitness-app-workout.png", tone:"#28414F",
    d:"Cross platform fitness tracking with personalised workout plans, progress analytics and social features.",
    metric:"Cross platform", stack:["Flutter","Firebase","REST API"] },
  { id:"crypto", t:"CryptoVault", cat:"FinTech",
    img:"/crypto-wallet-interface.png", alt:"/trading-interface.png", tone:"#1B2F3E",
    d:"Cryptocurrency portfolio tracker with live market data, price alerts and secure wallet management.",
    metric:"Real time data", stack:["Flutter","WebSockets","Secure Storage"] },
]

export const CLIENTS = [
  { id:"hq", name:"DevelopersTech", role:"Studio", city:"Global delivery", flag:"HQ",
    coords:[74.35, 31.52] as [number, number], color:"#4A7A96", hq:true,
    review:"Our engineering team works across four continents, delivering Flutter applications, AI platforms and enterprise systems for clients who need software that performs in production.", project:"Engineering studio" },
  { id:"uk1", name:"claudz85", role:"Flutter application", city:"United Kingdom", flag:"UK",
    coords:[-1.8, 52.5] as [number, number], color:"#6FA0BC",
    review:"Good experience overall. The developer communicated professionally throughout, understood the scope well and delivered within the agreed timeline. Cooperative and responsive in addressing all feedback.", project:"Flutter mobile app", fiverr:true },
  { id:"uk2", name:"UK Transport Operator", role:"Operations director", city:"United Kingdom", flag:"UK",
    coords:[-3.5, 54.8] as [number, number], color:"#6FA0BC",
    review:"The team delivered our Flutter app ahead of schedule. Real time tracking worked flawlessly on launch day, something our previous vendor failed to achieve in six months.", project:"TBMS dispatch system" },
  { id:"us1", name:"trudef", role:"Returning client, 4 projects", city:"United States", flag:"US",
    coords:[-98.0, 39.5] as [number, number], color:"#B8935F",
    review:"Working with this team has been an excellent experience from start to finish. They are extremely professional, reliable, and always communicate clearly. We are returning customers because of the consistency and quality of their work.", project:"Flutter app and Figma design", fiverr:true },
  { id:"us2", name:"trudef", role:"Verified buyer", city:"United States", flag:"US",
    coords:[-84.0, 34.0] as [number, number], color:"#B8935F",
    review:"Outstanding to work with. Dedicated, communicates clearly, and does not stop until the customer is fully satisfied. Any time changes were needed, they were made quickly and we were kept updated throughout.", project:"Mobile app development", fiverr:true },
  { id:"ae", name:"Ahmed R.", role:"Founder and CEO", city:"Dubai, UAE", flag:"AE",
    coords:[55.27, 25.2] as [number, number], color:"#3A9B6E",
    review:"We needed a complex dispatch system built to enterprise standards. The team understood our requirements better than we did. Clean code, clean handoff, zero issues post launch.", project:"Taxi dispatch system" },
  { id:"de", name:"Michael K.", role:"Product owner", city:"Germany", flag:"DE",
    coords:[10.4, 51.1] as [number, number], color:"#7B5EA7",
    review:"Hired them for a Flutter project and came back three more times. Excellent communicators, fast delivery, and the quality of the code is something our team can actually maintain.", project:"Flutter apps, 3 projects", fiverr:true },
  { id:"in", name:"Priya M.", role:"Chief technology officer", city:"India", flag:"IN",
    coords:[78.9, 20.6] as [number, number], color:"#D97706",
    review:"The AI chatbot integration built for our platform increased user engagement significantly. The team knew exactly how to work with the OpenAI APIs, production ready from day one.", project:"AI chatbot platform" },
]

export const SERVICES = [
  { n:"01", t:"Mobile Applications", d:"Flutter, native Android and iOS. One codebase, four platforms, production grade from day one.", items:["Flutter","Android","iOS","Cross Platform"] },
  { n:"02", t:"Web and Enterprise", d:"Scalable web platforms, multi tenant SaaS, internal dashboards and business systems.", items:["Web Apps","SaaS","ERP and CRM","Dashboards"] },
  { n:"03", t:"Artificial Intelligence", d:"Production AI on OpenAI, Claude and Gemini. Not demos, systems that hold up under load.", items:["AI Apps","Chatbots","Automation","API Work"] },
  { n:"04", t:"Industry Systems", d:"Dispatch, monitoring and booking software built from real operational experience.", items:["Dispatch","Monitoring","Booking","Fleet"] },
]
