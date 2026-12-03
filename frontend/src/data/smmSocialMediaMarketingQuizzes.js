/** Authored quizzes from KYK SMM — Social Media Marketing module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const PS_INTRO = [
  q(
    "t01-v01-q1",
    "According to modern platform theory (Bruche, 2022; Parker et al., 2016), how does the value creation model of a digital platform fundamentally differ from a traditional vertically integrated 'pipeline' firm?",
    [
      "Pipeline firms only operate online, whereas platform firms require physical brick-and-mortar storefronts.",
      "Traditional pipelines linearize value creation by purchasing inputs and adding value in internal stages, whereas digital platforms 'invert the firm' by enabling value-creating interactions between external producers and consumers without owning the physical assets exchanged.",
      "Platform companies own all manufacturing assets and employ the entire supply chain workforce directly.",
      "Pipeline firms operate exclusively with two-sided network effects, while platforms avoid network effects completely.",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "Under Metcalfe's Law, what mathematical relationship describes how potential connection value grows as the number of network participants (n) expands?",
    [
      "Value grows linearly: Connections = 2n + 1.",
      "Value grows proportionally to the square of participants: Connections = n(n - 1) / 2, meaning connections grow exponentially faster than linear user growth.",
      "Value decreases with scale due to fixed supply-side server constraints.",
      "Value remains constant regardless of whether a network has 10 users or 10,000,000 users.",
    ],
    1
  ),
  q(
    "t01-v01-q3",
    "How do digital platform leaders like Google and Meta achieve an asymmetric competitive advantage over traditional industrial firms?",
    [
      "They rely solely on supply-side economies of scale while eliminating all demand-side interactions.",
      "They combine demand-side economies of scale (network effects where user utility expands with network scale) with supply-side economies of scale (amortizing massive algorithmic and server infrastructure investments across billions of users).",
      "They pay zero server hosting costs and operate without software code.",
      "They restrict access to single-city markets to prevent international competition.",
    ],
    1
  ),
  q(
    "t01-v01-q4",
    "What distinguishes a 'Transaction Platform' (Exchange Platform) from an 'Innovation Platform' (Maker Platform)?",
    [
      "Transaction platforms only process credit card payments, while innovation platforms manufacture physical robotics.",
      "Transaction platforms facilitate matchmaking, information sharing, and buying/selling between users (e.g., Airbnb, Uber, Instagram), whereas Innovation platforms provide common technological building blocks and APIs for third parties to create complementary apps (e.g., iOS, Android, Windows).",
      "Innovation platforms prohibit third-party developers from building software applications.",
      "Transaction platforms are exclusively non-profit open-source initiatives.",
    ],
    1
  ),
  q(
    "t01-v01-q5",
    "Why is ride-hailing (Uber) or food delivery (DoorDash) classified as operating with 'Local/Clustered Network Effects' rather than 'Global Network Effects'?",
    [
      "Local platform software cannot be translated into foreign languages.",
      "Co-location and physical proximity are essential to the core transaction; an influx of 10,000 drivers in Tokyo offers zero utility to a rider seeking a ride in Chicago, forcing the platform to conquer markets city-by-city.",
      "Local network platforms are legally banned from advertising on search engines.",
      "Local platforms have zero software infrastructure.",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "In modern platform theory (Haftor et al., 2021), what constitutes a 'Data Network Effect' (DNE)?",
    [
      "Selling user email address spreadsheets to third-party direct-mail brokers.",
      "A dynamic where higher user volume generates larger data streams, which train machine learning models to deliver smarter predictions, recommendations, and curated feeds, lifting user utility and attracting further user adoption in a self-reinforcing flywheel.",
      "Storing data exclusively on offline floppy disks to prevent cloud security breaches.",
      "Forcing users to manually re-type their profile information every time they log in.",
    ],
    1
  ),
  q(
    "t01-v01-q7",
    "When launching a two-sided platform, how did Facebook successfully resolve the chicken-or-egg problem during its early inception?",
    [
      "By launching simultaneously across 150 countries with a $100 million television ad spend.",
      "By executing a micro-market beachhead strategy within a dense, bounded university community, achieving critical mass locally before expanding concentrically across institutions.",
      "By paying every registered user $50 in cash upon creating an account.",
      "By purchasing competitor platforms and converting their user bases overnight.",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "How do Enterprise Social Networks (ESNs) differ fundamentally from Enterprise Social Media Management Platforms (Enrich Labs, 2026)?",
    [
      "ESNs are built exclusively for external consumers, while management platforms are only for internal IT staff.",
      "ESNs (e.g., Slack, Teams, Workvivo) facilitate internal employee collaboration, communication, and knowledge management, whereas Social Media Management Platforms (e.g., Hootsuite, Sprout Social, Sprinklr) manage public brand publishing, governance, social listening, and customer care across external channels.",
      "There is zero operational difference; both software categories perform identical functions.",
      "Management platforms are free open-source software tools, while ESNs are illegal under GDPR.",
    ],
    1
  ),
  q(
    "t01-v01-q9",
    "Why do enterprise brands invest in structured Employee Advocacy Programs (e.g., Hootsuite Amplify at Armanino LLP)?",
    [
      "To replace professional customer service teams with unpaid interns.",
      "Because 89% of consumers trust recommendations from personal peers over corporate branded channels, allowing employee sharing to expand organic brand reach by up to 600% with high authenticity.",
      "To artificially inflate internal website server traffic counts.",
      "Because ad networks prohibit corporations from purchasing paid social ads directly.",
    ],
    1
  ),
  q(
    "t01-v01-q10",
    "In platform competition policy, what primary abuse of market power does the EU Digital Markets Act (DMA) specifically target among 'Gatekeeper' platforms?",
    [
      "Requiring platforms to use dark mode color themes on mobile apps.",
      "Anti-competitive self-preferencing (e.g., favoring own products in search rankings), unfair use of platform merchant data to compete against partners, and restrictive app store lock-in practices.",
      "Forcing companies to operate without digital algorithms.",
      "Mandating that all social media posts be approved by national postal authorities.",
    ],
    1
  ),
];

const PS_CORE = [
  q(
    "t01-v02-q1",
    "According to Rochet and Tirole's foundational economic theory of two-sided markets, why does a profit-maximizing platform frequently price one side below marginal cost (or at zero)?",
    [
      "Because antitrust legislation prohibits digital platforms from charging consumers any monetary fees.",
      "Because the subsidized side's participation creates positive cross-side network externalities for the money side, which pays higher fees to access that network.",
      "Because the platform owner lacks the technical accounting capability to bill two sides simultaneously.",
      "Because pricing below marginal cost permanently exempts the platform from corporate income taxation.",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "In platform strategy economics, how is an 'Access Fee' fundamentally distinguished from a 'Usage (Transaction) Fee'?",
    [
      "An access fee is charged per completed transaction, whereas a usage fee is paid as a flat annual membership.",
      "An access fee pays for the right to affiliate with the platform regardless of activity, while a usage fee is levied on completed exchanges or volume.",
      "Access fees apply exclusively to physical hardware pipelines, while usage fees apply only to non-profit platforms.",
      "Usage fees are legally mandated to be 0%, whereas access fees must always exceed $1,000.",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "What is 'Platform Envelopment' as conceptualized by Eisenmann, Parker, and Van Alstyne (2011)?",
    [
      "Enclosing server hardware inside waterproof physical data center facilities.",
      "A strategy where an established platform enters an adjacent platform market by bundling its core functionality with the target's, leveraging shared user bases and data graphs.",
      "A hostile takeover where a platform buys 100% of an offline manufacturing supply chain.",
      "Banning all third-party software developers from accessing application programming interfaces (APIs).",
    ],
    1
  ),
  q(
    "t01-v02-q4",
    "Under what market conditions is a digital platform ecosystem most vulnerable to competitor platform envelopment attacks?",
    [
      "When users exhibit high single-homing loyalty and zero overlap with the attacker's customer base.",
      "When the target platform operates as a standalone niche feature with low switching costs and high customer overlap with a multi-sided super-platform.",
      "When the platform is protected by international postal trade treaties.",
      "When all platform software code is proprietary and closed-source.",
    ],
    1
  ),
  q(
    "t01-v02-q5",
    "In platform economics (Bruche, 2022; Cusumano et al., 2019), what is 'Multi-Homing' and how does it affect market concentration?",
    [
      "Users purchasing multiple physical houses using platform mortgage calculators.",
      "Participants simultaneously using multiple competing platforms for similar transactions, which weakens platform lock-in and impedes Winner-Take-All market tipping.",
      "Platforms merging their corporate headquarters into a single joint holding company.",
      "A legal requirement under the GDPR for users to delete their accounts every 30 days.",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "In the conceptual framework on platform governance by Pithan and Closs (RAE, 2024), what are the three overlapping self-governance strategies used by social media platforms to manage creator labor?",
    [
      "Inception, Development, and Sunset liquidation.",
      "Regulation (terms, guidelines, and academies), Curation (algorithmic feed filtering), and Moderation (demonetization, filtering, and shadowbanning).",
      "Collective bargaining, minimum wage indexation, and statutory pension contributions.",
      "Hardware manufacturing, retail distribution, and wholesale supply chain logistics.",
    ],
    1
  ),
  q(
    "t01-v02-q7",
    "Why do scholars describe content creators on social media platforms as engaged in 'visibility-driven work under invisible management' (Pithan & Closs, 2024)?",
    [
      "Because content creators are invisible to audiences while working inside physical television broadcast studios.",
      "Because platforms manage creators indirectly through opaque algorithmic recommendations, metric incentives, and demonetization threats without formal employment contracts.",
      "Because search engines automatically hide video content from all smartphone users.",
      "Because digital platforms are non-profit social organizations with no interest in advertising revenue.",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "In the 'Three-Flywheel Platform Engine' model (Bruche, 2022; Haftor et al., 2021), what constitutes Flywheel 1 (Data Learning Effects / DNEs)?",
    [
      "Purchasing external third-party email lists from marketing data brokers.",
      "User interactions generating behavioral telemetry that trains machine learning algorithms, improving recommendation accuracy and driving user retention in a self-reinforcing loop.",
      "Replacing all human software developers with offshore manual data-entry teams.",
      "Selling physical server hardware to competitive cloud providers.",
    ],
    1
  ),
  q(
    "t01-v02-q9",
    "In platform ecosystem modularity theory (Baldwin & Woodard, 2009), what strategic dilemma describes 'Coring and Feature Absorption'?",
    [
      "A platform company permanently shutting down its core operating system to focus on hardware.",
      "The platform owner integrating high-traction third-party complement features directly into the foundational core OS, creating existential risk for complement developers.",
      "Requiring third-party complementors to pay all user customer service refunds.",
      "Forcing all software applications to run on 100% open-source Linux servers.",
    ],
    1
  ),
  q(
    "t01-v02-q10",
    "What is 'Platform Disintermediation' (Leakage), and how do transaction platforms mitigate this commercial risk?",
    [
      "When software platforms lose data connection during severe electrical storms; mitigated by diesel generators.",
      "When buyers and sellers discovered on the platform conduct future repeat transactions off-platform to avoid commissions; mitigated by value-added escrow and communication monitoring.",
      "When governments break up monopolies using antitrust legislation; mitigated by corporate lobbying.",
      "When digital apps are downloaded via desktop browsers instead of mobile app stores; mitigated by responsive design.",
    ],
    1
  ),
];

const PS_HANDS_ON = [
  q(
    "t01-v03-q1",
    "In Lab 1, an enterprise team maps a 3-sided digital platform ecosystem. Which of the following correctly defines the primary cross-side network externality connecting the supply and demand sides?",
    [
      "Supply-side producers only join if advertising banner rates increase by 50% year-over-year.",
      "Consumer utility expands as producer diversity and catalog depth grow (U_c = f(N_p)), which in turn attracts more producers seeking audience scale (U_p = g(N_c)).",
      "External producers are legally required to sign exclusive employment contracts with the platform owner.",
      "The platform owner manufactures 100% of the physical goods internally before listing them online.",
    ],
    1
  ),
  q(
    "t01-v03-q2",
    "In Lab 2, a social media team executes a 'Core-and-Splinter' repurposing strategy from a 45-minute technical webinar. Why is posting an identical 16:9 landscape clip directly to TikTok and Instagram Reels considered an algorithmic failure?",
    [
      "Landscape videos are completely blocked by internet service providers from downloading on mobile networks.",
      "Vertical 9:16 mobile feeds heavily penalize landscape letterboxing, and TikTok's recommendation engine requires immediate hook engagement within the first 1.5 to 2.0 seconds.",
      "Both TikTok and Instagram require all video files to be hosted on external FTP servers.",
      "Landscape videos consume zero battery power on iOS and Android devices.",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "In Lab 2's cross-channel matrix, which content format and platform pairing is specifically engineered to maximize professional dwell time and algorithmic carousel distribution?",
    [
      "15-second viral sound meme on X (Twitter).",
      "Multi-page document/PDF carousel presentation on LinkedIn.",
      "24-hour disappearing ephemeral Story on Facebook.",
      "Raw unedited horizontal live stream on Pinterest.",
    ],
    1
  ),
  q(
    "t01-v03-q4",
    "In Lab 3, an enterprise configuring Role-Based Access Control (RBAC) in Sprout Social must publish a financial earnings report. What approval workflow is mandatory to prevent regulatory violations?",
    [
      "Direct single-click publishing by junior social media interns without review.",
      "A dual-tier conditional approval workflow requiring sign-off from both the Social Media Editor and Legal/Compliance gatekeepers.",
      "Outbound publishing through third-party personal Facebook profiles.",
      "Submitting handwritten physical letters to the SEC prior to composing a tweet.",
    ],
    1
  ),
  q(
    "t01-v03-q5",
    "In Lab 3's Crisis Management 'Kill-Switch' Protocol, what is the mandatory immediate action required within 60 seconds of a declared corporate crisis or product safety emergency?",
    [
      "Permanently deleting all company social media accounts and terminating server hosting.",
      "Executing a global 'Pause All Scheduled Outbound Messages' command across all brand handles to prevent tone-deaf automated marketing from publishing.",
      "Doubling paid social advertising budgets to drown out negative customer mentions.",
      "Disabling all employee Wi-Fi access across corporate headquarters.",
    ],
    1
  ),
  q(
    "t01-v03-q6",
    "In Lab 4, an analyst builds a Boolean query in Brand24 to monitor customer product complaints while eliminating sweepstakes spam. Which Boolean listening syntax correctly executes this filter?",
    [
      "BrandName AND Giveaway AND Contest",
      '("BrandName" OR @BrandHandle) AND ("bug" OR "failed" OR "broken" OR "complaint") NOT ("giveaway" OR "contest" OR "jobs")',
      "BrandName = Complaint + Sweepstakes",
      "SEARCH * FROM BrandName WHERE Sentiment = 'Bad'",
    ],
    1
  ),
  q(
    "t01-v03-q7",
    "In Lab 4, a brand receives 4,000 total social mentions during a quarterly product launch. The entire competitive industry logged 25,000 total mentions during the same window. What is the brand's Share of Voice (SOV)?",
    ["6.25% SOV", "16.0% SOV", "32.5% SOV", "84.0% SOV"],
    1
  ),
  q(
    "t01-v03-q8",
    "In Lab 5, an enterprise launches an Employee Advocacy program (Hootsuite Amplify). According to empirical industry benchmarks (Armanino LLP case study), what measurable reach expansion and trust dynamics occur?",
    [
      "Organic reach drops by 50% because consumers actively dislike reading employee posts.",
      "Organic brand reach expands by up to 600%, leveraged by the fact that 89% of consumers trust personal recommendations over corporate marketing channels.",
      "Employee advocacy requires paying each employee a 10% commission on all corporate revenue.",
      "Corporate brand handles see reach increase to 95% of total platform users.",
    ],
    1
  ),
  q(
    "t01-v03-q9",
    "In Lab 5's financial telemetry, an employee advocacy campaign generates 500,000 organic impressions (industry benchmark CPM = $10.00) and 8,000 link clicks (paid search benchmark CPC = $2.50). What is the total Earned Media Value (EMV)?",
    ["$5,000 EMV", "$20,000 EMV", "$25,000 EMV", "$100,000 EMV"],
    2
  ),
  q(
    "t01-v03-q10",
    "In Lab 6, a niche service marketplace audits Disintermediation (Leakage) where participants discover each other on-platform but transact off-platform. Which countermeasure effectively mitigates disintermediation risk?",
    [
      "Increasing platform commission fees from 15% to 50% to extract maximum revenue immediately.",
      "Deploying in-app communication masking (hiding direct phone/email) combined with value-added escrow guarantees, payment protection, and automated invoicing.",
      "Suing all registered platform consumers in international commercial court.",
      "Removing all payment processing capabilities from the platform.",
    ],
    1
  ),
];

const PS_PROJECT = [
  q(
    "t01-v04-q1",
    "According to modern platform theory (Bruche, 2022; Parker et al., 2016), how does the operating paradigm of an 'Inverted Firm' (Digital Platform) fundamentally differ from a traditional pipeline enterprise?",
    [
      "Pipeline firms only sell digital goods, whereas platform firms sell physical industrial commodities.",
      "Traditional pipelines linearize value creation through asset-heavy internal production stages, whereas platforms invert production to the outside, orchestrating value-creating transactions between external producers and consumers without owning physical assets.",
      "Platform firms employ 100% of the external creator workforce as direct salaried corporate employees.",
      "Pipeline firms operate exclusively with multi-sided data flywheels, while platforms avoid network effects completely.",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "Under Metcalfe's Law, what mathematical relationship explains why digital social platforms experience exponential valuation expansion as network size (n) grows?",
    [
      "Potential network value grows linearly: Connections = 2n + 1.",
      "Potential network value scales with the square of connected nodes: Connections = n(n - 1) / 2, meaning network utility expands quadratically as each new participant adds connection paths to all existing users.",
      "Network value drops to zero once user headcount exceeds 100,000 members.",
      "Network value is independent of user connections and is determined solely by physical server weight.",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "In the 'Three-Flywheel Platform Engine' (Bruche, 2022; Haftor et al., 2021), how do Data Network Effects (DNEs) establish an algorithmic competitive moat?",
    [
      "They enable platform owners to sell raw user email spreadsheets to third-party direct-mail brokers.",
      "User interactions generate rich behavioural telemetry that trains machine learning algorithms, improving recommendation and curation precision, which boosts user retention and pulls in more participants.",
      "They eliminate the need for computer programming by outsourcing code development to consumer users.",
      "They legally prohibit competing platforms from launching mobile applications.",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "In Rochet and Tirole's asymmetric two-sided pricing theory, why does a profit-maximizing platform often provide services to one side at zero price (or below marginal cost)?",
    [
      "Antitrust regulations strictly forbid social platforms from generating monetary revenues.",
      "The subsidized side's participation is price-sensitive and generates vital positive cross-side externalities, creating network scale that enables the platform to monetize the less sensitive money side.",
      "Platform companies are legally organized as non-profit charitable foundations.",
      "Subsidizing users eliminates all cloud server hosting expenses.",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "What is 'Platform Envelopment' as conceptualized by Eisenmann, Parker, and Van Alstyne (2011), and how does an attacker execute it?",
    [
      "A platform purchasing physical packaging facilities to wrap retail goods.",
      "An established platform entering an adjacent platform market by bundling its core functionality with target features, leveraging shared user bases, multi-sided data graphs, and common digital infrastructure.",
      "A legal hostile takeover where an attacker buys 100% of an offline supplier's manufacturing assets.",
      "Disabling all public APIs to prevent third-party software developers from building complements.",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "Under what economic conditions is a digital platform market most likely to tip toward a Winner-Take-All (WTA) monopoly structure?",
    [
      "When multi-homing costs are near zero and users exhibit strong preferences for niche differentiation.",
      "When cross-side network effects are strong, multi-homing costs are high, supply-side economies of scale are significant, and niche differentiation opportunities are limited.",
      "When consumers refuse to use mobile smartphones.",
      "When platform algorithms are completely open-source and publicly inspectable.",
    ],
    1
  ),
  q(
    "t01-v04-q7",
    "In two-sided transaction marketplaces, what is 'Platform Disintermediation' (Leakage), and which countermeasure effectively mitigates this commercial risk?",
    [
      "When website servers crash during high traffic; mitigated by installing diesel backup generators.",
      "When participants discovered on-platform execute repeat transactions off-platform to evade commissions; mitigated by in-app communication masking, payment escrow, and dispute guarantees.",
      "When governments break up monopolies using antitrust law; mitigated by corporate lobbying.",
      "When users delete their mobile apps; mitigated by sending daily marketing SMS text blasts.",
    ],
    1
  ),
  q(
    "t01-v04-q8",
    "In the conceptual framework on platform governance by Pithan and Closs (RAE, 2024), what three overlapping self-governance strategies do social media platforms deploy to manage decentralized creator labor?",
    [
      "Acquisition, Liquidation, and Restructuring.",
      "Regulation (contractual terms, APIs, creator academies), Curation (algorithmic feed distribution), and Moderation (filtering, demonetization, and shadowbanning).",
      "Direct employment contracts, hourly wage mandates, and union collective bargaining agreements.",
      "Physical office inspections, mandatory desk hours, and punch-card time tracking.",
    ],
    1
  ),
  q(
    "t01-v04-q9",
    "During an enterprise corporate PR emergency or major product safety recall, what is the mandatory first action executed under the Social Media Crisis 'Kill-Switch' Protocol?",
    [
      "Doubling paid social advertising budgets to drown out negative customer feedback.",
      "Immediately triggering a global 'Pause All Scheduled Outbound Messages' command across all brand handles within 60 seconds to prevent tone-deaf marketing from publishing.",
      "Permanently deleting all corporate social media accounts and destroying server databases.",
      "Banning all employees from speaking to their family members.",
    ],
    1
  ),
  q(
    "t01-v04-q10",
    "An enterprise employee advocacy program generates 400,000 organic impressions (benchmark CPM = $12.00) and 6,000 link clicks (benchmark paid search CPC = $3.00). According to Earned Media Value (EMV) modeling and research benchmarks, what is the total EMV generated?",
    ["$4,800 EMV", "$18,000 EMV", "$22,800 EMV", "$50,000 EMV"],
    2
  ),
];

export const SMM_SOCIAL_MEDIA_MARKETING_MODULE1_QUIZZES = {
  "t01-v01": PS_INTRO,
  "t01-v02": PS_CORE,
  "t01-v03": PS_HANDS_ON,
  "t01-v04": PS_PROJECT,
};

const CC_INTRO = [
  q(
    "t02-v01-q1",
    "According to social media marketing literature (DotIn Academy, Semrush, ABC Designs), how is a 'Content Calendar' fundamentally distinguished from a 'Content Strategy' and a 'Posting Schedule'?",
    [
      "A content strategy lists daily times; a posting schedule defines audience personas; a calendar is a folder of random photos.",
      "A content strategy defines the strategic 'Why' (goals, personas, positioning); a posting schedule defines the raw 'When' (time slots); and a content calendar bridges both by defining 'What, Where, When, and Who' for every specific post.",
      "A content calendar is only used by companies with over 10,000 employees, whereas a strategy is for solo freelancers.",
      "There is zero operational difference; all three terms are completely synonymous in digital marketing.",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "In content production operations (Quuu Blog, Plaid case study), what primary efficiency and cognitive benefit is achieved by 'Batch-Creating' social media content rather than posting day-by-day?",
    [
      "Batch-creation completely eliminates the need for graphic design software or copywriting skills.",
      "Grouping similar creation tasks (writing, filming, designing) into focused sessions saves 6 to 7 hours weekly, eliminates daily context-switching, and prevents creative burnout.",
      "Social media algorithms automatically grant free paid advertising credits to batch-created posts.",
      "It allows marketers to schedule 10 years of social content in advance without ever reviewing performance.",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "In content calendar balancing frameworks (DotIn Academy, Bazaarvoice), what does the 'Social Media Rule of Thirds' prescribe for a healthy, engaging feed?",
    [
      "100% of posts must feature discounts, coupons, and direct product sales pitches.",
      "1/3 Promotional content (products, offers, conversions); 1/3 Educational & curated content (tips, industry insights, shared ideas); and 1/3 Personal & audience interaction (questions, conversations, user-generated content).",
      "1/3 of posts in English, 1/3 in Spanish, and 1/3 in French.",
      "Posting once every three months on three separate platforms.",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "According to expert recommendations from Semrush, ABC Designs, and Asana, why should a business establish between 3 to 5 Content Pillars for its content calendar?",
    [
      "Because social media platforms legally ban accounts that use fewer than three hashtags.",
      "Fewer than three pillars creates a repetitive, boring feed, while more than five dilutes brand messaging and overwhelms content planning capacity.",
      "Three to five pillars ensures that all company employees receive equal bonus compensation.",
      "It is an automated software limitation built into Google Sheets.",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "When establishing an initial publishing frequency for a solo entrepreneur or small marketing team, what is the 'Capacity Formula' recommended by DotIn Academy?",
    [
      "Total Company Revenue ÷ Cost of Social Media Software = Monthly Post Volume.",
      "Weekly Available Marketing Hours ÷ Average Time Required per Post = Realistic, Sustainable Posts per Week.",
      "Total Competitor Followers ÷ 1,000 = Minimum Daily Post Count.",
      "Number of Active Social Platforms × 7 Days = Mandatory Weekly Posts.",
    ],
    1
  ),
  q(
    "t02-v01-q6",
    "In the anatomical data structure of an enterprise content calendar (Sprout Social, Palm & Grace, Smart Kit Designs), which of the following lists the essential fields required for complete execution?",
    [
      "Employee Social Security Number, Office Desk Location, and Personal Phone Number.",
      "Publish Date/Time, Target Platform, Content Pillar, Post Format, Hook/Caption copy, Creative Asset link, Call-to-Action, Workflow Status, and Tracking UTM parameters.",
      "Raw HTML source code, CSS stylesheet files, and server database passwords.",
      "Only the post date and a blank text box without platform or format tags.",
    ],
    1
  ),
  q(
    "t02-v01-q7",
    "What is a primary operational limitation of managing a multi-channel social media content calendar solely within Google Sheets or Microsoft Excel (Semrush, Bazaarvoice, Sprout Social)?",
    [
      "Spreadsheets cannot be shared with external team members or clients.",
      "Spreadsheets lack native platform API publishing, automated send-time optimization, visual grid previews, and real-time social listening integration, requiring manual copying into each network.",
      "Spreadsheets are prohibited under corporate data compliance frameworks.",
      "Spreadsheets can only store a maximum of seven rows of text.",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "In social media content calendar automation (Quuu Blog, Global Social Media Marketing), what is the 'Set-It-and-Forget-It' fallacy?",
    [
      "Forgetting to turn off office computer monitors over the weekend.",
      "Assuming automated post scheduling eliminates the need for live community engagement, real-time comment moderation, and audience conversation, rendering the brand robotic and unresponsive.",
      "Scheduling posts in the wrong time zone by mistake.",
      "Using automated spell-checking tools on draft captions.",
    ],
    1
  ),
  q(
    "t02-v01-q9",
    "During a sudden corporate PR crisis, natural disaster, or major geopolitical event, what critical governance feature in enterprise SMM suites (Sprout Social) must be deployed immediately?",
    [
      "An automatic 50% discount code pushed to all active email subscribers.",
      "A global 'Pause All' emergency kill-switch that instantly suspends all scheduled outgoing posts across all brand profiles to prevent tone-deaf marketing from publishing.",
      "Deleting all historical company blog posts published in the past 12 months.",
      "Submitting copyright infringement notices against all online commenters.",
    ],
    1
  ),
  q(
    "t02-v01-q10",
    "In cross-channel content calendar execution (ABC Designs, Loomly), what is the 'Core-and-Splinter' repurposing heuristic, and why is it superior to cross-posting identical text everywhere?",
    [
      "Slicing long-form webinars into 1-second audio clips with zero captions.",
      "Taking a single authoritative pillar asset (e.g., webinar, white paper) and adapting it into format-native splinters tailored to each platform's unique algorithmic culture, avoiding reach penalties from duplicate broadcasting.",
      "Automatically publishing blog post drafts before team editing is complete.",
      "Re-posting the exact same caption and 16:9 graphic across TikTok, Instagram, LinkedIn, and X simultaneously.",
    ],
    1
  ),
];

const CC_CORE = [
  q(
    "t02-v02-q1",
    "In content calendar management (Storyflow, Web Spider Solutions), why is separating content planning into 'Three Planning Horizons' considered an essential operational standard?",
    [
      "Because social media algorithms require three separate passwords to publish posts.",
      "Because annual themes (strategic goals), quarterly plans (90-day editorial themes), and weekly standups (15-min operational execution) require different scopes and agendas, preventing strategic drift.",
      "Because each planning horizon corresponds to a different employee salary tier.",
      "Because marketing teams are legally required to hold three meetings per day under corporate labor laws.",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "According to operational capacity modeling (TeamBench & Kontentino), what is the '80% Capacity Rule' and why does it prevent calendar failure?",
    [
      "80% of all marketing budgets must be spent on software tools.",
      "Teams should plan only 80% of their total content capacity, deliberately reserving 20% for revisions, breaking trends, and emergency priorities so the calendar remains agile.",
      "80% of scheduled posts should be published at 8:00 AM on weekdays.",
      "Content calendars should be abandoned after 80% of the year is completed.",
    ],
    1
  ),
  q(
    "t02-v02-q3",
    "In enterprise content workflows (Kontentino, Sprinklr), why is an enforced '48-to-72 Hour Approval Buffer' mandatory prior to scheduled publication dates?",
    [
      "Social media platforms require 72 hours to verify user credit card balances before displaying posts.",
      "Without an explicit review buffer, a single stakeholder delay cascades into missed publishing dates, forcing rushed, low-quality edits under immediate deadline pressure.",
      "It allows marketing software companies to test their server cooling systems over the weekend.",
      "Content must sit in quarantine to ensure font colors do not fade.",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "In the 10-stage social media management lifecycle (Social Synk, Sprinklr), what is the correct chronological sequence through which content moves?",
    [
      "Publish → Brainstorm → Archive → Delete → Invoice.",
      "Research → Planning → Content Creation → Review → Approval → Scheduling → Publishing → Engagement → Analytics → Optimization.",
      "Scheduling → Creation → Research → Deletion → Reporting.",
      "Strategy → Invoicing → Paid Advertising → Customer Refund.",
    ],
    1
  ),
  q(
    "t02-v02-q5",
    "In Later's 'Signal-to-Structure Framework' for content calendar planning, how do top-performing teams plan 30 days of content in under one hour?",
    [
      "By downloading AI-generated memes without reading the captions.",
      "By beginning with validated performance signals (top past posts, audience questions, competitor engagement spikes) rather than brainstorming in a vacuum, ensuring the content mix is empirically defensible.",
      "By scheduling the exact same post to publish every day of the month.",
      "By copying and pasting competitors' tweets verbatim using web scraping scripts.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "In advanced content operations (Start & Grow Your Business, Frame Cipher), what is the primary function of maintaining a structured 'Content Repository Database' alongside the calendar?",
    [
      "To store company tax filings and employee health insurance records.",
      "To catalog high-performing evergreen assets with priority scores (1-10) and last-promoted dates, enabling systematic content recycling every 6-12 months without creating audience fatigue.",
      "To prevent search engines from crawling the company's social media profiles.",
      "To permanently delete content assets as soon as they receive 100 likes.",
    ],
    1
  ),
  q(
    "t02-v02-q7",
    "In enterprise social governance (Sprinklr, Sprout Social), how does 'Parallel Approval Routing' outperform traditional sequential approvals?",
    [
      "Parallel approvals completely bypass all human compliance checks and publish posts immediately.",
      "Parallel approvals allow legal, brand, and regional stakeholders to review and sign off concurrently rather than waiting in a linear queue, eliminating review bottlenecks.",
      "Parallel approvals require all reviewers to sign documents in physical ink.",
      "Parallel approvals only function on mobile devices running iOS.",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "In closed-loop social media performance measurement (Social Synk, Deepak Ramachandran), what is the mathematically accurate formula for calculating 'Engagement Rate by Reach'?",
    [
      "Engagement Rate by Reach (%) = (Total Impressions ÷ Total Followers) × 100",
      "Engagement Rate by Reach (%) = (Total Engagements ÷ Reach) × 100",
      "Engagement Rate by Reach (%) = (Total Link Clicks ÷ Ad Spend) × 100",
      "Engagement Rate by Reach (%) = Total Likes + Total Comments + Total Shares",
    ],
    1
  ),
  q(
    "t02-v02-q9",
    "An enterprise marketing team schedules an emergency crisis kill-switch drill in Sprout Social. In the event of a real-world product safety recall, what operational mandate must be achieved within 60 seconds?",
    [
      "Firing the entire social media marketing agency.",
      "Executing a global emergency pause across all brand handles to stop automated promotional queues from publishing tone-deaf marketing during the crisis.",
      "Re-posting positive customer reviews 50 times an hour to bury negative news.",
      "Deleting the corporate website and redirecting visitors to Wikipedia.",
    ],
    1
  ),
  q(
    "t02-v02-q10",
    "In full-funnel content calendar architecture (JustAcademy, InnoVision), which content pillar and format combination is specifically engineered to support Middle-of-Funnel (MOFU) consideration and drive high saves and shares?",
    [
      "A 5-second uncaptioned TikTok audio trend.",
      "A multi-page LinkedIn document/PDF carousel breaking down an in-depth analytical framework or step-by-step checklist.",
      "A promotional flash-sale coupon banner posted on Facebook Stories.",
      "A single-sentence text tweet asking followers what they ate for breakfast.",
    ],
    1
  ),
];

const CC_HANDS_ON = [
  q(
    "t02-v03-q1",
    "In Lab 1, an analyst builds a master content calendar in Google Sheets. What is the primary operational benefit of applying Data Validation dropdown lists to the 'Status' and 'Content Pillar' columns?",
    [
      "It locks the spreadsheet so formulas cannot be inspected.",
      "It prevents inconsistent manual text entries, ensuring standardized workflow tracking and enabling automated capacity calculation formulas.",
      "It automatically posts the content to all social platforms without an API.",
      "It eliminates the need to write post captions or design creative graphics.",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "In Lab 1's executive header, an SMM team adds the formula: =COUNTIF(I2:I31, \"Scheduled\") / COUNTA(A2:A31). What operational metric does this formula dynamically monitor?",
    [
      "The average monetary cost per social media follower.",
      "The percentage of monthly calendar capacity that has been successfully reviewed, approved, and scheduled for publication.",
      "The number of grammar corrections made across draft captions.",
      "The total website server storage utilized by image assets.",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "In Lab 2's strategic content matrix, a team plans a 30-day publishing schedule adhering to the 80/20 value rule. What is the maximum number of direct promotional / sales pitch posts allowed across the month?",
    [
      "Exactly 24 promotional posts.",
      "Maximum of 6 promotional posts, reserving the remaining 24 slots for value-driven educational, cultural, or social proof content.",
      "15 promotional posts and 15 blank posts.",
      "Zero promotional posts are ever allowed on social media.",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "In Lab 2's full-funnel content allocation, which format and channel pairing is specifically engineered for Top-of-Funnel (TOFU) awareness to capture broad organic reach and high video completion rates?",
    [
      "A 10-page text-only PDF white paper posted to Facebook Groups.",
      "A fast-paced, 9:16 vertical video (30-60s) with an immediate hook distributed via TikTok and Instagram Reels.",
      "A direct promotional product checkout link posted on LinkedIn.",
      "A 2-hour unedited audio recording uploaded to Pinterest.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "In Lab 3, an enterprise social media team configures Role-Based Access Control (RBAC) in Sprout Social. Why must the 'Contributor' role be restricted from possessing direct publishing permissions?",
    [
      "Contributors are legally prohibited from managing scheduling queues.",
      "To enforce quality assurance, brand voice consistency, and mandatory compliance review before content goes live, preventing unvetted posts from publishing.",
      "Because scheduling software charges an extra fee per post published by junior team members.",
      "To ensure all social media posts are published exclusively by corporate officers.",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "In Lab 3's conditional approval routing, an upcoming post includes regulated commercial claims regarding product performance. What approval workflow must be triggered?",
    [
      "Single-tier review approved solely by a graphic designer.",
      "Mandatory multi-tier compliance routing requiring explicit sign-off from both the Content Editor and Corporate Legal/Compliance counsel before scheduling.",
      "Immediate auto-publishing without any human review.",
      "Submitting handwritten approval slips via postal mail.",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "In Lab 4, an agency standardizes its Digital Asset Management (DAM) repository. Which of the following file names strictly complies with universal programmatic naming standards?",
    [
      "Final_Banner_v2_FINAL_edit(1).png",
      "20261120_LinkedIn_Edu_ContentWorkflow_1080x1350_v02.pdf",
      "social media graphic for march.pdf",
      "Untitled_Project_Export_New.mp4",
    ],
    1
  ),
  q(
    "t02-v03-q8",
    "In Lab 5, an analyst builds a dynamic UTM builder in Google Sheets using =CONCATENATE(). Why is wrapping all parameter variables in the =LOWER() function an essential data hygiene practice?",
    [
      "Lowercase letters download faster on mobile cellular networks.",
      "Google Analytics treats query parameters as case-sensitive; using mixed case (e.g., 'LinkedIn' vs. 'linkedin') fractures session attribution across duplicate reporting rows in GA4.",
      "UPPERCASE text is disallowed by web browsers.",
      "Lowercase tags automatically double paid advertising click-through rates.",
    ],
    1
  ),
  q(
    "t02-v03-q9",
    "An analyst inspects a tagged URL ending with '?utm_source=linkedin&utm_medium=social&utm_campaign=q1_summit&utm_content=20260315_carousel'. What specific analytical insight does the 'utm_content' parameter provide in GA4?",
    [
      "The creation date of the campaign landing page.",
      "Granular attribution that isolates which specific creative format or creative asset variation drove the user click (e.g., March 15 carousel vs. March 18 video).",
      "The server IP address of the content delivery network.",
      "The screen resolution of the user's mobile device.",
    ],
    1
  ),
  q(
    "t02-v03-q10",
    "In Lab 6, an enterprise marketing event requires an immediate schedule hold across all outbound channels. What is the mandatory procedure executed under the Emergency Queue Pause Protocol within 60 seconds?",
    [
      "Increasing paid advertising budgets across all campaigns.",
      "Executing the global emergency pause trigger in publishing settings to immediately suspend all scheduled outbound queues across all connected brand handles.",
      "Removing all historical company blog posts from the corporate website.",
      "Disabling employee access to corporate email accounts.",
    ],
    1
  ),
];

const CC_PROJECT = [
  q(
    "t02-v04-q1",
    "In the 5-Phase Social Media Optimization Lifecycle, what is the primary operational objective of Phase 1 (Baseline Platform & Audience Audit)?",
    [
      "To fire external marketing agencies before reviewing contract terms.",
      "To systematically analyze historical performance over trailing 90 days, benchmark engagement baselines by channel, identify top and bottom posts, and eliminate guesswork.",
      "To purchase 50,000 automated bot followers to inflate brand authority.",
      "To delete all historical social media accounts across the company.",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "How does an enterprise Content Calendar fundamentally bridge the gap between a Content Strategy and a Posting Schedule (Semrush, Quuu, Bazaarvoice)?",
    [
      "A strategy is a physical poster on the office wall; a schedule is a spreadsheet formula; a calendar is an external blog post.",
      "Content Strategy defines the high-level 'Why' (goals, personas, positioning); a Posting Schedule defines the raw 'When' (time slots); and a Content Calendar operationalizes both across 'What, Where, When, and Who' for every specific post.",
      "A calendar only records company executive birthdays and paid national holidays.",
      "There is zero operational difference; all three terms are completely synonymous in digital marketing.",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "In the anatomical data structure of an enterprise master calendar, why is including dedicated 'Asset Link' and 'Tracking UTM' fields essential for cross-functional efficiency?",
    [
      "They automatically double the company's stock price upon publication.",
      "They eliminate communication bottlenecks by providing direct access to approved production files and ensure clean, multi-touch campaign attribution inside Google Analytics 4 (GA4).",
      "They are legally required by internet service providers to route web traffic.",
      "They allow graphic designers to avoid submitting work for approval.",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "In the Three Planning Horizons framework (Storyflow, Web Spider Solutions), how is the Quarterly Tactical Horizon (~90 Days) distinguished from Weekly Operational Standups?",
    [
      "Quarterly planning focuses on 15-minute logistical standups, while weekly meetings set 10-year strategic visions.",
      "The Quarterly Horizon translates annual business goals into concrete campaign themes, content pillar ratios, and format budgets, whereas Weekly Standups focus strictly on unblocking immediate execution logistics.",
      "Quarterly planning is conducted exclusively by external interns without manager supervision.",
      "Weekly standups require presenting full 100-page slide presentations to the board of directors.",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "According to operational capacity modeling (TeamBench & Kontentino), why is scheduling a social media content calendar to 100% capacity considered an operational anti-pattern?",
    [
      "Social media platforms charge extra server fees for calendars with zero blank days.",
      "A calendar filled to 100% capacity has zero resilience, meaning unexpected industry news, trending audio moments, or required creative revisions cause deadlines to collapse.",
      "Graphic design software cannot generate more than 10 graphics per month.",
      "Scheduling to 100% capacity causes immediate algorithmic shadowbanning on TikTok.",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "In strategic content balancing heuristics, how does the 80/20 Rule safeguard an organization's social media presence against follower fatigue?",
    [
      "By allocating 80% of calendar slots to direct product sales pitches and 20% to company logo graphics.",
      "By ensuring that at least 80% of posts deliver audience value (educating, informing, or entertaining) while restricting direct commercial promotions to a maximum of 20%.",
      "By posting 80 times per day on weekdays and zero times on weekends.",
      "By spending 80% of marketing budgets on television advertising and 20% on social media.",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "In enterprise social governance (Sprout Social, Sprinklr, Hootsuite), what is the core risk-mitigation function of Role-Based Access Control (RBAC)?",
    [
      "Preventing junior copywriters from accessing company break rooms.",
      "Enforcing strict role partitioning (Contributor, Editor, Compliance, Publisher) so that unvetted, non-compliant copy cannot broadcast directly to public brand channels.",
      "Requiring all employees to share a single master password across all platforms.",
      "Automatically deleting negative customer comments from all social posts.",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "In Digital Asset Management (DAM) repository architecture, which file name strictly follows programmatic naming conventions for clean version control?",
    [
      "Final_Draft_v2_FINAL(1).png",
      "20261120_LinkedIn_Edu_ContentWorkflow_1080x1350_v02.pdf",
      "social graphic march new.pdf",
      "Untitled_Graphic_Export.mp4",
    ],
    1
  ),
  q(
    "t02-v04-q9",
    "When authoring dynamic UTM tracking formulas in Google Sheets, why is wrapping parameter variables in the =LOWER() function a mandatory data governance practice?",
    [
      "Lowercase letters transmit faster over cellular data networks.",
      "Google Analytics treats query parameters as case-sensitive; using mixed case (e.g., 'LinkedIn' vs. 'linkedin') fractures campaign session attribution across duplicate reporting rows in GA4.",
      "Web browsers automatically delete any URL containing uppercase letters.",
      "Lowercase tags automatically double organic engagement rates on social media.",
    ],
    1
  ),
  q(
    "t02-v04-q10",
    "During an active corporate PR emergency, product safety recall, or national crisis, what operational mandate must be executed within 60 seconds under the Emergency Queue Pause Protocol?",
    [
      "Doubling paid social advertising budgets to drown out negative customer mentions.",
      "Executing the global emergency pause trigger across all connected brand handles to halt scheduled automated queues from broadcasting tone-deaf marketing.",
      "Permanently deleting all company social media accounts and terminating server databases.",
      "Disabling employee access to corporate email accounts.",
    ],
    1
  ),
];

export const SMM_SOCIAL_MEDIA_MARKETING_MODULE2_QUIZZES = {
  "t02-v01": CC_INTRO,
  "t02-v02": CC_CORE,
  "t02-v03": CC_HANDS_ON,
  "t02-v04": CC_PROJECT,
};

const PAID_INTRO = [
  q(
    "t03-v01-q1",
    "According to social media advertising literature (JustAcademy, Cast from Clay, Semrush), how does Paid Social media advertising fundamentally differ from Organic Social media marketing?",
    [
      "Organic social only operates on desktop computers, whereas paid social only appears on smart televisions.",
      "Organic social relies on unpaid posts, natural reach, and existing followers, whereas paid social uses dedicated budgets to cut through feed algorithms and reach precisely targeted audiences instantly.",
      "Paid social is legally restricted to non-profit governmental announcements.",
      "There is zero operational difference; both methods achieve identical reach without budgets.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "In the standardized 3-tier campaign structural hierarchy (Meta Ads Manager, LinkedIn Campaign Manager), which core operational settings are configured at the 'Ad Set / Ad Group' level?",
    [
      "The primary business objective (e.g., Sales vs. Awareness).",
      "Audience targeting, budget allocation, bidding strategy, schedule dates, and placement selection.",
      "The creative visual image, headline text, and call-to-action button phrasing.",
      "The company credit card billing address and tax registration number.",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "An e-commerce brand manager argues that the company should eliminate Top-of-Funnel (TOFU) awareness campaigns and allocate 100% of their ad spend exclusively to Bottom-of-Funnel (BOFU) conversion ads. According to Meta's advertising research (Midsummer Agency), why is this strategy flawed?",
    [
      "Meta's platform automatically suspends ad accounts that do not run awareness campaigns.",
      "Brands running full-funnel strategies achieve 34% higher ROAS than those focused solely on bottom-funnel conversions, because awareness campaigns introduce cold audiences and build retargeting pools cost-effectively.",
      "Conversion ads are prohibited by law from targeting users under 45 years of age.",
      "Bottom-funnel conversion campaigns never generate sales.",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "In audience targeting architecture (PLMR, Power Digital, Midsummer Agency), which audience type consistently delivers 2 to 3 times higher ROAS during cold prospecting campaigns compared to broad interest targeting?",
    [
      "Targeting all worldwide users aged 18 to 65+ with zero filters.",
      "1% Lookalike Audiences built from a verified seed list of the business's top 20% highest lifetime value (LTV) customers.",
      "Targeting users whose accounts were created in the past 24 hours.",
      "Targeting users exclusively based on their mobile network cellular carrier.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "A B2B enterprise SaaS company marketing a $50,000 annual contract value (ACV) software solution must select a paid social channel. According to platform selection frameworks (Omneky, HubSpot), why is LinkedIn the optimal choice despite having higher average CPCs ($2.00–$7.00+)?",
    [
      "LinkedIn provides free unlimited ad credits to all technology startups.",
      "LinkedIn offers unmatched professional firmographic targeting (job title, seniority, company headcount, industry), where high deal values easily justify higher acquisition costs.",
      "LinkedIn is the only social network capable of hosting short-form video files.",
      "Meta and TikTok legally prohibit B2B software companies from purchasing ads.",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "A performance marketing team launches a Meta conversion campaign with a Target CPA of $40.00. According to Meta's algorithmic learning phase requirements (~50 conversions per ad set per week), what is the minimum recommended daily budget per ad set?",
    ["$40.00 per day", "$285.71 per day", "$50.00 per day", "$1,000.00 per day"],
    1
  ),
  q(
    "t03-v01-q7",
    "An e-commerce campaign spends $4,000 on Meta Ads and generates 2,000,000 impressions, 25,000 link clicks, and $16,000 in attributed e-commerce revenue. What are the campaign's Click-Through Rate (CTR), Cost Per Click (CPC), and Return on Ad Spend (ROAS)?",
    [
      "CTR = 12.5%; CPC = $1.00; ROAS = 2.0x",
      "CTR = 1.25%; CPC = $0.16; ROAS = 4.0x (400%)",
      "CTR = 0.50%; CPC = $0.50; ROAS = 1.5x",
      "CTR = 2.50%; CPC = $2.00; ROAS = 8.0x",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "In paid social financial telemetry (JustAcademy, Supermetrics), why is celebrating a high Return on Ad Spend (e.g., ROAS = 4.0x) dangerous if a business operates with low gross profit margins?",
    [
      "Because ad platforms automatically ban accounts that achieve high ROAS multiples.",
      "Because ROAS measures gross revenue generated per ad dollar, not net business profit; if gross profit margins are under 25%, a 4.0x ROAS (break-even = 1 / 0.25 = 4.0) yields zero net profit or operates at a net cash loss.",
      "Because ROAS is calculated in foreign currency units.",
      "Because high ROAS causes server crashes on Shopify.",
    ],
    1
  ),
  q(
    "t03-v01-q9",
    "Following Apple's iOS App Tracking Transparency (ATT) rollout and browser third-party cookie restrictions (IAB, Improvado), what technical infrastructure must performance marketers implement to maintain tracking resilience?",
    [
      "Purchasing third-party tracking cookies from web scraping vendors.",
      "Implementing Server-Side Conversions API (CAPI) alongside client-side browser pixels to pass authenticated first-party conversion data directly from web servers to ad platforms.",
      "Requesting that all website visitors disable their home internet firewalls.",
      "Eliminating all conversion tracking tags and relying solely on paper customer surveys.",
    ],
    1
  ),
  q(
    "t03-v01-q10",
    "In paid social creative testing methodology (Foundation Marketing, Kepler, Power Digital), what is the gold-standard protocol for running scientific A/B ad creative experiments?",
    [
      "Changing the headline, visual image, video hook, audience, and landing page simultaneously every 12 hours.",
      "Testing one isolated variable at a time (e.g., visual format or opening hook), running the test for at least 7 days to account for weekly consumer cycles, and requiring statistical significance (100+ conversions per variant) before declaring a winner.",
      "Pausing all ads after 50 impressions if they do not generate an immediate sale.",
      "Allowing internal company staff to vote on their favorite ad creative in a staff poll.",
    ],
    1
  ),
];

const PAID_CORE = [
  q(
    "t03-v02-q1",
    "In social media ad auction theory (Xia et al., 2015; Scienxt, 2026), what mathematical formula governs ad ranking and placement in Meta's ad auction?",
    [
      "Total Value = Total Budget ÷ Number of Active Ads",
      "Total Value = (Advertiser Bid × Estimated Action Rate) + Ad Quality / User Value",
      "Total Value = Account Follower Count × Lifetime Ad Spend",
      "Total Value = Video Length in Seconds × Number of Hashtags",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "In auction clearing price mechanics, why does an advertiser with an outstanding ad creative (high Estimated Action Rate and high Ad Quality) frequently pay a lower clearing CPC than a competitor with an inferior ad?",
    [
      "Social media platforms grant free advertising subsidies to non-profit agencies.",
      "High ad quality and predicted engagement directly boost the Total Value score, allowing the advertiser to win auctions and clear at a lower actual cost per action.",
      "Clearing CPCs are calculated strictly by alphabetical sorting of company names.",
      "Ad platforms charge higher fees to advertisers who use video formats.",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "According to Meta's machine learning delivery documentation (Superscale, 2026), what is the minimum conversion threshold required for an ad set to exit the 'Learning Phase'?",
    [
      "Exactly 5 conversions per month.",
      "Approximately 50 optimization conversion events within a rolling 7-day window.",
      "1,000 video views within the first 24 hours.",
      "There is no learning threshold; ad delivery remains 100% constant from day one.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "A media buyer scales an ad set generating consistent $25 conversions by doubling its daily budget from $200/day to $500/day on a Friday afternoon. What unintended operational consequence occurs?",
    [
      "The ad set automatically converts at a 50% lower CPA.",
      "A budget increase exceeding 20% to 30% shocks the algorithm and resets the ad set back into the volatile Learning Phase, causing CPAs to spike significantly.",
      "Meta's billing system suspends the advertiser's credit card.",
      "The ad set is automatically converted into a TikTok video campaign.",
    ],
    1
  ),
  q(
    "t03-v02-q5",
    "Under modern machine learning architectures like Meta's Andromeda update (Segwise, Z2A Digital, 2026), why has media buying work shifted from 70% audience segmentation to 70% creative production?",
    [
      "Because social media platforms have permanently deleted all user accounts.",
      "Advanced deep neural networks evaluate content hooks and creative signals directly to route ads dynamically to micro-audiences, meaning 'Creative is the targeting.'",
      "Because graphic design software is now 100% free of charge.",
      "Because advertisers are legally barred from creating custom audiences.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "In advanced bidding strategies (Amplify, 2026), how does a 'Cost Cap' fundamentally differ from a 'Bid Cap'?",
    [
      "A Cost Cap limits daily ad spend, while a Bid Cap limits total monthly credit card charges.",
      "A Cost Cap directs the algorithm to achieve a target average CPA across delivery, whereas a Bid Cap enforces an absolute ceiling on the maximum bid submitted into any single auction.",
      "Bid Caps only work on search engines, while Cost Caps only work on television networks.",
      "There is zero operational difference between Cost Caps and Bid Caps.",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "An account runs five separate prospecting ad sets targeting overlapping interest segments. An audience overlap audit reveals an overlap rate of 45%. What delivery problem does this create?",
    [
      "The ads will be automatically published on Google Search results.",
      "Internal auction cannibalization occurs: the advertiser's ad sets self-compete in the pre-auction deduplication filter, causing delivery instability and inflating CPMs.",
      "The account will automatically receive a 45% discount on all ad spend.",
      "Overlapping audiences guarantee that ROAS will quadruple.",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "An analyst notices that an ad's CTR and thumbstop rate have declined by 35% over 14 days, while CPM has remained completely flat. What diagnostic conclusion should be drawn?",
    [
      "The audience is fully saturated and the account must be closed.",
      "The ad is experiencing Creative Fatigue (the creative hook has worn out), requiring new creative visual variations rather than broad audience expansion.",
      "The ad platform's payment gateway is experiencing technical errors.",
      "The company's website domain has expired.",
    ],
    1
  ),
  q(
    "t03-v02-q9",
    "Following Apple's iOS App Tracking Transparency (ATT) framework, why must enterprise advertisers deploy Server-Side Conversions API (CAPI) alongside client-side browser pixels?",
    [
      "Browser pixels are completely illegal in all 50 US states.",
      "CAPI streams conversion events directly from the advertiser's web server to platform endpoints, bypassing browser cookie blocks, ad-blockers, and iOS tracking restrictions.",
      "CAPI allows advertisers to bypass paying ad auction fees.",
      "CAPI automatically designs video ads without human designers.",
    ],
    1
  ),
  q(
    "t03-v02-q10",
    "An e-commerce brand manager reviews Q3 performance: Meta reports $120,000 in revenue, TikTok reports $80,000, and Google Ads reports $100,000 (Total = $300,000). However, company bank receipts show actual sales were only $210,000. How does 'Measurement Triangulation' resolve this discrepancy?",
    [
      "By assuming the bank lost $90,000 in cash deposits.",
      "By synthesizing Top-Down Marketing Mix Modeling (MMM), Bottom-Up Multi-Touch Attribution (MTA), and Matched-Market Geo-Testing incrementality to calibrate true causal lift and correct platform over-reporting.",
      "By immediately pausing all digital advertising and relying exclusively on print flyers.",
      "By changing attribution windows to 90-day view-through in every platform.",
    ],
    1
  ),
];

const PAID_HANDS_ON = [
  q(
    "t03-v03-q1",
    "In Lab 1, a performance media buyer sets up a new creative testing campaign in Meta Ads Manager. Why is Ad Set Budget Optimization (ABO) preferred over Advantage Campaign Budget (CBO) during initial creative testing?",
    [
      "CBO is legally prohibited on accounts with under $100,000 monthly spend.",
      "Under CBO, the algorithm rapidly routes 80%+ of spend to the historical winning ad set within 48 hours, starving new creative test ad sets of sufficient impressions to gather statistically valid data.",
      "ABO completely disables Meta's auction bidding algorithms.",
      "ABO automatically generates video captions using artificial intelligence.",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "In Lab 1, an e-commerce brand configures its default attribution window. What is the standard operational attribution setting recommended by Meta for direct-to-consumer conversion campaigns?",
    [
      "90-day view-through and 180-day click.",
      "7-day click and 1-day view attribution window.",
      "First-click attribution with a 1-hour window.",
      "Zero attribution tracking window.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "In Lab 2, an engineering team implements a redundant tracking setup deploying both client-side Meta Pixel and Server-Side Conversions API (CAPI). How does Meta's engine prevent duplicate counting of a single purchase event?",
    [
      "Meta permanently blocks all browser pixel events from firing.",
      "The advertiser transmits identical event_name and unique event_id parameters in both payloads within 48 hours; Meta deduplicates the events, keeping the first received and discarding the duplicate.",
      "Meta requires customers to manually enter an SMS code before checkout.",
      "Deduplication is impossible and double-counting must be accepted as normal.",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "In Lab 2's Advanced Matching audit, which technical cryptographic standard must be applied to customer email addresses and phone numbers before transmission to Meta's CAPI endpoint?",
    [
      "Base64 plain encoding without encryption.",
      "SHA-256 one-way cryptographic hashing of normalized, lowercase customer strings.",
      "Plain text transmission in unencrypted CSV attachments.",
      "Rot13 Caesar cipher substitution.",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "In Lab 3, an analyst constructs Lookalike Audiences for cold prospecting. Which seed audience criteria empirically yields the highest lifetime return on ad spend (ROAS)?",
    [
      "A generic list of 10,000 unverified sweepstakes contest entrants.",
      "A segmented seed list of the top 20% highest lifetime customer value (LTV) purchasers with at least 1,000 confirmed transactions.",
      "A list of users who liked an organic Facebook post 24 months ago.",
      "Scraping competitor Instagram follower handles using web scrapers.",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "In Lab 3's audience hygiene architecture, why is adding a negative exclusion of past 30-day purchasers mandatory for cold prospecting ad sets?",
    [
      "Recent purchasers are legally barred from browsing social media feeds.",
      "To prevent wasting expensive prospecting ad budget on customers who just bought, avoiding brand annoyance and preventing artificially inflated prospecting ROAS metrics.",
      "Because Meta automatically closes accounts that show ads to existing customers.",
      "It cuts daily website bandwidth consumption in half.",
    ],
    1
  ),
  q(
    "t03-v03-q7",
    "In Lab 4, an agency tests 3 video creative hooks on TikTok and Instagram Reels. Video A generates a 38.5% Thumbstop Rate (3-second hook retention) and $24.50 CPA. Video B generates an 18.2% Thumbstop Rate and $46.50 CPA. What diagnostic insight does this provide?",
    [
      "Video B is superior because fewer people watched the opening hook.",
      "Video A's curiosity hook successfully stopped feed scrolling in the critical first 3 seconds, boosting the auction's Estimated Action Rate (EAR) and significantly lowering customer acquisition cost.",
      "Thumbstop rate has zero mathematical correlation with CPA or conversion volume.",
      "The ad account's payment credit card was charged twice for Video B.",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "In Lab 5, an e-commerce campaign spends $5,000 and generates 250,000 impressions, 5,000 link clicks, 200 purchases, and $25,000 in attributed revenue. What are the campaign's Click-Through Rate (CTR), Cost Per Acquisition (CPA), and Return on Ad Spend (ROAS)?",
    [
      "CTR = 10.0%; CPA = $50.00; ROAS = 2.0x",
      "CTR = 2.00%; CPA = $25.00; ROAS = 5.0x (500%)",
      "CTR = 0.50%; CPA = $10.00; ROAS = 1.0x",
      "CTR = 4.00%; CPA = $100.00; ROAS = 10.0x",
    ],
    1
  ),
  q(
    "t03-v03-q9",
    "In Lab 6, a media buyer audits two broad prospecting ad sets using Meta's Audience Overlap Tool and discovers an overlap rate of 42%. What immediate technical remediation is required?",
    [
      "Increasing daily budgets on both ad sets by 300% simultaneously.",
      "Consolidating the two ad sets into a single unified ad set to eliminate internal auction self-competition and stop bidding against the brand's own ads.",
      "Deleting the entire ad account and migrating to offline radio ads.",
      "Changing all ad headlines to uppercase text.",
    ],
    1
  ),
  q(
    "t03-v03-q10",
    "In Lab 6's scaling protocol (Superscale, 2026), why must vertical budget increases on winning ad sets be capped at 20% to 30% per 48-hour window?",
    [
      "Financial banking regulations restrict ad spending increases to 20% weekly.",
      "Budget increases larger than 20% to 30% shock the machine learning model, resetting the ad set back into the volatile Learning Phase and causing CPAs to spike by 30% to 50%.",
      "Meta's billing software cannot calculate percentages above 30%.",
      "Increasing spend above 30% permanently disables the Conversions API.",
    ],
    1
  ),
];

const PAID_PROJECT = [
  q(
    "t03-v04-q1",
    "In social media ad auction theory (Xia et al., 2015; Scienxt, 2026), what mathematical formula governs ad ranking and placement in Meta's real-time ad auction?",
    [
      "Total Value = Total Budget ÷ Number of Active Ads",
      "Total Value = (Advertiser Bid × Estimated Action Rate) + Ad Quality / User Value",
      "Total Value = Account Follower Count × Lifetime Ad Spend",
      "Total Value = Video Length in Seconds × Number of Hashtags",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "In auction clearing price mechanics, why does an advertiser with an outstanding ad creative (high Estimated Action Rate and high Ad Quality) frequently pay a lower clearing CPC than a competitor with an inferior ad?",
    [
      "Social media platforms grant free advertising subsidies to non-profit agencies.",
      "High ad quality and predicted engagement directly boost the Total Value score, allowing the advertiser to win auctions and clear at a lower actual cost per action.",
      "Clearing CPCs are calculated strictly by alphabetical sorting of company names.",
      "Ad platforms charge higher fees to advertisers who use video formats.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "According to Meta's advertising research (Midsummer Agency, Supermetrics), why do brands running full-funnel paid social strategies achieve 34% higher ROAS than those focused exclusively on bottom-funnel conversion ads?",
    [
      "Meta's platform automatically bans ad accounts that run conversion ads alone.",
      "Full-funnel architectures introduce cold audiences at low CPMs, building warm retargeting pools that prevent audience exhaustion and rising customer acquisition costs.",
      "Conversion ads are prohibited by law from targeting users under 45 years of age.",
      "Top-of-funnel awareness campaigns never require creative visual assets.",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "According to Meta's machine learning delivery documentation (Superscale, 2026), what is the minimum conversion threshold required for an ad set to exit the volatile 'Learning Phase'?",
    [
      "Exactly 5 conversions per month.",
      "Approximately 50 optimization conversion events within a rolling 7-day window.",
      "1,000 video views within the first 24 hours.",
      "There is no learning threshold; ad delivery remains 100% constant from day one.",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "A media buyer scales an ad set generating consistent $25 conversions by doubling its daily budget from $200/day to $500/day on a Friday afternoon. What unintended operational consequence occurs?",
    [
      "The ad set automatically converts at a 50% lower CPA.",
      "A budget increase exceeding 20% to 30% shocks the algorithm and resets the ad set back into the volatile Learning Phase, causing CPAs to spike significantly.",
      "Meta's billing system suspends the advertiser's credit card.",
      "The ad set is automatically converted into a TikTok video campaign.",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "Under modern machine learning architectures like Meta's Andromeda update (Segwise, Z2A Digital, 2026), why has media buying work shifted from 70% audience segmentation to 70% creative production?",
    [
      "Because social media platforms have permanently deleted all user accounts.",
      "Advanced deep neural networks evaluate content hooks and creative signals directly to route ads dynamically to micro-audiences, meaning 'Creative is the targeting.'",
      "Because graphic design software is now 100% free of charge.",
      "Because advertisers are legally barred from creating custom audiences.",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "In audience targeting architecture (PLMR, Power Digital, duo Strategy), which audience type consistently delivers 2 to 3 times higher ROAS during cold prospecting campaigns compared to broad interest targeting?",
    [
      "Targeting all worldwide users aged 18 to 65+ with zero filters.",
      "1% Lookalike Audiences built from a verified seed list of the business's top 20% highest lifetime value (LTV) customers.",
      "Targeting users whose accounts were created in the past 24 hours.",
      "Targeting users exclusively based on their mobile network cellular carrier.",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "In redundant first-party tracking architecture deploying both client-side Meta Pixel and Server-Side Conversions API (CAPI), how does Meta's engine prevent duplicate counting of a single purchase event?",
    [
      "Meta permanently blocks all browser pixel events from firing.",
      "The advertiser transmits identical event_name and unique event_id parameters in both payloads within 48 hours; Meta deduplicates the events, keeping the first received and discarding the duplicate.",
      "Meta requires customers to manually enter an SMS code before checkout.",
      "Deduplication is impossible and double-counting must be accepted as normal.",
    ],
    1
  ),
  q(
    "t03-v04-q9",
    "An account runs five separate prospecting ad sets targeting overlapping interest segments. An audience overlap audit reveals an overlap rate of 45%. What delivery problem does this create?",
    [
      "The ads will be automatically published on Google Search results.",
      "Internal auction cannibalization occurs: the advertiser's ad sets self-compete in the pre-auction deduplication filter, causing delivery instability and inflating CPMs.",
      "The account will automatically receive a 45% discount on all ad spend.",
      "Overlapping audiences guarantee that ROAS will quadruple.",
    ],
    1
  ),
  q(
    "t03-v04-q10",
    "An e-commerce brand manager reviews Q3 performance: Meta reports $150,000 in revenue, TikTok reports $90,000, and Google Ads reports $120,000 (Total = $360,000). However, company bank receipts show actual sales were only $240,000. How does 'Measurement Triangulation' resolve this discrepancy?",
    [
      "By assuming the bank lost $120,000 in cash deposits.",
      "By synthesizing Top-Down Marketing Mix Modeling (MMM), Bottom-Up Multi-Touch Attribution (MTA), and Matched-Market Geo-Testing incrementality to calibrate true causal lift and correct platform over-reporting.",
      "By immediately pausing all digital advertising and relying exclusively on print flyers.",
      "By changing attribution windows to 90-day view-through in every platform.",
    ],
    1
  ),
];

export const SMM_SOCIAL_MEDIA_MARKETING_MODULE3_QUIZZES = {
  "t03-v01": PAID_INTRO,
  "t03-v02": PAID_CORE,
  "t03-v03": PAID_HANDS_ON,
  "t03-v04": PAID_PROJECT,
};

const AN_INTRO = [
  q(
    "t04-v01-q1",
    "In social media marketing analytics literature (Hootsuite Blog, MIT Sloan, EnPress Journals), how is 'Social Media Analytics' fundamentally distinguished from 'Vanity Metrics'?",
    [
      "Vanity metrics are calculated using calculus, while analytics is simple arithmetic.",
      "Vanity metrics (e.g., raw likes, follower counts) look impressive on surface reports but correlate weakly with revenue, whereas true social analytics quantifies commercial outcomes, customer acquisition costs, and audience engagement depth.",
      "Vanity metrics only exist on LinkedIn, while social analytics exists only on TikTok.",
      "There is zero operational distinction; both terms refer to the total number of followers.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "In the Social Media Analytics Maturity Curve (Gartner / SMM framework), what defines the operational leap from 'Descriptive Analytics' to 'Diagnostic Analytics'?",
    [
      "Moving from reporting historical data ('What happened?') to conducting root-cause investigation ('Why did it happen?').",
      "Deleting all historical spreadsheets and relying exclusively on automated AI bots.",
      "Increasing weekly ad spend by 500% without reviewing campaign metrics.",
      "Transitioning from text tweets to video formats on Instagram.",
    ],
    0
  ),
  q(
    "t04-v01-q3",
    "When calculating social media engagement, why is 'Engagement Rate by Reach (ERR)' widely recognized as the industry gold standard over 'Engagement Rate by Followers'?",
    [
      "Because calculating by reach does not require any mathematical division.",
      "Because ERR measures what percentage of actual human viewers interacted with the content after seeing it, eliminating distortions caused by inactive, dormant, or ghost followers.",
      "Because total follower count is a private metric that social platforms hide from business managers.",
      "Because ERR is legally mandated by European data privacy regulations.",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "In the Four Pillar Metric Taxonomy, which of the following lists correctly categorizes metrics belonging strictly to the 'Customer Experience & Brand Sentiment' pillar?",
    [
      "Cost Per Click (CPC), Cost Per Acquisition (CPA), and Return on Ad Spend (ROAS).",
      "Net Sentiment Ratio, First Response Time (FRT), and Customer Satisfaction Score (CSAT).",
      "Total Impressions, Unique Reach, and Potential Impressions.",
      "Video 3-second views, Video completion rate, and Total saves.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "A LinkedIn post by an enterprise B2B company receives 1,200 total engagements (likes, comments, reposts, clicks) and reaches 24,000 unique individuals. The company page has 150,000 total followers. What is the Engagement Rate by Reach (ERR)?",
    ["0.80% ERR", "5.00% ERR", "12.5% ERR", "20.0% ERR"],
    1
  ),
  q(
    "t04-v01-q6",
    "In social listening and brand health analysis, a consumer brand logs 6,000 positive sentiment mentions and 2,000 negative sentiment mentions in Q3. What is the brand's Net Sentiment Ratio (NSR)?",
    ["+0.25 NSR", "+0.50 NSR", "+0.75 NSR", "-0.50 NSR"],
    1
  ),
  q(
    "t04-v01-q7",
    "What is a primary analytical limitation of relying exclusively on Native Platform Insights (e.g., Meta Business Suite, LinkedIn Page Analytics) without a centralized analytics layer?",
    [
      "Native platform analytics tools charge a $500 monthly fee per user.",
      "Data is trapped in disconnected platform silos with inconsistent metric definitions, preventing unified cross-channel comparison and downstream website conversion tracking.",
      "Native platform analytics can only store a maximum of seven days of history.",
      "Native analytics are prohibited under corporate compliance guidelines.",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "In social media measurement infrastructure, why is enforcing strict all-lowercase text across all UTM parameter values (e.g., utm_source=linkedin vs utm_source=LinkedIn) considered an essential data hygiene rule?",
    [
      "Lowercase letters transmit twice as fast across cellular networks.",
      "Google Analytics 4 (GA4) treats query parameters as case-sensitive; mixed casing fractures campaign session attribution across duplicate reporting rows in GA4.",
      "Uppercase letters are automatically converted into emoji icons by web servers.",
      "Lowercase tags automatically double website conversion rates.",
    ],
    1
  ),
  q(
    "t04-v01-q9",
    "During a competitive benchmarking review, Brand A records 3,500 total social brand mentions in a month. All direct industry competitors combined recorded 14,000 mentions during the same period. What is Brand A's Social Share of Voice (SOV)?",
    ["12.5% SOV", "20.0% SOV", "25.0% SOV", "50.0% SOV"],
    1
  ),
  q(
    "t04-v01-q10",
    "In closed-loop social media marketing (EasyInsights, Equinet Academy), how does integrating social analytics with Google Analytics 4 (GA4) solve the 'Attribution Blind Spot'?",
    [
      "By automatically paying all social media advertising bills from company bank accounts.",
      "By connecting top-of-funnel social engagement to downstream website behaviors (session duration, lead form completions, e-commerce purchases, assisted conversions), proving business ROI.",
      "By completely replacing the need for social media content creation.",
      "By forcing all social media users to register their real names and tax IDs.",
    ],
    1
  ),
];

const AN_CORE = [
  q(
    "t04-v02-q1",
    "In multi-channel marketing attribution (RevSure AI, Supermetrics), why is relying strictly on 'Last-Touch Attribution (LTA)' considered a fatal strategic error for social media budget allocation?",
    [
      "Because LTA is prohibited by international banking compliance regulations.",
      "Because LTA assigns 100% of conversion credit to the final recorded touchpoint (often branded search or direct URL visits), completely blinding marketers to the top-of-funnel social discovery touchpoints that originally generated customer awareness.",
      "Because LTA requires installing custom server software on client smartphones.",
      "Because LTA only functions on websites built using WordPress.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "In Data-Driven Attribution (DDA), how does the 'Shapley Value' methodology derived from cooperative game theory determine the fair allocation of conversion credit across marketing channels?",
    [
      "By dividing total revenue equally among all marketing department employees.",
      "By calculating each channel's marginal contribution to conversion probability across all possible subset combinations (coalitions) of marketing touchpoints in the customer journey.",
      "By giving 100% of credit to whichever ad platform spent the most budget.",
      "By surveying random website visitors about which ad they remember seeing.",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "In probabilistic graph-based attribution modeling, what is the core mathematical mechanic of 'Markov Chain Attribution'?",
    [
      "Converting all customer passwords into cryptographic hashes.",
      "Modeling the customer journey as state transitions and calculating each channel's weight via the 'Removal Effect'—measuring the percentage drop in total conversions when that channel is removed from the path network.",
      "Eliminating all website tracking cookies and relying on manual postal surveys.",
      "Sorting customer phone numbers in descending order.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "In econometric Marketing Mix Modeling (MMM), how does the geometric 'Adstock Transformation' (Adstock_t = Spend_t + λ × Adstock_{t-1}) account for real-world advertising dynamics?",
    [
      "It doubles advertising budgets automatically on federal holidays.",
      "It models the carryover lag (memory retention decay) of social advertising, capturing how past ad exposures continue to influence consumer buying behavior across subsequent time periods based on the decay parameter λ.",
      "It calculates the physical electricity consumed by social ad servers.",
      "It converts social media video files into compressed GIF animations.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "According to academic research on Marketing Mix Modeling (arXiv:2411.02538), what is 'Channel Influence Bias (CIB)' and why does standard regression underestimate social media ROI?",
    [
      "Media buyers are personally biased toward using their favorite mobile apps.",
      "Standard MMM treats channels as independent variables, failing to capture the indirect cross-channel effect where top-of-funnel social media advertising stimulates downstream searches on Google and direct website visits.",
      "Television networks legally manipulate social media analytics reporting.",
      "Social media algorithms deliberately hide 50% of ad impressions from analytics.",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "In the S-curve / Hill function saturation model of advertising response, what critical economic change occurs after monthly ad spend passes the inflection point (Spend_{half})?",
    [
      "Total revenue immediately crashes to zero dollars.",
      "Marginal ROAS (dRevenue/dSpend) begins to diminish due to audience saturation and ad fatigue, meaning each additional advertising dollar generates progressively less incremental revenue.",
      "The platform's advertising auction automatically switches from second-price to first-price rules.",
      "Ad platforms provide free billboard advertising to compensate for high spend.",
    ],
    1
  ),
  q(
    "t04-v02-q7",
    "In cohort retention analytics (Matomo, 2026), what diagnostic signal indicates that a business has achieved healthy customer retention and audience-product fit?",
    [
      "The retention curve drops continuously to 0% by week 4.",
      "The cohort retention decay curve flattens into a horizontal plateau over time, demonstrating that a stable core of acquired users continues to engage and transact repeatedly.",
      "Total website page views exceed 1,000,000 visits in the first hour.",
      "Customer support receives zero emails or phone calls.",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "In predictive Customer Lifetime Value (CLV) analytics (Analytics Vidhya), what two latent behavioral dimensions are modeled by the probabilistic Beta-Geometric / Negative Binomial Distribution (BG/NBD) model?",
    [
      "Screen brightness preference and smartphone battery capacity.",
      "An individual customer's transaction purchasing rate while active, and the customer's probability of unobserved churn (drop-out) after each transaction.",
      "The user's credit card expiration date and physical shipping zip code.",
      "The total number of emoji reactions submitted in Instagram comments.",
    ],
    1
  ),
  q(
    "t04-v02-q9",
    "In social media A/B testing statistics (Kepler, 2026), what is 'The Peeking Problem' and how does it invalidate experimental results?",
    [
      "Employees looking at competitor ads on public social feeds.",
      "Continuously checking live ad test data daily and prematurely declaring a winner the moment p < 0.05, which drastically inflates the false-positive rate (Type I error) from 5% to over 30%.",
      "Users taking screenshots of social media video ads on mobile devices.",
      "Running ad split-tests across multiple time zones simultaneously.",
    ],
    1
  ),
  q(
    "t04-v02-q10",
    "In modern marketing analytics governance, how does 'Measurement Triangulation' bridge the gap between top-down Marketing Mix Modeling (MMM), bottom-up Multi-Touch Attribution (MTA), and Incrementality Testing?",
    [
      "By picking whichever model reports the highest revenue and deleting the others.",
      "By using top-down MMM for macro budget allocation, bottom-up MTA for granular tactical optimization, and matched-market geo-holdout experiments as causal ground truth to calibrate and de-bias both models.",
      "By averaging the three numbers together without considering statistical causality.",
      "By outsourcing all marketing analytics decisions to external third-party auditors.",
    ],
    1
  ),
];

const AN_HANDS_ON = [
  q(
    "t04-v03-q1",
    "In Lab 1, an analyst builds a cross-platform performance dashboard in Google Sheets. An Instagram Reel records 1,800 total engagements (likes, comments, saves, shares) and reaches 40,000 unique accounts. The brand account has 200,000 followers. What is the Engagement Rate by Reach (ERR) and why is it superior to Engagement Rate by Followers?",
    [
      "ERR = 0.90%; it is superior because it includes automated bot followers.",
      "ERR = 4.50%; it is superior because it measures interactions against actual human viewers who saw the post, eliminating distortions from dormant followers.",
      "ERR = 22.2%; it evaluates total followers divided by impressions.",
      "ERR = 50.0%; it measures video watch time divided by total likes.",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "In Lab 1's organic virality telemetry, a LinkedIn document carousel receives 800 total reposts/shares across 50,000 unique impressions. What is the Virality Rate?",
    ["0.16% Virality Rate", "1.60% Virality Rate", "16.0% Virality Rate", "62.5% Virality Rate"],
    1
  ),
  q(
    "t04-v03-q3",
    "In Lab 2, an analyst tracks a customer path: (1) Paid Social Facebook ad click -> (2) Organic LinkedIn article view -> (3) Email newsletter click -> (4) Google Branded Search conversion ($500 order). Under a Position-Based (U-Shaped 40-20-40) attribution model, how is the $500 revenue allocated?",
    [
      "$500 to Google Branded Search, $0 to all other channels.",
      "$200 (40%) to Paid Social, $50 (10%) to Organic LinkedIn, $50 (10%) to Email, and $200 (40%) to Google Branded Search.",
      "$125 (25%) equally across all four touchpoints.",
      "$500 to Paid Social, $0 to Google Branded Search.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "In Lab 2's cooperative game theory attribution model, what is the core operational advantage of deploying 'Shapley Value Decomposition' over arbitrary rule-based models?",
    [
      "It allows marketing teams to fabricate customer survey responses.",
      "It evaluates each marketing channel's marginal contribution across all possible coalitional subsets of touchpoints, ensuring mathematically fair, non-negative, and axiomatic credit distribution.",
      "It permanently deletes all historical ad spend data.",
      "It eliminates the need to pay advertising platforms for ad clicks.",
    ],
    1
  ),
  q(
    "t04-v03-q5",
    "In Lab 3, a data scientist authors a Python script to model geometric adstock carryover decay: Adstock_t = Spend_t + λ × Adstock_{t-1}. If Channel A has a decay parameter λ = 0.50 and Channel B has λ = 0.80, what are their respective advertising half-lives in weeks?",
    [
      "Channel A = 0.5 weeks; Channel B = 0.8 weeks.",
      "Channel A = 1.00 week; Channel B = 3.11 weeks, demonstrating Channel B has 3x longer persistent memory.",
      "Channel A = 5.0 weeks; Channel B = 8.0 weeks.",
      "Both channels have an identical half-life of 7.0 days.",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "In Lab 3's Hill function S-curve simulation, an analyst plots the first derivative of the revenue response curve (Marginal ROAS = dRevenue / dSpend). At what point should executive leadership freeze further budget increases to that channel?",
    [
      "As soon as the first derivative reaches 10.0.",
      "When Marginal ROAS drops to 1.0 (the break-even margin threshold), indicating that each additional dollar of ad spend generates less than one dollar of incremental gross revenue.",
      "When total monthly ad spend reaches exactly $1,000.",
      "When competitor brands complain about the company's market share.",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "In Lab 4, an analyst inspects a 12-week cohort retention matrix for users acquired via LinkedIn Ads versus TikTok Ads. The LinkedIn cohort retention curve drops from 100% to 51% by Week 3 and plateaus at 32% through Week 12. What does this horizontal plateau indicate?",
    [
      "That LinkedIn's mobile application stopped functioning in Week 3.",
      "That customer churn has stabilized and the business has achieved true audience-product fit, establishing a predictable, loyal repeat-transaction customer base.",
      "That all 100% of acquired users have requested full refunds.",
      "That the advertising pixel was uninstalled in Week 3.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "In Lab 4's predictive Customer Lifetime Value (CLV) modeling, why is the probabilistic Beta-Geometric / Negative Binomial Distribution (BG/NBD) model superior to simple historical averages?",
    [
      "It assumes all customers live forever and spend exactly $100 per day.",
      "It models both the individual transaction rate while a customer is active and the unobserved probability of customer churn after each purchase, preventing linear over-estimation.",
      "It requires zero mathematical data inputs.",
      "It automatically refunds unhappy customers via bank transfer.",
    ],
    1
  ),
  q(
    "t04-v03-q9",
    "In Lab 5, an analyst runs an A/B test between Ad Hook A and Ad Hook B. Control A receives 250 conversions from 10,000 visitors (2.50% CVR); Variant B receives 340 conversions from 10,000 visitors (3.40% CVR). The computed two-proportion Z-score is Z = 3.75 (p-value = 0.00018). What conclusion is statistically valid at a 95% confidence level (α = 0.05)?",
    [
      "The test is inconclusive and must run for another 12 months.",
      "Because Z = 3.75 exceeds the critical threshold of 1.96 (p < 0.05), the null hypothesis is rejected; Variant B's conversion lift is statistically significant and not due to random chance.",
      "Control A is the superior creative variant because 2.50% is a round number.",
      "The test must be discarded because sample sizes exceeded 1,000 visitors.",
    ],
    1
  ),
  q(
    "t04-v03-q10",
    "In Lab 6, an enterprise engineering team audits its Server-Side Conversions API (CAPI) implementation in Meta Event Manager. What diagnostic parameter pair must be identical across both client-side browser and server-side payloads to guarantee 100% event deduplication?",
    [
      "The user's home street address and credit card CVV number.",
      "Matching event_name (e.g., 'Purchase') and a unique, deterministic event_id generated at the time of the transaction.",
      "The computer monitor serial number and desktop wallpaper filename.",
      "The user's social security number and postal tracking barcode.",
    ],
    1
  ),
];

const AN_PROJECT = [
  q(
    "t04-v04-q1",
    "In Phase 1 of the 5-Phase Social Media Analytics Sprint, why is transitioning from 'Vanity Metrics' to 'Value Metrics' considered the most critical strategic shift?",
    [
      "Vanity metrics are legally prohibited under federal trade guidelines.",
      "Vanity metrics (e.g., surface likes, total followers) look impressive on reports but correlate weakly with pipeline revenue, whereas value metrics (ERR, CPA, CAC, ROAS, LTV) quantify commercial health and cash flow.",
      "Social media platforms charge extra fees for tracking follower counts.",
      "Value metrics only function on desktop computers.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "When benchmarking post engagement across platforms, an organic Instagram post generates 2,500 engagements across 50,000 unique viewers on an account with 250,000 followers. What is the Engagement Rate by Reach (ERR) and why is it superior to Engagement Rate by Followers?",
    [
      "ERR = 1.00%; it is superior because it incorporates inactive historical followers.",
      "ERR = 5.00%; it is superior because it measures interactions against actual human viewers who saw the post, eliminating distortions from dormant followers.",
      "ERR = 10.0%; it divides total followers by unique reach.",
      "ERR = 25.0%; it measures video watch time divided by impressions.",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "In customer care analytics, an enterprise brand records an average First Response Time (FRT) of 45 minutes and a Net Sentiment Ratio (NSR) of +0.60. How is Net Sentiment Ratio mathematically calculated from raw brand mentions?",
    [
      "NSR = Total Mentions ÷ Total Followers",
      "NSR = (Positive Mentions - Negative Mentions) ÷ (Positive Mentions + Negative Mentions)",
      "NSR = Total Positive Mentions × Total Video Views",
      "NSR = Total Customer Support Tickets ÷ Average Response Time",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "In multi-touch attribution modeling, how does game-theoretic 'Shapley Value Decomposition' fundamentally correct the systemic bias of Last-Touch Attribution (LTA)?",
    [
      "By automatically deleting all direct and branded search conversions from reports.",
      "By evaluating each marketing channel's marginal contribution across all possible coalitional subsets of touchpoints, restoring fair credit to top-of-funnel social discovery channels that LTA blinds leadership to.",
      "By giving 100% of credit to whichever channel spent the most budget.",
      "By forcing all customers to complete survey pop-ups after purchasing.",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "In econometric Marketing Mix Modeling (MMM), an analyst models media carryover using geometric adstock: Adstock_t = Spend_t + λ × Adstock_{t-1}. If a brand's social ad campaign has a decay parameter λ = 0.70, what is the advertising half-life in weeks?",
    [
      "Exactly 0.70 weeks.",
      "Approximately 1.94 weeks, meaning 50% of the advertising impact persists nearly two weeks after spend occurs.",
      "Exactly 7.00 weeks.",
      "Zero weeks; ad effects evaporate within 24 hours.",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "In the Hill function S-curve response model of advertising returns, why should an executive marketing team monitor Marginal ROAS (dRevenue / dSpend) rather than Average ROAS?",
    [
      "Average ROAS is calculated in foreign currency units.",
      "Marginal ROAS reveals the incremental return produced by the very next dollar spent; when Marginal ROAS drops below 1.0, additional budget expansion destroys profit even if Average ROAS appears healthy (e.g., 3.5x).",
      "Marginal ROAS is only used for non-profit organizations.",
      "Average ROAS is prohibited under GAAP accounting standards.",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "In cohort retention analytics (Matomo, Analytics Vidhya), what behavioral phenomenon is captured when an acquisition cohort's 12-week retention curve flattens into a horizontal plateau?",
    [
      "The company's website has crashed permanently.",
      "User churn has stabilized and the business has established true product-market fit, securing a predictable base of repeat-transacting customers.",
      "All customers have requested chargebacks on their credit cards.",
      "The tracking cookie expired after 30 days.",
    ],
    1
  ),
  q(
    "t04-v04-q8",
    "In social media A/B testing methodology, why is 'The Peeking Problem' dangerous to statistical validity?",
    [
      "Competitors can look at your ad creatives in public ad libraries.",
      "Continuously checking test metrics daily and stopping the test prematurely upon seeing p < 0.05 inflates the false-positive rate (Type I error) from 5% to over 30%, declaring illusory winners.",
      "It causes social ad accounts to be banned by platform administrators.",
      "It requires running ad creatives exclusively on mobile devices.",
    ],
    1
  ),
  q(
    "t04-v04-q9",
    "An e-commerce engineering team implements a redundant Server-Side Conversions API (CAPI) setup. What technical mechanism ensures that a purchase event sent by both the browser pixel and the server endpoint is not counted twice in Meta Ads Manager?",
    [
      "Meta automatically disables browser pixel tracking after server setup.",
      "Transmitting matching event_name and a unique, deterministic event_id parameter in both payloads within 48 hours allows Meta's engine to deduplicate the events, retaining only one.",
      "Users are required to solve a CAPTCHA before completing checkout.",
      "All duplicate conversions are refunded to customer credit cards.",
    ],
    1
  ),
  q(
    "t04-v04-q10",
    "An executive marketing leader reviews Q4 reports: Meta claims $200,000 in attributed revenue, Google Ads claims $150,000, and TikTok claims $100,000 (Total = $450,000). Actual company bank deposits show $300,000 in total sales. How does the 'Measurement Triangulation' framework resolve this discrepancy?",
    [
      "By accusing the corporate bank of losing $150,000 in cash deposits.",
      "By synthesizing Top-Down Econometric MMM (macro spend elasticity), Bottom-Up MTA (tactical path weighting), and Matched-Market Geo-Holdouts (causal incremental iROAS) to calibrate true incremental lift and eliminate platform over-reporting.",
      "By averaging the platform-reported numbers together without statistical testing.",
      "By changing attribution windows to 90-day view-through across all accounts.",
    ],
    1
  ),
];

export const SMM_SOCIAL_MEDIA_MARKETING_MODULE4_QUIZZES = {
  "t04-v01": AN_INTRO,
  "t04-v02": AN_CORE,
  "t04-v03": AN_HANDS_ON,
  "t04-v04": AN_PROJECT,
};

const IM_INTRO = [
  q(
    "t05-v01-q1",
    "In modern digital marketing literature (GRIN, Sprout Social, Coursera, JSDM), how does 'Influencer Marketing' fundamentally differ from traditional 'Celebrity Endorsements'?",
    [
      "Influencer marketing is legally restricted to audio podcasts, while celebrities only appear on television.",
      "Traditional celebrities possess mass fame but lack deep two-way community interactions, whereas influencers are perceived as everyday niche authorities who cultivate active engagement and trust with their followers.",
      "Celebrity endorsements never cost money because celebrities promote products for free.",
      "There is zero strategic difference; both terms are 100% synonymous.",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "In the foundational '3 R's Framework' of influencer evaluation (Coursera, Sprout Social), which dimension evaluates the depth of meaningful engagement and audience dialogue stimulated by a creator?",
    ["Reach", "Resonance", "Rate Card", "Retargeting"],
    1
  ),
  q(
    "t05-v01-q3",
    "According to industry benchmark data across creator tiers (Modash, Yung Media, WsCube Tech), what inverse relationship consistently characterizes follower scale and audience engagement?",
    [
      "As an influencer's follower count increases into the millions, their average engagement rate sharply declines, whereas smaller nano and micro creators achieve significantly higher engagement percentages.",
      "Larger follower counts automatically double engagement rates across all platforms.",
      "Nano-influencers have higher partnership fees than Hollywood celebrities.",
      "Follower counts have zero mathematical connection to reach or engagement.",
    ],
    0
  ),
  q(
    "t05-v01-q4",
    "A regional artisan skincare brand with a limited marketing budget seeks to drive local awareness and highly engaged product reviews. According to tier classification frameworks (JSDM, Sprout Social), which creator category is best suited?",
    [
      "Mega-influencers with over 5 million global followers.",
      "Nano-influencers (1,000–10,000 followers) and Micro-influencers (10,000–100,000 followers) who possess intimate community trust, niche relevance, and cost-effective collaboration options.",
      "Super Bowl television commercial actors.",
      "Automated bot accounts generating automated spam comments.",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "According to recent creator economy research (Modash 2026 Strategy Guide), why is the 'Hybrid Compensation Model' (base creative fee + performance commissions) replacing pure flat-fee and pure affiliate models?",
    [
      "Because pure flat fees are banned under federal banking regulations.",
      "It provides creators with guaranteed income security for production labor while aligning brand interests through backend performance incentives, reducing financial risk for both parties.",
      "It requires influencers to pay the brand for product promotion rights.",
      "It eliminates the need to track sales using UTM links or promo codes.",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "Under regulatory compliance frameworks (US FTC Guidelines & Indian ASCI Guidelines; JSDM, Sprout Social), when is an influencer legally required to disclose a commercial brand relationship?",
    [
      "Only when the influencer is paid more than $100,000 in cash.",
      "Whenever there is any 'material connection'—including monetary fees, free gifted products, travel accommodations, discounts, or personal employment ties.",
      "Disclosures are purely voluntary and have no legal backing.",
      "Only when promoting pharmaceutical prescription drugs.",
    ],
    1
  ),
  q(
    "t05-v01-q7",
    "In regulatory disclosure mechanics, which of the following practices violates FTC and ASCI guidelines for sponsored social media posts?",
    [
      "Using the platform's native Paid Partnership label at the top of the post.",
      "Hiding the disclosure tag #ad behind the 'More' truncation fold or burying it in a cluster of 30 unrelated hashtags at the very bottom of the caption.",
      "Superimposing a clear text disclosure on a video frame for at least 3 seconds.",
      "Verbally stating brand sponsorship in the first 10 seconds of a YouTube video.",
    ],
    1
  ),
  q(
    "t05-v01-q8",
    "An influencer campaign on Instagram reaches 50,000 unique accounts and generates 2,500 total engagements (likes, comments, saves, shares). The creator has 100,000 total followers. What is the Engagement Rate by Reach (ERR)?",
    ["1.25% ERR", "5.00% ERR", "10.0% ERR", "25.0% ERR"],
    1
  ),
  q(
    "t05-v01-q9",
    "A direct-to-consumer brand invests $4,000 in an influencer campaign: paying a $2,500 flat fee, shipping $500 in product inventory, and spending $1,000 to boost the content via Spark Ads. The campaign generates $24,000 in tracked revenue. What are the campaign's ROAS and ROI?",
    [
      "ROAS = 2.4x; ROI = 140%",
      "ROAS = 6.0x (600%); ROI = 500%",
      "ROAS = 9.6x; ROI = 860%",
      "ROAS = 1.5x; ROI = 50%",
    ],
    1
  ),
  q(
    "t05-v01-q10",
    "In modern multi-channel paid social strategy (Factory Communication), what is the primary operational advantage of transforming high-performing organic creator content into 'Spark Ads' (TikTok) or 'Partnership Ads' (Instagram)?",
    [
      "It permanently prevents the creator from working with any competitors.",
      "It combines the authentic social proof of creator-native content with the granular audience targeting and algorithmic scale of paid ad managers, boosting conversions.",
      "It allows brands to avoid paying social media ad platforms for media impressions.",
      "It automatically guarantees that content will appear on television broadcasts.",
    ],
    1
  ),
];

const IM_CORE = [
  q(
    "t05-v02-q1",
    "In social media psychology and consumer behavior (Hovland & Weiss, 1953; Ohanian, 1990; Economic Sciences), what three core psychological dimensions constitute the 'Source Credibility Model' governing influencer persuasion?",
    [
      "Follower Count, Verification Badge Status, and Daily Posting Frequency.",
      "Perceived Trustworthiness (unbiased honesty), Perceived Expertise (category authority), and Attractiveness / Relatability (aspirational lifestyle similarity).",
      "Video Resolution, Studio Microphone Brand, and Backdrop Lighting.",
      "Number of Brand Sponsorships, Rate Card Price, and Management Agency Size.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "In forensic creator auditing (Talentir; Modash; HypeAuditor), what diagnostic anomaly in a creator's historical follower growth curve strongly indicates the fraudulent purchase of automated bot followers?",
    [
      "A slow, steady linear growth curve spanning 24 months of consistent posting.",
      "A sudden, nearly vertical step-function spike gaining 30,000 followers in 48 hours without corresponding viral content, followed by an immediate plateau or gradual steady decay.",
      "Temporary follower unfollows following an unpopular controversial video.",
      "Rapid follower growth coinciding with a featured interview on national television.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "When auditing audience authenticity, a performance brand inspects a prospective creator's profile. Which of the following comment patterns is a telltale signature of an artificial 'Engagement Pod'?",
    [
      "In-depth customer inquiries asking about product sizing, fabric texture, and shipping times.",
      "Dozens of generic, one-word or emoji-only comments (e.g., 'Fire!', 'Love this!', 'Check DMs') posted within the first 15 minutes by verified creator accounts operating in unrelated industries.",
      "Constructive criticism debating a technical software feature demonstrated in the video.",
      "Users tagging friends with personalized inside jokes.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "In audience data auditing, what is the minimum acceptable 'Audience Credibility Score (ACS)' threshold established by enterprise marketing organizations before committing marketing spend?",
    [
      "25.0% Real Followers",
      "At least 75.0% Real Human Followers (less than 25% suspicious accounts, bots, or mass-follower scrapers).",
      "Exactly 50.0% Real Followers",
      "Follower authenticity does not matter as long as the creator has over 1 million followers.",
    ],
    1
  ),
  q(
    "t05-v02-q5",
    "An e-commerce brand has a $50,000 influencer budget. According to portfolio optimization modeling, why does deploying a diversified portfolio (2 Macro + 8 Micro + 15 Nano creators) consistently outperform hiring a single Mega-Influencer with 1.2M followers?",
    [
      "Because mega-influencers are legally prohibited from promoting commercial products.",
      "The diversified portfolio mitigates single-creator failure risk, leverages the significantly higher engagement rates of micro/nano tiers, generates 20+ authentic UGC assets, and captures higher targeted reach and conversions for identical capital.",
      "Mega-influencers only accept payment in gold bullion.",
      "Diversified portfolios eliminate the need to track campaign conversions.",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "In modern influencer legal contracts (Backstage, Sprout Social), what critical operational capability does a 'Paid Advertising Whitelisting' clause grant to the sponsoring brand?",
    [
      "The right to change the creator's personal legal name.",
      "Permission to run paid dark ads (such as TikTok Spark Ads or Meta Partnership Ads) directly through the creator's social handle to custom audience targets, scaling authentic content beyond the creator's organic reach.",
      "The right to access the creator's private bank account information.",
      "Complete ownership of all future videos produced by the creator for the next 10 years.",
    ],
    1
  ),
  q(
    "t05-v02-q7",
    "An influencer agreement includes a 60-day 'Category Exclusivity Clause.' What does this clause require of the creator, and how does it economically impact campaign pricing?",
    [
      "It prohibits the creator from purchasing clothing from retail stores, reducing fees by 50%.",
      "It legally bars the creator from endorsing direct commercial competitors for 60 days, requiring the brand to pay a premium (typically 20% to 50% above standard rates) to compensate for forgone sponsorship income.",
      "It requires the creator to exclusively use Facebook and delete all other social apps.",
      "It requires the creator to post 100 times per day without compensation.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "In creative briefing architecture (Backstage; How to Build Partnerships), why is enforcing the '70/30 Creative Autonomy Rule' essential for campaign effectiveness?",
    [
      "Brands should write 70% of the video script and allow the creator to choose the video title.",
      "The brand controls 30% strategic foundation (USPs, mandatory CTAs, disclosures), while granting the creator 70% editorial freedom over storytelling, tone, and humor, preventing robotic corporate scripting that destroys audience trust.",
      "Creators must spend 70% of the video talking about competitor flaws.",
      "30% of the video must be filmed in total silence.",
    ],
    1
  ),
  q(
    "t05-v02-q9",
    "In economic valuation telemetry, how is 'Earned Media Value (EMV)' calculated, and what is its primary analytical limitation when evaluated by executive finance leadership?",
    [
      "EMV measures physical retail store foot traffic; its limitation is requiring satellite imagery.",
      "EMV estimates the paid advertising equivalent cost required to achieve identical reach and engagement; its limitation is that it represents an estimated media equivalence index rather than verified, realized cash revenue.",
      "EMV is calculated by multiplying follower count by product price; its limitation is only working on Twitter.",
      "EMV calculates employee salaries; its limitation is excluding income taxes.",
    ],
    1
  ),
  q(
    "t05-v02-q10",
    "An enterprise brand runs a creator activation across two regional markets while holding out two matched control markets with zero creator promotions. What causal marketing metric does this 'Matched-Market Geo-Holdout' experiment measure?",
    [
      "Total social media app store downloads worldwide.",
      "Causal Incremental Return on Ad Spend (iROAS), proving whether influencer activations stimulated net-new demand or merely claimed credit for consumers who would have purchased organically.",
      "The average typing speed of mobile website visitors.",
      "The exact internet bandwidth utilized by video streaming servers.",
    ],
    1
  ),
];

const IM_HANDS_ON = [
  q(
    "t05-v03-q1",
    "In Lab 1, an analyst conducts a forensic audit on a creator with 150,000 followers. A platform audit reveals an Audience Credibility Score (ACS) of 54.0%, and a follower graph showing an overnight increase of 40,000 followers without any viral content. What operational action should the brand take?",
    [
      "Immediately hire the creator and pay double their standard rate card.",
      "Reject the creator: an ACS of 54% fails the mandatory enterprise threshold (>= 75%), and the step-function growth curve indicates fraudulent bulk bot purchases that would dilute brand ad spend.",
      "Ask the creator to delete their Instagram account.",
      "Report the creator to the local police department.",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "In Lab 1's comment forensics, an auditor inspects a creator's latest 10 posts. Each post receives 500 comments, but over 85% of comments consist strictly of single emojis or identical generic phrases ('Awesome post!', 'Check DMs') posted within 15 minutes of upload by other verified creators. What fraudulent mechanism does this indicate?",
    [
      "Natural organic virality from deeply engaged consumer advocates.",
      "Participation in an Engagement Pod, where creators collude to artificially inflate algorithmic engagement metrics without real consumer resonance.",
      "A technical bug in the social media platform's server code.",
      "High-intent buyers attempting to redeem discount promo codes.",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "In Lab 2, a brand manager drafts a creative brief. According to the '70/30 Creative Autonomy Rule' (Backstage), how should the brand balance script control versus creator freedom?",
    [
      "The brand must write a 100% word-for-word script that the creator must memorize and recite verbatim.",
      "The brand controls the 30% strategic foundation (USPs, CTA, promo code, FTC #ad disclosure), while granting 70% creative autonomy to the creator for storytelling, tone, humor, and visual framing.",
      "The creator decides the product price, while the brand chooses the background music.",
      "The brand allows the creator to make unsupported medical health claims.",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "In Lab 3, an enterprise agency drafts an influencer contract. Why is including a dedicated 'Paid Advertising Whitelisting' clause critical for maximizing campaign return?",
    [
      "It grants the brand full ownership of the creator's personal smartphone.",
      "It legally authorizes the brand to run paid ads (such as TikTok Spark Ads or Meta Partnership Ads) directly through the creator's handle to targeted audiences for 30–90 days, scaling top-performing assets beyond organic reach.",
      "It prevents the creator from ever publishing organic content again.",
      "It automatically exempts the brand from paying taxes on advertising spend.",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "In Lab 3's legal compliance review, an influencer agrees to promote a beverage brand in exchange for $2,000 and 12 free cases of product. Which disclosure method satisfies US FTC and ASCI legal standards?",
    [
      "Hiding the word #partner in a cluster of 30 hashtags at the bottom of the comment section.",
      "Placing a clear, prominent #ad or #sponsored disclosure in the first 3 lines of the caption (above the 'More' fold) and including an on-screen text disclosure for at least 3 seconds in the video.",
      "Stating that the product was purchased with their own money.",
      "Adding no disclosure because free gifted products do not count as commercial compensation.",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "In Lab 4, an outreach specialist authors a cold pitch to a beauty creator. According to high-converting pitch frameworks (How to Build Partnerships), which structural approach yields the highest reply rate?",
    [
      "Sending an unpersonalized 5-page generic corporate press release with zero greeting.",
      "A personalized 7-to-10 sentence email referencing a specific recent video of the creator's, explaining clear audience alignment, offering a paid hybrid collaboration, and providing a low-friction call-to-action.",
      "Sending 50 identical direct messages per hour from an automated bot account.",
      "Threatening legal action if the creator does not reply within 24 hours.",
    ],
    1
  ),
  q(
    "t05-v03-q7",
    "In Lab 5's tracking architecture, an analyst generates dynamic campaign links in Google Sheets. Why must the formula wrap all UTM parameter variables in the =LOWER() function?",
    [
      "Lowercase letters load twice as fast on mobile web browsers.",
      "Google Analytics 4 (GA4) is case-sensitive; using mixed case (e.g., 'Instagram' vs 'instagram') fractures session attribution across duplicate reporting rows in GA4.",
      "Lowercase UTM tags automatically prevent ad-blockers from operating.",
      "Uppercase letters are rejected by internet domain name servers.",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "In Lab 5, why is pairing unique tracking UTM links with custom promotional coupon codes (e.g., JESS20) mandatory for capturing full influencer conversion attribution?",
    [
      "Promo codes automatically double the e-commerce store's profit margin.",
      "Promo codes capture cross-device and delayed conversions (e.g., users who see an Instagram Story on mobile but complete checkout later on a desktop computer without clicking the link).",
      "Social media platforms legally require discount codes on all sponsored posts.",
      "Coupon codes prevent customers from returning purchased items.",
    ],
    1
  ),
  q(
    "t05-v03-q9",
    "In Lab 6, a creator's sponsored post generates 3,600 total engagements and reaches 60,000 unique human accounts. The creator has 120,000 total followers. The brand paid a $1,080 collaboration fee. What are the Engagement Rate by Reach (ERR) and Cost Per Engagement (CPE)?",
    [
      "ERR = 3.00%; CPE = $1.00",
      "ERR = 6.00%; CPE = $0.30",
      "ERR = 12.0%; CPE = $0.05",
      "ERR = 50.0%; CPE = $2.50",
    ],
    1
  ),
  q(
    "t05-v03-q10",
    "In Lab 6, an e-commerce brand spends $6,000 on an influencer campaign ($3,000 creator fees, $1,000 product costs, $2,000 paid Spark Ad boosting) and tracks $36,000 in attributed e-commerce revenue. What are the campaign's ROAS and Net ROI?",
    [
      "ROAS = 3.6x; Net ROI = 260%",
      "ROAS = 6.0x (600%); Net ROI = 500%",
      "ROAS = 12.0x; Net ROI = 1,100%",
      "ROAS = 1.5x; Net ROI = 50%",
    ],
    1
  ),
];

const IM_PROJECT = [
  q(
    "t05-v04-q1",
    "In Phase 1 and 2 of the 5-Phase Creator Optimization Sprint, why is evaluating candidate creators through 'Source Credibility Theory' (Ohanian, 1990) superior to relying on raw follower counts?",
    [
      "Raw follower count is a proprietary metric hidden by social media algorithms.",
      "Source Credibility Theory establishes that persuasive conversion impact depends on Perceived Trustworthiness, Expertise, and Relatability, whereas massive follower counts frequently mask low engagement, bot inflation, and weak audience persuasion.",
      "Source Credibility Theory allows brands to bypass paying sales taxes on influencer fees.",
      "Follower counts only measure desktop computer users.",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "In forensic creator vetting, an auditor reviews a creator with 200,000 followers and discovers an Audience Credibility Score (ACS) of 58.0% and an overnight spike of 35,000 followers without any viral post. What diagnostic conclusion should be drawn?",
    [
      "The creator has achieved viral mainstream fame and should be signed immediately.",
      "The profile fails the enterprise credibility threshold (ACS >= 75%) and exhibits clear evidence of bulk bot click-farm purchases, presenting a severe risk of ad budget waste.",
      "The creator's smartphone was infected with an email virus.",
      "The social media platform artificially restricted the creator's analytics reporting.",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "When auditing comments across an influencer's sponsored posts, which pattern represents clear evidence of an artificial 'Engagement Pod'?",
    [
      "Followers asking technical questions regarding product warranty terms.",
      "Dozens of immediate generic 1-word praises or emoji clusters ('Fire!', 'Love this!', 'Check DMs') left within 15 minutes of upload by fellow creator accounts in reciprocal networks.",
      "Long, detailed personal stories about how the product resolved a skin condition.",
      "Users sharing direct discount links with family members.",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "In creator portfolio resource allocation, an e-commerce director with a $60,000 budget chooses a diversified portfolio (2 Macro + 10 Micro + 20 Nano creators) over a single Mega-Influencer with 1.5M followers. What economic principle justifies this decision?",
    [
      "Mega-influencers are prohibited by law from promoting retail products.",
      "The Engagement Inverse Law: smaller creator tiers achieve significantly higher engagement rates (3%–10%+ vs 1.2%), diversify single-creator failure risk, generate 30+ UGC assets, and achieve 2.3x higher conversions for identical spend.",
      "Nano-influencers possess larger global audiences than mega-celebrities.",
      "Multi-creator portfolios completely eliminate the need for contracts.",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "In modern influencer contract governance (Backstage, FTC Guidelines), why is contractually securing 'Paid Advertising Whitelisting Rights' for 30 to 90 days considered an essential performance clause?",
    [
      "It allows the brand to access the creator's private direct messages.",
      "It authorizes the brand to run targeted paid ads (such as TikTok Spark Ads or Meta Partnership Ads) directly through the creator's social handle, scaling authentic high-converting assets with algorithmic precision.",
      "It requires the creator to work full-time as an employee of the brand.",
      "It eliminates the need for FTC commercial disclosures.",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "Under US FTC and Indian ASCI regulatory compliance standards, which of the following practices violates legal disclosure requirements for commercial creator partnerships?",
    [
      "Displaying a clear on-screen text disclosure for at least 3 seconds in the video.",
      "Burying the hashtag #ad behind the 'More' truncation fold or hiding it among 30 unrelated hashtags at the bottom of the caption.",
      "Verbally stating the commercial partnership in the opening 10 seconds of a video.",
      "Utilizing the platform's native Paid Partnership label at the top of the post.",
    ],
    1
  ),
  q(
    "t05-v04-q7",
    "In creative campaign briefing architecture, how does enforcing the '70/30 Creative Autonomy Rule' safeguard campaign conversion performance?",
    [
      "It requires the creator to spend 70% of the video talking about competitor product flaws.",
      "The brand anchors the 30% strategic foundation (USPs, CTA, promo code, #ad disclosure), while granting 70% narrative autonomy to the creator, preventing unnatural corporate scripting that repels audience trust.",
      "The brand writes 70% of the script and allows the creator to choose the camera filter.",
      "The creator is allowed to fabricate untrue product capabilities.",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "An influencer campaign tracks performance across a creator with 80,000 followers. The sponsored video reaches 40,000 unique human accounts and generates 2,400 total engagements. The brand paid a $720 fee. What are the Engagement Rate by Reach (ERR) and Cost Per Engagement (CPE)?",
    [
      "ERR = 3.00%; CPE = $0.90",
      "ERR = 6.00%; CPE = $0.30",
      "ERR = 12.0%; CPE = $0.15",
      "ERR = 50.0%; CPE = $3.00",
    ],
    1
  ),
  q(
    "t05-v04-q9",
    "In closed-loop attribution architecture, why must performance marketers combine dynamic lowercase UTM links with custom alphanumeric promo codes (e.g., ALEX20) in e-commerce tracking?",
    [
      "Promo codes automatically double the brand's gross profit margin.",
      "Promo codes capture cross-device and delayed conversions (e.g., mobile Story viewers who purchase later on desktop without clicking direct links), preventing severe attribution under-counting in GA4.",
      "Social media platforms ban all links that do not have coupon codes.",
      "UTM links only function on search engine results pages.",
    ],
    1
  ),
  q(
    "t05-v04-q10",
    "An enterprise marketing director reviews Q4 creator performance: attributed revenue via promo codes and UTMs is $180,000 on a $30,000 total investment. A matched-market geo-holdout experiment reveals an incremental ROAS (iROAS) of 4.5x. What does this confirm for executive leadership?",
    [
      "The campaign resulted in a net financial loss for the company.",
      "The creator program generated verified, causal net-new revenue that did not cannibalize organic baseline sales, proving genuine econometric incrementality and justifying scaled budget allocation.",
      "The tracking pixel was improperly installed in test markets.",
      "The company should terminate all influencer marketing programs immediately.",
    ],
    1
  ),
];

export const SMM_SOCIAL_MEDIA_MARKETING_MODULE5_QUIZZES = {
  "t05-v01": IM_INTRO,
  "t05-v02": IM_CORE,
  "t05-v03": IM_HANDS_ON,
  "t05-v04": IM_PROJECT,
};

export const SMM_SOCIAL_MEDIA_MARKETING_QUIZZES = {
  ...SMM_SOCIAL_MEDIA_MARKETING_MODULE1_QUIZZES,
  ...SMM_SOCIAL_MEDIA_MARKETING_MODULE2_QUIZZES,
  ...SMM_SOCIAL_MEDIA_MARKETING_MODULE3_QUIZZES,
  ...SMM_SOCIAL_MEDIA_MARKETING_MODULE4_QUIZZES,
  ...SMM_SOCIAL_MEDIA_MARKETING_MODULE5_QUIZZES,
};
