// The automation catalogue. Edit copy here, then run `node tools/build.mjs`.
// status: "early" (Early access, demo/waitlist), "pilot", "live" (ready to buy), "soon" (coming soon).
// Only change a product to "live" once its scope, connections, price and activation are tested.

export const GOALS = {
  discover: "Get discovered",
  enquiries: "Bring in enquiries",
  connected: "Keep customers connected"
};

export const PRODUCTS = [
  {
    slug: "seo", name: "SEO automation", icon: "seo", goal: "discover", status: "early", feature: false,
    short: "A recurring improvement process for your site.",
    card: "Keep site checks, improvement work and SEO reporting moving.",
    title: "SEO Automation Subscription | Pluto Theory",
    desc: "A subscription SEO automation that runs recurring site checks, prioritises improvements, prepares briefs and reports the work. See what runs and what needs your review.",
    eyebrow: "SEO automation",
    h1: "Keep your SEO work moving.",
    sub: "Turn occasional checks into a recurring process. See what needs attention, prepare the next improvements and track the work in one place.",
    problem: "SEO rarely fails for lack of ideas. It stalls because the checks, fixes and briefs keep slipping behind everything else that needs doing this week.",
    connect: ["Your website, or the agreed connection to it", "Business context: services, products, locations", "Target topics and the markets you serve", "Search data access where you have it"],
    receive: ["A prioritised work queue, refreshed on a schedule", "Page improvement recommendations", "Content briefs ready for review", "A plain-language progress report"],
    control: ["Which changes the automation may prepare or apply", "What needs your approval before it goes live", "The cadence of checks and reports"],
    steps: [["Check", "Recurring site checks look for issues and opportunities across your pages."], ["Prepare", "Improvements and content briefs are drafted and placed in your review queue."], ["Report", "You see what was completed, what is waiting for you and what comes next."]],
    includes: ["Recurring technical and on-page checks", "Topic and keyword research for your services", "Page title, description and content recommendations", "Content briefs for new or improved pages", "Approved changes applied where your site connection supports it", "Progress reports using the data available to us"],
    limits: ["Rankings depend on Google, competitors and your market. No automation can guarantee a position.", "We do not mass-produce pages without added value. Drafts are reviewed for accuracy.", "Applying changes directly depends on your site platform and the access you grant."],
    studio: "Need new pages written and designed by hand, or a site rebuild? Our studio team can help alongside the automation.",
    preview: "seo",
    faqs: [
      ["What is SEO automation, and what can be automated?", "SEO automation turns the repeatable parts of SEO into a recurring process: site checks, keyword and topic research, page recommendations, content briefs and progress reports. Pluto Theory's SEO automation prepares this work for your review on a schedule. Strategy, accuracy checks and final approval stay with a person. It is in early access, and pricing is shared on a demo.\nRead the guide: <a href=\"/blog/seo-automation-what-to-automate\">SEO automation: what to automate and what not to</a>."],
      ["Will this get us to the first page of Google?", "No one can honestly promise that. The automation keeps useful SEO work happening every week and shows you what was done. We measure completed improvements alongside impressions, relevant clicks and enquiries."],
      ["Does it change my website on its own?", "Only where you allow it and your site connection supports it. By default, changes are prepared for your review first."],
      ["What does a report include?", "What was checked, what was improved, what is waiting for your review and how search visibility is moving, using the data you have connected."]
    ]
  },
  {
    slug: "lead-generation", name: "Lead generation", icon: "lead", goal: "enquiries", status: "early", feature: true,
    short: "Enquiries with a clear next step.",
    card: "Capture and organise supported enquiries, then connect them to a clear next step.",
    title: "Lead Generation Automation | Pluto Theory",
    desc: "Bring enquiries from supported channels into one process. Capture the details, route each opportunity and keep the next action visible. Lead handling on subscription.",
    eyebrow: "Lead generation automation",
    h1: "Turn enquiries into clear next steps.",
    sub: "Bring enquiries from supported channels into one process. Capture the details, route the opportunity and keep the next action visible.",
    problem: "An enquiry arrives through a form, an inbox or a DM. Someone means to reply. By the time they do, the details are scattered and the moment has passed.",
    connect: ["Your supported enquiry sources, such as website forms and inboxes", "The qualification questions that matter to you", "Routing rules: who owns which kind of enquiry", "Where enquiries should be handed over"],
    receive: ["One clean record per enquiry, with duplicates merged", "Source, details and qualification answers in one place", "An owner and a next action on every enquiry", "A summary of new enquiries by source"],
    control: ["Which sources are connected", "Which follow-up actions are permitted", "What needs a person before anything is sent"],
    steps: [["Capture", "Enquiries from supported sources land in one place as clean records."], ["Qualify & route", "Agreed details are collected and each enquiry is assigned to the right owner."], ["Next step", "A permitted next action is triggered or prepared for review."]],
    includes: ["Capture from supported forms and inboxes", "Deduplication of repeat enquiries", "Qualification details you define", "Routing to the right owner", "Drafted first replies for review (see <a class=\"link\" href=\"/blog/automate-lead-follow-up-with-ai\">how to automate lead follow-up with AI</a>)", "Hand-off to your CRM or workspace"],
    limits: ["This product handles inbound enquiries. Prospect research and outbound outreach are separate and defined case by case.", "We do not sell scraped contact lists or promise a volume of ready-to-buy customers.", "Supported sources are listed during your demo. New sources are added as they are tested."],
    studio: "Need a landing page or a campaign to bring in the enquiries? Our studio and website automation can help.",
    preview: "lead",
    faqs: [
      ["Is this outbound lead generation?", "No. It captures and organises the enquiries you already receive. If you need prospect research or outreach, we scope that separately so you know exactly what is included."],
      ["Which enquiry sources are supported?", "We confirm the supported sources for your setup during the demo. Website forms and email inboxes are the usual starting point."],
      ["Does it reply to people automatically?", "Only if you allow it. By default, first replies are drafted for a person to approve."],
      ["How does AI lead follow-up work?", "AI lead follow-up means each new enquiry is captured, acknowledged, routed to an owner and given a next action, with follow-ups drafted for a person to review. Pluto Theory's lead generation automation does this for the enquiries you already receive, and you decide which messages may send on their own. It is in early access, and pricing is shared on a demo.\nRead the step-by-step guide: <a href=\"/blog/automate-lead-follow-up-with-ai\">How to automate lead follow-up with AI</a>."]
    ]
  },
  {
    slug: "crm", name: "CRM & follow-up", icon: "crm", goal: "connected", status: "early", feature: true,
    short: "Owners, records and next actions.",
    card: "Keep records, owners and follow-ups connected.",
    title: "CRM & Lead Follow-Up Automation | Pluto Theory",
    desc: "Keep lead records, owners and follow-ups connected. A CRM automation that maintains stages, flags overdue follow-ups and drafts messages for your review.",
    eyebrow: "CRM & customer follow-up automation",
    h1: "Give every recorded lead a next step.",
    sub: "Keep lead details, owners and follow-ups connected, so your team knows who needs attention and what to do next.",
    problem: "A new enquiry arrives. Someone replies. Then the conversation moves to another tool, the next action is unclear and the follow-up depends on someone remembering it.",
    connect: ["A supported CRM or an agreed workspace", "Your stages and what moves a lead between them", "Ownership rules for your team", "Communication preferences and approved contact routes"],
    receive: ["Up-to-date records with source, stage and owner", "Overdue follow-ups flagged before they go cold", "Relevant follow-up messages drafted for review", "Relationship history where the connection supports it"],
    control: ["The actions the automation may take", "The points that need a person's review", "How often and through which channels people are contacted"],
    steps: [["Capture & organise", "Bring supported enquiries into a clear record."], ["Assign the next action", "Keep stage, owner and follow-up visible."], ["Review & keep moving", "Use agreed rules for permitted actions."]],
    includes: ["Record updates from supported sources", "Owner assignment and stage maintenance (see <a class=\"link\" href=\"/blog/crm-for-small-business-india\">choosing a CRM for a small business in India</a>)", "Overdue follow-up detection", "Drafted follow-ups that match the conversation", "A daily view of who needs attention", "Exception handling when something does not fit the rules"],
    limits: ["Staying in touch means relevant contact at sensible times, not constant messaging.", "We do not claim no lead can ever be missed. We make the gaps visible.", "Which CRMs are supported is confirmed during your demo."],
    studio: "Need help writing your follow-up sequences or shaping your sales message? Our studio team can help.",
    preview: "crm",
    faqs: [
      ["What is CRM automation for a small business?", "CRM automation handles the repetitive upkeep of a CRM: recording new enquiries, keeping stage and owner current, flagging follow-ups that are overdue and drafting messages. Pluto Theory's CRM & follow-up automation does this for a small team using a supported CRM or an agreed workspace, with a person reviewing what you choose. It is in early access, and pricing is shared on a demo."],
      ["How can a small business automate lead follow-up?", "Pluto Theory's CRM & follow-up automation keeps each lead's record, owner and next action up to date, flags follow-ups that are overdue and drafts messages for your review. You decide which actions it may take and which need a person first. It is in early access, and pricing is shared on a demo."],
      ["Do I need to switch CRMs?", "Not necessarily. We work with supported CRMs or an agreed workspace. We confirm what fits your setup during the demo."],
      ["Will it message my customers without asking?", "Only within the rules you set. Most teams start with every message drafted for review, then allow simple ones to send automatically."],
      ["What happens when a lead doesn't fit the rules?", "It is flagged as needing attention, with the reason, so a person can decide."]
    ]
  },
  {
    slug: "whatsapp", name: "WhatsApp automation", icon: "wa", goal: "connected", status: "early", feature: false,
    short: "Replies, reminders and follow-ups on WhatsApp.",
    card: "Answer enquiries, send reminders and follow up on WhatsApp, with a person ready to step in.",
    title: "WhatsApp Business Automation | Pluto Theory",
    desc: "WhatsApp automation on subscription: answer common questions, capture enquiries, send approved reminders and follow-ups, and hand chats to your team when needed.",
    eyebrow: "WhatsApp automation",
    h1: "Keep your WhatsApp conversations moving.",
    sub: "WhatsApp automation for businesses in India and worldwide. It answers the questions you get every day, captures enquiries into your lead process and sends approved reminders and follow-ups on Meta's WhatsApp Business Platform, with your team stepping in whenever a chat needs a person. It is in early access, and pricing is shared on a demo.",
    problem: "Customers message you on WhatsApp because it is fast. Then the same five questions arrive all day, replies wait until someone is free, and the enquiry never makes it into your CRM.",
    connect: ["A WhatsApp Business Platform number (we help you set it up through Meta)", "Your common questions and approved answers", "The message templates you want for reminders and follow-ups", "Where enquiries should go next: your CRM or our lead automation"],
    receive: ["Instant replies to common questions, in your tone", "Enquiries captured with the details you need", "Reminders and follow-ups sent at the right time", "A clear hand-off to your team, with the conversation so far"],
    control: ["What the automation may answer, and what always goes to a person", "Which reminders and follow-ups are sent, and when", "Office hours and when a person takes over"],
    steps: [["Answer", "Common questions get an instant, accurate reply from the answers you approved."], ["Capture", "Enquiries are recorded with the details you need and passed to your lead or CRM process."], ["Follow up", "Approved reminders and follow-ups go out on time; anything unusual goes to your team."]],
    includes: ["Replies to frequent questions from your approved answers", "Enquiry capture into your lead or CRM process", "Appointment, payment or order reminders using approved templates", "Follow-ups to people who have opted in", "Hand-off to a person, with the chat history", "A simple view of conversations that need attention"],
    limits: ["Uses Meta's official WhatsApp Business Platform. Business-initiated messages need the customer's opt-in and a template Meta has approved.", "Meta charges for some messages. Those charges are separate from the subscription and shown before you start.", "No bulk messages to people who haven't opted in, and no unofficial WhatsApp tools that put your number at risk."],
    studio: "Need the messages written in your brand's voice, or a campaign to grow your WhatsApp audience? Our studio team can help.",
    preview: "whatsapp",
    faqs: [
      ["Do I need the WhatsApp Business app or the API?", "This uses Meta's WhatsApp Business Platform (the API), which is what allows automated replies and reminders at scale. We help you set it up and confirm the right option for your number on the demo."],
      ["Can it send messages to all my customers at once?", "Only to people who have opted in to hear from you, using templates Meta has approved. That protects your number and keeps messages welcome."],
      ["What happens when the automation can't answer?", "The chat goes to a person on your team, with the conversation so far, so the customer doesn't have to repeat themselves."],
      ["Are WhatsApp's own charges included?", "No. Meta charges for some message types. Those charges are separate from the subscription, and we show you how they work before you start."]
    ]
  },
  {
    slug: "linkedin", name: "LinkedIn content", icon: "post", goal: "discover", status: "early", feature: false,
    short: "Your expertise, as a repeatable content process.",
    card: "Turn your expertise into a repeatable content process.",
    title: "LinkedIn Content Automation | Pluto Theory",
    desc: "Bring your experience and point of view. Pluto Theory turns them into a repeatable LinkedIn content process: research, drafts, a review queue and scheduling.",
    eyebrow: "LinkedIn content automation",
    h1: "Keep your LinkedIn presence moving.",
    sub: "Bring your experience and point of view. Pluto Theory helps turn them into a repeatable LinkedIn content process.",
    problem: "You know a consistent presence matters. But every week starts from a blank page, and the post you meant to write becomes the post you will write next week.",
    connect: ["Your role, experience and point of view", "Proof: results, stories and examples you are happy to share", "Brand and tone preferences", "Access needed for supported scheduling features"],
    receive: ["Relevant topic ideas based on your expertise", "Post drafts in your voice, ready to review", "An upcoming content calendar", "Performance summaries where available"],
    control: ["Every post is approved by you", "Topics you want covered or avoided", "Which supported features are switched on"],
    steps: [["Gather", "Your expertise, notes and proof become a content source."], ["Draft", "Posts are drafted and placed in your review queue."], ["Schedule", "Approved posts are scheduled through supported routes."]],
    includes: ["Positioning inputs and profile copy suggestions", "Topic research", "Post drafts in your voice", "A review and approval queue", "Supported scheduling", "Performance summaries"],
    limits: ["LinkedIn restricts third-party automation of activity on its site. We do not automate browsing, mass connection requests or personal conversations.", "Personal profiles and company pages have different supported features. We confirm which apply to you.", "Drafts are a starting point. Your review keeps them accurate and yours."],
    studio: "Need a profile rewrite, a photoshoot or a sharper personal brand? That is studio work, and we can help.",
    preview: "linkedin",
    faqs: [
      ["How can a founder automate LinkedIn content?", "Pluto Theory's LinkedIn content automation turns your expertise, notes and stories into topic ideas, post drafts in your voice, a content calendar and a review queue. Every post is approved by you before it is scheduled through supported routes. It does not send connection requests or messages. It is in early access, and pricing is shared on a demo."],
      ["Will it post as me without asking?", "No. Every post goes through your review queue first."],
      ["Does it send connection requests or messages?", "No. LinkedIn does not allow that kind of automation, and it is not part of this product."],
      ["How do the drafts sound like me?", "They start from your own notes, stories and opinions, and get better as you edit and approve them."]
    ]
  },
  {
    slug: "instagram", name: "Instagram content", icon: "insta", goal: "discover", status: "early", feature: false,
    short: "Assets, captions, reviews and scheduling together.",
    card: "Bring assets, captions, reviews and scheduling together.",
    title: "Instagram Marketing Automation | Pluto Theory",
    desc: "Move from scattered ideas and assets to a clear Instagram content queue, with captions, reviews and supported publishing connected.",
    eyebrow: "Instagram content automation",
    h1: "Keep your Instagram organised and consistent.",
    sub: "Move from scattered ideas and assets to a clear content queue, with captions, reviews and supported publishing connected.",
    problem: "The photos are in one folder, the ideas are in your notes and the captions get written at 11pm. The result is a feed that posts when someone remembers.",
    connect: ["Business details and brand preferences", "Your photos and videos, or access to a separately scoped shoot", "Accurate product information", "A professional Instagram account for supported publishing"],
    receive: ["A planned content queue", "Captions drafted for each post", "Items ready for your review", "Scheduled and published status, with clear exceptions"],
    control: ["Every post and caption is approved by you", "Which formats are scheduled", "When and how often you post"],
    steps: [["Plan", "Ideas and assets become a planned content queue."], ["Caption & review", "Captions are drafted and everything waits for your approval."], ["Publish", "Approved posts are scheduled through supported publishing."]],
    includes: ["Content planning from your assets", "Caption drafts", "A review queue", "Supported scheduling and publishing", "Simple performance reporting"],
    limits: ["Automation cannot film your real product or create authentic customer testimonials. It works from the material you supply.", "Supported publishing requires a professional account and only covers the formats we list.", "Shoots and manual creative production are studio work, scoped separately."],
    studio: "No usable photos yet? Our studio team runs product shoots and creative production.",
    preview: "instagram",
    faqs: [
      ["Does it create my photos?", "No. It organises and publishes the material you supply. If you need new photos or video, our studio can scope a shoot."],
      ["Which post formats are supported?", "We confirm the supported formats for your account before you subscribe."],
      ["When will this be available?", "It is in early access. Request a demo and we will show you where it stands and what it supports today."]
    ]
  },
  {
    slug: "performance-marketing", name: "Performance marketing", icon: "perf", goal: "enquiries", status: "early", feature: false,
    short: "Campaign data, checks and next decisions.",
    card: "Bring campaign information, checks and next actions together.",
    title: "Performance Marketing Automation | Pluto Theory",
    desc: "Bring campaign information, routine checks and next actions into a repeatable process, so your team spends less time assembling the picture.",
    eyebrow: "Performance marketing automation",
    h1: "Keep campaign work and decisions in view.",
    sub: "Bring campaign information, routine checks and next actions into a repeatable process, so your team spends less time assembling the picture.",
    problem: "Every Monday someone exports the numbers, builds the same report and tries to spot what changed. The decisions get made late, if at all.",
    connect: ["Your advertising accounts", "Goals and what counts as a conversion", "Available creative", "Authorised budget limits"],
    receive: ["Campaign status and spend in one view", "Flagged exceptions: overspend, drops, broken tracking", "Suggested next actions with reasons", "A history of approved changes"],
    control: ["Whether the plan reports, recommends or changes campaigns", "Budget limits and who authorises spend", "Which changes need approval"],
    steps: [["Collect", "Campaign data is gathered into one consistent view."], ["Check", "Routine checks flag exceptions and opportunities."], ["Decide", "Suggested actions wait for your approval, with a record of every change."]],
    includes: ["Connected campaign reporting", "Routine checks and exception alerts", "Creative test organisation", "Suggested changes with reasons", "Approved changes applied where supported, within your limits"],
    limits: ["Advertising spend is separate from the subscription.", "Clicks alone do not prove business results. We report on qualified outcomes and the quality of your conversion data.", "Each plan states clearly whether it reports, recommends or changes campaigns."],
    studio: "Need ad creative made? Our studio team produces campaign assets and shoots.",
    preview: "performance",
    faqs: [
      ["What is performance marketing automation?", "It is a repeatable process that gathers your campaign data, runs routine checks for problems such as overspend, drops or broken tracking, and suggests next actions with reasons. You approve the decisions. It does not replace judgement about your business."],
      ["Will it spend my money?", "Only within limits you authorise, and only on plans that include making changes. Many teams start with reporting and recommendations."],
      ["Is ad spend included?", "No. Your advertising budget is always separate from the subscription."],
      ["When will this be available?", "It is in early access. Request a demo to see what it supports today."]
    ]
  },
  {
    slug: "pr", name: "PR workflow", icon: "pr", goal: "discover", status: "early", feature: false,
    short: "Opportunities, angles and next steps.",
    card: "Find opportunities, prepare angles and track next steps.",
    title: "PR Workflow Automation | Pluto Theory",
    desc: "Find relevant PR opportunities, prepare a credible story and keep track of the next step. A PR process that continues beyond a one-off idea.",
    eyebrow: "PR workflow automation",
    h1: "Give your PR opportunities a process.",
    sub: "Find relevant opportunities, prepare a credible story and keep track of the next step. Build a PR process that continues beyond a one-off idea.",
    problem: "There is a story in your business. But spotting the right moment, preparing the angle and following up never quite fits into the week.",
    connect: ["Verified business facts and proof", "Spokesperson information", "Newsworthy developments as they happen", "Any approved outreach rules"],
    receive: ["Relevant opportunities, with reasons for the fit", "Sources and media research", "Story angles and pitch drafts", "Status and next actions for every opportunity"],
    control: ["Every pitch is approved before it goes anywhere", "Which outlets and topics are in scope", "Who is the spokesperson"],
    steps: [["Monitor", "Selected sources are watched for relevant opportunities."], ["Prepare", "Angles and pitch drafts are prepared from your verified facts."], ["Track", "Approved activity and follow-ups are recorded in one place."]],
    includes: ["Monitoring of selected sources", "Opportunity matching with reasons", "Media research", "Angles and pitch drafts", "Follow-up tracking"],
    limits: ["Coverage, interviews and journalist responses are editorial decisions. No product controls them.", "Pitches only use facts you have verified.", "Hands-on outreach and relationship building are studio work."],
    studio: "Want people to run the outreach and build media relationships? Our studio PR team can take it on.",
    preview: "pr",
    faqs: [
      ["What is PR workflow automation?", "It is the process side of PR, run with automation: watching selected sources for relevant opportunities, preparing story angles and pitch drafts from your verified facts, and tracking the next step for each one. Every pitch is approved by you before it goes anywhere. The automation is in early access."],
      ["Do you guarantee coverage?", "No. Journalists decide what they cover. We make sure good opportunities are spotted and well prepared."],
      ["Who sends the pitches?", "You, or our studio PR team if you add hands-on support. Nothing goes out without approval."],
      ["Is this the same as hiring a PR agency?", "It is the process part of PR, automated. The relationship part is people work, which our studio can add."]
    ]
  },
  {
    slug: "websites", name: "Websites & landing pages", icon: "web", goal: "enquiries", status: "early", feature: false,
    short: "Pages connected to your enquiry process.",
    card: "Create and maintain useful pages, then connect their enquiries to the next step.",
    title: "Website & Landing Page Automation | Pluto Theory",
    desc: "Create and maintain useful marketing pages from approved inputs, then connect the enquiries they generate to the next step in your lead and CRM process.",
    eyebrow: "Website & landing page automation",
    h1: "Make your website part of the marketing system.",
    sub: "Create and maintain useful marketing pages, then connect the enquiries they generate to the next step.",
    problem: "Your website was finished once. Since then the offers have changed, the pages have not, and the enquiry form sends emails into an inbox nobody owns.",
    connect: ["Approved business inputs and offers", "Your site platform, where supported", "Brand assets and templates", "Where enquiries should go next"],
    receive: ["Page previews before anything goes live", "Maintained content on selected pages", "Enquiry forms connected to your lead process", "Publishing status for every change"],
    control: ["Every page and change is previewed and approved", "Which pages the automation maintains", "Where enquiries are routed"],
    steps: [["Create", "Pages are built from approved inputs and templates."], ["Connect", "Enquiry forms are wired into your lead and CRM process."], ["Maintain", "Selected content stays current, with every change previewed first."]],
    includes: ["Landing pages from approved inputs", "Maintenance of selected content", "Enquiry form connections", "Hand-off into lead and CRM automations", "Previews and approvals for every change"],
    limits: ["Initial site creation, ongoing changes, hosting and maintenance are separate parts of the offer. Each plan says which are included.", "Supported site platforms are confirmed before you subscribe.", "Highly bespoke design is studio work."],
    studio: "Need a fully bespoke website or brand identity? Our studio team designs and builds those.",
    preview: "web",
    faqs: [
      ["Do you host the website?", "Hosting is a separate line in the offer. We will tell you clearly whether it is included in your plan."],
      ["Can it work with my existing site?", "If your platform is supported. We confirm that during the demo."],
      ["What if I want a completely custom design?", "That is studio work. We can design the site and then keep it maintained with the automation."]
    ]
  }
];

// Products with their own website: shown in the catalogue, menu and footer, linking out instead of to a page here.
PRODUCTS.push({
  slug: "phello", name: "phello", icon: "phello", goal: "enquiries", status: "early", feature: false,
  external: "https://www.phello.si/",
  kicker: "A Pluto Theory product · AI voice agent",
  tagline: "From hello to booked.",
  short: "Our AI voice agent for your business phone.",
  card: "Our AI voice agent for your business phone. It answers, books and follows up on calls, day or night, and hands over to your team with notes when a call needs a person."
});
