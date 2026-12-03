/** Authored quizzes from KYK SEM — Search Engine Marketing module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const GAS_INTRO = [
  q(
    "t01-v01-q1",
    "What is the primary operational distinction between Search Engine Marketing (SEM) and Search Engine Optimization (SEO)?",
    [
      "SEM generates organic rankings without financial expenditure, whereas SEO requires bidding in daily auctions.",
      "SEM delivers immediate, controllable traffic via paid pay-per-click (PPC) auctions; SEO builds long-term organic visibility through technical infrastructure, content, and backlinks.",
      "SEM applies exclusively to social media networks, whereas SEO operates exclusively on Google Search.",
      "There is no operational distinction; SEM and SEO are identical terms for keyword stuffing.",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "In Google Ads auction mechanics, how is Ad Rank mathematically determined for Search campaigns?",
    [
      "Ad Rank = Total Monthly Spend ÷ Number of Clicks",
      "Ad Rank = Maximum CPC Bid × Quality Score + Impact of Ad Assets + Context Signals",
      "Ad Rank = Domain Authority × Backlinks Count + Daily Budget",
      "Ad Rank is determined strictly by whichever advertiser submits the highest cash bid in the auction.",
    ],
    1
  ),
  q(
    "t01-v01-q3",
    "Under the Vickrey-style second-price auction model used by Google Ads, how is the Actual Cost-Per-Click (CPC) billed calculated?",
    [
      "Actual CPC = Advertiser's Maximum Bid × 2",
      "Actual CPC = (Ad Rank of Competitor Directly Below You ÷ Your Quality Score) + $0.01",
      "Actual CPC = Total Account Daily Budget ÷ Total Website Pageviews",
      "Actual CPC is always equal to the maximum bid submitted by the advertiser.",
    ],
    1
  ),
  q(
    "t01-v01-q4",
    "What are the 'Big Three' component parts evaluated by Google to calculate a keyword's Quality Score (rated 1 to 10)?",
    [
      "Server Uptime, Meta Description length, and Domain Registration Age",
      "Expected Click-Through Rate (eCTR), Ad Relevance, and Landing Page Experience",
      "Social Media Followers, YouTube Subscribers, and Trustpilot Star Rating",
      "Monthly Budget Size, Number of Campaigns, and Credit Card Payment Method",
    ],
    1
  ),
  q(
    "t01-v01-q5",
    "Within the Google Ads 4-tier account hierarchy, which operational parameters are configured exclusively at the Campaign Level?",
    [
      "Keyword match types and individual responsive search ad copy",
      "Billing profiles, permanent tax credentials, and company account name",
      "Daily budget allocation, bidding strategy, geographic location targeting, and campaign type",
      "Negative keyword lists for individual sitelink extensions",
    ],
    2
  ),
  q(
    "t01-v01-q6",
    'An advertiser bids on the phrase match keyword: "running shoes". Which of the following user search queries is eligible to trigger the ad?',
    [
      "best blue running shoes for men",
      "running trails and hiking footwear reviews",
      "shoe store near downtown Boston",
      "leather dress shoes for formal weddings",
    ],
    0
  ),
  q(
    "t01-v01-q7",
    "Why is adding Negative Keywords considered an essential cost-control practice in Google Ads campaign management?",
    [
      "Negative keywords automatically reduce your competitors' daily advertising budgets.",
      "Negative keywords exclude irrelevant search queries from triggering your ads, preventing wasted ad spend on unqualified clicks.",
      "Negative keywords convert standard search text ads into animated video commercials.",
      "Google Ads requires at least 500 negative keywords before a campaign is permitted to launch.",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "What distinguishes Google's Smart Bidding strategies (e.g. Target CPA, Target ROAS) from traditional manual bidding?",
    [
      "Smart Bidding updates bids only once a month via manual spreadsheet imports.",
      "Smart Bidding executes true auction-time bidding, evaluating real-time contextual signals (device, location, time, browser, audience) to optimize bids for every individual auction.",
      "Smart Bidding eliminates the requirement to set a daily budget.",
      "Smart Bidding guarantees a 100% conversion rate on every click received.",
    ],
    1
  ),
  q(
    "t01-v01-q9",
    "In modern Google Ads (2026), what structural requirement governs Responsive Search Ads (RSAs)?",
    [
      "Exactly one fixed headline of 25 characters and one description of 35 characters.",
      "Advertisers provide up to 15 headlines (max 30 chars) and up to 4 descriptions (max 90 chars), which Google's AI dynamically tests and assembles.",
      "RSAs must contain an animated Flash video file and an audio voiceover.",
      "RSAs can only be displayed on tablet devices between midnight and 6:00 AM.",
    ],
    1
  ),
  q(
    "t01-v01-q10",
    "When configuring a brand-new Search campaign in Google Ads, why is it considered an industry best practice to UNCHECK the 'Include Google Display Network' box?",
    [
      "Enabling Display expansion automatically deletes all keyword match types.",
      "Search and Display represent fundamentally different user intent models; blending Display consumes search budget on passive visual placements rather than active search demand.",
      "Google Ads charges a 50% penalty fee for running both networks simultaneously.",
      "Google Display Network websites are not compatible with desktop computers.",
    ],
    1
  ),
];

const GAS_CORE = [
  q(
    "t01-v02-q1",
    "Under Google's second-price Vickrey auction model, Advertiser X holds an Ad Rank of 28.0 with a Quality Score of 8, while Advertiser Y holds the position directly below with an Ad Rank of 20.0 and a Quality Score of 5. What Actual Cost-Per-Click (CPC) will Advertiser X be billed?",
    [
      "$3.50",
      "$2.51 (Calculated as ($20.00 / 8) + $0.01)",
      "$4.01 (Calculated as ($20.00 / 5) + $0.01)",
      "Exactly Advertiser X's maximum CPC bid of $5.00",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "How is Ad Rank mathematically calculated in a standard Google Search real-time auction?",
    [
      "Ad Rank = Maximum CPC Bid × Total Account Monthly Spend",
      "Ad Rank = Maximum CPC Bid × Quality Score + Impact of Ad Assets + Context Signals",
      "Ad Rank = Organic Domain Authority × Number of Keywords",
      "Ad Rank is determined strictly by whichever advertiser submits the highest cash bid",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "What are the 'Big Three' diagnostic sub-components evaluated by Google to establish a keyword's 1-to-10 Quality Score rating?",
    [
      "Server Uptime, Meta Description character length, and SSL Certificate encryption",
      "Expected Click-Through Rate (eCTR), Ad Relevance, and Landing Page Experience",
      "Monthly Budget Size, Number of Campaigns, and Credit Card Payment Method",
      "Social Media Follower Count, YouTube Views, and Domain Age",
    ],
    1
  ),
  q(
    "t01-v02-q4",
    "Within the Google Ads structural hierarchy, which operational parameters are configured exclusively at the Campaign Level rather than the Account or Ad Group levels?",
    [
      "Permanent account currency and tax credentials",
      "Keyword match types and individual responsive search ad headlines",
      "Daily budget allocation, bidding strategy, geographic location targeting, and campaign type",
      "Sitelink extension headline character lengths",
    ],
    2
  ),
  q(
    "t01-v02-q5",
    "What differentiates Google's Smart Bidding strategies (e.g. Target CPA, Target ROAS) from legacy manual bidding?",
    [
      "Smart Bidding updates bids only once every 30 days via manual spreadsheet upload",
      "Smart Bidding executes auction-time bidding, evaluating live contextual signals (device, location, time, browser, intent) for every individual auction",
      "Smart Bidding completely eliminates the need to set a daily budget",
      "Smart Bidding guarantees a 100% conversion rate on all clicks received",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    'An advertiser bids on the phrase match keyword: \'"running shoes"\'. Which user search query is ELIGIBLE to trigger the ad?',
    [
      "best blue running shoes for marathon training",
      "shoes for running trails in rocky forests",
      "athletic footwear and sneakers store near me",
      "leather dress shoes for formal weddings",
    ],
    0
  ),
  q(
    "t01-v02-q7",
    "In an enterprise negative keyword list hierarchy, what is the role of an 'Account-Level Master Negative List'?",
    [
      "It prevents competitors from bidding on your brand name",
      "It applies globally across all campaigns to exclude universally unqualified search intent (e.g. 'free', 'jobs', 'careers', 'login', 'torrent')",
      "It converts text ads into animated video banners",
      "It pauses campaigns automatically when daily spend exceeds $1,000",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "What is the technical function of 'Enhanced Conversions' in modern Google Ads measurement infrastructure?",
    [
      "It automatically doubles conversion values in Google Analytics reports",
      "It captures first-party customer data (hashed email/phone via SHA-256) at conversion and matches it against signed-in Google accounts to recover unmeasured conversions",
      "It bypasses web server firewalls to record user keystrokes",
      "It automatically refunds advertisers for clicks that fail to convert",
    ],
    1
  ),
  q(
    "t01-v02-q9",
    "Why is 'Data-Driven Attribution' (DDA) prioritized by Google over legacy 'Last-Click' attribution?",
    [
      "DDA awards 100% of conversion credit to the very first click in the user journey",
      "DDA evaluates historical user paths and algorithmically distributes fractional credit across all touchpoints, preventing upper-funnel non-brand keywords from being undervalued",
      "DDA requires no tracking tags or code on the website",
      "DDA is only compatible with Apple Safari browsers",
    ],
    1
  ),
  q(
    "t01-v02-q10",
    "In conversion action management, why must micro-actions (e.g. newsletter signups, PDF downloads) be set as 'Secondary' rather than 'Primary' actions when using Smart Bidding?",
    [
      "Secondary actions are completely deleted from all reporting dashboards",
      "Primary actions directly train Smart Bidding algorithms; including low-value micro-actions will optimize algorithms toward low-intent volume rather than real commercial sales",
      "Google Ads charges a $10 fee for every primary conversion recorded",
      "Secondary actions cannot be tracked using Google Tag Manager",
    ],
    1
  ),
];

const GAS_HANDS_ON = [
  q(
    "t01-v03-q1",
    "In Lab 1, why must a practitioner bypass Google's initial automated onboarding flow by selecting 'Switch to Expert Mode' when establishing an account?",
    [
      "Expert Mode grants access to free $5,000 ad credits automatically on account creation.",
      "Automated onboarding defaults to simplified Smart Campaigns, locking out bidding strategy selection, match type control, negative keyword lists, and network separation.",
      "Expert Mode is required by law under Federal Trade Commission (FTC) search advertising standards.",
      "Accounts created outside Expert Mode are restricted to running ads only on YouTube Shorts.",
    ],
    1
  ),
  q(
    "t01-v03-q2",
    "Which parameters in Google Ads Account Settings are strictly irreversible once confirmed during the initial account provisioning phase?",
    [
      "The primary business website domain and Google Business Profile connection.",
      "Account Time Zone and Account Billing Currency.",
      "The campaign daily budget and Target CPA bidding targets.",
      "The primary credit card billing number and payment method.",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "In Lab 2, what critical operational consequence occurs if an advertiser neglects to uncheck 'Include Google Display Network' during Search campaign creation?",
    [
      "The campaign is suspended immediately for violating Google's multi-channel distribution policy.",
      "Search intent is diluted as leftover daily search budget is automatically spent displaying passive image banners across mobile apps and third-party websites, driving low CTR and budget bleed.",
      "Google Ads charges a 50% surcharge on all search network clicks.",
      "The advertiser's keyword Quality Scores are permanently deleted.",
    ],
    1
  ),
  q(
    "t01-v03-q4",
    "Under Location Targeting Settings (Lab 2), why must an advertiser switch from 'Presence or interest' to 'Presence: People in or regularly in your targeted locations'?",
    [
      "It prevents users who are physically located outside the target geographic territory from seeing ads merely because they included the city name in their search query.",
      "It automatically lowers cost-per-click bids by 40% for local users.",
      "Google Search algorithms ban ads that utilize location interest signals.",
      "It restricts ad serving exclusively to desktop computers.",
    ],
    0
  ),
  q(
    "t01-v03-q5",
    'In Lab 3, an advertiser targets the phrase match keyword `"running shoes"` and adds the negative exact match keyword `-[cheap running shoes]`. Which user search query will be BLOCKED from showing the ad?',
    [
      "buy cheap running shoes online",
      "cheap running shoes",
      "cheap running shoes for men",
      "best running shoes on sale",
    ],
    1
  ),
  q(
    "t01-v03-q6",
    "What is the structural composition and character limitation framework of a Responsive Search Ad (RSA) in Lab 4?",
    [
      "Exactly 3 fixed headlines (30 chars) and 2 fixed descriptions (90 chars).",
      "Up to 15 headlines (maximum 30 characters each) and up to 4 descriptions (maximum 90 characters each).",
      "Unlimited headlines (50 chars) and up to 10 descriptions (120 chars).",
      "5 headlines (25 chars) and 1 description (150 chars).",
    ],
    1
  ),
  q(
    "t01-v03-q7",
    "In Lab 4, why is pinning all 15 headlines in an RSA to specific positions (e.g., pinning 5 headlines to Position 1, 5 to Position 2, 5 to Position 3) considered an anti-pattern unless legally required?",
    [
      "Pinning ad headlines causes Google Ads Editor to crash during account synchronization.",
      "Over-pinning restricts Google's machine learning combinatorial testing, lowering Ad Strength scores and reducing eligibility in competitive auctions.",
      "Google charges an additional $0.25 per click for every pinned headline.",
      "Pinned headlines cannot be displayed on mobile devices.",
    ],
    1
  ),
  q(
    "t01-v03-q8",
    "In Lab 5, what technical security method is utilized by Google's Enhanced Conversions infrastructure when sending first-party user data (email/phone) from GTM to Google's matching servers?",
    [
      "Base64 ASCII plain-text encoding",
      "One-way SHA-256 cryptographic hashing",
      "RSA 4096-bit asymmetric public-key encryption",
      "MD5 checksum conversion",
    ],
    1
  ),
  q(
    "t01-v03-q9",
    "Under Consent Mode v2 implementation (Lab 5), which consent signals are mandatory under the European Digital Markets Act (DMA) to enable remarketing and advertising data collection?",
    [
      "`ad_storage` and `analytics_storage` only",
      "`ad_storage`, `analytics_storage`, `ad_user_data`, and `ad_personalization`",
      "`cookie_consent` and `gdpr_approval`",
      "`personal_data_access` and `client_identification`",
    ],
    1
  ),
  q(
    "t01-v03-q10",
    "In Lab 6, what safety procedure should an SEM specialist execute inside Google Ads Editor immediately before performing bulk find-and-replace text modifications across an account?",
    [
      "Delete all campaign daily budgets to pause account billing.",
      "Export a full account backup via Account > Export > Export Whole Account to CSV.",
      "Manually delete the Google Ads Editor local database from the operating system.",
      "Submit an expedited support ticket to Google Ads technical support.",
    ],
    1
  ),
];

const GAS_PROJECT = [
  q(
    "t01-v04-q1",
    "Under Google's second-price Vickrey auction model, Advertiser A holds an Ad Rank of 36.0 with a Quality Score of 9. Advertiser B holds the position directly below with an Ad Rank of 27.0 and a Quality Score of 6. What Actual Cost-Per-Click (CPC) will Advertiser A be billed for winning Position #1?",
    [
      "$4.50",
      "$3.01 (Calculated as ($27.00 / 9) + $0.01)",
      "$4.51 (Calculated as ($27.00 / 6) + $0.01)",
      "Exactly Advertiser A's maximum bid of $5.00",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "What are the three diagnostic sub-components evaluated by Google to establish a keyword's 1-to-10 Quality Score rating over a trailing 90-day baseline?",
    [
      "Domain Authority, XML Sitemap health, and HTTPS SSL encryption strength",
      "Expected Click-Through Rate (eCTR), Ad Relevance, and Landing Page Experience",
      "Monthly advertising budget size, number of active campaigns, and billing credit score",
      "Social media brand sentiment, YouTube subscriber count, and Trustpilot star rating",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "Within the Google Ads structural hierarchy, which critical settings are locked permanently upon account creation and can NEVER be modified post-provisioning?",
    [
      "Campaign daily budget and Target CPA bidding targets",
      "Account Time Zone and Account Billing Currency",
      "Primary business website domain and Google Business Profile link",
      "Keyword match types and responsive search ad headlines",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "During Search campaign setup, what severe budget-drain defect occurs if an advertiser fails to uncheck 'Include Google Display Network' in Campaign Settings?",
    [
      "The campaign is suspended immediately for multi-channel policy violations.",
      "Unspent daily search budget is automatically allocated to displaying passive image banners across low-quality mobile apps and websites, driving low CTR and budget bleed.",
      "Google Ads charges an automatic 50% cash penalty on all search clicks.",
      "Keyword Quality Scores are permanently reduced to 1 out of 10.",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "Under Location Targeting Settings, why must an enterprise advertiser select 'Presence: People in or regularly in your targeted locations' rather than the default 'Presence or interest'?",
    [
      "It prevents out-of-market searchers located across the world from triggering ads merely because their search query contained the target city's name.",
      "It automatically discounts keyword cost-per-click bids by 40% for local residents.",
      "Google Ads algorithms disallow running Search ads under the interest setting.",
      "It restricts ad serving exclusively to desktop computers and tablets.",
    ],
    0
  ),
  q(
    "t01-v04-q6",
    "In Smart Bidding mechanics, what fundamentally distinguishes strategies like Target CPA (tCPA) and Target ROAS (tROAS) from legacy manual CPC bidding?",
    [
      "Smart Bidding updates bids only once every 30 days via manual spreadsheet upload.",
      "Smart Bidding executes true auction-time bidding, evaluating live contextual signals (device, location, OS, time, browser, user intent) to compute optimal bids for every individual auction.",
      "Smart Bidding completely eliminates the requirement to assign a daily campaign budget.",
      "Smart Bidding guarantees a 100% conversion rate on every click received.",
    ],
    1
  ),
  q(
    "t01-v04-q7",
    'An advertiser targets the phrase match keyword `"running shoes"` and adds the negative exact match keyword `-[cheap running shoes]`. Which of the following user search queries will be BLOCKED from displaying the ad?',
    [
      "buy cheap running shoes online",
      "cheap running shoes",
      "cheap running shoes for men",
      "best running shoes on sale today",
    ],
    1
  ),
  q(
    "t01-v04-q8",
    "What is the technical security function of 'Enhanced Conversions' in modern Google Ads conversion tracking infrastructure?",
    [
      "It automatically doubles reported conversion values in Google Analytics dashboards.",
      "It captures first-party customer data (email/phone) at conversion, hashes it securely using SHA-256, and matches it against signed-in Google accounts to recover cross-device conversions lost to cookie deprecation.",
      "It bypasses web server firewalls to record visitor keystrokes on landing pages.",
      "It automatically issues financial refunds to advertisers for clicks that fail to convert.",
    ],
    1
  ),
  q(
    "t01-v04-q9",
    "Under European Digital Markets Act (DMA) compliance, which four consent parameters are mandated in Consent Mode v2 to enable advertising and audience data collection?",
    [
      "ad_storage and analytics_storage only",
      "ad_storage, analytics_storage, ad_user_data, and ad_personalization",
      "gdpr_consent, cookie_accepted, tracking_allowed, and user_verified",
      "ip_anonymization, ssl_verified, server_secure, and tag_authorized",
    ],
    1
  ),
  q(
    "t01-v04-q10",
    "In conversion action configuration, why must micro-actions (e.g., newsletter signups, whitepaper downloads) be set as 'Secondary' rather than 'Primary' actions when using Smart Bidding?",
    [
      "Secondary actions are completely deleted from all reporting tables and dashboards.",
      "Primary actions directly train Smart Bidding algorithms; including low-value micro-actions will optimize algorithms toward capturing cheap, low-intent volume rather than commercial revenue.",
      "Google Ads charges a $10 fee for every primary conversion recorded in the account.",
      "Secondary actions cannot be tracked using Google Tag Manager.",
    ],
    1
  ),
];

export const SEM_SEARCH_ENGINE_MARKETING_MODULE1_QUIZZES = {
  "t01-v01": GAS_INTRO,
  "t01-v02": GAS_CORE,
  "t01-v03": GAS_HANDS_ON,
  "t01-v04": GAS_PROJECT,
};

const KB_INTRO = [
  q(
    "t02-v01-q1",
    "What is the primary operational definition of 'Keyword Bidding' in Search Engine Marketing (SEM)?",
    [
      "The practice of purchasing expired domain names at public auctions.",
      "The process by which an advertiser specifies the maximum monetary amount they are willing to pay for a click when a user searches for a target keyword in an ad auction.",
      "Paying search engines an annual flat licensing fee to guarantee an organic top 3 ranking.",
      "Coding relational database tables in SQL using foreign key constraints.",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "In Google Ads real-time search auctions, how is Ad Rank mathematically determined?",
    [
      "Ad Rank = Total Account Spend / Total Impressions",
      "Ad Rank = Maximum CPC Bid × Quality Score + Impact of Ad Assets + Context Signals",
      "Ad Rank = Organic Backlink Count × Domain Authority",
      "Ad Rank is determined solely by the highest cash bid submitted.",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "Under the Generalized Second Price (GSP) auction model, how is the Actual Cost-Per-Click (CPC) billed to the winning advertiser calculated?",
    [
      "Actual CPC = Advertiser's Maximum Bid × 2",
      "Actual CPC = [ (Ad Rank of Advertiser Directly Below You) / (Your Quality Score) ] + $0.01",
      "Actual CPC is always equal to the maximum bid submitted by the winning advertiser.",
      "Actual CPC = Account Daily Budget / Total Clicks Received",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "What are the 'Big Three' diagnostic sub-components evaluated by Google to establish a keyword's 1-to-10 Quality Score rating?",
    [
      "Server Uptime, Meta Description length, and SSL Encryption type",
      "Expected Click-Through Rate (eCTR), Ad Relevance, and Landing Page Experience",
      "Social Media Follower Count, YouTube Views, and Trustpilot Rating",
      "Monthly Budget Size, Number of Campaigns, and Credit Card Payment Method",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "Why was Overture's historical Generalized First-Price auction model abandoned by major search engines in favor of Generalized Second Price (GSP)?",
    [
      "First-price auctions were prohibited by international trade treaties.",
      "First-price auctions created volatile, game-playing 'sawtooth' bidding wars as automated scripts repeatedly outbid rivals by $0.01 and collapsed.",
      "First-price auctions made it impossible for search engines to earn revenue.",
      "First-price auctions did not support desktop computers.",
    ],
    1
  ),
  q(
    "t02-v01-q6",
    'An advertiser bids on the phrase match keyword: "running shoes". Which user search query is ELIGIBLE to trigger the ad?',
    [
      'buy blue "running shoes" online',
      "shoes for running trails in the woods",
      "athletic sneakers and gym apparel store",
      "leather dress shoes for formal weddings",
    ],
    0
  ),
  q(
    "t02-v01-q7",
    "What is the primary operational distinction between Google's Smart Bidding strategies and standard automated bidding like Maximize Clicks?",
    [
      "Smart Bidding updates bids only once every 30 days via manual spreadsheet upload.",
      "Smart Bidding executes true auction-time bidding using conversion and value signals; Maximize Clicks optimizes strictly for click volume without conversion awareness.",
      "Smart Bidding eliminates the need to set a daily budget.",
      "Smart Bidding guarantees a 100% conversion rate on every click received.",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "Effective March 31, 2025, what major change did Google implement regarding search campaign bidding strategies?",
    [
      "Manual CPC was made completely illegal on all accounts.",
      "Enhanced CPC (eCPC) was deprecated for Search campaigns, automatically converting unmigrated campaigns to standard Manual CPC.",
      "Google Ads removed Target ROAS bidding for ecommerce.",
      "All keyword bids were locked to a fixed $1.00 rate.",
    ],
    1
  ),
  q(
    "t02-v01-q9",
    "In keyword bidding architecture, what is a 'Cascading Bidding Strategy'?",
    [
      "Bidding the highest amounts on broad match keywords and lowest on exact match.",
      "Bidding lower CPCs on broad match terms for general traffic, and bidding progressively higher on specific exact match commercial terms to route users to tailored landing pages.",
      "Submitting identical $10 bids across all keywords in an account.",
      "Letting daily budget decrease by 10% every calendar day.",
    ],
    1
  ),
  q(
    "t02-v01-q10",
    "In academic portfolio optimization of keyword bidding (e.g. Kent Academic Repository), how do generic keyword bids interact with branded search queries over time?",
    [
      "Generic keyword searches have zero impact on brand searches.",
      "Generic searches create a positive 'spillover effect' that builds category awareness, driving subsequent branded search arrivals in later periods.",
      "Search engines ban accounts that bid on both generic and branded terms.",
      "Branded keywords are always 10 times more expensive than generic terms.",
    ],
    1
  ),
];

const KB_CORE = [
  q(
    "t02-v02-q1",
    "Why is the Generalized Second Price (GSP) auction mechanism considered 'incentive incompatible' according to Edelman, Ostrovsky, and Schwarz (2007)?",
    [
      "Search engines artificially inflate cost-per-click bids by 50% for commercial advertisers.",
      "Bidding one's true valuation is generally not an equilibrium strategy; an advertiser can often achieve a higher net payoff by shading their bid to capture a lower position at a substantially lower price.",
      "High-valuation advertisers are legally barred from bidding on more than five keywords simultaneously.",
      "The winner of the top ad position is forced to pay the maximum cash bid submitted by all participating advertisers combined.",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "What defines a 'locally envy-free equilibrium' in a static Generalized Second Price (GSP) auction?",
    [
      "An auction state where all advertisers agree to submit identical keyword bids.",
      "A stable bidding vector where no advertiser can improve their payoff by exchanging bids with the competitor ranked one position directly above them.",
      "An account configuration where Google Ads provides 100% free advertising clicks.",
      "A state where search engines disclose the private bidding histories of all advertisers.",
    ],
    1
  ),
  q(
    "t02-v02-q3",
    "In an incomplete information GSP auction (Chatterjee, Cardiff University), what happens when the click-through rate of the top spot is more than double that of the second spot (C1 > 2*C2)?",
    [
      "Google automatically cancels the search auction and displays only organic search links.",
      "A pure-strategy Bayes-Nash equilibrium ceases to exist, inducing permanent oscillatory, cyclical bidding behavior.",
      "All advertisers are mathematically forced to bid zero dollars.",
      "The search engine guarantees a 100% conversion rate for the top position.",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "Why do commercial search engines like Google and Bing enforce 'minimum disclosure of information' by concealing competitor bidding histories in GSP auctions?",
    [
      "To save computer server disk space in search engine data centers.",
      "Because under minimum disclosure of information, high-type advertisers cannot sustain pooling equilibria (cannot mimic low types), resulting in higher aggregate payments to the search engine.",
      "Search engine software code is legally prohibited from storing historical numbers.",
      "Concealing bid history forces all advertisers to use manual bidding exclusively.",
    ],
    1
  ),
  q(
    "t02-v02-q5",
    "How does Rusmevichientong & Williamson's Adaptive Bidding Algorithm reduce computational complexity in the stochastic knapsack keyword selection problem?",
    [
      "By testing all 2^N keyword combinations every hour using brute-force calculation.",
      "By sorting keywords in descending order of profit-to-cost ratio (prefix ordering), reducing the decision space from 2^N subsets to N prefix sets.",
      "By converting all search keywords into random alphanumeric numbers.",
      "By eliminating the need to have an advertising budget.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "What core capability distinguishes Google's Smart Bidding from third-party rules-based or intra-day bidding tools?",
    [
      "Smart Bidding updates bids only once every 30 days via manual CSV upload.",
      "True auction-time bid optimization that sets a unique bid for every single auction, evaluating exclusive signals like OS, browser, language, and actual search query.",
      "Smart Bidding guarantees an absolute 0% cost-per-click.",
      "Smart Bidding completely eliminates the requirement for conversion tracking.",
    ],
    1
  ),
  q(
    "t02-v02-q7",
    "According to groas and Google Ads Help, what operational failure occurs when an account with fewer than 30-50 conversions per month deploys Target CPA or Target ROAS?",
    [
      "The account is permanently suspended by Google Ads trust and safety.",
      "The algorithm over-indexes on sparse data and hits targets by aggressively suppressing traffic volume rather than finding efficient conversions at scale.",
      "Google Ads charges a 50% cash penalty on every click received.",
      "All ad copy headlines are automatically deleted.",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "When scaling a campaign using Target CPA or Target ROAS, what is the recommended protocol for adjusting bidding targets?",
    [
      "Immediately cut the CPA target by 50% to force instant cost reductions.",
      "Adjust targets by no more than 15% to 20% at a time and wait at least two weeks (or 1-2 conversion cycles) before making subsequent changes.",
      "Modify bidding targets daily at midnight based on yesterday's sales.",
      "Set the target to $0.01 to test Google's machine learning floor.",
    ],
    1
  ),
  q(
    "t02-v02-q9",
    "In the Wharton empirical study by Abhishek & Hosanagar (2011), what is the 'Generic-to-Branded Spillover Effect'?",
    [
      "Generic keywords automatically change into branded keywords inside Google Ads Editor.",
      "Exposure to generic search ads builds category awareness that spills over into subsequent branded search arrivals in later periods, justifying higher generic bids.",
      "Branded keywords steal 100% of website traffic from generic keywords without contributing revenue.",
      "Generic keywords are completely unclickable on mobile devices.",
    ],
    1
  ),
  q(
    "t02-v02-q10",
    "What is 'conversion delay' in Google Ads Smart Bidding, and how do algorithms account for it?",
    [
      "A technical bug in Google Tag Manager that permanently deletes conversion tags.",
      "The latency period between an initial ad click and the eventual conversion, modeled through adaptive historical weighting to avoid slashing bids on recent clicks.",
      "The time it takes for an advertiser to pay their monthly credit card bill.",
      "The speed at which Googlebot crawls XML sitemaps.",
    ],
    1
  ),
];

const KB_HANDS_ON = [
  q(
    "t02-v03-q1",
    "In Lab 1, an e-commerce retailer sells executive standing desks with an Average Order Value (AOV) of $400.00, a Gross Profit Margin of 50%, and an allowable marketing acquisition budget of 30% of gross margin. The product landing page converts paid search traffic at 2.50%. What is the retailer's Breakeven Maximum CPC bid?",
    ["$0.75", "$1.50", "$3.00", "$5.00"],
    1
  ),
  q(
    "t02-v03-q2",
    "When evaluating potential keywords in Google Keyword Planner (Lab 1), what operational decision should an advertiser make if the forecasted 'Top of page bid (low range)' is $3.20, but the calculated Breakeven Max CPC for that product is $1.80?",
    [
      "Immediately launch the keyword with a $5.00 manual bid to force aggressive position #1 rankings.",
      "Recognize that bidding on this keyword will generate structural net losses, and either disqualify the term, test it via lower-bid Broad Match discovery, or increase product AOV/conversion rate before bidding.",
      "Contact Google technical support to negotiate an exclusive 50% discount on search auction costs.",
      "Delete the Google Ads billing profile to prevent credit card billing.",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "Under the Cascading Bidding Architecture implemented in Lab 2, what critical setting prevents the Phrase Match ad group from stealing impressions from the dedicated Tier 1 Exact Match ad group?",
    [
      "Pausing the Exact Match campaign entirely on weekends.",
      "Adding the exact-match keyword as a negative exact match (-[keyword]) inside the Phrase Match ad group.",
      "Setting identical Max CPC bids across both Exact and Phrase match ad groups.",
      "Blocking mobile devices in campaign device settings.",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "In Lab 3, why is setting a Maximum CPC Bid Limit inside a shared Portfolio Bid Strategy considered an essential safety mechanism for automated bidding?",
    [
      "Bid caps automatically double the Quality Score of all active keywords.",
      "Standard campaign-level Smart Bidding does not permit bid ceilings; without a portfolio bid cap, algorithms can bid excessively high amounts (e.g. $25+) on single volatile auctions, exhausting daily budgets prematurely.",
      "Google Ads terms of service legally require all advertisers to enforce bid caps under $2.00.",
      "Bid limits convert standard search text ads into animated video carousels.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "According to the Amazon Sellers / Karooya case study analyzed in Lab 3, what major operational benefit was achieved by grouping multiple fragmented product campaigns into a unified Portfolio Bid Strategy?",
    [
      "It allowed Amazon sellers to run Google Ads without paying for clicks.",
      "It pooled cross-campaign conversion volume to stabilize Smart Bidding algorithms, eliminated isolated keyword overspend, and improved portfolio ROAS by 28%.",
      "It automatically banned all third-party competitors from bidding on brand terms.",
      "It eliminated the need for negative keyword lists.",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "In the Google Ads JavaScript Script created in Lab 4, what condition triggers the automated 20% bid reduction rule?",
    [
      "The keyword has achieved more than 100 conversions at a CPA below $10.00.",
      "The keyword has spent more than 1.5 times the Target CPA with zero conversions over the trailing 30-day window.",
      "The keyword has a Quality Score of 10 out of 10.",
      "The keyword was paused by a competitor script.",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "During a bi-weekly Search Terms audit (Lab 5), an analyst discovers a raw user search query that generated 5 conversions at a Cost-Per-Acquisition of $22.00 (well below the $35.00 Target CPA). What action should the analyst take under the graduation protocol?",
    [
      "Add the query as a negative exact match to stop it from spending budget.",
      "Promote the search query into a dedicated Tier 1 Exact Match ad group with a competitive base bid and route it to a tailored product landing page.",
      "Delete the ad group containing the broad match keyword that matched the query.",
      "Double the overall account daily budget immediately.",
    ],
    1
  ),
  q(
    "t02-v03-q8",
    "In Lab 5, an analyst reviews an Exact Match commercial keyword with high conversion volume and discovers that 'Search Impression Share lost to rank' is 42%. What does this telemetry signal indicate, and what is the corrective action?",
    [
      "The ad is losing impressions because the daily budget is exhausted; increase daily budget.",
      "The ad is losing impressions due to low Ad Rank (insufficient bid or Quality Score); increment the Max CPC bid by +10% to +15% and audit ad relevance to recapture impression share.",
      "The keyword has been permanently penalized by Google Penguin.",
      "The website SSL certificate has expired.",
    ],
    1
  ),
  q(
    "t02-v03-q9",
    "According to Google Research's Field Guide on budget pacing (Lab 6), what is the optimal corrective action when a campaign consistently exhausts its daily budget by 1:00 PM, resulting in Search Lost IS (Budget) > 40%?",
    [
      "Switch the campaign delivery mode to Accelerated Delivery.",
      "Lower keyword bids by 20% to 30% or decrease the Target CPA; this captures more total clicks at lower average costs across the full 24-hour day without mid-day exhaustion.",
      "Pause all ad groups during morning hours and run ads only between 11:00 AM and 1:00 PM.",
      "Increase Max CPC bids by 50% to win auctions faster.",
    ],
    1
  ),
  q(
    "t02-v03-q10",
    "In Lab 6, an e-commerce campaign with a 14-day conversion consideration cycle shows a sudden surge in Cost-Per-Acquisition for clicks generated over the last 5 days. Why should the media buyer avoid immediately slashing keyword bids?",
    [
      "Bids can only be edited on the first calendar day of each quarter.",
      "Due to conversion delay (lag), many users who clicked over the last 5 days have not yet completed their purchase; slashing bids prematurely punishes keywords whose conversions have not yet matured.",
      "Google Ads charges a cancellation fee for bid reductions made within 7 days.",
      "Slashing bids automatically converts all active text ads into display banners.",
    ],
    1
  ),
];

const KB_PROJECT = [
  q(
    "t02-v04-q1",
    "Under the Generalized Second Price (GSP) search auction model (Edelman et al. 2007), why is truthful bidding (bidding one's exact valuation) NOT a dominant strategy for advertisers?",
    [
      "Search engines artificially increase bids by 50% for all commercial advertisers.",
      "An advertiser can often shade their bid below true valuation to capture a lower ad slot with slightly fewer clicks at a substantially reduced clearing price, maximizing net profit.",
      "Advertisers are legally prohibited from bidding their true valuation under FTC guidelines.",
      "The winner of the top slot is forced to pay the sum of all competing bids combined.",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "In empirical research on auction-bandit models (Rashid, Rafieian, and Ghili, 2026), what mechanism explains why ad platforms assign conversion rate (CVR) priors to entrants that are an order of magnitude higher than the true population mean?",
    [
      "High priors are a technical bug caused by random number generators in Thompson Sampling.",
      "Prior inflation acts as an implicit pricing tool that artificially thickens the auction, elevating the runner-up's score and extracting higher payments from winning incumbents.",
      "High priors guarantee that new entrants will never win an advertising impression.",
      "Search platforms are required by law to subsidize new entrant advertising campaigns.",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "In the structural dynamic estimation of advertiser bidding behavior (Rashid et al. 2026, using BBL and 2SLS estimators), what did the findings reveal regarding advertiser patience and bid-shading?",
    [
      "100% of advertisers are highly forward-looking with discount factors δ > 0.99.",
      "93.6% of advertisers behave as static per-period utility maximizers (δ = 0) and do not strategically shade bids when entrant prior inflation increases their costs.",
      "Advertisers continuously shade bids by 80% every afternoon at 2:00 PM.",
      "Incumbent advertisers exit the auction completely whenever a new competitor enters.",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "In the Wharton School empirical field trial across 247 keywords in 29 categories (Abhishek & Hosanagar), what performance advantage did the forward-looking dynamic bidding model achieve over the myopic policy?",
    [
      "It reduced total campaign sales by 40% to save server hosting costs.",
      "It delivered an additional +7.87% performance gain (+83.25% total ROI lift vs +75.38% myopic) by funding generic keywords that create awareness spillovers into branded searches.",
      "It eliminated all branded keyword bids entirely from the advertising account.",
      "It converted all search campaigns into display wallpaper banner ads.",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "An e-commerce retailer calculates unit economics: Average Order Value (AOV) = $250.00, Gross Profit Margin = 40%, allowable marketing acquisition share = 35% of gross margin, and landing page CVR = 3.00%. What is the calculated Breakeven Maximum CPC?",
    ["$0.75", "$1.05", "$2.10", "$3.50"],
    1
  ),
  q(
    "t02-v04-q6",
    "Under the Cascading Bidding Architecture across keyword match types, what operational safeguard prevents a broad match or phrase match keyword from stealing traffic from the dedicated Tier 1 Exact Match ad group?",
    [
      "Pausing the Exact Match campaign during peak evening shopping hours.",
      "Adding the exact-match keyword as a negative exact match (-[keyword]) inside the corresponding Phrase Match and Broad Match ad groups.",
      "Setting identical Max CPC bids across all three match type ad groups.",
      "Disabling mobile and desktop device targeting in Campaign Settings.",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "In Google Ads Smart Bidding governance (Web Tonic & Google Ads Help), what severe operational defect occurs when an advertiser with fewer than 30–50 conversions per month deploys Target CPA or Target ROAS with aspirational targets?",
    [
      "Google Ads automatically issues an account suspension for low data integrity.",
      "The machine learning algorithm over-indexes on sparse data and chokes traffic volume, restricting delivery to a tiny pool of auctions and causing delivery to collapse.",
      "Cost-per-click bids are automatically reduced to $0.01 across all keywords.",
      "All ad copy headlines and descriptions are permanently deleted.",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "According to Google Ads Smart Bidding documentation and field guidelines, what is the recommended protocol for tightening a Target CPA or Target ROAS goal?",
    [
      "Immediately tighten the target by 50% overnight to force instant cost reductions.",
      "Tighten targets by no more than 10% to 15% every two to three weeks (or 1–2 conversion cycles) to prevent resetting the machine learning learning period.",
      "Adjust bidding targets twice daily based on real-time hourly sales fluctuations.",
      "Set the target to 1,000% ROAS during the initial campaign launch week.",
    ],
    1
  ),
  q(
    "t02-v04-q9",
    "During a post-campaign PPC audit, an account exhibits Search Impression Share Lost to Budget > 45%, with daily budgets completely exhausted by 1:00 PM. What is the optimal corrective bid adjustment?",
    [
      "Switch the campaign delivery mode to accelerated delivery and increase bids by 50%.",
      "Lower keyword bids by 20% to 30% or decrease the Target CPA; this captures more total clicks at lower average CPCs across the entire 24-hour day.",
      "Pause all advertising campaigns on weekdays and run ads exclusively on Sunday.",
      "Increase Max CPC bids to $15.00 to exhaust the budget even earlier.",
    ],
    1
  ),
  q(
    "t02-v04-q10",
    "In Baidu's AiAds system architecture (Yang et al., KDD 2019), how does the automated bidding engine calibrate predicted conversion rates (pCVR) and account for dynamic intraday pacing?",
    [
      "By using manual human bid reviewers who adjust bids every 5 minutes in a spreadsheet.",
      "By combining a multi-task CTR/CVR neural network with isotonic regression calibration and a deep reinforcement learning (DQN) Alpha factor across 8 daily time buckets.",
      "By converting all search keywords into random alphanumeric strings.",
      "By forcing all advertisers to submit flat $1.00 bids regardless of business category.",
    ],
    1
  ),
];

export const SEM_SEARCH_ENGINE_MARKETING_MODULE2_QUIZZES = {
  "t02-v01": KB_INTRO,
  "t02-v02": KB_CORE,
  "t02-v03": KB_HANDS_ON,
  "t02-v04": KB_PROJECT,
};

const AC_INTRO = [
  q(
    "t03-v01-q1",
    "What fundamentally distinguishes Google Search Ad Copy from social media (e.g. Meta) and display advertising copy?",
    [
      "Search ad copy is legally allowed to contain unlimited characters.",
      "Search ad copy operates on an intent-confirmation model responding to declared search queries, whereas social/display copy operates on an attention-disruption model.",
      "Search ad copy only permits numeric digits without text.",
      "Social media copy is evaluated by Google Quality Score algorithms.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "In the technical anatomy of a Google Responsive Search Ad (RSA), what are the hard character limitations for headlines and descriptions?",
    [
      "Up to 5 headlines (25 chars max) and 2 descriptions (35 chars max).",
      "Up to 15 headlines (30 chars max each) and up to 4 descriptions (90 chars max each).",
      "Up to 20 headlines (50 chars max each) and up to 10 descriptions (150 chars max each).",
      "Exactly 3 headlines (30 chars max) and 2 descriptions (90 chars max) with no customization.",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "According to the comprehensive Optmyzr study of over 1 million Google Ads, what is the observed relationship between Google's 'Ad Strength' rating and actual ad performance?",
    [
      "Ads rated 'Excellent' always achieve a 100% lower Cost-Per-Acquisition than 'Poor' ads.",
      "Ad Strength does not reliably correlate with commercial performance (CPA/ROAS); ads with 'Poor' or 'Average' ratings frequently outperform 'Good/Excellent' ads.",
      "Google automatically pauses any ad that fails to reach an 'Excellent' rating within 30 days.",
      "Ad Strength is the primary mathematical input used to calculate Ad Rank in real-time auctions.",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "What did the Optmyzr empirical study reveal regarding capitalization styling (Sentence Case vs. Title Case) in modern RSAs and Demand Gen campaigns?",
    [
      "ALL CAPS headlines generated the highest ROAS across all categories.",
      "Sentence case ('This is sentence case') generally outperformed Title Case on key KPIs like ROAS, aligning with natural organic search language.",
      "Title Case was mandated by Google Ads policy and sentence case was disapproved.",
      "Capitalization had zero measurable impact across 1 million ads.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "When managing Responsive Search Ads, why is 'pinning' every single headline to a specific position (Position 1, 2, or 3) considered an optimization anti-pattern?",
    [
      "Pinning an ad automatically increases cost-per-click bids by $5.00.",
      "Pinning severely restricts Google AI's ability to test diverse combinations and match query context, leading to diminished CPA and ROAS performance.",
      "Pinned headlines cannot be displayed on mobile devices.",
      "Google Ads API permanently disables accounts that use pinning.",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "In the classic AIDA copywriting framework, what role does the 'Desire' stage play in a paid search text ad?",
    [
      "Stating the business phone number and physical street address.",
      "Capturing initial attention with a bold question or shocking fact.",
      "Stimulating interest by demonstrating how the product solves a pressing problem or transforms the user's life.",
      "Ordering the user to close their browser window.",
    ],
    2
  ),
  q(
    "t03-v01-q7",
    "Under Kahneman and Tversky's behavioral principle of 'Loss Aversion' (Rob Palmer), which headline approach is psychologically more motivating to prospective buyers?",
    [
      "'Earn an extra $500 per month with our software.'",
      "'Stop losing $500 per month to unoptimized ad spend.'",
      "'We are a software company founded in 2012.'",
      "'Click here to read our 50-page company history whitepaper.'",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "In digital ad copywriting, what is the 'Rule of One' recommended by conversion optimization strategists?",
    [
      "An ad group must contain exactly one keyword and one character.",
      "Each ad must focus on One Target Reader, One Core Idea/Promise, One Clear Offer, and One Specific Call to Action.",
      "A company should run only one single ad across the entire world.",
      "Advertisers are restricted to using one vowel per headline.",
    ],
    1
  ),
  q(
    "t03-v01-q9",
    "In search ad campaign management, what is 'Message Match' and why is it critical to conversion rate optimization?",
    [
      "Ensuring that the email address of the advertiser matches their domain name.",
      "Repeating the exact promise or primary keyword from Headline 1 verbatim in the landing page hero section to reassure the visitor and prevent high bounce rates.",
      "Ensuring that all competitors use identical ad copy.",
      "Matching the character count of headlines with the character count of descriptions.",
    ],
    1
  ),
  q(
    "t03-v01-q10",
    "In Google Ads campaign-level asset reporting for RSAs, what action should an advertiser take when an asset is denoted with a 'Low' performance rating after 500+ impressions?",
    [
      "Immediately pause the entire Google Ads account.",
      "Replace the 'Low' performing asset with a new headline or description modeled on 'Best' performing assets to maintain asset pool diversity.",
      "Delete all other headlines so Google is forced to serve the 'Low' asset.",
      "File a technical support dispute with Google Ads support.",
    ],
    1
  ),
];

const AC_CORE = [
  q(
    "t03-v02-q1",
    "In the empirical research on aspect-based advertising appeals (ACL Anthology: Murakami et al., 2022), what did point-biserial correlation analysis reveal regarding the effectiveness of 'Reward Points' and 'Discount Price' across industries?",
    [
      "'Discount Price' achieved the highest positive correlation with CTR in luxury automobile and financial services.",
      "'Reward Points' achieved strong positive correlation in Finance (r = +0.443) and Travel (r = +0.377), whereas 'Discount Price' showed negative correlation in retail eCommerce (r = -0.166).",
      "All 21 advertising appeals exhibited identical positive correlation coefficients across all 13 studied industries.",
      "Advertising appeals had zero measurable statistical correlation with actual click-through rates.",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "How does the document-based BERT aspect detection model (+ldoc) enhance CTR prediction accuracy compared to a raw BERT baseline (Murakami et al., 2022)?",
    [
      "It completely eliminates the requirement for advertisers to bid in real-time search auctions.",
      "It incorporates predicted advertising appeal labels as structural features, lifting prediction AUC from 0.683 to 0.713 and lowering RMSE to 0.217.",
      "It automatically translates Japanese ad copy into Latin text to reduce server latency.",
      "It increases the character limit of responsive search ads from 30 to 90 characters.",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "In the AWS & Marketing Science Institute study by Reisenbichler, Reutterer, and Schweidel (2023), how does the Plug and Play Language Model (PPLM) steer generative LLM ad copy creation?",
    [
      "By randomly replacing 50% of generated ad words with affiliate promotional codes.",
      "By conditioning next-token generation probabilities on vocabulary extracted from the top 10 organic search pages (KW_top10) and target landing page (KW_LP).",
      "By training an unconstrained ChatGPT model with raw Wikipedia articles.",
      "By forcing all ad copy to be written in 100% Title Case capitalization.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "According to Reisenbichler et al. (2023), what is the 'Organic-Paid Saturation Boundary' observed in sponsored search advertising?",
    [
      "Google Ads automatically disables paid search ads whenever organic search traffic drops below 10,000 visits.",
      "When both the landing page and ad copy are machine-optimized for organic and paid dominance, searchers substitute clicks on paid ads for organic listings, limiting net incremental gains.",
      "High ad copy quality causes web servers to run out of disk space during real-time auctions.",
      "Search engines impose a 50% cash penalty on advertisers who optimize landing pages.",
    ],
    1
  ),
  q(
    "t03-v02-q5",
    "Under Kahneman and Tversky's Prospect Theory (WhatConverts behavioral research), why does loss aversion copy systematically outperform gain-framed copy?",
    [
      "Search engine algorithms give higher Quality Scores to ads containing negative emotional words.",
      "The psychological pain of losing an amount is felt roughly twice as intensely as the pleasure of gaining an equivalent amount, making inaction feel dangerous.",
      "Gain-framed copy is strictly prohibited under Google Ads trademark policy.",
      "Loss-framed copy allows advertisers to bypass daily campaign budget limits.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "In the MECLABS conversion heuristic formula (C = 4m + 3v + 2(i - f) - 2a), which two elements carry 70% of the mathematical weight?",
    [
      "Incentive (i) and Friction (f)",
      "Motivation (m) and Value Proposition (v)",
      "Anxiety (a) and Incentive (i)",
      "Friction (f) and Anxiety (a)",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "In GoGoChimp's 2026 conversion case studies, what structural copywriting shift drove a +216.29% revenue increase in 37 days for Super Area Rugs?",
    [
      "Changing button colors from blue to red across all product category pages.",
      "Swapping a generic AIDA-Attention hero headline for a PAS-Problem headline directly addressing buyer room and budget pain points.",
      "Disabling all Google Search campaigns and shifting 100% of budget to TikTok Influencers.",
      "Adding 10 exclamation points to every product description.",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "How does structuring campaigns into tight Single-Theme Ad Groups (STAGs) impact Google Ads auction economics (Customer Impact & TripleDart)?",
    [
      "It increases keyword bidding costs by 40% across all auctions.",
      "It tightens keyword-to-ad semantic relevance, increasing Ad Relevance ratings and cutting actual CPC by up to 28% as Quality Score improves from 5 to 8.",
      "It allows campaigns to serve ads on YouTube without creating video assets.",
      "It automatically guarantees position #1 ranking regardless of competitor bids.",
    ],
    1
  ),
  q(
    "t03-v02-q9",
    "In Google Ads dynamic ad customization, what is the correct syntax and operational function of a Countdown Customizer?",
    [
      "{COUNT:Days_Remaining}",
      '{=COUNTDOWN("2026/11/30 23:59:59","en-US",3)} — automatically displays real-time days/hours remaining until promotion expiry.',
      "[COUNTDOWN_TIMER_ACTIVE]",
      "{TIMER=EXPIRY_DATE}",
    ],
    1
  ),
  q(
    "t03-v02-q10",
    "Why does empirical data from PWD and Optmyzr indicate that manually crafted ad copy often outperforms unconstrained Dynamic Keyword Insertion (DKI)?",
    [
      "Google Ads penalizes accounts that use DKI with immediate ad disapprovals.",
      "Unconstrained DKI often produces awkward grammatical syntax and misleading promises when matching broad search queries, whereas manual copy preserves human resonance.",
      "DKI code cannot be read by modern web browsers.",
      "DKI automatically converts text headlines into unclickable images.",
    ],
    1
  ),
];

const AC_HANDS_ON = [
  q(
    "t03-v03-q1",
    "In Lab 1, a digital marketing specialist builds a new Responsive Search Ad (RSA). What are the strict character limits enforced by Google Ads for headlines, descriptions, and vanity display paths?",
    [
      "Up to 10 headlines (25 chars max), 2 descriptions (35 chars max), and no display paths.",
      "Up to 15 headlines (30 chars max each), 4 descriptions (90 chars max each), and 2 display paths (15 chars max each).",
      "Unlimited headlines (50 chars max), 10 descriptions (120 chars max), and 1 display path (30 chars max).",
      "Exactly 3 headlines (30 chars max) and 2 descriptions (90 chars max) with zero customization.",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "Under the strategic 15-headline allocation matrix engineered in Lab 2, what is the prescribed slot distribution across core copywriting themes?",
    [
      "15 identical keyword-stuffed headlines written in ALL CAPS.",
      "3 Keyword-Rich, 3 Benefit/Outcome, 2 Social Proof, 2 Calls-to-Action, 2 Price/Offer, 1 Brand Name, and 2 Urgency/Location.",
      "14 Brand Name headlines and 1 Call to Action headline.",
      "7 Spanish headlines and 8 German headlines in an English-targeted campaign.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "In Lab 1 and Lab 2, why is pinning all 15 headlines to specific positions (e.g., pinning 5 headlines to Position 1, 5 to Position 2, and 5 to Position 3) considered an optimization anti-pattern?",
    [
      "Pinning headlines automatically increases cost-per-click bids by $5.00 per click.",
      "Pinning removes combinatorial testing flexibility from Google's machine learning, suppressing Ad Strength and elevating Cost-Per-Acquisition (CPA).",
      "Pinned headlines cannot be displayed on Apple iOS mobile devices.",
      "Google Ads accounts that pin headlines are permanently suspended for spam.",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "In Lab 3, an advertiser enters the headline: '{KeyWord:Running Shoes}'. What occurs when a user's search query matches a long keyword that causes the headline to exceed 30 characters?",
    [
      "Google truncates the headline mid-word with an ellipsis ('...').",
      "Google displays the default fallback text ('Running Shoes') to ensure the headline remains within the 30-character limit.",
      "Google disapproves the entire ad group immediately.",
      "Google converts the text ad into a YouTube video commercial.",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "In Lab 3, an e-commerce retailer launches a 72-hour flash sale. What is the correct Google Ads customizer syntax to dynamically display remaining days and hours until December 31, 2026 at midnight?",
    [
      "{COUNT:Days_Remaining_Sale}",
      '{=COUNTDOWN("2026/12/31 23:59:59","en-US",3)}',
      "[COUNTDOWN_TIMER_2026]",
      "{TIMER=2026-12-31:HOURS}",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "According to Google Ads documentation in Lab 4, how does deploying a full asset architecture (Sitelinks, Callouts, Structured Snippets, Image Assets) impact campaign performance?",
    [
      "Ad assets increase monthly hosting fees billed by Google.",
      "Ad assets expand SERP visual real estate, delivering an average of 10% to 15% uplift in click-through rate at identical bids.",
      "Ad assets automatically convert all search text ads into Google Display Network banner ads.",
      "Ad assets delete negative keyword lists from the account.",
    ],
    1
  ),
  q(
    "t03-v03-q7",
    "In Lab 5, an analyst reviews the Asset Detail Report for an RSA with 10,000 impressions. A headline has been assigned a 'Low' performance label. What is the prescribed optimization protocol?",
    [
      "Immediately pause the entire Google Ads campaign and delete all conversion tracking tags.",
      "Replace the 'Low' performing headline with a new variation modeled on 'Best' performing assets, rather than simply deleting it.",
      "Pin the 'Low' performing headline to Position 1 to force more impressions.",
      "Leave the 'Low' asset unchanged because performance ratings have zero statistical validity.",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "In Lab 5, under Google's statistical evaluation threshold, what data volume must an asset accumulate before transitioning out of the 'Learning' status into a definitive rating (Low, Good, Best)?",
    [
      "Exactly 10 clicks and 1 conversion over 90 days.",
      "At least 500 impressions for the specific asset, and over 2,000 ad impressions in the 'Google Search: Top' segment over 30 days.",
      "100,000 impressions and a minimum spend of $50,000.",
      "Performance labels update instantly upon typing headlines into the ad editor.",
    ],
    1
  ),
  q(
    "t03-v03-q9",
    "Based on empirical research across 1,000,000+ Google Ads (Optmyzr / Search Engine Journal) analyzed in Lab 5, what is the verified relationship between Google's 'Ad Strength' score and campaign profitability?",
    [
      "Ads with 'Excellent' Ad Strength always achieve a 50% lower CPA than 'Poor' ads.",
      "Ad Strength is a setup best-practice checklist, not an ad auction ranking input; 'Poor' and 'Average' ads frequently outperform 'Excellent' ads on CPA and ROAS.",
      "Google automatically pauses any ad that fails to reach 'Good' Ad Strength within 14 days.",
      "Ad Strength determines 100% of the keyword Quality Score in the auction.",
    ],
    1
  ),
  q(
    "t03-v03-q10",
    "In Lab 7, what is 'The Verbatim Message Match Rule' and what business impact did Moz case studies document when aligning ad headlines with landing page hero titles?",
    [
      "Changing all landing page text to uppercase letters; increased bounce rates by 50%.",
      "Repeating the primary promise or keyword from Headline 1 verbatim in the landing page H1 hero banner; increased conversion rates by over 200%.",
      "Bidding exclusively on brand keywords; reduced impression share by 30%.",
      "Sending all search traffic to the website privacy policy page.",
    ],
    1
  ),
];

const AC_PROJECT = [
  q(
    "t03-v04-q1",
    "What fundamentally distinguishes paid search ad copy from social media (e.g. Meta) and display advertising creatives?",
    [
      "Search ad copy is legally allowed to contain unlimited character lengths.",
      "Search ad copy operates on an intent-confirmation model responding to declared user queries, whereas social/display copy operates on an attention-disruption model.",
      "Search ad copy is evaluated exclusively by human editors before serving.",
      "Social media copy determines Google Ads Quality Score in real-time auctions.",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "In the technical anatomy of a Google Responsive Search Ad (RSA), what are the strict hard character limits enforced for headlines, descriptions, and display paths?",
    [
      "Up to 10 headlines (25 chars max), 2 descriptions (35 chars max), and no display paths.",
      "Up to 15 headlines (30 chars max each), 4 descriptions (90 chars max each), and 2 display paths (15 chars max each).",
      "Up to 20 headlines (50 chars max each), 6 descriptions (120 chars max each), and 4 display paths (30 chars max each).",
      "Exactly 3 headlines (30 chars max) and 2 descriptions (90 chars max) with zero customization allowed.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "According to the empirical Optmyzr field study of over 1,000,000 Google Ads across 22,000 accounts, what is the verified relationship between Google's 'Ad Strength' rating and actual business performance?",
    [
      "Ads rated 'Excellent' always achieve a 50% lower Cost-Per-Acquisition than 'Poor' ads.",
      "Ad Strength is a setup best-practice checklist, not an ad auction ranking input; 'Poor' and 'Average' ads frequently outperform 'Excellent' ads on CPA and ROAS.",
      "Google automatically pauses any ad that fails to reach an 'Excellent' rating within 14 days.",
      "Ad Strength determines 100% of the keyword Quality Score in real-time auctions.",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "What did the Optmyzr empirical study reveal regarding capitalization styling (Sentence Case vs. Title Case) in modern RSAs and Demand Gen campaigns?",
    [
      "ALL CAPS headlines generated the highest ROAS across all commercial categories.",
      "Sentence case ('This is sentence case') systematically outperformed Title Case on ROAS, aligning with natural organic search language and reducing commercial resistance.",
      "Title Case was mandated by Google Ads policy and sentence case ads were systematically disapproved.",
      "Capitalization styling had zero measurable impact across 1 million studied ads.",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "When managing Responsive Search Ads, why is pinning every single headline to a specific position (Position 1, 2, or 3) considered an optimization anti-pattern?",
    [
      "Pinning headlines automatically increases cost-per-click bids by $5.00 per click.",
      "Pinning removes combinatorial testing flexibility from Google's machine learning, suppressing Ad Strength and elevating Cost-Per-Acquisition (CPA).",
      "Pinned headlines cannot be displayed on mobile devices.",
      "Google Ads accounts that pin headlines are permanently suspended for spam.",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "In the MECLABS conversion heuristic formula (C = 4m + 3v + 2(i - f) - 2a), which two elements carry 70% of the positive mathematical weight?",
    [
      "Incentive (i) and Friction (f).",
      "User Motivation (m) and Value Proposition clarity (v).",
      "Anxiety (a) and Incentive (i).",
      "Friction (f) and Anxiety (a).",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "Under Kahneman and Tversky's Prospect Theory, why does loss aversion copywriting systematically outperform gain-framed copy?",
    [
      "Search engine algorithms assign higher Quality Scores to ads containing negative emotional words.",
      "The psychological pain of losing an amount is felt roughly twice as intensely as the pleasure of an equivalent gain, making inaction feel dangerous.",
      "Gain-framed copy is strictly prohibited under Google Ads trademark policy.",
      "Loss-framed copy allows advertisers to bypass daily campaign budget limits.",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "In the empirical research on aspect-based advertising appeals (Murakami et al., ACL Anthology 2022), what did point-biserial correlation analysis reveal regarding 'Reward Points' and 'Discount Price'?",
    [
      "'Discount Price' achieved the highest positive correlation with CTR in luxury automobiles.",
      "'Reward Points' achieved strong positive correlation in Finance (r = +0.443), whereas 'Discount Price' showed negative correlation in retail eCommerce (r = -0.166).",
      "All 21 advertising appeals exhibited identical positive correlation coefficients across all 13 studied industries.",
      "Advertising appeals had zero measurable statistical correlation with actual click-through rates.",
    ],
    1
  ),
  q(
    "t03-v04-q9",
    "In Google Ads dynamic ad customization, what occurs when an advertiser enters the headline: {KeyWord:Ergonomic Chairs} and a user's search query causes the headline to exceed 30 characters?",
    [
      "Google truncates the headline mid-word with an ellipsis ('...').",
      "Google automatically serves the default fallback text ('Ergonomic Chairs') to maintain compliance with character limits.",
      "Google disapproves the entire ad group immediately.",
      "Google converts the text ad into a display banner ad.",
    ],
    1
  ),
  q(
    "t03-v04-q10",
    "What is 'The Verbatim Message Match Rule' in search marketing, and what impact did Moz empirical case studies document when aligning ad headlines with landing page heroes?",
    [
      "Changing all landing page text to uppercase letters; increased bounce rates by 50%.",
      "Repeating the primary promise or keyword from Headline 1 verbatim in the landing page H1 hero banner; increased conversion rates by over 200%.",
      "Bidding exclusively on brand keywords; reduced impression share by 30%.",
      "Sending all search traffic to the website privacy policy page.",
    ],
    1
  ),
];

export const SEM_SEARCH_ENGINE_MARKETING_MODULE3_QUIZZES = {
  "t03-v01": AC_INTRO,
  "t03-v02": AC_CORE,
  "t03-v03": AC_HANDS_ON,
  "t03-v04": AC_PROJECT,
};

const LP_INTRO = [
  q(
    "t04-v01-q1",
    "What is the fundamental operational difference between a corporate website homepage and a dedicated PPC landing page in Search Engine Marketing?",
    [
      "A homepage is designed exclusively for mobile phones, whereas a PPC landing page only loads on desktop computers.",
      "A homepage introduces the broad brand with multi-intent navigation menus (30:1+ ratio), while a PPC landing page enforces a strict 1:1 attention ratio built around one offer, one message, and one conversion action.",
      "A homepage requires paid advertising to receive traffic, whereas a PPC landing page relies purely on organic backlinks.",
      "A homepage is legally required to display a video, whereas PPC landing pages prohibit all multimedia files.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "In conversion rate optimization (CRO) and landing page design theory (Oli Gardner / Unbounce), what is the 'Attention Ratio'?",
    [
      "The ratio of video duration to page reading time.",
      "The ratio of the number of conversion goals on a page to the number of clickable interactive links (exit points); high-converting PPC pages enforce an optimal 1:1 ratio.",
      "The ratio of paid ad impressions to organic search clicks.",
      "The percentage of website visitors who use Google Chrome versus Apple Safari.",
    ],
    1
  ),
  q(
    "t04-v01-q3",
    "In digital marketing and user psychology (Digital Marketing Institute & Nielsen Norman Group), how does the 'F-Pattern' describe visitor reading behavior?",
    [
      "Visitors read web pages from the bottom right corner upwards in a reverse diagonal trajectory.",
      "Visitors scan horizontally across the upper headline area, drop down the left margin in a shorter horizontal glance, and scan vertically down the left side, arguing for placing key value propositions along the top-left path.",
      "Visitors ignore all text and click exclusively on the website footer copyright link.",
      "Visitors spend an equal amount of time looking at every individual square centimeter of the screen.",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "In Google Ads auction mechanics, how does 'Landing Page Experience' affect an advertiser's performance and Cost-Per-Click (CPC)?",
    [
      "Landing Page Experience is an internal cosmetic label that has zero impact on auction bids, CPC, or ad rankings.",
      "Landing Page Experience is a core diagnostic pillar of Quality Score; an Above Average rating discounts clearing CPCs via the second-price formula, allowing high-relevance pages to outrank higher cash bidders.",
      "Google Ads charges an automated $10.00 cash penalty every time a user views a landing page.",
      "Landing Page Experience is determined strictly by how many Google font files are embedded on the page.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "According to Kissmetrics and Google performance research, what is the verified impact of page load speed on landing page conversion rates?",
    [
      "Page load speed has zero measurable effect on digital marketing conversions.",
      "Every 1-second delay in page load time results in an estimated 7% drop in conversions, establishing 3.0 seconds or less as the critical mobile speed benchmark.",
      "Faster pages decrease conversion rates because visitors perceive rapid loading as low quality.",
      "A 5-second delay increases sales conversions by 25% due to enhanced user anticipation.",
    ],
    1
  ),
  q(
    "t04-v01-q6",
    "What is 'The Message Match Principle' in Search Engine Marketing, and why is its implementation critical on paid landing pages?",
    [
      "Ensuring that the file size of the landing page exactly matches the byte size of the ad text.",
      "Aligning the search query, ad copy promise, and landing page hero H1 verbatim so the visitor immediately confirms they arrived at the exact solution promised, preventing bounce rates.",
      "Translating landing pages into at least 15 different foreign languages automatically.",
      "Forcing all competing advertisers to use identical color palettes and fonts.",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "In B2B SaaS and lead generation landing page design (SaaS Hero & CorePPC benchmarks), how does form length impact median conversion rates?",
    [
      "12-field forms convert at a 15% median, whereas 3-field forms convert at under 1%.",
      "Forms with 3 to 4 fields achieve a 5.2% median conversion rate, whereas forms with 5 to 7 fields drop to a 3.4% median rate due to added submission friction.",
      "Form field count has zero mathematical relationship to lead generation volume.",
      "Longer forms always generate more total conversions regardless of industry.",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "According to Simpleshow and Improvado research on video landing pages, which video format is best suited when prospective buyers need to understand an unfamiliar technical mechanism?",
    [
      "Video Sales Letter (VSL)",
      "Explainer Video",
      "Background Ambient Looping Video without audio",
      "3-hour uncut company annual general meeting recording",
    ],
    1
  ),
  q(
    "t04-v01-q9",
    "In Google Analytics 4 (GA4) and Google Ads measurement infrastructure, how should a macro-conversion typically be tracked for a lead generation landing page?",
    [
      "Tracking impressions of the search ad on Google.com as a completed website sale.",
      "Setting up a conversion event firing on the thank-you confirmation URL destination (/thank-you) or custom form_submit event via Google Tag Manager.",
      "Counting every single mouse movement and scroll event as a completed commercial lead.",
      "Manually refreshing the web browser every 10 minutes to increment conversion numbers.",
    ],
    1
  ),
  q(
    "t04-v01-q10",
    "When executing Conversion Rate Optimization (CRO) A/B split-testing on a PPC landing page, what experimental protocol must be enforced?",
    [
      "Changing the headline, CTA, pricing, and all images simultaneously every 24 hours.",
      "Testing one isolated variable at a time (e.g., headline copy or form fields) with a 50/50 split until achieving 95% statistical significance with at least 100+ conversions per arm.",
      "Relying entirely on internal marketing hunches without reviewing analytics data.",
      "Ending the test after the first 10 visitors to save campaign budget.",
    ],
    1
  ),
];

const LP_CORE = [
  q(
    "t04-v02-q1",
    "According to comprehensive digital marketing research by Troopod (2025), what is the measured relationship between ad-to-landing page alignment and conversion rates?",
    [
      "Alignment has zero measurable impact on conversion rates because users only care about pricing.",
      "For every 1% improvement in ad-to-landing page alignment, businesses achieve an average 2.3% increase in conversion rates.",
      "Perfect alignment decreases conversion rates by 15% due to excessive message repetition.",
      "Google Ads automatically suspends accounts that achieve higher than 50% alignment.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "In the MECLABS Conversion Heuristic formula [ C = 4m + 3v + 2(i - f) - 2a ], which two components represent 70% of the total positive mathematical leverage?",
    [
      "Incentive (i) and Friction (f)",
      "Friction (f) and Anxiety (a)",
      "User Motivation (m) and Value Proposition clarity (v)",
      "Incentive (i) and Anxiety (a)",
    ],
    2
  ),
  q(
    "t04-v02-q3",
    "In Google Ads auction mechanics, how does an 'Above Average' Landing Page Experience rating directly affect an advertiser's clearing Cost-Per-Click (CPC)?",
    [
      "It has zero financial impact because CPC is determined solely by the cash bid submitted.",
      "Under the second-price Vickrey auction formula [Actual CPC = (Ad Rank Below / Quality Score) + $0.01], a higher QS discounts the clearing CPC, allowing relevant pages to outrank higher cash bidders at lower cost.",
      "Google Ads charges an automatic $5.00 cash fee for every Above Average landing page load.",
      "It converts all text search ads into full-screen video ads on mobile devices.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "What are Google's official Core Web Vitals 'Good' performance thresholds measured at the 75th percentile of real-world visits (web.dev & Impinge Solutions)?",
    [
      "LCP <= 5.0 seconds, FID <= 500 milliseconds, CLS <= 0.50",
      "LCP <= 2.5 seconds, INP <= 200 milliseconds, CLS <= 0.10",
      "LCP <= 1.0 second, FCP <= 100 milliseconds, Speed Index <= 50",
      "Page load speed has been completely deprecated as a Google ranking and Quality Score factor.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "Why do Google Ads ad clicks often experience slower server response times and poor LCP compared to clean developer test URLs ('The Cache-Busting Parameter Problem')?",
    [
      "Googlebot actively slows down internet connections during commercial ad clicks.",
      "Ad clicks append unique tracking parameters (?gclid=... and UTMs); if CDN caching is unconfigured, each unique URL misses the edge cache and forces a full origin server request.",
      "Ad clicks trigger an automatic 10-second security verification scan in Chrome.",
      "Google Ads requires landing pages to be hosted on local floppy disks.",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "In B2B SaaS and lead generation form design (HubSpot & Cincopa), what is 'Progressive Profiling'?",
    [
      "Forcing all first-time visitors to fill out a 20-field comprehensive financial background audit.",
      "Dynamically adjusting form fields based on prior submissions, collecting 2-3 fields initially and requesting new qualifying information on return visits to minimize friction.",
      "Profiling visitors using third-party data broker lists without their consent.",
      "Automatically locking the user's web browser until they agree to sign a contract.",
    ],
    1
  ),
  q(
    "t04-v02-q7",
    "In Apexure's conversion case study on Affordable Health Coverage, what specific technical form optimization rocketed the landing page conversion rate to 20%?",
    [
      "Doubling the number of required form questions from 5 to 10.",
      "Utilizing geolocation to automatically pre-populate fields like Zip Code, State, and City, drastically reducing mobile input effort.",
      "Removing all call-to-action buttons from the page.",
      "Requiring visitors to upload scanned passport documents.",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "In the HubSpot & Cincopa framework for video landing pages, how do 'Per-User Heatmaps' empower conversion rate optimization?",
    [
      "They change the website background color based on user room temperature.",
      "They reveal the exact second where individual viewers drop off ('Point of Trigger'), allowing marketers to place in-video forms and CTAs immediately before viewer attrition.",
      "They automatically delete videos that are watched more than 5 times.",
      "They prevent mobile users from watching videos on muted devices.",
    ],
    1
  ),
  q(
    "t04-v02-q9",
    "Under what traffic conditions should a growth marketing team deploy Multivariate Testing (MVT) instead of standard A/B Testing (Zoho PageSense & CXL)?",
    [
      "When monthly page traffic is under 10,000 visitors and immediate results are needed.",
      "When a single page receives 100,000+ monthly visitors and the team genuinely needs to understand multi-element interaction effects (which combinations work best together).",
      "MVT should always be used regardless of traffic volume because it sounds more advanced.",
      "Only when testing single isolated button color changes.",
    ],
    1
  ),
  q(
    "t04-v02-q10",
    "What is the 'Attention Ratio' rule formulated by Oli Gardner (Unbounce) for high-converting PPC landing pages?",
    [
      "Spending 80% of ad budget on video and 20% on text copy.",
      "Maintaining an optimal 1:1 ratio between the number of conversion goals (1) and the number of clickable interactive exit links (1), stripping away navigation menus.",
      "Having at least 30 clickable links on the page so visitors can explore all corporate products.",
      "Forcing visitors to spend at least 10 minutes on the page before converting.",
    ],
    1
  ),
];

const LP_HANDS_ON = [
  q(
    "t04-v03-q1",
    "In Lab 1, a digital agency designs a dedicated PPC landing page for a SaaS client. What architectural principle defines an optimal 1:1 Attention Ratio on the page?",
    [
      "Spending exactly 50% of screen space on video and 50% on text copy.",
      "Enforcing exactly one primary conversion goal and stripping away all global navigation menus and external outbound links.",
      "Ensuring the ad cost-per-click exactly equals the target customer acquisition cost.",
      "Displaying two competing offers simultaneously so visitors can self-select their preferred plan.",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "During mobile responsive wireframing in Lab 1, what are the minimum recommended touch-target physical dimensions for CTA buttons to prevent accidental mis-taps?",
    [
      "12 × 12 pixels with 2px padding.",
      "48 × 48 pixels with at least 8px margin spacing.",
      "100 × 100 pixels taking up 80% of the viewport width.",
      "Buttons should be hidden on mobile devices in favor of raw text links.",
    ],
    1
  ),
  q(
    "t04-v03-q3",
    "In Lab 2, what psychological mechanism explains why multi-step forms (e.g. Heyflow / Thrive Themes) achieve higher completion rates than single-step 8-field forms?",
    [
      "Multi-step forms bypass Google Ads trademark compliance checks.",
      "Multi-step forms establish early momentum via low-friction, non-threatening choices, leveraging the Commitment and Consistency principle before requesting sensitive contact data.",
      "Multi-step forms automatically double the user's internet connection speed.",
      "Multi-step forms hide the product pricing until after credit card entry.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "In the Apexure health insurance landing page case study analyzed in Lab 2, what technical form feature contributed directly to lifting the conversion rate to 20.0%?",
    [
      "Adding a mandatory 15-minute video that cannot be paused.",
      "Utilizing IP-based geolocation to automatically pre-fill Zip Code, City, and State fields, minimizing mobile keyboard friction.",
      "Forcing users to solve an advanced mathematical reCAPTCHA.",
      "Requiring prospective applicants to upload a government photo ID.",
    ],
    1
  ),
  q(
    "t04-v03-q5",
    "In Lab 3, when setting up macro-conversion tracking in Google Tag Manager (GTM), why is redirecting to a dedicated /thank-you confirmation URL preferred over generic button-click triggers?",
    [
      "Destination URLs prevent Google Ads from billing the advertiser for clicks.",
      "A dedicated /thank-you page confirms that backend server-side validation and database storage succeeded, preventing false triggers from unsubmitted forms or client-side errors.",
      "Button-click triggers are prohibited under Google Ads Terms of Service.",
      "Destination URLs automatically double the Quality Score of all active keywords.",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "In Lab 3, an analyst sets up phone call conversion tracking for mobile paid search traffic. What GTM trigger configuration accurately captures mobile phone dial clicks?",
    [
      "Page View trigger matching Page URL contains /contact-us.",
      "Just Links Click trigger filtering for Click URL starts with tel:.",
      "Scroll Depth trigger firing at 90% vertical scroll.",
      "Element Visibility trigger firing on the company logo image.",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "According to Google's official Core Web Vitals thresholds (Lab 4), what are the required 'Good' performance standards measured at the 75th percentile of real-world visits?",
    [
      "LCP ≤ 5.0 seconds, FID ≤ 300 milliseconds, CLS ≤ 0.50.",
      "LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, CLS ≤ 0.10.",
      "LCP ≤ 1.0 second, TTFB ≤ 50 milliseconds, FCP ≤ 200 milliseconds.",
      "Core Web Vitals apply only to organic search and have zero impact on PPC landing pages.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "In Lab 4, an e-commerce landing page has an LCP of 1.6s in developer testing, but paid Google Ads traffic experiences an LCP of 6.2s. What is the root cause and engineering fix?",
    [
      "Paid searchers use slower internet browsers; convert the website into a downloadable desktop app.",
      "Google Ads query parameters (?gclid=...) bypass edge CDN caching; configure the CDN to ignore tracking query parameters when resolving cache keys while passing them to the browser.",
      "The Google Ads account has been flagged for low Quality Score; increase manual CPC bids by 50%.",
      "Mobile devices cannot render WebP images; convert all assets back to uncompressed BMP format.",
    ],
    1
  ),
  q(
    "t04-v03-q9",
    "In Lab 5, what does the 'EPIC Framework' stand for in landing page experimentation prioritization?",
    [
      "Engagement, Profitability, Inventory, and Cost.",
      "Experimentation, Priority, Impact, and Cost.",
      "Exact Match, Phrase Match, Impression Share, and Clicks.",
      "Enterprise, Platform, Integration, and Conversion.",
    ],
    1
  ),
  q(
    "t04-v03-q10",
    "During a landing page A/B split-test in Lab 5, Variation B shows a +28% conversion lift after only 48 hours and 15 conversions. Why should the media buyer refuse to declare Variation B the winner?",
    [
      "A/B testing winners can only be declared on the final calendar day of a fiscal quarter.",
      "Early positive trends frequently suffer from small-sample variance and false positive errors; tests must run across at least 2 full business cycles until logging 100+ conversions per arm at 95% statistical significance.",
      "Google Ads automatically pauses the campaign if a test variation is declared a winner before 30 days.",
      "The EPIC framework strictly forbids adopting winning variations.",
    ],
    1
  ),
];

const LP_PROJECT = [
  q(
    "t04-v04-q1",
    "According to digital advertising research by Troopod and Linear Design, what is the 'Post-Click Alignment Crisis' and its measured impact on conversion rates?",
    [
      "90% of advertisers over-allocate budget to landing page design while neglecting pre-click keyword research.",
      "Over 73% of paid traffic experiences noticeable message mismatch between ad copy and destination pages, but every 1% improvement in alignment yields an average 2.3% increase in conversion rate.",
      "Search engines automatically pause any advertising account that achieves higher than 20% conversion rates.",
      "Message match applies only to organic social media and has zero correlation with paid search ROI.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "In the MECLABS Conversion Heuristic formula [ C = 4m + 3v + 2(i - f) - 2a ], which two elements account for 70% of the positive mathematical leverage?",
    [
      "Incentive (i) and Friction (f).",
      "Friction (f) and Anxiety (a).",
      "User Motivation (m) and Value Proposition clarity (v).",
      "Incentive (i) and Anxiety (a).",
    ],
    2
  ),
  q(
    "t04-v04-q3",
    "In Google Ads auction mechanics, how does an 'Above Average' Landing Page Experience rating directly affect an advertiser's clearing Cost-Per-Click (CPC)?",
    [
      "It has zero financial impact because clearing CPC is governed exclusively by the maximum cash bid submitted.",
      "Under the second-price Vickrey formula [Actual CPC = (Ad Rank Below / Your Quality Score) + $0.01], a higher QS discounts clearing CPC, allowing relevant pages to outrank higher cash bidders at lower cost.",
      "Google Ads charges an automated $10.00 cash fee for every Above Average landing page load.",
      "It converts all search text ads into full-screen video ads on mobile devices.",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "What are Google's official Core Web Vitals 'Good' performance thresholds measured at the 75th percentile of real-world visits (web.dev & Impinge Solutions)?",
    [
      "LCP <= 5.0 seconds, FID <= 300 milliseconds, CLS <= 0.50.",
      "LCP <= 2.5 seconds, INP <= 200 milliseconds, CLS <= 0.10.",
      "LCP <= 1.0 second, TTFB <= 50 milliseconds, FCP <= 200 milliseconds.",
      "Core Web Vitals apply only to organic search and have zero impact on PPC landing pages.",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "Why do paid Google Ads clicks often suffer from severe LCP latency compared to clean developer test URLs ('The Cache-Busting Parameter Trap')?",
    [
      "Googlebot actively throttles mobile internet connections during commercial ad clicks.",
      "Paid clicks append unique tracking query parameters (?gclid=...); if CDN caching is unconfigured, each unique URL misses edge cache and forces a full origin server request.",
      "Ad clicks trigger an automatic 10-second security verification scan in Google Chrome.",
      "Paid landing pages must be hosted on local floppy disks to prevent ad fraud.",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "In B2B SaaS and lead generation form design (HubSpot & Cincopa), what is 'Progressive Profiling' and what problem does it solve?",
    [
      "Forcing all first-time visitors to fill out an exhaustive 25-field financial audit.",
      "Dynamically adjusting form fields based on prior user submissions, collecting 2-3 fields initially and requesting new qualifying data on return visits to minimize friction.",
      "Profiling visitors using third-party data broker lists without their consent.",
      "Automatically locking the user's web browser until they agree to sign a contract.",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "In Apexure's conversion case study on Affordable Health Coverage, what specific technical form optimization skyrocketed the landing page conversion rate to 20.0%?",
    [
      "Doubling the number of required form questions from 5 to 10.",
      "Utilizing geolocation to automatically pre-populate fields like Zip Code, State, and City, drastically reducing mobile input effort.",
      "Removing all call-to-action buttons from the page.",
      "Requiring prospective applicants to upload a government photo ID.",
    ],
    1
  ),
  q(
    "t04-v04-q8",
    "In the HubSpot & Cincopa framework for video landing pages, how do 'Per-User Heatmaps' empower conversion rate optimization?",
    [
      "They change the website background color based on user room temperature.",
      "They reveal the exact second where individual viewers drop off ('Point of Trigger'), allowing marketers to place in-video forms and CTAs immediately before viewer attrition.",
      "They automatically delete videos that are watched more than 5 times.",
      "They prevent mobile users from watching videos on muted devices.",
    ],
    1
  ),
  q(
    "t04-v04-q9",
    "In Wingify's case study on Movexa, what minimal optimization generated a massive 90% uplift in sales?",
    [
      "Completely rebuilding the website on a new CMS platform.",
      "Adding just one extra power word to the primary landing page headline.",
      "Slashing all product prices by 75%.",
      "Replacing all product text with animated GIF memes.",
    ],
    1
  ),
  q(
    "t04-v04-q10",
    "In Apexure's EPIC CRO framework, what do the four dimensions stand for when prioritizing testing hypotheses?",
    [
      "Engagement, Profitability, Inventory, and Cost.",
      "Experimentation (innovation), Priority (urgency), Impact (expected lift), and Cost (resource effort).",
      "Exact Match, Phrase Match, Impression Share, and Clicks.",
      "Enterprise, Platform, Integration, and Conversion.",
    ],
    1
  ),
];

export const SEM_SEARCH_ENGINE_MARKETING_MODULE4_QUIZZES = {
  "t04-v01": LP_INTRO,
  "t04-v02": LP_CORE,
  "t04-v03": LP_HANDS_ON,
  "t04-v04": LP_PROJECT,
};

const ROI_INTRO = [
  q(
    "t05-v01-q1",
    "What is the fundamental financial difference between Return on Ad Spend (ROAS) and Marketing Return on Investment (ROI)?",
    [
      "ROAS measures net financial profit, whereas ROI evaluates only top-line website traffic clicks.",
      "ROAS evaluates gross attributed revenue divided strictly by ad spend, ignoring COGS and operating costs, whereas Marketing ROI evaluates net incremental profit relative to total marketing investment.",
      "ROAS is used exclusively in offline television advertising, while ROI is only applicable to Google Paid Search.",
      "There is zero difference; ROAS and ROI are identical terms used interchangeably in accounting.",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "An e-commerce campaign spends £5,000 on Google Search and generates £20,000 in attributed revenue (400% ROAS / 4:1). The retailer operates at a 20% gross profit margin. What is the campaign's net financial outcome before operating expenses?",
    [
      "Net profit of £15,000.",
      "Net profit of £4,000.",
      "Net loss of -£1,000.",
      "Break-even exactly (£0 net profit).",
    ],
    2
  ),
  q(
    "t05-v01-q3",
    "In digital marketing unit economics (Klipfolio & London School of Business), what is the formula for calculating Customer Acquisition Cost (CAC)?",
    [
      "Total Website Impressions / Total Ad Clicks",
      "Total Relevant Sales & Marketing Costs / Number of New Customers Acquired",
      "Average Order Value × Purchase Frequency",
      "Cost Per Click / Conversion Rate × 100",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "According to industry financial benchmarks (Klipfolio & Bain & Co.), what does an LTV:CAC Ratio of 3:1 indicate about a business model?",
    [
      "The business spends 3 times more to acquire customers than they are worth, indicating impending bankruptcy.",
      "The business model achieves optimal, sustainable growth—earning $3.00 in lifetime gross value for every $1.00 spent on customer acquisition.",
      "The company is under-investing in acquisition and should immediately cut paid search spend by 50%.",
      "Customer churn has reached an unsustainable level of 300%.",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "Why is Cost Per Qualified Lead (CPQL) considered more commercially actionable than Cost Per Lead (CPL) in B2B lead generation campaigns?",
    [
      "CPL is illegal to track under GDPR and CCPA privacy regulations.",
      "A low CPL can disguise poor audience quality; a campaign producing 100 leads at £10 each with only 10 qualified prospects (£100 CPQL) is less efficient than 40 leads at £20 with 20 qualified prospects (£40 CPQL).",
      "CPQL only measures leads who convert into immediate cash sales within 15 seconds.",
      "CPL is an unweighted average of Google Display Network impressions.",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "In multi-touch attribution analysis (Nielsen & Sane/Singh 2024), what major structural bias is created by relying solely on Last-Click Attribution?",
    [
      "It overvalues top-of-funnel discovery campaigns like YouTube video and generic search.",
      "It assigns 100% of credit to the final touchpoint (e.g. branded search or retargeting), starving upper-funnel demand-generation channels of budget.",
      "It counts every single organic impression as five paying customer conversions.",
      "It prevents Google Ads from utilizing automated Smart Bidding strategies.",
    ],
    1
  ),
  q(
    "t05-v01-q7",
    "In the empirical study published by Dr. Ajit Sane and Uday Pratap Singh (IJARSCT 2024), what measurable business impact was documented for companies adopting algorithmic multi-touch attribution over single-touch models?",
    [
      "A 50% increase in advertising agency retainer fees.",
      "A 15% improvement in marketing ROI and 34.8% market share growth across multi-channel customer journeys.",
      "An automatic 20% discount on Google Ads CPC auction clearing prices.",
      "Elimination of all search engine optimization requirements.",
    ],
    1
  ),
  q(
    "t05-v01-q8",
    "How does Marketing Mix Modeling (MMM) address the growing limitations of user-level multi-touch attribution in privacy-first environments (MMM Guidebook)?",
    [
      "MMM installs invasive tracking cookies on mobile devices to bypass Apple ATT.",
      "MMM uses top-down macro-econometric regression on aggregated sales and media spend data, evaluating adstock carryover decay and saturation without relying on individual cookies.",
      "MMM forces all search traffic through a centralized government proxy server.",
      "MMM eliminates the need for advertisers to track revenue or conversions.",
    ],
    1
  ),
  q(
    "t05-v01-q9",
    "In Marketing Mix Modeling and econometric response curves, why is 'Marginal ROAS' critical when deciding where to allocate incremental marketing budget?",
    [
      "Marginal ROAS is always equal to total average ROAS across all spend levels.",
      "Marginal ROAS measures revenue gained from the next dollar spent (slope of the response curve); because channels experience diminishing returns, reallocating by marginal ROI prevents overspending in saturated media.",
      "Marginal ROAS measures how many negative keywords were added to the account.",
      "High marginal ROAS guarantees that cost-per-click bids will drop to $0.01.",
    ],
    1
  ),
  q(
    "t05-v01-q10",
    "In the London School of Business measurement framework, what is 'The Soft Conversion Fallacy' and why does it undermine ROI optimization?",
    [
      "Using credit cards instead of cash for purchasing digital search advertising.",
      "Counting superficial engagement events (e.g. page visits, PDF downloads, video views) as commercial conversions in ad platforms, distorting automated bidding algorithms away from revenue-generating sales.",
      "Allowing users to convert on mobile devices rather than desktop computers.",
      "Optimizing campaigns based on verified gross profit rather than ad clicks.",
    ],
    1
  ),
];

const ROI_CORE = [
  q(
    "t05-v02-q1",
    "In econometric advertising response modeling (arXiv: 'How Search Engine Advertising Affects Sales over Time'), what empirical finding regarding the carryover effect (1 - η) vs. immediate elasticity (β) was uncovered across 7 million search ad records?",
    [
      "Immediate advertising elasticity (β) is 10 times stronger than carryover, proving SEM is purely a direct-response medium.",
      "The carryover effect (1 - η) is systematically stronger than immediate elasticity, demonstrating that search ads build durable consumer persistence over time.",
      "Advertising expenditure has a zero and statistically insignificant correlation with sales across all calendar quarters.",
      "Carryover effects exist exclusively in offline television and are mathematically absent from digital search auctions.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "In Yahoo Research's bid concavity optimization model (Kong et al., arXiv 2022), how is the optimal recommended bid price (x*) mathematically identified on the click-cost S-curve h(x)?",
    [
      "By identifying the maximum cash bid permitted by the corporate credit card limit.",
      "By finding the inflection point where the second derivative equals zero (d²h/dx² = 0), capturing the maximum marginal click increase (dClick/dCost) before diminishing returns set in.",
      "By bidding at the highest point of the click curve where the first derivative equals zero.",
      "By taking a linear average of the top three competitor bids visible on the SERP.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "In the Carnegie Mellon University field study on ad position profitability (Narayanan & Kalyanam), what paradox was revealed regarding Ad Position, CTR, and Conversion Rate (CVR)?",
    [
      "Position 1 generates both the highest CTR and the highest CVR for every product category without exception.",
      "CTR decays exponentially with lower ad positions, but CVR per click increases for lower positions (Positions 2–5) due to buyer recency bias and information prescreening.",
      "CVR drops to zero for any advertisement appearing below Position 1 on Google search results.",
      "Advertisers in Position 1 pay exactly $0.01 per click due to Google's Quality Score discount formulas.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "According to the CMU profitability study, why do lower ad positions (Positions 2 to 4) frequently deliver higher net operating profit than Position 1?",
    [
      "Search engines pay cash rebates to advertisers who deliberately maintain lower ad positions.",
      "In the net profit function Π(n) = I · CTR · CONV · RPO - CTR · CPC, auction clearing CPCs decay at a much steeper rate than revenue, making lower positions highly cost-efficient.",
      "Lower positions receive 10 times more total impressions than the top position.",
      "Advertisers in Position 1 are legally required to provide free product shipping.",
    ],
    1
  ),
  q(
    "t05-v02-q5",
    "In the technical framework for Value-Based Bidding (VBB) published in IJFMR (Krishnan, 2024), what specific customer segment multiplier strategy optimized long-term profitability across 1,000 eCommerce campaigns?",
    [
      "Applying a flat 1.0× multiplier across all customers regardless of past purchase history.",
      "Assigning a 1.2× multiplier to first-time buyers and a 1.5× multiplier to high-CLTV repeat customers (reflecting a 78% repeat purchase rate), while allocating 65% of budget to high-value segments.",
      "Bidding 5.0× higher on users who have never visited the website and 0.1× on existing brand subscribers.",
      "Disabling conversion tracking for high-value customers to save server bandwidth.",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "What is the primary difference between traditional Multi-Touch Attribution (MTA) and Incrementality Measurement (Skai & Improvado)?",
    [
      "MTA measures causal business impact, while incrementality only measures click correlations.",
      "Attribution models evaluate which touchpoints were present in historical conversion paths (correlation), while incrementality isolates conversions caused directly by advertising that would not have happened organically (causation).",
      "Attribution is performed strictly with offline surveys, while incrementality is an automated setting in Google Search Console.",
      "MTA requires pausing advertising campaigns for 6 months, while incrementality runs in real time.",
    ],
    1
  ),
  q(
    "t05-v02-q7",
    "In matched-market geo-testing for incrementality, what common finding occurs when an enterprise brand temporarily pauses branded paid search campaigns?",
    [
      "Total company sales instantly collapse by 95% across all physical and online stores.",
      "Up to 80% of attributed branded search conversions are recovered organically through natural search listings, proving standard attribution heavily over-credits branded search.",
      "Competitors are permanently blocked by Google from bidding on the paused brand's trademark terms.",
      "Organic search traffic drops to zero because Google disables SEO crawling for paused advertisers.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "In Marketing Mix Modeling (P.M. Cain / Analytic Edge), how are 'Base Sales' distinguished from 'Incremental Sales'?",
    [
      "Base sales represent short-term promotional lifts, while incremental sales represent fixed long-term retail leases.",
      "Base sales represent the underlying sales volume driven by permanent brand equity, shelf pricing, and distribution depth; incremental sales represent transient spikes driven by short-term media and discounts.",
      "Base sales are calculated exclusively from social media likes, while incremental sales come from email newsletters.",
      "Base sales and incremental sales are identical accounting terms used interchangeably in corporate balance sheets.",
    ],
    1
  ),
  q(
    "t05-v02-q9",
    "Under Google Ads Smart Bidding documentation, what critical requirement and adjustment rule must be respected when deploying a Target ROAS bidding strategy?",
    [
      "Setting an aspirational 1,000% target ROAS during week 1 and adjusting bids every 2 hours.",
      "Having at least 15 conversions in the past 30 days, excluding the recent conversion delay window during evaluation, and allowing 1–2 conversion cycles for bid adjustments to stabilize.",
      "Pausing all non-brand campaigns and bidding exclusively on competitor trademarks.",
      "Removing all negative keywords so Google AI can explore unrelated queries freely.",
    ],
    1
  ),
  q(
    "t05-v02-q10",
    "In modern enterprise marketing analytics, what constitutes 'The Golden Triangulation' of performance measurement?",
    [
      "Relying 100% on Last-Click attribution in Google Analytics 4, Meta Ads Manager, and TikTok Ads simultaneously.",
      "Combining Top-Down Econometric Marketing Mix Modeling (macro allocation) + Bottom-Up Algorithmic Multi-Touch Attribution (tactical execution) + Ongoing Incrementality Geo-Testing (causal calibration).",
      "Averaging click-through rate, cost-per-click, and impression share into a single composite metric.",
      "Outsourcing all marketing measurement to third-party affiliate review blogs.",
    ],
    1
  ),
];

const ROI_HANDS_ON = [
  q(
    "t05-v03-q1",
    "An e-commerce retailer operates with an average product gross profit margin of 25.0%. What is the minimum Target ROAS the media buyer must achieve on Google Ads to avoid generating net operating losses?",
    [
      "125% ROAS (1.25x)",
      "250% ROAS (2.50x)",
      "400% ROAS (4.00x)",
      "500% ROAS (5.00x)",
    ],
    2
  ),
  q(
    "t05-v03-q2",
    "A direct-to-consumer brand sells a premium ergonomic office chair for $400 with a 40% gross profit margin. The company requires a net profit of $60 per chair after ad spend. The landing page converts paid traffic at a 2.5% conversion rate. What is the margin-safe Maximum CPC bid?",
    [
      "$1.50 Max CPC",
      "$2.50 Max CPC",
      "$4.00 Max CPC",
      "$10.00 Max CPC",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "During a 28-day matched-market geo-holdout experiment, an enterprise retailer pauses branded paid search in 15 test DMAs (saving $40,000 in spend). In the control DMAs, spend remains active. Total sales in test DMAs drop by only $64,000 compared to control DMAs. In Google Ads, the branded campaign reports a 9.0x ROAS ($360,000 attributed revenue on $40,000 spend). What is the true Incremental ROAS (iROAS) and Incrementality Multiplier?",
    [
      "iROAS = 9.0x; Multiplier = 1.00x",
      "iROAS = 1.60x; Multiplier = 0.178x",
      "iROAS = 4.50x; Multiplier = 0.50x",
      "iROAS = 0.625x; Multiplier = 0.069x",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "In Question 3, why did test DMA sales drop by only $64,000 when Google Ads reported that $360,000 in sales came from branded search clicks?",
    [
      "Google Ads tracking tags malfunctioned and dropped 80% of customer purchases.",
      "Approximately 82.2% ($296,000) of the attributed sales were recaptured organically through top organic search listings, exposing that branded search heavily cannibalized organic demand.",
      "Competitors increased their bids and stole the remaining sales volume.",
      "Customers switched entirely to purchasing in physical department stores.",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "In Google Ads Value-Based Bidding (VBB), an advertiser configures a Conversion Value Rule setting a 1.5× multiplier for the 'High-CLTV Repeat Customers' audience segment. How does Google's Smart Bidding algorithm respond to this rule during real-time auctions?",
    [
      "It immediately pauses bidding whenever a repeat customer searches for the brand.",
      "It inflates reported conversion value by 50% for this cohort, prompting the algorithm to bid more aggressively to win high-value auctions while maintaining the campaign Target ROAS.",
      "It automatically discounts product catalog prices by 50% on the landing page.",
      "It bills the advertiser 1.5 times the standard cost-per-click fee.",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "In econometric time-series advertising response modeling, an analyst estimates a geometric decay retention rate of λ = 0.50 per week for a paid search campaign. What is the estimated half-life (t_{1/2}) of advertising awareness?",
    [
      "Exactly 0.50 weeks",
      "Exactly 1.00 week",
      "Exactly 2.00 weeks",
      "Exactly 4.00 weeks",
    ],
    1
  ),
  q(
    "t05-v03-q7",
    "A B2B SaaS buyer journey consists of three touchpoints: Generic Search (Touchpoint 1) → LinkedIn Video (Touchpoint 2) → Branded Search (Touchpoint 3) → $12,000 Contract. Under Last-Click Attribution, Branded Search receives 100% of the credit. When cooperative game-theory Shapley values are calculated across all 2^3 = 8 journey coalitions, which channel typically sees the largest credit increase?",
    [
      "Branded Search, increasing from $12,000 to $24,000.",
      "Generic Search and LinkedIn Video, which receive significant fractional credit for initiating and nurturing the journey, reducing Last-Click bias.",
      "Direct URL typing, receiving 100% credit.",
      "The payment processing gateway.",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "An analyst audits a Google Ads Search Terms report for an enterprise CRM software campaign. The query 'free open source crm software download' generated 450 clicks at a $12.00 average CPC with zero demo requests ($5,400 wasted spend). What immediate governance action must be implemented?",
    [
      "Increase manual CPC bids to $25.00 to improve ad position.",
      "Add 'free', 'open source', and 'download' as negative phrase match keywords to the Account-Level Shared Negative List.",
      "Create a new landing page offering the software for free.",
      "Delete all conversion tracking tags in Google Tag Manager.",
    ],
    1
  ),
  q(
    "t05-v03-q9",
    "Under Google's second-price Vickrey pricing formula: Actual CPC = (Ad Rank Below / Quality Score) + $0.01. If an advertiser improves their keyword Quality Score from 5 to 8 while the Ad Rank of the competitor below remains fixed at 40, what happens to their clearing CPC?",
    [
      "CPC increases from $5.01 to $8.01.",
      "CPC drops from $8.01 to $5.01, representing a 37.5% direct cost reduction that immediately expands gross profit margins.",
      "CPC remains exactly the same because Quality Score has zero mathematical relationship with bids.",
      "Google Ads automatically doubles the campaign daily budget.",
    ],
    1
  ),
  q(
    "t05-v03-q10",
    "An SEM director discovers through matched-market geo-testing that Branded Search has an incremental ROAS of 1.4x (below the 2.5x break-even floor), while Generic Non-Brand has an incremental ROAS of 3.8x. What is the profit-maximizing strategic reallocation?",
    [
      "Shift 100% of budget into Branded Search to maintain a 100% impression share.",
      "Reduce Branded Search spend (e.g. by capping bids or pausing low-threat keywords), reallocating the saved budget into high-incremental Generic Non-Brand campaigns up to their marginal concavity inflection point.",
      "Immediately pause all Google Ads campaigns and terminate the agency retainer.",
      "Triple the target ROAS setting on Branded Search to 1,500%.",
    ],
    1
  ),
];

const ROI_PROJECT = [
  q(
    "t05-v04-q1",
    "An e-commerce campaign spends $20,000 on Google Search and generates $80,000 in attributed revenue (400% ROAS / 4.0x). The business operates at a 20.0% gross profit margin. What is the net financial outcome of this campaign before overhead?",
    [
      "Net profit of $60,000",
      "Net profit of $16,000",
      "Net loss of -$4,000",
      "Exactly break-even ($0 profit)",
    ],
    2
  ),
  q(
    "t05-v04-q2",
    "What is the formula for calculating Break-Even ROAS, and what break-even multiple is required for a D2C brand operating at a 40.0% gross profit margin?",
    [
      "Break-Even ROAS = Gross Margin % × 100; Break-even multiple is 40.0x",
      "Break-Even ROAS = 1 / Gross Profit Margin %; Break-even multiple is 2.50x (250%)",
      "Break-Even ROAS = Total Revenue / Ad Spend; Break-even multiple is 1.00x (100%)",
      "Break-Even ROAS = Net Profit / Total Sales; Break-even multiple is 0.40x (40%)",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "During a 28-day matched-market geo-holdout experiment, an enterprise retailer pauses branded paid search across 15 test DMAs, saving $50,000 in spend. In control DMAs, spend remains active. Total store and web sales in test DMAs decrease by only $80,000 compared to control DMAs. In Google Ads, the branded campaign reports a 9.0x ROAS ($450,000 attributed revenue on $50,000 spend). What is the true Incremental ROAS (iROAS) and Incrementality Multiplier (M_inc)?",
    [
      "iROAS = 9.00x; M_inc = 1.000x",
      "iROAS = 1.60x; M_inc = 0.178x",
      "iROAS = 4.50x; M_inc = 0.500x",
      "iROAS = 0.625x; M_inc = 0.069x",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "In Question 3, why did test DMA sales decline by only $80,000 when Google Ads reported that $450,000 in revenue originated from branded search ad clicks?",
    [
      "Google Ads tracking code malfunctioned and miscounted 82% of checkout transactions.",
      "Approximately 82.2% ($370,000) of attributed sales were recaptured organically via top organic search listings, proving branded search heavily cannibalized SEO.",
      "Competitors were legally barred by Google from bidding on the brand's trademark terms.",
      "Customers refused to purchase online and drove to physical department stores.",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "In econometric dynamic advertising response modeling (arXiv: 'How Search Engine Advertising Affects Sales over Time'), what was proved regarding the carryover effect (1 - η) vs. immediate elasticity (β)?",
    [
      "Immediate elasticity (β) is 10 times stronger than carryover, proving SEM is purely an instantaneous direct-response channel.",
      "The carryover effect (1 - η) has a stronger effect on generating sales than immediate elasticity (β), proving search ads build durable consumer awareness and purchase habit over time.",
      "Advertising expenditure exhibits zero statistical correlation with sales across multi-year time horizons.",
      "Carryover effects exist exclusively in offline television and are absent from digital search auctions.",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "In Yahoo Research's bid concavity optimization model (Kong et al., 2022), how is the optimal recommended bid price (x*) mathematically identified on the click-cost S-curve h(x)?",
    [
      "By submitting the maximum bid allowed by the daily credit card authorization limit.",
      "By finding the inflection point where the second derivative equals zero (d²h/dx² = 0), capturing the maximum marginal click increase (dClick/dCost) before diminishing returns set in.",
      "By bidding at the highest point of the saturation curve where click growth halts completely.",
      "By averaging the top 5 competitor bids visible on the search engine results page.",
    ],
    1
  ),
  q(
    "t05-v04-q7",
    "In the Carnegie Mellon University field study on ad position profitability (Narayanan & Kalyanam), what paradox was revealed regarding Ad Position, CTR, and Conversion Rate (CVR)?",
    [
      "Position 1 generates both the highest CTR and highest CVR across all commercial categories without exception.",
      "CTR decays exponentially with lower ad positions, but CVR per click increases for lower positions (Positions 2–5) due to buyer recency bias and information prescreening.",
      "Conversion rate drops to zero for any advertisement appearing below Position 1 on Google search results.",
      "Advertisers in Position 1 pay exactly $0.01 per click due to Google's Quality Score discount formulas.",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "Under Google's second-price Vickrey auction formula: Actual CPC = (Ad Rank Below / Quality Score) + $0.01. If an advertiser improves keyword Quality Score from 5 to 8 while the Ad Rank Below remains fixed at 40, what is the exact economic impact on clearing CPC?",
    [
      "Actual CPC increases from $5.01 to $8.01.",
      "Actual CPC decreases from $8.01 to $5.01, representing a 37.5% direct cost reduction that immediately expands gross profit margins.",
      "Actual CPC remains identical because Quality Score has no mathematical relationship to auction clearing prices.",
      "Google Ads automatically doubles the campaign daily budget.",
    ],
    1
  ),
  q(
    "t05-v04-q9",
    "In Google Ads Value-Based Bidding (VBB), an enterprise retailer configures a Conversion Value Rule assigning a 1.5× multiplier to the 'High-CLTV Repeat Customers' audience segment. How does Google's Smart Bidding algorithm respond during real-time auctions?",
    [
      "It immediately pauses bidding whenever a repeat customer searches for the brand.",
      "It inflates reported conversion value by 50% for this cohort, prompting the algorithm to bid more aggressively to win high-value auctions while maintaining the campaign Target ROAS.",
      "It automatically discounts product catalog prices by 50% on the landing page.",
      "It bills the advertiser 1.5 times the standard cost-per-click fee.",
    ],
    1
  ),
  q(
    "t05-v04-q10",
    "In modern enterprise marketing analytics, what constitutes 'The Golden Triangulation' of performance measurement?",
    [
      "Relying 100% on Last-Click attribution in Google Analytics 4, Meta Ads Manager, and TikTok Ads simultaneously.",
      "Combining Top-Down Econometric Marketing Mix Modeling (macro allocation) + Bottom-Up Algorithmic Multi-Touch Attribution (tactical execution) + Ongoing Matched-Market Incrementality Testing (causal calibration).",
      "Averaging click-through rate, cost-per-click, and impression share into a single composite metric.",
      "Outsourcing all marketing measurement to third-party affiliate review blogs.",
    ],
    1
  ),
];

export const SEM_SEARCH_ENGINE_MARKETING_MODULE5_QUIZZES = {
  "t05-v01": ROI_INTRO,
  "t05-v02": ROI_CORE,
  "t05-v03": ROI_HANDS_ON,
  "t05-v04": ROI_PROJECT,
};

export const SEM_SEARCH_ENGINE_MARKETING_QUIZZES = {
  ...SEM_SEARCH_ENGINE_MARKETING_MODULE1_QUIZZES,
  ...SEM_SEARCH_ENGINE_MARKETING_MODULE2_QUIZZES,
  ...SEM_SEARCH_ENGINE_MARKETING_MODULE3_QUIZZES,
  ...SEM_SEARCH_ENGINE_MARKETING_MODULE4_QUIZZES,
  ...SEM_SEARCH_ENGINE_MARKETING_MODULE5_QUIZZES,
};
