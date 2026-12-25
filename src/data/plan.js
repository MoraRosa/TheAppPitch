// ─── BUSINESS PLAN CONTENT ────────────────────────────────────────────────────
// Single source of truth: all names/numbers come from config.js
// To rename the app, update COMPANY.name in config.js, it updates everywhere.

import { COMPANY, FOUNDER_INFO, TRACTION, PRICING, MARKET, STAGES, FUNDING, UNIT_ECON, PLATFORM } from './config.js';
import { TRIAL, COMPETITOR_WATCH } from './facts.js';

const usd = n => `$${Math.round(n).toLocaleString()}`;
const [ST1, ST2, ST3] = STAGES;
const n = v => v.toLocaleString();

export const PLAN_SECTIONS = [
  {
    id: "executive-summary",
    number: "01",
    title: "Executive Summary",
    get content() {
      return `${COMPANY.name} is a Canadian platform that gives micro businesses everything they need to get booked and get paid in one place: a website, online booking with deposits, a shop with shipping, payments, invoices, a customer list and a free Beacon digital card, all on one login.

${COMPANY.name} serves micro businesses of every kind: senior care, babysitters, dog walkers, massage therapists, nail techs, hairstylists, painters, roofers, landscapers, bakers and more. Most of them run their business through DMs, texts and cash today. A single booking takes several messages back and forth, and getting paid can take weeks.

${COMPANY.name} is live, built by a solo Canadian founder. ${TRACTION.activeUsers} businesses have signed up, ${TRACTION.paidUsers} pay for a plan, and subscription revenue is ${usd(TRACTION.mrr)} per month. For the paying merchants, the time from first contact to getting paid fell from about two weeks to 18 minutes. That is an early signal, not yet a proven conversion rate.`;
    },
  },

  {
    id: "company-description",
    number: "02",
    title: "Company Description",
    get blocks() { return [
      { type: 'text', text: `${COMPANY.name} is a Canadian-built, Alberta-founded SaaS company that gives micro businesses one simple place to get booked, sell and get paid. It is live, with ${TRACTION.activeUsers} active users, and ${TRACTION.paidUsers} paying merchants.` },
      { type: 'label', text: 'Mission' },
      { type: 'callout', text: `To give every micro business owner a business that runs without them chasing DMs, texts and payments, so they can spend their time on the work they are good at.` },
      { type: 'label', text: 'Vision' },
      { type: 'callout', text: `A Canada where every independent business owner has access to enterprise-grade tools, and the playing field between the solo founder and the funded company is finally level.` },
      { type: 'label', text: 'Who We Serve' },
      { type: 'text', text: `Micro businesses of every kind, usually one to five people: senior care, babysitters, dog walkers, massage therapists, nail techs, hairstylists, painters, roofers, landscapers, cleaners, bakers and other home food sellers, and online shops. Some sell services, some sell products, and many do both.` },
      { type: 'label', text: 'What Need We Satisfy' },
      { type: 'text', text: `Most micro businesses run on DMs, texts and cash. A booking takes several messages, prices are \"DM for price\", and payment arrives days or weeks later, if at all. The owners who do try software end up stitching several tools together, or give up on a website they could not finish. ${COMPANY.name} replaces that with one link where customers book, buy and pay, set up for an owner who is not technical.` },
    ]; },
  },

  {
    id: "problem",
    number: "03",
    title: "The Problem",
    get content() {
      return `Micro business owners are brutalized by the way they have to run their business today. A customer finds them on Instagram, Facebook or a flyer, then the back-and-forth starts: what are your prices, are you free Saturday, where are you, how do I pay. A single booking can take three or four messages, so ten clients means about thirty messages that should never have been needed. Every unanswered message is a lost customer.

Getting paid is just as slow. Owners chase e-transfers and cash, and for the merchants now on ${COMPANY.name}, the time from first contact to getting paid used to be about two weeks.

The tools that exist were built for someone else. Website builders, store platforms and DM automation each solve one piece, cost a monthly fee each, and expect a technical owner to connect them. Many micro business owners try, stall on setting up a website, and go back to DMs.`;
    },
  },

  {
    id: "solution",
    number: "04",
    title: "The Solution",
    get content() {
      return `One link. One login. Booked and paid without the back-and-forth.

When an owner signs up for ${COMPANY.name}, they get a website on their own address, with their services, prices and products in one place. Customers pick a time, pay a deposit or buy, and the owner gets the booking and the money, with no DMs needed.

What is live today: a website with ${PLATFORM.themes} designs to choose from; online booking with deposits; a shop with shipping labels; payments through Stripe; invoices; customers and orders in one list; custom domains; and the free Beacon card, a digital business card with a QR code that every owner can hand out.

The owner turns on only what their business needs. A dog walker uses bookings, a baker uses the shop, and a painter uses invoices, all on the same login.`;
    },
  },

  {
    id: "products-services",
    number: "05",
    title: "Products & Services",
    get blocks() { return [
      { type: 'text', text: `${COMPANY.name} is a subscription-based SaaS platform. Merchants pay a monthly fee for access to the full module suite. There is no physical product, the service is the software.` },
      { type: 'label', text: 'What Makes It Unique' },
      { type: 'text', text: `Website builders, booking tools, store platforms and DM automation each cover one piece. ${COMPANY.name} puts the website, bookings, shop, payments, invoices and customers on one login and one database, so there is nothing to connect. Each of the ${PLATFORM.themes} website designs is built for owners who are not technical, so the site looks finished on day one.` },
      { type: 'label', text: 'How It Will Be Used' },
      { type: 'text', text: `Merchants access ${COMPANY.name} through a web browser on desktop or mobile. Buyers access the merchant's public storefront through a custom-branded URL. No app install required for either party. Merchants configure their store once and operate continuously from the dashboard.` },
      { type: 'label', text: 'How Price Is Established' },
      { type: 'text', text: `Pricing is based on a tiered subscription model anchored to competitor pricing and the value of tools replaced. There is a free plan with minimal storage, and paid plans of Starter ${PRICING.starter}, Grow ${PRICING.growth}, and Pro ${PRICING.pro} per month. The Free plan has no time limit, so owners can explore without a timer before choosing Starter; Grow and Pro also include a ${PRICING.trialDays}-day free trial. Plans are set against the cost of the separate tools a merchant would otherwise stack together. The first paying merchants are the first real validation of that pricing.` },
      { type: 'label', text: 'Competitive Advantages' },
      { type: 'bullets', items: [
        `One link for booking, buying and paying, which ends the DM back-and-forth`,
        `Website, bookings, shop, payments and invoices on one login, where competitors cover one piece each`,
        `Set up for non-technical owners, with designs that look finished from day one`,
        `A free Beacon card that brings owners in before they pay`,
        `Canadian-built, resonates with local small business identity`,
        `Founder is a primary user (operates Lumina), product decisions come from lived experience`,
        `AI-native architecture, external API access ready for AI agent integration from day one`,
      ]},
      { type: 'label', text: 'Copyrights & IP' },
      { type: 'text', text: `All source code is proprietary and privately held. The ${COMPANY.name} name and brand are unregistered trademarks at this stage. Trademark registration will be pursued at federal incorporation. The competitive moat is execution and product depth.` },
    ]; },
  },

  {
    id: "icp",
    number: "06",
    title: "Ideal Customer Profile",
    get blocks() { return [
      { type: 'callout', text: `${COMPANY.name}'s ideal customer is a non-technical owner of a micro business, of any kind, who runs it through DMs and texts today and wants customers to book and pay without the back-and-forth.` },
      { type: 'text', text: `This is the customer ${COMPANY.name} is built for, and the one the MVP already supports. All ${TRACTION.activeUsers} people who have signed up fit this profile, and everyone who has shown interest so far is non-technical. Everyone on a paid plan came to ${COMPANY.name} because of the problem below.` },
      { type: 'rows', items: [
        { title: 'Who',                 text: 'Non-technical owners of micro businesses of every kind (senior care, babysitting, dog walking, massage, nails, hair, painting, roofing, landscaping, baking and more), 1 to 5 people, in Canada, starting in Calgary and Alberta.' },
        { title: 'Role',                text: 'The owner, who also runs the website, orders, email and bookkeeping.' },
        { title: 'Trigger',             text: 'Too many DMs per booking, slow payment, or a website they could not finish.' },
        { title: 'Pain',                text: 'Bookings and payments handled by hand through DMs, texts, e-transfers and cash.' },
        { title: 'Current alternative', text: 'Instagram and Facebook DMs, texts, Facebook Marketplace, link-in-bio pages, or a half-built Wix or Shopify site.' },
        { title: 'Fit signals',         text: 'Says \"DM to book\" or \"DM for price\", sells at markets or door to door, or has tried and stalled on building a website.' },
        { title: 'Not a fit today',     text: 'Technical owners, who feel little pain juggling several tools; businesses with 20 or more staff; and enterprise.' },
      ] },
    ]; },
  },

  {
    id: "market",
    number: "07",
    title: "Market Opportunity",
    get blocks() { return [
      { type: 'text', text: `Canada has ${MARKET.canadianSmallBiz} ${MARKET.canadianSmallBizNote}, which is ${MARKET.canadianSmallShare} of all Canadian employer businesses (ISED, Key Small Business Statistics 2025). It also has ${MARKET.canadianNonEmployer} ${MARKET.canadianNonEmployerNote} (Statistics Canada, December 2024). Alberta has ${MARKET.albertaSmallBiz} small employer businesses. The United States has ${MARKET.usSmallBiz} small businesses, ${MARKET.usNonEmployerNote} (SBA Office of Advocacy, 2026).` },
      { type: 'text', text: `About ${n(MARKET.targetIndustries)} Canadian small employer businesses sit in the industries ${COMPANY.name} serves: professional, scientific and technical services, health care and social assistance, personal and other services, retail trade, manufacturing, and arts and recreation. This is an upper bound by industry, not a count of businesses that fit exactly, and it leaves out sole operators. About ${MARKET.onlineSellingShare} of Canadian small businesses reported online sales in ${MARKET.onlineSellingYear} (Statistics Canada). The closest published software category, global e-commerce platforms, is estimated at ${MARKET.globalPlatform2025} in 2025, growing to ${MARKET.globalPlatform2030} by 2030 (MarketsandMarkets); analyst firms define this market differently, so treat it as one estimate. As a sense of scale, third-party trackers count roughly ${MARKET.shopifyCanadaLow} to ${MARKET.shopifyCanadaHigh} active Shopify stores in Canada (StoreLeads); the Stage 3 goal of ${n(ST3.payingUsers)} paying merchants would be about 2% to 3% of that.` },
      { type: 'text', text: `${COMPANY.name} does not need a large share of this market. The growth plan is stage-based: Stage 1 is ${n(ST1.payingUsers)} paying merchants, Stage 2 is ${n(ST2.payingUsers)}, and Stage 3 is ${n(ST3.payingUsers)}, under 1% of the industry group above. At Stage 3, ${n(ST3.payingUsers)} paying merchants is ${usd(ST3.arrLow)} to ${usd(ST3.arrHigh)} in annual recurring revenue (modelled, at ${usd(PRICING.arpu)} to ${usd(PRICING.arpuMix)} average revenue per merchant per month).` },
    ]; },
  },

  {
    id: "model",
    number: "08",
    title: "Business Model",
    get content() {
      return `Primary revenue comes from subscription plans: a Free plan with minimal storage, then Starter at ${PRICING.starter} per month, Grow at ${PRICING.growth} per month, and Pro at ${PRICING.pro} per month. The Free plan has no time limit and is how most owners try ${COMPANY.name}; Grow and Pro also include a ${PRICING.trialDays}-day free trial. Subscription revenue today is ${usd(TRACTION.mrr)} per month from ${TRACTION.paidUsers} paying merchants.

Secondary revenue comes from a platform fee on sales processed through Stripe Connect (${PRICING.transactionFee}), which aligns platform revenue directly with merchant success. Transaction fees are live and tracked separately from subscriptions.

Future revenue streams include a premium theme marketplace, a third-party app ecosystem with commission, and white-label licensing for agencies and operators.

Unit economics (modelled, not measured): average revenue per merchant is ${usd(UNIT_ECON.arpu)} per month today, or about ${usd(UNIT_ECON.arpuMix)} on an illustrative 60/30/10 mix of Starter, Grow, and Pro. At 5% monthly churn, lifetime value is about ${usd(UNIT_ECON.ltv)} to ${usd(UNIT_ECON.ltvMix)} on a revenue basis. Customer acquisition cost is not yet measured because there is no paid acquisition. Our targets are an LTV to CAC ratio of at least ${UNIT_ECON.targets.ltvCacMin} to 1 and a CAC payback inside ${UNIT_ECON.targets.paybackMonthsMax} months.`;
    },
  },

  {
    id: "competition",
    number: "09",
    title: "Competitive Landscape",
    get blocks() { return [
      { type: 'text', text: `${COMPANY.name}'s real competition is the way micro businesses work today: DMs, texts, cash and e-transfers. The software rivals each solve one piece of that.` },
      { type: 'text', text: `Durable is the closest all-in-one rival for service businesses: an AI website with a simple CRM and bookings, but no shop, shipping or invoices. ManyChat automates DM replies on Instagram and other apps, but customers still end up booking and paying by hand. Link-in-bio and contact-card tools such as Everstall and Beacons give a free page or card, then stop there. Large platforms like Shopify and Squarespace are built for owners who are ready to manage a store, not for a dog walker or a nail tech.` },
      { type: 'text', text: `${COMPANY.name}'s advantages: one link where customers book, buy and pay; website, bookings, shop, payments and invoices on one login; set up for non-technical owners; and a free Beacon card that brings owners in before they pay.` },
      { type: 'label', text: 'Competitor Watch' },
      { type: 'competitors', items: COMPETITOR_WATCH },
    ]; },
  },

  {
    id: "competitive-weaknesses",
    number: "09b",
    title: "Competitive Weaknesses & Mitigation",
    get blocks() { return [
      { type: 'text', text: `Every early-stage SaaS product carries structural disadvantages. The following is an honest assessment of ${COMPANY.name}'s current weaknesses and the specific strategy for overcoming each.` },
      {
        type: 'weakness',
        title: 'Very early traction',
        challenge: `${COMPANY.name} has ${TRACTION.paidUsers} paying merchants and ${usd(TRACTION.mrr)} in monthly subscription revenue. ${TRACTION.paidUsers} of ${TRACTION.activeUsers} active users converting is an early signal, not a proven conversion rate.`,
        mitigation: `The plan is stage-based: reach ${n(ST1.payingUsers)} paying merchants, then ${n(ST2.payingUsers)}, then ${n(ST3.payingUsers)}. Each stage produces real conversion, churn, and acquisition-cost data before the next one is funded. Revenue is a milestone, not an assumption.`,
      },
      {
        type: 'weakness',
        title: 'No strong brand identity',
        challenge: `The company has just renamed to ${COMPANY.name}, with a new logo, colours and mascot. The name is still unknown.`,
        mitigation: `Short videos on social media every week, live merchant sites as proof, and in-person demos to groups that serve micro businesses. Branding is one of the first hires planned at Stage 3.`,
      },
      {
        type: 'weakness',
        title: 'Single founder, operational concentration risk',
        challenge: `All product development, design, operations, and customer support currently rests with one person.`,
        mitigation: `The technical architecture is built for handoff, documented, modular, and API-first. The first hires (marketing and branding, then engineering and customer success) follow Stage 3 and are funded from the investment round. An advisory board is being established to provide strategic continuity.`,
      },
      {
        type: 'weakness',
        title: 'Limited marketing reach',
        challenge: `${COMPANY.name} is an unknown brand entering a market where Shopify and Squarespace have years of brand equity, and there is no paid marketing yet.`,
        mitigation: `The go-to-market strategy is deliberately narrow: micro businesses in Calgary and Alberta first, met in person. Word-of-mouth within tight craft and small business communities travels faster than paid advertising. Live merchant sites are the primary proof in Year 1.`,
      },
      {
        type: 'weakness',
        title: 'Funding not yet secured',
        challenge: `Development has been self-funded. Limited runway for extended growth at the current pace.`,
        mitigation: `Operating costs are minimal (solo founder, existing infrastructure subscriptions). The raise is ${usd(FUNDING.currentGrant.amount)} in grants plus ${usd(FUNDING.seedRound.min)} from investors, sized to reach Stage 3. The funding requirement is time-bound, not structural.`,
      },
    ]; },
  },

  {
    id: "swot",
    number: "09c",
    title: "SWOT Analysis",
    get blocks() { return [
      { type: 'text', text: `Strengths and Weaknesses are internal. Opportunities and Threats are external. This reflects ${COMPANY.name}'s position at MVP stage, a live product with its first paying merchants.` },
      {
        type: 'swot',
        strengths: [
          `Founder operates Lumina, is a primary user of the platform`,
          `Full-stack capability: React, Supabase, Stripe, multi-tenant SaaS architecture`,
          `Deep customer empathy built from lived experience, not assumption`,
          `Live product: ${TRACTION.activeUsers} active users, ${TRACTION.paidUsers} paying merchants, ${usd(TRACTION.mrr)} MRR`,
          `Canadian-built and Alberta-based, aligned with local small business identity`,
          `Low overhead: solo founder, fast iteration cycle`,
        ],
        weaknesses: [
          `New brand (${COMPANY.name}), not yet known`,
          `Very early traction: ${TRACTION.paidUsers} paying merchants is a signal, not a proven conversion rate`,
          `Single founder, operational concentration risk`,
          `No dedicated sales, marketing, or support function`,
          `Limited brand awareness and no paid marketing yet`,
          `No external funding secured`,
        ],
        opportunities: [
          `Canadian small business digital adoption accelerating post-pandemic`,
          `Government grants available (CDAP, Alberta Innovates, Business Link)`,
          `Shopify price increases creating merchant dissatisfaction`,
          `Underserved: micro businesses running on DMs, with no platform built for them`,
          `Growing number of self-employed and side businesses in ${COMPANY.location.split(',')[1]?.trim() || 'Alberta'}`,
          `AI-enhanced features represent a clear product roadmap advantage`,
        ],
        threats: [
          `Shopify and Squarespace have significantly larger development resources`,
          `A new brand has to earn trust in a crowded market`,
          `Market education required, customers may not know a better option exists`,
          `Potential for well-funded competitor to enter the same niche`,
          `Dependency on third-party infrastructure (Supabase, Stripe)`,
        ],
      },
    ]; },
  },

  {
    id: "marketing",
    number: "10",
    title: "Marketing & Sales Strategy",
    get content() {
      return `So far, every paying merchant was found in person: at markets, door to door, through networking and at a YWCA demo, alongside more than 300 cold DMs and cold calls. Showing the product in person converts best (about 1 in 6 in a recent week), and no paid marketing has been used.

Stage 1 targets ${n(ST1.payingUsers)} paying merchants. The main channel is presenting to groups that already gather micro businesses, such as market organizers, business cohorts and community organizations in Calgary and nearby, plus live merchant sites and testimonials as proof. The pitch leads with the result: customers book and pay without the DMs, and the time to get paid fell from about two weeks to 18 minutes.

Stage 2 targets ${n(ST2.payingUsers)} paying merchants through short videos on Instagram, TikTok and other networks showing real micro businesses (a nail tech, a landscaper, a cleaner), the free Beacon card as a way in, and referrals from happy merchants.

Stage 3 targets ${n(ST3.payingUsers)} paying merchants through paid ads on Meta and Google once the numbers are proven: cost to win a customer, lifetime value and churn from real data. Marketing and branding hires follow Stage 3.`;
    },
  },

  {
    id: "operations",
    number: "11",
    title: "Operations",
    get blocks() { return [
      { type: 'label', text: 'Service Delivery' },
      { type: 'text', text: `${COMPANY.name} is a SaaS product delivered through a web browser and cross-platform mobile application. No physical production, inventory, or logistics. Available 24/7, hosted on cloud infrastructure. New merchants self-onboard through a guided setup flow. The founder provides direct onboarding support to early merchants via email and video call. At scale, onboarding will be automated through in-app tutorials and a knowledge base.` },
      { type: 'label', text: 'Staffing' },
      { type: 'text', text: `Current stage: single founder handles all product development, design, customer support, and business operations, sustainable through Stage 1 and into Stage 2. First planned hires follow Stage 3 (${n(ST3.payingUsers)} paying merchants): marketing and branding first, then engineering and customer success, funded by the investment round.` },
      { type: 'label', text: 'Distribution' },
      { type: 'text', text: `Direct to merchants via the web application at ${COMPANY.url}. No intermediary or reseller. Year 1 acquisition channels: in-person demos and presentations to micro business groups, referrals from live merchants, short videos on social media, organic search, and Alberta markets.` },
      { type: 'label', text: 'Legal Structure' },
      { type: 'text', text: `${COMPANY.legalStructure}. Federal incorporation under the Canada Business Corporations Act planned at or before public launch, providing liability protection, a cleaner structure for future investment, and the ability to enter contracts independently of the founder.` },
      { type: 'label', text: 'Licenses, Tax & Compliance' },
      { type: 'text', text: `No product-specific license required for SaaS software in Alberta or federally. GST/HST number required once revenue exceeds $30,000 CAD annually, to be obtained at incorporation. Federal and provincial corporate income tax filed under CRA T2 return post-incorporation.` },
      { type: 'label', text: 'Insurance' },
      { type: 'text', text: `Professional liability (errors and omissions) insurance at launch. Cyber liability insurance at the 100-merchant milestone. Both standard requirements for SaaS businesses handling merchant payment data.` },
      { type: 'label', text: 'Technology Infrastructure' },
      { type: 'text', text: `Built on Supabase (PostgreSQL database, authentication, storage), Fly.io (application servers), Cloudflare, and Stripe Connect (payment processing). The codebase is maintained in a private GitHub repository with automated deployment pipelines.` },
      { type: 'label', text: 'Suppliers and Dependencies' },
      { type: 'rows', items: [
        { title: 'Stripe Connect', text: 'Payment processing and merchant payouts.' },
        { title: 'Supabase',       text: 'Database, authentication and file storage.' },
        { title: 'Fly.io',         text: 'Application servers.' },
        { title: 'Cloudflare',     text: 'Domains and caching.' },
        { title: 'Anthropic',      text: 'AI models used to help build and maintain the software.' },
      ] },
      { type: 'label', text: 'Customer Service and Refund Policy' },
      { type: 'bullets', items: [
        'The Free plan never expires. Storage is capped, so owners can explore the features and set up a landing page before paying.',
        `The ${TRIAL.plans.join(' and ')} plans start with a ${TRIAL.days}-day free trial.`,
        'Merchants can cancel at any time. The plan stays active until the end of the period already paid for, and no further charge is made.',
        'Subscription payments are not refunded in the usual course. Refunds are made where there is a clear reason, such as a duplicate charge.',
        'Merchants own their data and can export it.',
      ] },
    ]; },
  },

  {
    id: "management",
    number: "12",
    title: "Management & Ownership",
    get blocks() { return [
      { type: 'label', text: 'Founder' },
      { type: 'text', text: `${FOUNDER_INFO.name}, ${FOUNDER_INFO.title}. Sole owner, 100% equity. Responsible for all product architecture, development, design, operations, and business strategy. Also operates Lumina, a live e-commerce business that serves as the primary testbed and proof of concept for ${COMPANY.name}'s feature set.` },
      { type: 'label', text: 'Legal Structure & Ownership' },
      { type: 'text', text: `${COMPANY.legalStructure}. 100% owned by ${FOUNDER_INFO.name}. No external shareholders, partners, or equity agreements at this stage.` },
      { type: 'label', text: 'Professional Resource Team' },
      { type: 'bullets', items: [
        `Entrepreneurship program team, provided business plan framework and ongoing mentorship`,
        `Independent mentors with experience in small business development and technology entrepreneurship`,
        `Business Link Alberta, accessed for market research, secondary data, and advisory services`,
        `Accountant / bookkeeper (to be engaged at incorporation)`,
        `Legal counsel (to be engaged at incorporation for corporate structure and terms of service)`,
      ]},
      { type: 'label', text: 'Planned Team Additions' },
      { type: 'text', text: `After Stage 3 (${n(ST3.payingUsers)} paying merchants): marketing and branding first, then engineering and customer success, funded by the investment round. At US market entry: US-based business development lead.` },
    ]; },
  },

  {
    id: "traction",
    number: "13",
    title: "Traction",
    get content() {
      return `The product is live at MVP, and the first official user joined on September 2, 2026. ${TRACTION.activeUsers} users are actively using the platform and ${TRACTION.paidUsers} have converted to paid, for ${usd(TRACTION.mrr)} in monthly subscription revenue. ${TRACTION.paidUsers} of ${TRACTION.activeUsers} is an early signal, not a conversion rate. Transaction fees are on and tracked separately. No paid marketing has been used.

Every paying merchant came from meeting in person, and each one had tried and struggled to set up a website before. For them, the time from first contact to getting paid fell from about two weeks to one hour, and then to 18 minutes.

What is live: websites with ${PLATFORM.themes} designs, online booking with deposits, a shop with cart, checkout and shipping labels, Stripe Connect payments, invoices, customers and orders, custom domains, blog, reviews, FAQ, and the free Beacon card.`;
    },
  },

  {
    id: "roadmap",
    number: "14",
    title: "Product Roadmap",
    content: `Live now: website and shop, bookings with deposits, payments, shipping labels, custom domains, the free Beacon digital card, and 11 website themes, all live on ${COMPANY.name}.

Growth stages (paying merchants): Stage 1 is ${n(ST1.payingUsers)}, Stage 2 is ${n(ST2.payingUsers)}, Stage 3 is ${n(ST3.payingUsers)}, and then we hire for marketing and branding.

Next: Connect, so customers can book and buy straight from DMs, WhatsApp and Instagram; a social content calendar for merchants; Compass for running a small team; and the Market Report (planned, not built), a free public site where people find craft, farmers and holiday markets near them and vendors leave honest reports backed by proof they were there. Markets are listed widely and marked verified through vendor reports or a vetted organizer; paying never hides a bad report. Market vendors are exactly the micro businesses ${COMPANY.name} serves, so it doubles as a way in. Booking booths through it comes later, once Events is built.

Later: an agent for every business that books, sells and follows up on its own; Amazon and Walmart for online sellers; and a mobile app with point of sale.`,
  },

  {
    id: "ask",
    number: "15",
    title: "Funding Requirements",
    get blocks() { return [
      { type: 'label', text: `The Raise, ${usd(FUNDING.currentGrant.amount)} in Grants + ${usd(FUNDING.seedRound.min)} from Investors` },
      { type: 'text', text: `Grants of ${usd(FUNDING.currentGrant.amount)}: ${FUNDING.currentGrant.goal}. Planned use: ${FUNDING.currentGrant.breakdown.map(b => `${b.label.toLowerCase()} ${usd(b.amount)}`).join(', ')}.` },
      { type: 'text', text: `Investment of ${usd(FUNDING.seedRound.min)}: ${FUNDING.seedRound.goal}. Illustrative split: ${FUNDING.seedRound.breakdown.map(b => `${b.label.toLowerCase()} ${b.pct}% (${usd(b.amount)})`).join(', ')}.` },
      { type: 'label', text: 'Long-Term Financing Plan' },
      { type: 'text', text: `Revenue-funded growth from subscriptions and transaction fees, with a possible later round to fund US market entry and AI feature development. ${FOUNDER_INFO.name} retains majority ownership through all funding stages.` },
    ]; },
  },

];
