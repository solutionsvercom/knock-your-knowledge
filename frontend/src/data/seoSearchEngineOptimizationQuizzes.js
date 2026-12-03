/** Authored quizzes from KYK SEO — Search Engine Optimization module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const SF_INTRO = [
  q(
    "t01-v01-q1",
    "What is the fundamental difference between Search Engine Optimization (SEO) and Pay-Per-Click Search Engine Marketing (PPC/SEM)?",
    [
      "SEO guarantees the #1 ranking on Google within 24 hours of implementation.",
      "SEO earns sustainable organic traffic through structured content, technical health, and authority, while PPC requires continuous payment per click.",
      "PPC improves a website's permanent organic search authority, while SEO only influences paid banner ads.",
      "SEO is exclusively used for e-commerce websites, while PPC is only used for informational educational blogs.",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "Which of the following correctly outlines the chronological three-stage lifecycle of how search engines handle web content?",
    [
      "Indexing → Ranking → Crawling",
      "Crawling → Indexing → Ranking",
      "Ranking → Indexing → Crawling",
      "Crawling → Ranking → Indexing",
    ],
    1
  ),
  q(
    "t01-v01-q3",
    "If a website administrator adds the directive Disallow: /checkout/ to their robots.txt file, what action will search engine crawlers take?",
    [
      "The crawlers will immediately delete all existing checkout pages from the web server.",
      "The crawlers will refrain from visiting and crawling URLs in the /checkout/ directory.",
      "The crawlers will automatically index the pages and award them rich snippet stars.",
      "The crawlers will bypass the directive and rank the checkout page in position 1.",
    ],
    1
  ),
  q(
    "t01-v01-q4",
    "A digital marketer observes that a webpage has high organic traffic but low conversion. The target query is 'best cloud storage pricing comparison'. What is the user's primary search intent?",
    [
      "Navigational (Go)",
      "Informational (Know)",
      "Commercial Investigation",
      "Transactional (Do / Buy)",
    ],
    2
  ),
  q(
    "t01-v01-q5",
    "According to the Long-Tail Keyword principle in search marketing, why are long-tail search queries valuable despite having lower individual monthly search volumes?",
    [
      "Long-tail keywords are legally exempt from Google search algorithm updates.",
      "Long-tail keywords reflect higher user purchase intent, lower ranking competition, and collectively make up over 70% of total search traffic.",
      "Long-tail keywords automatically generate high-authority government backlinks.",
      "Long-tail keywords cost zero dollars to target in Google Ads PPC campaigns.",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "In On-Page SEO architecture, which HTML heading tag is the primary structural headline of a page and should ideally contain the target primary keyword?",
    [
      "<title> meta header",
      "<h1> main heading tag",
      "<h6> sub-heading tag",
      "<caption> table tag",
    ],
    1
  ),
  q(
    "t01-v01-q7",
    "What does Google's 'Mobile-First Indexing' paradigm mean for website owners and digital analysts?",
    [
      "Google only allows users on Android mobile devices to access search results.",
      "Googlebot predominantly uses a mobile smartphone user agent to crawl, render, and index website content for ranking.",
      "Websites must completely remove desktop versions and operate exclusively via mobile apps.",
      "Mobile search rankings are determined entirely by social media follower counts.",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "Under Google's Core Web Vitals framework, which metric evaluates visual stability by measuring unexpected layout shifts during page loading?",
    [
      "Largest Contentful Paint (LCP)",
      "Interaction to Next Paint (INP)",
      "Cumulative Layout Shift (CLS)",
      "Time to First Byte (TTFB)",
    ],
    2
  ),
  q(
    "t01-v01-q9",
    "Which of the following practices is considered an unethical 'Black Hat' SEO technique that risks severe search engine algorithmic or manual penalties?",
    [
      "Adding descriptive alt attributes to image tags for accessibility.",
      "Keyword stuffing, hidden white text on white backgrounds, and private blog network (PBN) link schemes.",
      "Implementing JSON-LD schema markup to display product star ratings in SERPs.",
      "Building an XML sitemap and submitting it to Google Search Console.",
    ],
    1
  ),
  q(
    "t01-v01-q10",
    "What is the primary operational benefit of implementing Schema Markup (structured data) using the JSON-LD format on a product page?",
    [
      "It guarantees an immediate jump to the #1 organic ranking position on Google.",
      "It makes the page eligible for enhanced Rich Snippets (such as review stars, pricing, and stock status) on SERPs, increasing Click-Through Rates (CTR).",
      "It encrypts website customer payment data to comply with PCI-DSS banking regulations.",
      "It allows web pages to bypass Googlebot crawling verification.",
    ],
    1
  ),
];

const SF_CORE = [
  q(
    "t01-v02-q1",
    "In search engine infrastructure, what is the technical distinction between 'Crawl Capacity Limit' and 'Crawl Demand' in Crawl Budget management?",
    [
      "Crawl Capacity Limit applies only to mobile devices; Crawl Demand applies only to desktop computers.",
      "Crawl Capacity Limit is the maximum connections and throughput a server can handle without latency spikes or errors; Crawl Demand reflects how much Google wants to crawl based on URL popularity and update frequency.",
      "Crawl Capacity Limit is determined by the number of backlink domains; Crawl Demand is set by the site's XML sitemap file size.",
      "Crawl Capacity Limit is an internal Google metric that cannot be influenced by webmasters.",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "Under Google's Core Web Vitals framework, what are the formal thresholds for Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) at the 75th percentile?",
    [
      "LCP ≤ 1.0s, INP ≤ 50ms, CLS ≤ 0.01",
      "LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, CLS ≤ 0.1",
      "LCP ≤ 4.0 seconds, INP ≤ 500 milliseconds, CLS ≤ 0.25",
      "LCP ≤ 5.0 seconds, INP ≤ 100 milliseconds, CLS ≤ 0.5",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "A digital strategist analyzes the search query 'best CRM software for commercial real estate'. According to search intent classification, which intent archetype does this query represent?",
    [
      "Navigational (Go)",
      "Informational (Know Simple)",
      "Commercial Investigation",
      "Pure Transactional (Do / Buy)",
    ],
    2
  ),
  q(
    "t01-v02-q4",
    "Why does targeting long-tail keywords (3+ words) represent a superior foundational strategy for new websites compared to targeting high-volume head terms?",
    [
      "Long-tail keywords are legally exempt from Google search algorithm updates.",
      "Long-tail keywords reflect higher conversion intent, lower keyword difficulty (KD), and collectively account for over 70% of total search query demand.",
      "Long-tail keywords automatically trigger rich review star snippets in SERPs without schema code.",
      "Search engines completely ignore head terms for websites younger than five years old.",
    ],
    1
  ),
  q(
    "t01-v02-q5",
    "What is the primary function of a canonical tag (rel='canonical') in technical on-page architecture?",
    [
      "To instruct Googlebot to crawl a webpage five times faster than normal.",
      "To consolidate duplicate or parameterized URLs (e.g., tracking tags, faceted filters) into a single master URL to concentrate link equity and prevent keyword cannibalization.",
      "To convert desktop HTML code into mobile AMP pages automatically.",
      "To block search engine spiders from indexing private administrative directories.",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "In semantic HTML5 and on-page optimization, why is it recommended to maintain exactly one <h1> tag per webpage?",
    [
      "Browsers crash if multiple <h1> tags are parsed in the DOM.",
      "The <h1> communicates the primary topical entity of the page to users and search engines, establishing a clear semantic hierarchy above secondary <h2> and <h3> subheadings.",
      "Multiple <h1> tags automatically trigger a manual webspam penalty from Google.",
      "Google Ads requires exactly one <h1> to calculate Quality Score for PPC bidding.",
    ],
    1
  ),
  q(
    "t01-v02-q7",
    "Which code format is officially recommended by Google for implementing structured data markup according to Schema.org standards?",
    [
      "RDFa embedded in table tags",
      "Microdata inline HTML attributes",
      "JSON-LD (JavaScript Object Notation for Linked Data) embedded in a <script> tag",
      "Raw CSV tables appended to the bottom of the body section",
    ],
    2
  ),
  q(
    "t01-v02-q8",
    "What was the specific algorithmic target of Google's historic 'Penguin' update when it was rolled out into core ranking systems?",
    [
      "Low-quality, thin content farms and scraped scraper sites.",
      "Webpage loading speeds exceeding 5 seconds on desktop connections.",
      "Manipulative link schemes, private blog networks (PBNs), and artificial keyword-stuffed anchor text backlinks.",
      "Websites lacking SSL/TLS HTTPS encryption certificates.",
    ],
    2
  ),
  q(
    "t01-v02-q9",
    "What is the operational significance of the 'Experience' component in Google's updated E-E-A-T quality evaluation guidelines?",
    [
      "How many years the website domain has been registered with ICANN.",
      "Demonstrable first-hand, personal, or practical experience with the subject matter (e.g., actually using a product, visiting a location, or performing a procedure).",
      "The total number of full-time software developers employed by the publishing brand.",
      "The user's visual browsing experience measured via Core Web Vitals speed scores.",
    ],
    1
  ),
  q(
    "t01-v02-q10",
    "In internal linking architecture, why is maintaining a 'Crawl Depth' of ≤ 3 clicks from the homepage considered an essential best practice?",
    [
      "Search engines automatically de-index any URL that requires more than 3 clicks to reach.",
      "Deeply nested pages receive less PageRank link equity, get crawled less frequently by Googlebot, and risk becoming neglected or missed entirely during indexing.",
      "Web browsers refuse to cache web pages that are located more than three subfolders deep.",
      "Crawl depth of 3 is legally mandated by W3C international web standards.",
    ],
    1
  ),
];

const SF_HANDS_ON = [
  q(
    "t01-v03-q1",
    "In Lab 1, a digital marketing analyst discovers a keyword candidate: 'enterprise multi-touch attribution software'. The search volume is 600 searches/month, business relevance is 10/10, and Keyword Difficulty (KD) is 25. Using the Opportunity Priority Score formula [(Volume * Relevance * 0.1) / (KD * 0.5)], what is the calculated priority score?",
    ["12.50", "24.00", "48.00", "75.00"],
    2
  ),
  q(
    "t01-v03-q2",
    "In Lab 1, a search query is identified as 'HubSpot vs Salesforce marketing hub comparison'. According to Google's Search Quality Rater Guidelines, which search intent archetype does this query represent?",
    [
      "Navigational (Go)",
      "Informational (Know Simple)",
      "Commercial Investigation",
      "Transactional (Do / Buy)",
    ],
    2
  ),
  q(
    "t01-v03-q3",
    "In Lab 2, what is the recommended character count limit for an HTML Title Tag to prevent pixel truncation on Google's desktop and mobile SERPs?",
    [
      "20–30 characters",
      "50–60 characters (approx. 580 pixels)",
      "140–160 characters",
      "Title tags have no display limits on modern search engines",
    ],
    1
  ),
  q(
    "t01-v03-q4",
    "In Lab 2, while optimizing an e-commerce category page, which image alt text implementation adheres best to ethical White Hat SEO best practices?",
    [
      'alt=""',
      'alt="running shoes, sneakers, best shoes, cheap shoes, buy shoes online"',
      'alt="Women\'s lightweight breathable mesh marathon running shoes in electric blue"',
      'alt="IMG_904218_thumbnail.jpg"',
    ],
    2
  ),
  q(
    "t01-v03-q5",
    "In Lab 3, what is the operational effect of placing the directive 'Disallow: /checkout/' inside a site's root robots.txt file?",
    [
      "It permanently deletes the /checkout/ directory and database records from the web server.",
      "It instructs search engine crawlers (Googlebot, Bingbot) not to request or crawl URLs residing in the /checkout/ directory.",
      "It encrypts user credit card transactions with SSL certificates.",
      "It automatically sets noindex meta tags on all checkout pages.",
    ],
    1
  ),
  q(
    "t01-v03-q6",
    "In Lab 3, an e-commerce website generates parameterized URLs for color filtering (e.g., '/shoes?color=blue' and '/shoes?color=red'). How should the technical SEO resolve duplicate content issues across these pages?",
    [
      "Add a 301 redirect from the main '/shoes' page to '/shoes?color=blue'.",
      'Embed a canonical tag <link rel="canonical" href="https://www.example.com/shoes" /> on all parameterized variations.',
      "Block the CSS stylesheet in robots.txt.",
      "Delete the parameterized URLs and remove product filtering capabilities.",
    ],
    1
  ),
  q(
    "t01-v03-q7",
    "In Lab 4, what are Google's official Core Web Vitals thresholds for a 'Good' user experience evaluated at the 75th percentile of real-world page loads?",
    [
      "LCP ≤ 1.0s, INP ≤ 50ms, CLS ≤ 0.01",
      "LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, CLS ≤ 0.1",
      "LCP ≤ 4.0 seconds, INP ≤ 500 milliseconds, CLS ≤ 0.25",
      "LCP ≤ 5.0 seconds, INP ≤ 100 milliseconds, CLS ≤ 0.5",
    ],
    1
  ),
  q(
    "t01-v03-q8",
    "During the Lab 4 Lighthouse audit, a webpage suffers from a severe Cumulative Layout Shift (CLS score = 0.38). Which technical root cause is most commonly responsible for this visual instability?",
    [
      "The server is running HTTP/2 instead of HTTP/1.1.",
      "Banner ads and image elements are dynamically injected into the DOM without predefined width and height dimensions or reserved container aspect ratios.",
      "The page uses too many bulleted list items.",
      "The XML sitemap was not submitted to Google Search Console.",
    ],
    1
  ),
  q(
    "t01-v03-q9",
    "In Lab 5, which structured data format is officially recommended by Google for deploying Schema.org markup within website code?",
    [
      "Microdata inline HTML attributes",
      "RDFa embedded in table tags",
      "JSON-LD (JavaScript Object Notation for Linked Data) embedded in an independent script tag",
      "Plain text comma-separated CSV files",
    ],
    2
  ),
  q(
    "t01-v03-q10",
    "After deploying Schema.org Product structured data in Lab 5, which official Google tool should the team use to verify syntax correctness and validate Rich Snippet eligibility before production release?",
    [
      "Google Keyword Planner",
      "Google Trends",
      "Google Rich Results Test (search.google.com/test/rich-results)",
      "Google Ads Editor",
    ],
    2
  ),
];

const SF_PROJECT = [
  q(
    "t01-v04-q1",
    "What is the primary operational difference between 'Crawl Capacity Limit' and 'Crawl Demand' in Googlebot's Crawl Budget management?",
    [
      "Crawl Capacity Limit applies only to desktop browsers, while Crawl Demand applies only to mobile devices.",
      "Crawl Capacity Limit is the technical limit of simultaneous connections a server can handle without latency spikes; Crawl Demand is how much Google wants to crawl based on URL popularity and update frequency.",
      "Crawl Capacity Limit is governed by backlink quantity, while Crawl Demand is set by sitemap XML file size.",
      "Crawl Capacity Limit is an arbitrary threshold that website administrators cannot influence.",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "Under Google's official Core Web Vitals performance benchmarks, what are the formal thresholds for Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) at the 75th percentile of real-world page loads?",
    [
      "LCP ≤ 1.0s, INP ≤ 50ms, CLS ≤ 0.01",
      "LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, CLS ≤ 0.10",
      "LCP ≤ 4.0 seconds, INP ≤ 500 milliseconds, CLS ≤ 0.25",
      "LCP ≤ 5.0 seconds, INP ≤ 100 milliseconds, CLS ≤ 0.50",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "A searcher types 'best enterprise marketing attribution tools comparison' into Google. According to search intent classification, which intent archetype does this represent?",
    [
      "Navigational (Go)",
      "Informational (Know Simple)",
      "Commercial Investigation",
      "Pure Transactional (Do / Buy)",
    ],
    2
  ),
  q(
    "t01-v04-q4",
    "Why does targeting long-tail keywords (3+ words) represent a critical strategy in a comprehensive SEO roadmap?",
    [
      "Long-tail keywords are legally exempt from Google search algorithm updates.",
      "Long-tail keywords reflect higher purchase intent, lower keyword difficulty (KD), and collectively account for over 70% of total search traffic demand.",
      "Long-tail keywords automatically guarantee rich review star snippets in SERPs without schema code.",
      "Search engines completely ignore one-word head terms for websites younger than five years old.",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "In technical on-page architecture, what is the primary operational role of a canonical tag (rel='canonical')?",
    [
      "To instruct Googlebot to crawl a webpage five times faster than normal.",
      "To consolidate duplicate or parameterized URLs (tracking tags, faceted filters) into a single master URL to concentrate link equity and prevent duplicate content penalties.",
      "To convert desktop HTML code into mobile AMP pages automatically.",
      "To block search engine spiders from indexing private administrative directories.",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "What is the primary technical cause of a severe Cumulative Layout Shift (CLS score = 0.35) during page rendering?",
    [
      "The server is running HTTP/2 instead of HTTP/1.1.",
      "Images, embeds, and dynamic banner ads are injected into the DOM without predefined width/height dimensions or reserved CSS aspect-ratio containers.",
      "The page contains too many external hyperlinks.",
      "The XML sitemap was not submitted to Google Search Console.",
    ],
    1
  ),
  q(
    "t01-v04-q7",
    "Which code format is officially recommended by Google for implementing Schema.org structured data markup?",
    [
      "Microdata inline HTML attributes",
      "RDFa embedded in table tags",
      "JSON-LD (JavaScript Object Notation for Linked Data) embedded in an independent script tag",
      "Comma-separated CSV files placed in the website footer",
    ],
    2
  ),
  q(
    "t01-v04-q8",
    "What was the specific algorithmic target of Google's historic 'Penguin' update when it was integrated into core ranking systems?",
    [
      "Thin content farms and duplicate scraped articles.",
      "Slow server loading speeds exceeding 5 seconds on mobile networks.",
      "Manipulative link schemes, private blog networks (PBNs), and unnatural exact-match anchor text backlink manipulation.",
      "Websites lacking SSL/TLS HTTPS encryption certificates.",
    ],
    2
  ),
  q(
    "t01-v04-q9",
    "In Google's updated E-E-A-T quality evaluation guidelines, what does the first 'E' specifically evaluate?",
    [
      "Enterprise market valuation of the publishing brand.",
      "Demonstrable first-hand, personal, or practical Experience with the subject matter (e.g., actually using a product, visiting a location, or performing a procedure).",
      "The total number of years the domain has been registered with ICANN.",
      "The website's user experience score measured through Core Web Vitals.",
    ],
    1
  ),
  q(
    "t01-v04-q10",
    "In internal linking architecture, why is maintaining a 'Crawl Depth' of ≤ 3 clicks from the homepage considered an essential best practice?",
    [
      "Search engines automatically de-index any URL that requires more than 3 clicks to reach.",
      "Deeply nested pages receive diluted PageRank link equity, get crawled less frequently by Googlebot, and risk being delayed or omitted from the index.",
      "Web browsers refuse to cache pages located more than three subfolders deep.",
      "Crawl depth of 3 is legally mandated by W3C international accessibility standards.",
    ],
    1
  ),
];

export const SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE1_QUIZZES = {
  "t01-v01": SF_INTRO,
  "t01-v02": SF_CORE,
  "t01-v03": SF_HANDS_ON,
  "t01-v04": SF_PROJECT,
};

const KR_INTRO = [
  q(
    "t02-v01-q1",
    "What is the primary operational definition and strategic purpose of Keyword Research in modern SEO?",
    [
      "The automated generation of computer code to bypass search engine paywalls.",
      "The systematic discovery and analysis of words and phrases users type into search engines, ensuring content matches verified audience demand and intent.",
      "The manual entry of competitor URLs into Google Search Console to trigger automated copyright strikes.",
      "The practice of purchasing paid banner advertisements on social media platforms.",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "Which of the following correctly describes the difference between Monthly Search Volume (MSV) and actual website traffic?",
    [
      "Search volume is always exactly equal to website sessions.",
      "Search volume measures how many unique people visit a website each day.",
      "Search volume is an estimate of how often a query is searched, whereas actual traffic depends on organic ranking position, CTR, and SERP features.",
      "Search volume only applies to paid Google Ads campaigns and has zero relevance to organic SEO.",
    ],
    2
  ),
  q(
    "t02-v01-q3",
    "How do SEO tools (such as Semrush, Ahrefs, and Mangools) primarily calculate Keyword Difficulty (KD)?",
    [
      "By counting the total number of words in the user's search query.",
      "By evaluating the backlink authority and referring domain profiles of the URLs currently ranking on Page 1 of the SERP.",
      "By measuring how long it takes Googlebot to crawl the target website's homepage.",
      "By calculating the client's annual digital marketing advertising budget.",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "Why is Cost-Per-Click (CPC) considered a highly valuable metric during organic keyword research?",
    [
      "Because websites must pay Google every time an organic search result is clicked.",
      "It serves as a reliable commercial proxy; a high CPC indicates that advertisers find the traffic financially valuable and likely to convert.",
      "High CPC keywords are legally exempt from Google Panda algorithm updates.",
      "CPC determines how many words must be written in an organic blog post.",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "According to the Search Demand Curve, what percentage of all web searches reside in the long-tail keyword category?",
    ["Less than 5%", "Exactly 25%", "Over 70% to 90%", "100% of all search queries"],
    2
  ),
  q(
    "t02-v01-q6",
    "A searcher types 'best project management software for remote teams' into Google. Which search intent archetype does this query represent?",
    [
      "Navigational (Go)",
      "Informational (Know Simple)",
      "Commercial Investigation (Consider)",
      "Transactional (Do / Buy)",
    ],
    2
  ),
  q(
    "t02-v01-q7",
    "What is the primary operational purpose of identifying 'Seed Keywords' at the start of a research project?",
    [
      "To submit them to Google for instant copyright protection.",
      "To act as broad, foundational root topics that keyword tools expand into hundreds of related long-tail variations and questions.",
      "To place them 50 times inside website footer code for rapid ranking.",
      "To replace all navigation menus on an e-commerce website.",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "What is the strategic objective of performing a 'Competitor Keyword Gap Analysis'?",
    [
      "To identify high-value keywords for which competitors rank on Page 1, but your website currently has zero visibility.",
      "To automatically copy and republish competitor blog posts verbatim.",
      "To report competitors to Google for keyword stuffing violations.",
      "To purchase the competitor's domain name during an auction.",
    ],
    0
  ),
  q(
    "t02-v01-q9",
    "What is 'Keyword Cannibalization', and why is it considered a major SEO defect?",
    [
      "When search engines delete old keywords from their internal database.",
      "When multiple pages on the same website target the exact same primary keyword, splitting ranking equity and confusing search engines.",
      "When a competitor bids on your branded keywords in Google Ads.",
      "When long-tail keywords have higher monthly volume than head terms.",
    ],
    1
  ),
  q(
    "t02-v01-q10",
    "How has the evolution of search engines (RankBrain, BERT, Entity-Based Search) transformed modern keyword research?",
    [
      "Keyword research has become obsolete because search engines no longer read text.",
      "Search engines now focus on concepts, entities, and search intent rather than exact-match word repetition, rewarding comprehensive topical coverage.",
      "Exact-match keyword repetition in every sentence is now mandatory for Page 1 rankings.",
      "Search volume is the only factor Google evaluates when ranking pages.",
    ],
    1
  ),
];

const KR_CORE = [
  q(
    "t02-v02-q1",
    "Why is 'Traffic Potential (TP)' considered a superior strategic metric compared to individual 'Monthly Search Volume (MSV)' when evaluating keyword opportunities?",
    [
      "Monthly search volume is an outdated metric restricted under search engine terms.",
      "Traffic Potential measures the aggregate organic traffic captured by the top-ranking page across all ranking keyword variations, whereas individual search volume ignores zero-click searches and long-tail variants.",
      "Traffic Potential guarantees immediate #1 rankings within 24 hours of page publication.",
      "Monthly search volume applies only to mobile devices, while Traffic Potential applies only to desktop computers.",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "How is 'Keyword Difficulty (KD)' primarily calculated by major SEO intelligence platforms (Ahrefs, Semrush, Moz)?",
    [
      "By counting the total character length and vowel count of the target keyword string.",
      "By evaluating the logarithmic volume and quality of unique referring domains (backlinks) pointing to the current top 10 ranking URLs on Page 1.",
      "By checking the advertiser budget spent on Google Ads PPC bidding.",
      "By measuring the word count and font size of the client's homepage.",
    ],
    1
  ),
  q(
    "t02-v02-q3",
    "In commercial SEO, why is a high Cost-Per-Click (CPC) in Google Ads considered an invaluable indicator for organic content prioritization?",
    [
      "Because website owners must pay Google whenever an organic search result is clicked.",
      "It serves as a validated commercial proxy, proving that searchers querying that term exhibit high purchase intent and lucrative business conversion value.",
      "High CPC keywords automatically trigger free rich review star snippets in organic SERPs.",
      "High CPC keywords are exempt from Google Core Web Vitals speed requirements.",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "An SEO strategist searches for 'best enterprise data warehouse comparison'. What is the primary search intent archetype and corresponding content format required?",
    [
      "Navigational Intent; Brand login screen or homepage portal.",
      "Informational Intent; 100-word quick definition dictionary entry.",
      "Commercial Investigation Intent; Comprehensive comparison matrix evaluating features, pros/cons, and pricing tiers.",
      "Transactional Intent; Direct checkout payment form with credit card fields.",
    ],
    2
  ),
  q(
    "t02-v02-q5",
    "What is the technical and historical reality of 'Latent Semantic Indexing (LSI) Keywords' in modern search engine ranking algorithms?",
    [
      "LSI is Google's primary deep neural network model introduced in modern core updates.",
      "LSI was an information retrieval technique developed in 1988 for small, static document collections; Google does not use LSI, relying instead on modern neural search, vector embeddings, and entity graphs.",
      "LSI requires webmasters to place exactly five hidden keywords inside the HTML footer.",
      "LSI is a mandatory XML schema format validated in Google Search Console.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "In Entity-Based SEO, what is the fundamental conceptual difference between a 'string' and an 'entity'?",
    [
      "A string is a computer programming variable; an entity is an official government trademark.",
      "A string is a literal sequence of text characters; an entity is a uniquely defined, language-independent concept or object connected to other nodes in a Knowledge Graph.",
      "Strings only appear in desktop search, whereas entities only appear on mobile search.",
      "There is no difference; they are interchangeable terms for HTML anchor text.",
    ],
    1
  ),
  q(
    "t02-v02-q7",
    "What is 'Keyword Cannibalization', and what operational symptom commonly reveals its presence in Google Search Console?",
    [
      "When search engines delete obsolete keywords from their index; revealed by server 500 error codes.",
      "When multiple URLs on the same domain compete for the same keyword and intent; revealed by multiple pages alternating impressions, splitting CTR, and showing erratic position fluctuations.",
      "When competitors inspect website content and publish it on social media platforms.",
      "When an XML sitemap exceeds the 50MB file size limit.",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "Two existing blog posts on a website target virtually identical intent ('b2b lead generation tactics' and 'b2b lead gen guide'). What is the standard technical SEO remediation?",
    [
      "Block both URLs in robots.txt using the Disallow directive.",
      "Consolidate the best content into the stronger performing URL and implement a 301 permanent redirect from the weaker URL to the master URL.",
      "Add 500 duplicate comment strings to both pages.",
      "Rename both URLs to include random alphanumeric strings.",
    ],
    1
  ),
  q(
    "t02-v02-q9",
    "When conducting SERP-Overlap Analysis, what benchmark indicates that two related keywords share identical search intent and should be targeted on a single page?",
    [
      "Both keywords contain the exact same number of letters.",
      "At least 3 to 4 of the top 10 ranking URLs on Page 1 are identical for both search queries.",
      "Both keywords have a Cost-Per-Click of exactly $0.00.",
      "Neither keyword generates any search volume on mobile devices.",
    ],
    1
  ),
  q(
    "t02-v02-q10",
    "In Programmatic SEO (pSEO), what is the primary structural risk that leads to algorithmic search penalties or indexation omission?",
    [
      "Publishing pages that load faster than 1.5 seconds.",
      "Generating thousands of programmatic pages using thin templates with low-value, repetitive, or duplicate database content that fails to provide unique utility.",
      "Utilizing JSON-LD Schema.org structured data on programmatic templates.",
      "Generating XML sitemaps that list more than 100 URLs.",
    ],
    1
  ),
];

const KR_HANDS_ON = [
  q(
    "t02-v03-q1",
    "In Lab 1, a digital strategist analyzes the search query 'how to configure stripe recurring billing webhooks'. Which search intent archetype and content format does this query require?",
    [
      "Navigational Intent; Brand home page portal.",
      "Informational Intent; Step-by-step developer tutorial or documentation guide.",
      "Transactional Intent; E-commerce checkout page with immediate credit card payment.",
      "Commercial Investigation; Top 10 webhooks comparison listicle.",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "Using the Opportunity Priority Score (OPS) formula from Lab 2: OPS = (Monthly Volume * Relevance * 0.1) / (KD * 0.5). If a keyword has MSV = 800, Relevance = 9, and KD = 24, what is the calculated OPS?",
    ["15.00", "30.00", "60.00", "72.00"],
    2
  ),
  q(
    "t02-v03-q3",
    "Under the Keyword Golden Ratio (KGR) protocol in Lab 2, a long-tail search term has a Monthly Search Volume of 200 and yields 30 Google results under the 'allintitle:' operator. What is the KGR score and ranking verdict?",
    [
      "KGR = 6.67; High competition, skip immediately.",
      "KGR = 0.15; Highly rankable within days into Google's top 50.",
      "KGR = 1.50; Moderate competition requiring 50 backlinks.",
      "KGR = 0.05; Zero search demand, do not write.",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "In Lab 3, what is the strategic value of identifying 'Untapped' or 'Missing' keywords in a Competitor Keyword Gap Analysis?",
    [
      "It automatically deletes competitor pages from the search engine index.",
      "It uncovers high-value search terms for which competitors rank on Page 1 but your domain has zero ranking presence.",
      "It allows companies to duplicate competitor articles without copyright risk.",
      "It increases website server bandwidth speeds.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "In Lab 4, an analyst runs a SERP Overlap Analysis comparing 'invoice management software' and 'invoicing tools for business'. 7 of the top 10 ranking URLs are identical. What is the correct architectural decision?",
    [
      "Create two completely different pages on separate subdomains.",
      "Consolidate both keywords into a single comprehensive landing page.",
      "Block one keyword in robots.txt to prevent indexing.",
      "Run paid Google Ads on both keywords simultaneously.",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "In Lab 4, two related queries ('accounts payable automation software' vs 'how to automate accounts payable') display only 1 overlapping URL in the top 10 SERP results. How should content be structured?",
    [
      "Consolidate everything into one 10,000-word massive homepage.",
      "Target both queries on a single e-commerce product page.",
      "Create two separate pages: a commercial software product page and an educational guide, linked contextually.",
      "Delete both pages because overlap is below 3.",
    ],
    2
  ),
  q(
    "t02-v03-q7",
    "In Lab 5, what data pattern in Google Search Console confirms that two URLs are suffering from internal Keyword Cannibalization?",
    [
      "Both URLs return 404 Not Found error codes in the Coverage report.",
      "Filtering by target query in the Performance report reveals two internal URLs alternating impressions and splitting clicks/average positions.",
      "The XML sitemap is rejected by Google Search Console.",
      "Core Web Vitals report shows failing LCP scores on both pages.",
    ],
    1
  ),
  q(
    "t02-v03-q8",
    "When remediating two cannibalizing blog posts targeting identical intent in Lab 5, what is the best-practice technical solution?",
    [
      "Delete both blog posts and remove them from the website entirely.",
      "Merge the highest-value content into the stronger master URL and implement a 301 permanent redirect from the weaker URL.",
      "Add 100 duplicate tags to the WordPress database.",
      "Set meta robots to nofollow on both pages.",
    ],
    1
  ),
  q(
    "t02-v03-q9",
    "Why is 'Traffic Potential (TP)' considered a far more accurate metric than individual 'Monthly Search Volume (MSV)' when evaluating keyword candidates?",
    [
      "Search volume is completely generated by automated bot traffic.",
      "Top-ranking pages rank for hundreds of long-tail secondary variants simultaneously; Traffic Potential estimates total organic sessions captured by the #1 URL.",
      "Traffic Potential guarantees immediate Google Ads revenue.",
      "Monthly search volume only counts desktop computers.",
    ],
    1
  ),
  q(
    "t02-v03-q10",
    "In Google SERP feature analysis, what does the consistent presence of a 'Video Carousel' for a target keyword signify to content creators?",
    [
      "Google is penalizing written text articles for that topic.",
      "Search intent demands visual/video demonstration, meaning a high-ranking page must feature or embed an optimized video tutorial.",
      "The website must immediately convert into a paid YouTube membership site.",
      "Schema markup is strictly prohibited on that search result page.",
    ],
    1
  ),
];

const KR_PROJECT = [
  q(
    "t02-v04-q1",
    "Why is 'Traffic Potential (TP)' considered a superior planning metric compared to raw 'Monthly Search Volume (MSV)' when prioritizing keyword investments?",
    [
      "Monthly search volume measures only mobile queries and completely ignores desktop computers.",
      "Traffic Potential measures the aggregate organic traffic captured by the #1 ranking URL across all its ranking variants, accounting for zero-click SERPs and long-tail query expansion.",
      "Traffic Potential guarantees that an organic page will rank in Position 1 within 14 days of publishing.",
      "Monthly search volume is a metric exclusive to Google Ads paid search campaigns and cannot be used in organic SEO.",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "How is 'Keyword Difficulty (KD)' calculated by leading search intelligence platforms (Ahrefs, Semrush, Moz)?",
    [
      "By counting the total word and character count of the target keyword string.",
      "By evaluating the logarithmic volume and quality of unique referring domains (backlinks) pointing to the current top 10 ranking URLs on Page 1.",
      "By checking the monthly Google Ads advertising budget allocated by Fortune 500 corporations.",
      "By measuring the technical server loading speed of the client's root domain homepage.",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "Why does a high Cost-Per-Click (CPC) in Google Ads serve as a critical strategic indicator for organic SEO content prioritization?",
    [
      "Because website owners must pay Google whenever an organic search result receives a click.",
      "It serves as a validated commercial intent proxy, proving that searchers querying that term convert into high revenue and valuable customer acquisitions.",
      "High CPC keywords automatically receive free rich review star snippets on Google SERPs.",
      "High CPC keywords are exempt from Core Web Vitals speed requirements.",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "A searcher inputs the query 'best enterprise cloud data warehouse comparison'. What is the primary search intent archetype and corresponding required content format?",
    [
      "Navigational Intent; Brand login portal or homepage dashboard.",
      "Informational Intent; 100-word quick definition dictionary entry.",
      "Commercial Investigation Intent; Comprehensive comparison matrix evaluating features, pros/cons, benchmark performance, and pricing tiers.",
      "Transactional Intent; Direct checkout payment form with credit card fields.",
    ],
    2
  ),
  q(
    "t02-v04-q5",
    "What is the technical and algorithmic reality of 'Latent Semantic Indexing (LSI) Keywords' in modern search engine ranking architecture?",
    [
      "LSI is Google's primary deep neural network model introduced in modern core algorithm updates.",
      "LSI was an information retrieval technique developed in 1988 for small, static document collections; Google does not use LSI, relying instead on deep neural networks, transformer models (BERT, MUM), and entity graphs.",
      "LSI requires webmasters to place exactly five hidden keywords inside the HTML footer.",
      "LSI is a mandatory XML schema format validated in Google Search Console.",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "In Entity-Based SEO, what is the fundamental conceptual difference between a 'string' and an 'entity'?",
    [
      "A string is a computer programming variable; an entity is an official government trademark.",
      "A string is a literal sequence of text characters; an entity is a uniquely defined, language-independent concept or object connected to other nodes in a Knowledge Graph.",
      "Strings only appear in desktop search, whereas entities only appear on mobile search.",
      "There is no difference; they are interchangeable terms for HTML anchor text.",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "What data pattern in Google Search Console confirms that multiple URLs are suffering from internal Keyword Cannibalization?",
    [
      "Both URLs return 404 Not Found error codes in the Coverage report.",
      "Filtering by target query in the Performance report reveals two or more internal URLs alternating impressions, splitting CTR, and fluctuating in average position.",
      "The XML sitemap is rejected by Google Search Console.",
      "Core Web Vitals report shows failing LCP scores on both pages.",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "Two existing blog posts on a website target virtually identical search intent ('b2b lead generation tactics' and 'b2b lead gen guide'). What is the standard technical SEO remediation?",
    [
      "Block both URLs in robots.txt using the Disallow directive.",
      "Consolidate the best content into the stronger performing URL and implement a 301 permanent redirect from the weaker URL to the master URL.",
      "Add 500 duplicate comment strings to both pages.",
      "Rename both URLs to include random alphanumeric strings.",
    ],
    1
  ),
  q(
    "t02-v04-q9",
    "When conducting SERP-Overlap Analysis, what benchmark indicates that two related keywords share identical search intent and should be targeted on a single page?",
    [
      "Both keywords contain the exact same number of letters.",
      "At least 3 to 4 of the top 10 ranking URLs on Page 1 are identical for both search queries.",
      "Both keywords have a Cost-Per-Click of exactly $0.00.",
      "Neither keyword generates any search volume on mobile devices.",
    ],
    1
  ),
  q(
    "t02-v04-q10",
    "In Competitor Keyword Gap Analysis, what does a 'Missing' keyword signify?",
    [
      "A keyword that has been removed from Google's dictionary database.",
      "A search query where all analyzed direct competitors rank in the top 10, but your website has zero ranking visibility.",
      "A keyword that costs zero dollars to advertise in Google Ads.",
      "A broken URL that returns a 404 HTTP status code.",
    ],
    1
  ),
];

export const SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE2_QUIZZES = {
  "t02-v01": KR_INTRO,
  "t02-v02": KR_CORE,
  "t02-v03": KR_HANDS_ON,
  "t02-v04": KR_PROJECT,
};

const OP_INTRO = [
  q(
    "t03-v01-q1",
    "What is the primary operational definition of 'On-Page SEO' compared to Off-Page and Technical SEO?",
    [
      "The automated purchasing of high-authority external backlinks from guest blogging networks.",
      "The optimization of visible content, HTML tags, and internal link structure directly on a website to satisfy search intent.",
      "The configuration of server hardware and cloud DNS routing protocols to prevent DDoS attacks.",
      "The manual registration of business telephone numbers in local telephone directories.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "What is the recommended character count limit for an HTML Title Tag (`<title>`) to prevent pixel truncation on Google desktop and mobile SERPs?",
    [
      "20 to 30 characters",
      "50 to 60 characters (approximately 580 to 600 pixels)",
      "140 to 160 characters",
      "250 to 300 characters",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "What is the primary operational role of an HTML Meta Description in modern search engine optimization?",
    [
      "It acts as Google's primary direct algorithmic ranking signal above all on-page text.",
      "It serves as organic ad copy that influences Click-Through Rate (CTR) from the search engine results page.",
      "It encrypts user passwords and credit card data to meet PCI-DSS standards.",
      "It instructs search engine crawlers to bypass crawling the website's stylesheet.",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "In semantic HTML5 structure, why is it recommended to maintain exactly ONE `<h1>` tag per webpage?",
    [
      "Web browsers crash if more than one `<h1>` tag is detected in the DOM.",
      "The `<h1>` tag establishes the core topical entity and primary subject of the page, organizing subsequent content under logical `<h2>` and `<h3>` tags.",
      "Multiple `<h1>` tags automatically trigger a manual webspam penalty from Google.",
      "Google Search Console requires exactly one `<h1>` to generate XML sitemaps.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "A searcher inputs the query 'best lightweight running shoes for marathon training'. What is the user's search intent archetype and corresponding required content format?",
    [
      "Navigational Intent; Brand login page or official homepage.",
      "Informational Intent; 50-word quick dictionary definition.",
      "Commercial Investigation Intent; Comprehensive comparison guide evaluating shoe features, pros/cons, and benchmark reviews.",
      "Transactional Intent; Direct checkout form requiring immediate credit card entry.",
    ],
    2
  ),
  q(
    "t03-v01-q6",
    "What is 'Keyword Stuffing', and why is it considered an obsolete, high-risk On-Page SEO practice?",
    [
      "Including image alt tags on all content diagrams.",
      "Artificially forcing exact-match keywords excessively into text, creating an unnatural user experience that triggers algorithmic penalties.",
      "Writing long-form articles that exceed 3,000 words.",
      "Grouping semantically related topics into pillar-cluster content hubs.",
    ],
    1
  ),
  q(
    "t03-v01-q7",
    "In image optimization and web accessibility, what is the primary operational purpose of the `alt` attribute on an `<img>` tag?",
    [
      "To hide the image from search engine spiders.",
      "To provide descriptive text for visually impaired users using screen readers and allow search engines to index image context.",
      "To convert image file formats automatically into PDF documents.",
      "To set the visual CSS background color of the image container.",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "How do modern image formats like WebP and AVIF improve on-page technical performance compared to legacy JPEG and PNG formats?",
    [
      "They automatically translate page copy into 50 foreign languages.",
      "They deliver significantly superior compression algorithms, reducing file size by 30% to 60% without visible quality loss to improve page load speed.",
      "They prevent users from downloading images from web browsers.",
      "They eliminate the need to write HTML Title tags.",
    ],
    1
  ),
  q(
    "t03-v01-q9",
    "What is the primary architectural purpose of deploying 'Internal Links' between related articles on a website?",
    [
      "To force search engines to display paid advertisements.",
      "To establish topic clusters, distribute PageRank link equity from high-authority pages, and facilitate crawler discovery.",
      "To prevent external websites from linking back to your domain.",
      "To reduce the website's monthly hosting storage fees.",
    ],
    1
  ),
  q(
    "t03-v01-q10",
    "Which of the following URL slug structures best adheres to ethical, high-performance On-Page SEO best practices?",
    [
      "`example.com/?p=8921&cat=12&ref=banner`",
      "`example.com/on_page_seo_best_practices_guide_2026_top_tips`",
      "`example.com/on-page-seo-guide`",
      "`example.com/On-Page-SEO/Category/Subcategory/Archive/2026/Post/`",
    ],
    2
  ),
];

const OP_CORE = [
  q(
    "t03-v02-q1",
    "What is the primary operational role of an HTML Title Tag in search engine optimization, and what is its recommended character length?",
    [
      "It is solely displayed as the first headline on the webpage; character length is unlimited.",
      "It appears in the browser tab and acts as the clickable blue headline on SERPs; optimal length is 50–60 characters (~580px width) to prevent truncation.",
      "It encrypts user passwords and must remain strictly between 140–160 characters.",
      "It controls server response headers and only applies to mobile devices.",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "What is the strategic distinction between an HTML Title Tag and an HTML Meta Description?",
    [
      "The title tag affects only Bing, while the meta description affects only Google.",
      "The title tag is a direct algorithmic ranking field; the meta description is not a direct ranking factor but acts as organic ad copy influencing Click-Through Rate (CTR).",
      "Meta descriptions must be placed inside the H1 tag to pass link equity.",
      "Title tags must be at least 300 words long to rank for competitive commercial queries.",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "According to W3C standards and developer.virginia.gov coding best practices, which rule governs proper Heading Tag (<h1> to <h6>) implementation?",
    [
      "Use at least five H1 tags per page to maximize keyword density.",
      "Every page should have exactly one H1 tag defining the primary entity, with subsequent H2s and H3s maintaining logical hierarchical order without skipping levels.",
      "Heading tags should be used to style non-heading elements like phone numbers and footer copyright links.",
      "H3 tags must always precede H2 tags in the HTML source code.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "A searcher inputs the query 'best enterprise CRM platforms for financial services comparison'. What is the user's search intent archetype and required content format?",
    [
      "Navigational Intent; Brand login portal or single-field password form.",
      "Informational Intent; 50-word quick definition dictionary entry.",
      "Commercial Investigation Intent; Side-by-side feature comparison table, pros/cons list, and benchmark analysis.",
      "Pure Transactional Intent; E-commerce checkout cart with direct credit card processing.",
    ],
    2
  ),
  q(
    "t03-v02-q5",
    "In academic research on internal linking web page design (Ijarse), how is PageRank (PR) authority transferred between internal pages?",
    [
      "PageRank is transferred only through external social media shares.",
      "Via the formula PR(A) = (1 - d) + d · Σ [PR(T_i) / C(T_i)], where internal links act as votes distributing equity across the domain based on damping factor d ≈ 0.85.",
      "Internal links divide page authority by zero, destroying website rankings.",
      "Google strictly forbids internal linking between pages within the same domain.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "In website architecture and internal linking, what is the 'Crawl Depth' rule of thumb for ensuring efficient indexing and ranking power distribution?",
    [
      "Essential content should be located at least 10 clicks away from the homepage.",
      "Important pages should be reachable within 3 clicks or fewer from the homepage to prevent link equity dilution and crawl omission.",
      "Crawl depth only applies to websites that do not use XML sitemaps.",
      "Search engine crawlers can only crawl pages that are exactly 1 click away.",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "Why is 'Anchor Text' optimization critical in internal linking, and what represents best practice?",
    [
      "Always use generic anchor text like 'click here' or 'learn more' to prevent over-optimization.",
      "Use descriptive, contextually relevant anchor text reflecting the target page's core topic, avoiding excessive repetitive keyword stuffing.",
      "Internal links should never contain any text characters.",
      "Every internal link must use identical exact-match anchor text across 100% of pages.",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "Which code format is officially recommended by Google for implementing Schema.org structured data, and where is it embedded?",
    [
      "Microdata inline HTML attributes inside table tags.",
      "RDFa embedded in external CSS stylesheets.",
      "JSON-LD (JavaScript Object Notation for Linked Data) placed inside a <script type='application/ld+json'> tag in the HTML head.",
      "Comma-separated CSV values appended to the website robots.txt file.",
    ],
    2
  ),
  q(
    "t03-v02-q9",
    "Under Google's Core Web Vitals framework, what is the primary technical cause of a poor Cumulative Layout Shift (CLS > 0.1) on content pages?",
    [
      "Loading web pages over HTTPS encryption.",
      "Injecting images, ads, or iframes into the DOM without explicit width and height dimensions or reserved CSS aspect-ratio containers.",
      "Writing Title tags that are shorter than 40 characters.",
      "Utilizing JSON-LD FAQPage schema markup.",
    ],
    1
  ),
  q(
    "t03-v02-q10",
    "In image optimization and web accessibility, what are the two core technical requirements for the <img> tag?",
    [
      "Embedding Flash animation files and disabling browser caching.",
      "Providing descriptive alt text for screen readers/bots and declaring explicit width/height dimensions to safeguard CLS and Page Experience.",
      "Hiding images from search engine spiders using display:none.",
      "Replacing all image formats with uncompressed BMP files.",
    ],
    1
  ),
];

const OP_HANDS_ON = [
  q(
    "t03-v03-q1",
    "In Lab 1, a Python script audits on-page elements using requests and Beautiful Soup. What four minimum columns must the input CSV contain according to the practical session guidelines?",
    [
      "Domain Authority, Spam Score, Backlinks, and IP Address",
      "URL, keyword, position, and search volume",
      "WordPress Admin Password, FTP Host, Database Port, and SSL Key",
      "Twitter Handle, Facebook Likes, Instagram Followers, and TikTok Views",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "In Lab 1, after running the automated audit script on an e-commerce website, a high-volume keyword (25,000 MSV) ranks at position 94. The script flags that the keyword appears in the Title and Meta Description, but is completely absent from the H1, H2, and body paragraphs. What is the immediate optimization action required?",
    [
      "Delete the webpage immediately to prevent Google penalties.",
      "Incorporate the keyword and its semantic variants naturally into the H1 heading, H2 subheadings, and body paragraphs to improve topical relevance.",
      "Increase the monthly Google Ads paid search budget by $5,000.",
      "Block Googlebot from crawling the page using robots.txt.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "In Lab 2, what is the maximum recommended character length for an HTML Title Tag to prevent pixel truncation (ellipsis '...') on Google desktop and mobile SERPs?",
    [
      "20 to 30 characters",
      "50 to 60 characters (~580 pixels)",
      "140 to 160 characters",
      "250 to 300 characters",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "In Lab 2, what is the operational purpose of crafting a unique Meta Description between 140 and 160 characters?",
    [
      "It directly boosts Google PageRank algorithms higher than backlink equity.",
      "It serves as organic ad copy that summarizes page value and includes a call-to-action (CTA) to maximize Click-Through Rate (CTR).",
      "It encrypts user session cookies to prevent cookie hijacking.",
      "It tells search engines to crawl the webpage five times faster.",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "According to W3C standards and developer.virginia.gov coding best practices in Lab 3, what rule governs proper Heading Tag (H1 to H6) architecture?",
    [
      "A webpage must have at least five H1 tags to maximize keyword prominence.",
      "Every page should have exactly one H1 tag defining the primary topic entity, followed by logically nested H2s and H3s without skipping heading levels.",
      "H3 tags must always be placed above H2 tags in the HTML source code.",
      "Heading tags should be used to style non-heading elements like footer copyright notices.",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "In Lab 4, why is JSON-LD (embedded inside <script type=\"application/ld+json\">) officially recommended by Google over Microdata or RDFa for Schema.org implementation?",
    [
      "JSON-LD is the only format that works on Apple Safari mobile browsers.",
      "JSON-LD cleanly decouples structured data from the visual HTML presentation, simplifying site-wide maintenance and dynamic generation.",
      "JSON-LD automatically creates free Google Ads PPC campaigns.",
      "JSON-LD eliminates the requirement of having an XML sitemap.",
    ],
    1
  ),
  q(
    "t03-v03-q7",
    "After implementing Product and AggregateRating schema markup on an e-commerce website in Lab 4, which tool should the student use to validate syntax correctness and rich snippet eligibility before deployment?",
    [
      "Google Keyword Planner",
      "Google Trends",
      "Google Rich Results Test (search.google.com/test/rich-results) and validator.schema.org",
      "Google Ads Editor",
    ],
    2
  ),
  q(
    "t03-v03-q8",
    "Under Google's Core Web Vitals framework in Lab 5, what is the primary technical cause of poor Cumulative Layout Shift (CLS > 0.10) involving images?",
    [
      "Using HTTPS protocol instead of unsecure HTTP.",
      "Injecting images and banners into the DOM without declaring explicit width and height attributes or reserved CSS aspect-ratio containers.",
      "Writing image alt text exceeding 100 characters.",
      "Utilizing the WebP image compression format.",
    ],
    1
  ),
  q(
    "t03-v03-q9",
    "In Lab 5, which image alt text implementation demonstrates ethical White Hat SEO best practices for an e-commerce product image?",
    [
      'alt=""',
      'alt="running shoes, best running shoes, cheap running shoes, buy shoes online, footwear"',
      'alt="Men\'s lightweight breathable marathon running shoes in cobalt blue with cushioned sole"',
      'alt="IMG_904812_thumbnail_v2.jpg"',
    ],
    2
  ),
  q(
    "t03-v03-q10",
    "In Lab 6, what architectural benchmark in internal linking ensures efficient crawler discovery and prevents PageRank equity dilution across a website?",
    [
      "All blog pages must be located at least 8 clicks away from the homepage.",
      "Important service and category pages should maintain a crawl depth of ≤ 3 clicks from the homepage with descriptive anchor text.",
      'Every internal link must have rel="nofollow" applied.',
      "Only the homepage should be allowed to have internal links.",
    ],
    1
  ),
];

const OP_PROJECT = [
  q(
    "t03-v04-q1",
    "What is the recommended character count and pixel container limit for an HTML Title Tag (<title>) to prevent truncation in Google SERPs?",
    [
      "20 to 30 characters (approx. 200 pixels)",
      "50 to 60 characters (approx. 580 to 600 pixels)",
      "140 to 160 characters (approx. 960 pixels)",
      "Title tags have no pixel or character constraints on modern mobile search engines",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "What is the primary operational distinction between an HTML Title Tag and an HTML Meta Description?",
    [
      "The title tag affects only Bing, while the meta description affects only Google.",
      "The title tag is a direct algorithmic ranking field; the meta description is not a direct ranking factor but acts as organic ad copy influencing Click-Through Rate (CTR).",
      "Meta descriptions must be placed inside the H1 tag to pass link equity.",
      "Title tags are invisible to users and only read by XML sitemaps.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "According to W3C standards and developer.virginia.gov coding best practices, which rule governs proper Heading Tag (H1–H6) architecture?",
    [
      "A webpage should maintain at least five H1 tags to maximize keyword repetition.",
      "Every page should have exactly one H1 tag defining the primary entity, with subsequent H2s and H3s maintaining logical hierarchical order without skipping levels.",
      "H3 tags must always precede H2 tags in the HTML source code.",
      "Heading tags should be used to style non-heading elements like footer copyright notices.",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "Under the 'Content Coordinates' framework from Machined.ai, when does genuine Keyword Cannibalization occur between two pages on the same website?",
    [
      "Whenever two pages mention the same broad industry topic in their footer navigation.",
      "When two pages target the exact same Keyword, fulfill the exact same Search Intent, and target the exact same Audience.",
      "Whenever a blog post links to an e-commerce product category page.",
      "Only when both pages return 404 HTTP status codes.",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "In internal linking strategy (Digital Applied 2026 Guide), what percentage of web pages across large sites are estimated to be 'orphan pages' (receiving zero internal links)?",
    ["Approximately 5%", "Exactly 12%", "Roughly 25%", "Over 80%"],
    2
  ),
  q(
    "t03-v04-q6",
    "In a JetOctopus large-site case study on internal linking remediation, what measurable improvement in Googlebot crawl coverage was achieved?",
    [
      "Crawl coverage increased from 10% to 15%",
      "Googlebot crawl coverage rose from 40% to 70% (a 30 percentage-point expansion)",
      "Crawl coverage dropped to 0% due to robots.txt errors",
      "Server response times increased by 500%",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "In internal linking architecture, why is maintaining a 'Crawl Depth' of ≤ 3 clicks from the homepage considered an essential best practice?",
    [
      "Google automatically de-indexes any page that requires more than 3 clicks to reach.",
      "Pages buried four or more clicks deep receive diluted link equity, are crawled significantly less frequently, and appear less important to search engines.",
      "Modern web browsers refuse to render pages located more than 3 folders deep.",
      "Crawl depth of 3 is legally mandated under international W3C guidelines.",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "Why does Yantra Media recommend implementing Schema.org structured data using an interconnected JSON-LD @graph array rather than isolated entity blocks?",
    [
      "It allows websites to hide promotional text from human visitors.",
      "It connects multiple entity nodes (Organization, LocalBusiness, Article, Author) within a unified graph, eliminating code redundancy and providing unambiguous entity context.",
      "It automatically guarantees #1 organic rankings within 48 hours.",
      "JSON-LD @graph is the only format that functions on Android mobile devices.",
    ],
    1
  ),
  q(
    "t03-v04-q9",
    "Under Google's Core Web Vitals framework, what is the primary technical cause of poor Cumulative Layout Shift (CLS > 0.10) involving media assets?",
    [
      "Serving images over HTTPS encryption.",
      "Injecting images, ads, or iframes into the DOM without declaring explicit width and height attributes or reserved CSS aspect-ratio containers.",
      "Compressing images into modern WebP formats.",
      "Submitting an XML sitemap to Google Search Console.",
    ],
    1
  ),
  q(
    "t03-v04-q10",
    "How does the modern WebP image format optimize page performance compared to legacy PNG and JPEG formats?",
    [
      "It automatically generates 100 external backlinks.",
      "It reduces image payload sizes by 25%–35% compared to JPEG and up to 89% compared to PNG without visible quality loss, directly improving LCP scores.",
      "It encrypts image files to prevent right-click copying.",
      "It converts raster graphics into raw audio waveforms.",
    ],
    1
  ),
];

export const SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE3_QUIZZES = {
  "t03-v01": OP_INTRO,
  "t03-v02": OP_CORE,
  "t03-v03": OP_HANDS_ON,
  "t03-v04": OP_PROJECT,
};

const TS_INTRO = [
  q(
    "t04-v01-q1",
    "What is the primary operational distinction between Technical SEO and On-Page SEO?",
    [
      "Technical SEO focuses exclusively on purchasing external backlinks; On-Page SEO manages social media accounts.",
      "Technical SEO optimizes server infrastructure, crawl pathways, rendering, and site speed; On-Page SEO optimizes user-visible content, keywords, and metadata.",
      "Technical SEO applies only to e-commerce stores; On-Page SEO applies only to personal blogs.",
      "Technical SEO is only evaluated once a year; On-Page SEO must be updated daily.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "In the search engine lifecycle, what is the role of 'Caffeine' in Google's operational infrastructure?",
    [
      "It is the desktop browser user-agent used to verify web addresses.",
      "It is Google's massive distributed inverted index that stores, parses, and organizes crawled web content for rapid retrieval.",
      "It is an algorithmic penalty that de-indexes slow websites.",
      "It is a third-party paid tool for automated link building.",
    ],
    1
  ),
  q(
    "t04-v01-q3",
    "What is the critical distinction between what robots.txt controls versus what a 'noindex' tag controls?",
    [
      "Robots.txt controls indexing; noindex controls website loading speed.",
      "Robots.txt controls crawling access; noindex controls whether a crawled page is stored and displayed in search engine results.",
      "Robots.txt deletes server files; noindex hides text from mobile visitors.",
      "Robots.txt only works on Bing; noindex only works on Google.",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "In Crawl Budget management, how is 'Crawl Capacity Limit' (hostload) determined by Googlebot?",
    [
      "By the total number of employees listed on the company's About page.",
      "By the server's response latency, connection health, and error rate, preventing crawlers from degrading site performance.",
      "By the annual domain registration fee paid to ICANN.",
      "By the total number of images uploaded to the media library.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "Which URLs should be strictly included in a production XML Sitemap submitted to Google Search Console?",
    [
      "Every URL generated on the server, including 404 pages, 301 redirects, and staging URLs.",
      "Exclusively canonical, indexable URLs returning an HTTP 200 OK status code.",
      "Only pages that have more than 100 external backlinks.",
      "URLs blocked by Disallow directives in robots.txt.",
    ],
    1
  ),
  q(
    "t04-v01-q6",
    'What is the primary function of an HTML Canonical Tag (rel="canonical") in technical website architecture?',
    [
      "To automatically compress images to the WebP format upon page load.",
      "To designate the authoritative master URL among duplicate or parameterized page variations, consolidating link equity.",
      "To convert desktop HTML code into mobile AMP pages automatically.",
      "To create new XML sitemaps automatically in the root directory.",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "Under Google's official Core Web Vitals framework, what are the formal thresholds for a 'Good' score at the 75th percentile?",
    [
      "LCP ≤ 1.0s, INP ≤ 50ms, CLS ≤ 0.01",
      "LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, CLS ≤ 0.10",
      "LCP ≤ 4.0 seconds, INP ≤ 500 milliseconds, CLS ≤ 0.25",
      "LCP ≤ 5.0 seconds, INP ≤ 100 milliseconds, CLS ≤ 0.50",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "In March 2024, which metric officially replaced First Input Delay (FID) as a Google Core Web Vital measuring responsiveness?",
    [
      "Time to First Byte (TTFB)",
      "Interaction to Next Paint (INP)",
      "First Contentful Paint (FCP)",
      "Total Blocking Time (TBT)",
    ],
    1
  ),
  q(
    "t04-v01-q9",
    "Which structured data format is officially recommended by Google for implementing Schema.org markup?",
    [
      "Microdata inline attributes inside table rows",
      "RDFa embedded within CSS stylesheets",
      "JSON-LD (JavaScript Object Notation for Linked Data) embedded in an independent script tag",
      "Comma-separated CSV text blocks in the footer",
    ],
    2
  ),
  q(
    "t04-v01-q10",
    "What is meant by 'Mobile Parity' under Google's Mobile-First Indexing architecture?",
    [
      "Having the exact same physical screen dimensions across all smartphones.",
      "Ensuring that the mobile version of a website contains identical core content, structured data, headings, and internal links as the desktop version.",
      "Paying identical Google Ads auction bids on mobile and desktop devices.",
      "Forcing desktop computers to render mobile AMP pages.",
    ],
    1
  ),
];

const TS_CORE = [
  q(
    "t04-v02-q1",
    "How does Google formally model and define Crawl Budget across enterprise websites?",
    [
      "The monetary advertising budget allocated to Google Ads PPC campaigns.",
      "The interaction between Crawl Capacity Limit (hostload server stability) and Crawl Demand (site popularity and update frequency).",
      "The total file size in gigabytes of the website's raw media database.",
      "A static quota of 1,000 URLs per website enforced identically across all domains.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "During a server log file audit in Combined Log Format (CLF), an SEO analyst discovers frequent HTTP 503 response codes returned exclusively to Googlebot. What immediate operational impact will this have on crawl activity?",
    [
      "Googlebot will automatically increase simultaneous crawl threads by 200%.",
      "Googlebot decreases its Crawl Capacity Limit and reduces request frequency to protect server health.",
      "The website is permanently removed from the Google index within 60 seconds.",
      "The server automatically migrates to a cloud CDN.",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "What is the primary architectural difference between Google's Document Object Model (DOM) Tree and its Layout Tree during the Web Rendering Service (WRS) pipeline?",
    [
      "The DOM tree contains only images; the layout tree contains only text.",
      "The DOM tree represents the parsed document hierarchy of all nodes; the layout tree computes visual coordinates and element geometries on the main thread.",
      "The layout tree is executed on GPUs, whereas the DOM is stored in browser cache.",
      "Google WRS completely bypasses the DOM and reads only raw server log files.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "A single-page application (SPA) built with client-side React loads product listings using JavaScript onclick event handlers instead of HTML anchor tags. Why is this a fatal flaw for Technical SEO?",
    [
      "It increases Cumulative Layout Shift by 0.50.",
      "Googlebot only discovers and follows links structured as formal HTML anchor tags with href attributes.",
      "Google Ads disallows tracking scripts on websites utilizing div tags.",
      "It converts the URL into a soft 404 error.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "How can an enterprise website specify an authoritative canonical URL for a non-HTML downloadable asset, such as a PDF whitepaper or research report?",
    [
      "By embedding an HTML canonical tag inside the binary PDF document text.",
      "By configuring the web server to emit a Link HTTP response header with rel canonical per RFC 5988.",
      "By blocking the PDF in robots.txt using the Disallow directive.",
      "Non-HTML assets cannot be canonicalized under search engine guidelines.",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "In March 2024, Google officially replaced First Input Delay (FID) with Interaction to Next Paint (INP) as a Core Web Vital. What fundamental improvement does INP introduce?",
    [
      "INP measures only the initial page load time on high-speed desktop fiber connections.",
      "INP evaluates the longest interaction latency observed across all clicks, taps, and keypresses throughout the entire page lifecycle.",
      "INP measures server disk storage capacity in gigabytes.",
      "INP eliminates the requirement for HTTPS encryption.",
    ],
    1
  ),
  q(
    "t04-v02-q7",
    "What is the official threshold for a 'Good' Interaction to Next Paint (INP) score evaluated at the 75th percentile of real-world page visits in the CrUX report?",
    [
      "Under 50 milliseconds",
      "200 milliseconds or less",
      "500 milliseconds or less",
      "2.5 seconds or less",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "During a performance audit of an e-commerce website, an analyst discovers a poor Cumulative Layout Shift score (CLS = 0.28). Which optimization will directly resolve this visual instability?",
    [
      "Removing the XML sitemap from Google Search Console.",
      "Declaring explicit width and height attributes on all media and ad container tags, reserving layout aspect ratios in CSS.",
      "Adding 500 duplicate comment strings to the footer.",
      "Switching from HTTP/2 to HTTP/1.1.",
    ],
    1
  ),
  q(
    "t04-v02-q9",
    "Why is 'Field Data' (from the Chrome User Experience Report - CrUX) prioritized by Google Search algorithms over synthetic 'Lab Data' (from Lighthouse)?",
    [
      "Lab data is illegal under European data protection regulations.",
      "Field data reflects real-world user experiences across diverse device hardware, network conditions, and user interaction states over a 28-day rolling window.",
      "Lighthouse audits can only test websites that are hosted on Google Cloud Platform.",
      "There is no difference; Lab data and Field data produce identical numerical results.",
    ],
    1
  ),
  q(
    "t04-v02-q10",
    "In internal linking and website topology architecture, what is the '3-Click Rule', and why is it essential for enterprise Technical SEO?",
    [
      "Users must be forced to click three ads before viewing product content.",
      "Important indexable category and commercial pages should be reachable within 3 clicks or fewer from the homepage to preserve PageRank link equity and ensure frequent crawl discovery.",
      "Search crawlers will automatically ban any website with more than 3 navigation menus.",
      "Googlebot stops crawling any page that takes more than 3 seconds to render.",
    ],
    1
  ),
];

const TS_HANDS_ON = [
  q(
    "t04-v03-q1",
    "In Lab 1, why is configuring Screaming Frog or Semrush with 'JavaScript Rendering' enabled essential when auditing modern Single-Page Applications (SPAs)?",
    [
      "JavaScript rendering mode automatically encrypts the website's SSL/TLS certificates.",
      "Pure client-side frameworks serve an empty <div id='root'></div> initial shell; without JS execution, crawlers cannot discover internal links or parse dynamic content.",
      "It forces web servers to return HTTP 301 redirects on all images.",
      "JavaScript rendering mode generates automated Google Ads PPC campaigns.",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "Under official search engine XML sitemap specifications (Lab 2), what are the maximum allowable thresholds for a single sitemap file before an index file is required?",
    [
      "1,000 URLs and 5 Megabytes uncompressed",
      "10,000 URLs and 25 Megabytes uncompressed",
      "50,000 URLs and 50 Megabytes uncompressed",
      "Unlimited URLs provided the server supports HTTP/2",
    ],
    2
  ),
  q(
    "t04-v03-q3",
    "In Lab 2, what critical indexation defect occurs if a website's robots.txt contains the directive: 'Disallow: /scripts/'?",
    [
      "The server permanently deletes all stored JavaScript files.",
      "Googlebot's Web Rendering Service (WRS) is blocked from downloading script assets, resulting in incomplete DOM layout rendering, mobile-unfriendly flags, and dropped content.",
      "Google Search Console automatically converts the website to an AMP template.",
      "All internal hyperlinks are converted into nofollow links.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "During a server log file analysis in Lab 3, how does an engineer conclusively verify whether an incoming request with User-Agent 'Googlebot' is legitimate or a spoofed scraper?",
    [
      "By checking if the IP address contains the word 'google' in its numerical string.",
      "By running a reverse DNS lookup on the IP to confirm the hostname ends in .googlebot.com or .google.com, followed by a forward DNS lookup matching the original IP.",
      "By checking whether the request requested an XML sitemap.",
      "Spoofed user-agents are impossible to identify from web server access logs.",
    ],
    1
  ),
  q(
    "t04-v03-q5",
    "In robots.txt governance (Lab 3), what is the key operational distinction between 'OAI-SearchBot' and 'GPTBot'?",
    [
      "OAI-SearchBot crawls pages to provide real-time citations and search answers in ChatGPT; GPTBot crawls web data to train foundational AI models.",
      "OAI-SearchBot is Google's mobile crawler; GPTBot is Microsoft's desktop crawler.",
      "OAI-SearchBot only crawls images; GPTBot only crawls text.",
      "Neither crawler respects robots.txt Disallow directives.",
    ],
    0
  ),
  q(
    "t04-v03-q6",
    'In Lab 4, an audit reveals internal navigation written as: <button onclick="window.location=\'/products\'">Products</button>. How does Googlebot process this element?',
    [
      "Googlebot executes the JavaScript and crawls the destination URL immediately in Wave 1.",
      "Googlebot ignores the button for link discovery, as crawlers exclusively parse standard HTML anchor tags with href attributes (<a href='/products'>).",
      "Googlebot assigns double PageRank equity to JavaScript navigation buttons.",
      "It triggers an immediate manual webspam penalty.",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "During JavaScript SEO DOM diffing in Lab 4, what occurs if client-side JavaScript rewrites the raw server canonical tag to a different destination URL?",
    [
      "Googlebot always obeys the client-side JavaScript tag and deletes the raw server tag.",
      "Conflicting canonical signals between raw HTML and rendered DOM cause Google algorithms to default to the server-side declaration, leading to indexation volatility.",
      "The page is converted into a 410 Gone error.",
      "The website is automatically de-indexed from mobile search.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "In Lab 5, Performance profiling in Chrome DevTools shows an Interaction to Next Paint (INP) score of 380ms during faceted filtering. Which technical remedy directly optimizes this metric?",
    [
      "Adding 500 lines of CSS inline into the header.",
      "Offloading heavy data filtering and sorting computations from the main thread into a background Web Worker and splitting long JavaScript tasks.",
      "Converting all product images to uncompressed BMP format.",
      "Setting the meta robots tag to noindex, follow.",
    ],
    1
  ),
  q(
    "t04-v03-q9",
    "What is the official mathematical formula utilized by Google's Layout Instability API to calculate Cumulative Layout Shift (CLS)?",
    [
      "Layout Shift Score = Largest Contentful Paint / Time to First Byte",
      "Layout Shift Score = Impact Fraction × Distance Fraction",
      "Layout Shift Score = Total Blocking Time × Interaction Latency",
      "Layout Shift Score = Viewport Width / Device Pixel Ratio",
    ],
    1
  ),
  q(
    "t04-v03-q10",
    "In Lab 6, an international portal implements hreflang for English (UK) and English (US). The UK page tags the US page, but the US page fails to link back to the UK page. What error occurs?",
    [
      "Server 502 Bad Gateway error.",
      "'Confirmation / Return Links Missing' error, causing search engines to ignore the hreflang annotations due to broken reciprocity.",
      "The US page is permanently banned by Googlebot.",
      "Google automatically converts both URLs into subdomains.",
    ],
    1
  ),
];

const TS_PROJECT = [
  q(
    "t04-v04-q1",
    "How does Google formally model and define 'Crawl Budget' across enterprise websites?",
    [
      "The monthly dollar budget allocated to Google Ads PPC campaigns.",
      "The interaction between Crawl Capacity Limit (hostload server stability) and Crawl Demand (site popularity and update frequency).",
      "The total file size in gigabytes of the website's raw media database.",
      "A static limit of 1,000 URLs per website enforced identically across all domains.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "During a server log file audit in Combined Log Format (CLF), an engineer discovers frequent HTTP 503 response codes returned exclusively to Googlebot. What immediate operational impact will this have on crawl activity?",
    [
      "Googlebot automatically increases simultaneous crawl threads by 200%.",
      "Googlebot decreases its Crawl Capacity Limit and reduces request frequency to protect server health.",
      "The website is permanently removed from the Google index within 60 seconds.",
      "The server automatically migrates to a cloud CDN.",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "What is the primary architectural difference between Google's Document Object Model (DOM) Tree and its Layout Tree during the Web Rendering Service (WRS) pipeline?",
    [
      "The DOM tree contains only images; the layout tree contains only text.",
      "The DOM tree represents the parsed document hierarchy of all nodes; the layout tree computes visual coordinates and element geometries on the main thread.",
      "The layout tree is executed on GPUs, whereas the DOM is stored in browser cache.",
      "Google WRS completely bypasses the DOM and reads only raw server log files.",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "A single-page application (SPA) built with client-side React loads product listings using JavaScript onclick event handlers instead of HTML anchor tags. Why is this a fatal flaw for Technical SEO?",
    [
      "It increases Cumulative Layout Shift by 0.50.",
      "Googlebot only discovers and follows links structured as formal HTML anchor tags with href attributes (<a href='...'>).",
      "Google Ads disallows tracking scripts on websites utilizing div tags.",
      "It converts the URL into a soft 404 error.",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "How can an enterprise website specify an authoritative canonical URL for a non-HTML downloadable asset, such as a PDF whitepaper or research report?",
    [
      "By embedding an HTML canonical tag inside the binary PDF document text.",
      "By configuring the web server to emit a Link HTTP response header with rel='canonical' per RFC 5988.",
      "By blocking the PDF in robots.txt using the Disallow directive.",
      "Non-HTML assets cannot be canonicalized under search engine guidelines.",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "In March 2024, Google officially replaced First Input Delay (FID) with Interaction to Next Paint (INP) as a Core Web Vital. What fundamental improvement does INP introduce?",
    [
      "INP measures only the initial page load time on high-speed desktop fiber connections.",
      "INP evaluates the longest interaction latency observed across all clicks, taps, and keypresses throughout the entire page lifecycle.",
      "INP measures server disk storage capacity in gigabytes.",
      "INP eliminates the requirement for HTTPS encryption.",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "What is the official threshold for a 'Good' Interaction to Next Paint (INP) score evaluated at the 75th percentile of real-world page visits in the CrUX report?",
    [
      "Under 50 milliseconds",
      "200 milliseconds or less",
      "500 milliseconds or less",
      "2.5 seconds or less",
    ],
    1
  ),
  q(
    "t04-v04-q8",
    "During a performance audit of an e-commerce website, an analyst discovers a poor Cumulative Layout Shift score (CLS = 0.28). Which optimization will directly resolve this visual instability?",
    [
      "Removing the XML sitemap from Google Search Console.",
      "Declaring explicit width and height attributes on all media and ad container tags, reserving layout aspect ratios in CSS.",
      "Adding 500 duplicate comment strings to the footer.",
      "Switching from HTTP/2 to HTTP/1.1.",
    ],
    1
  ),
  q(
    "t04-v04-q9",
    "In an enterprise site migration, why is a 'Redirect Chain' (e.g., URL A → 301 → URL B → 301 → URL C) considered a severe technical defect?",
    [
      "Search engines automatically penalize any domain with more than one redirect.",
      "Multi-hop redirect chains increase latency, dilute PageRank link equity, waste crawler budget, and Googlebot terminates following redirects after 10 hops.",
      "Redirect chains cause browser SSL certificates to become invalid.",
      "Redirect chains prevent CSS stylesheets from loading.",
    ],
    1
  ),
  q(
    "t04-v04-q10",
    "Under the Zero-Loss Migration Framework, what critical technical precaution must be verified regarding the staging environment prior to production launch?",
    [
      "The staging environment must be submitted directly to Google's XML sitemap index.",
      "The staging environment must be protected behind authentication or disallow/noindex to prevent duplicate indexation and canonical confusion.",
      "The staging environment must run exclusively on HTTP without SSL encryption.",
      "Staging URLs must be shared across public social media platforms.",
    ],
    1
  ),
];

export const SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE4_QUIZZES = {
  "t04-v01": TS_INTRO,
  "t04-v02": TS_CORE,
  "t04-v03": TS_HANDS_ON,
  "t04-v04": TS_PROJECT,
};

const LB_INTRO = [
  q(
    "t05-v01-q1",
    "What is the primary operational definition of 'Link Building' in search engine optimization?",
    [
      "The practice of purchasing 10,000 automated backlinks from forum profile software.",
      "The process of acquiring external hyperlinks from other websites to your own to signal authority and trust to search engines.",
      "Connecting internal website pages using WordPress category tag clouds.",
      "Coding relational database tables in SQL using primary and foreign key constraints.",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "How did Google co-founder Larry Page revolutionize search engine ranking through the creation of 'PageRank' in the late 1990s?",
    [
      "By ranking websites based on the total monetary bid paid in Google Ads auctions.",
      "By treating hyperlinks as academic citations, where external links serve as votes of confidence to measure a webpage's authority.",
      "By counting the total word count of a webpage and dividing by server loading speed.",
      "By forcing webmasters to register physical business addresses in the yellow pages.",
    ],
    1
  ),
  q(
    "t05-v01-q3",
    "In the HTML anchor tag `<a href='https://example.com' rel='sponsored'>Anchor Text</a>`, what is the function of the rel='sponsored' attribute?",
    [
      "It signals to Googlebot that the page was built by a non-profit organization.",
      "It explicitly informs search engines that the link is a commercial advertisement or paid placement, preventing link spam penalties.",
      "It encrypts credit card transactions on the destination page.",
      "It tells the browser to open the destination link in a new pop-up window.",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "Why is the number of unique 'Referring Root Domains' considered a vastly superior ranking signal compared to raw 'Total Backlinks'?",
    [
      "Total backlinks can only be counted if a website has Google Analytics installed.",
      "Multiple links from the same domain exhibit steep diminishing marginal returns; ten unique authoritative domains linking once pass significantly more link equity than ten links from a single domain.",
      "Search engine crawlers refuse to crawl any domain that has more than 100 links.",
      "Referring domains are only tracked on mobile smartphone devices.",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "Under Google's 'Reasonable Surfer Model' patent, which link placement carries the highest algorithmic link equity?",
    [
      "A link placed inside the site-wide footer next to the privacy policy.",
      "A link embedded in the right-hand sidebar widget beneath archive tags.",
      "A contextual link placed prominently within the main body text near the top of a high-traffic, relevant article.",
      "A hidden link rendered in white font color against a white background.",
    ],
    2
  ),
  q(
    "t05-v01-q6",
    "What is the primary operational mechanism of 'Broken Link Building'?",
    [
      "Hacking into a competitor's web server and deleting their homepage HTML files.",
      "Identifying 404 broken links on external authoritative resource pages, creating superior replacement content, and pitching the webmaster to replace the dead link with yours.",
      "Redirecting broken internal URLs to your own affiliate tracking links.",
      "Submitting broken XML sitemaps to Google Search Console to trigger recrawling.",
    ],
    1
  ),
  q(
    "t05-v01-q7",
    "What algorithmic penalty system was famously rolled out by Google in 2012 to aggressively target manipulative link schemes and unnatural anchor text?",
    ["Google Panda", "Google Penguin", "Google Hummingbird", "Google RankBrain"],
    1
  ),
  q(
    "t05-v01-q8",
    "In link building outreach campaigns, what does Hunter.io's industry benchmark data reveal regarding email follow-ups?",
    [
      "Sending follow-up emails decreases total response rates by 90%.",
      "Approximately 66% of all positive outreach replies are generated by follow-up emails rather than the initial cold pitch.",
      "Outreach emails should never be followed up more than 10 times in a single afternoon.",
      "Google automatically penalizes websites that use email outreach software.",
    ],
    1
  ),
  q(
    "t05-v01-q9",
    "What is 'Link Reclamation', and how does it provide rapid, low-friction link acquisition?",
    [
      "Suing external websites in civil court for linking to your brand without prior permission.",
      "Finding unlinked brand mentions or previously lost/broken backlinks and politely contacting the webmaster to convert the mention into an active hyperlink.",
      "Disavowing 100% of incoming backlinks inside Google Search Console every quarter.",
      "Purchasing expired domains at public auction and redirecting them to your homepage.",
    ],
    1
  ),
  q(
    "t05-v01-q10",
    "According to BuzzStream's industry survey, why do 48.6% of SEO professionals rate 'Digital PR' as the most effective link building tactic?",
    [
      "Digital PR guarantees automated #1 search rankings within 24 hours.",
      "Digital PR earns high-authority editorial links (DR 70–90+) from major news and industry publications through original research and newsworthy stories that competitors cannot easily replicate.",
      "Digital PR completely eliminates the need for technical SEO and on-page optimization.",
      "Digital PR is a completely free automated tool provided inside Google Search Console.",
    ],
    1
  ),
];

const LB_CORE = [
  q(
    "t05-v02-q1",
    "In classical PageRank mathematical modeling, what is the role of the damping factor (d ≈ 0.85)?",
    [
      "It represents the percentage of broken 404 links tolerated on a web server.",
      "It represents the probability that an imaginary random surfer continues clicking links rather than jumping to a completely new random page.",
      "It divides domain authority by the total number of images on the webpage.",
      "It specifies the exact number of seconds Googlebot spends rendering JavaScript.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "How does Google's 'Reasonable Surfer Model' (US Patent US9953049B1) fundamentally differ from the original Random Surfer PageRank algorithm?",
    [
      "It requires all links to be coded in Python rather than HTML.",
      "It assigns equal mathematical click probability to all hyperlinks on a page regardless of visual presentation.",
      "It calculates dynamic link equity based on user click likelihood, weighting prominent main-body links higher than footers or sidebars.",
      "It completely eliminates backlinks as a search ranking factor.",
    ],
    2
  ),
  q(
    "t05-v02-q3",
    "An SEO specialist evaluates a prospect domain in Majestic SEO and discovers a Citation Flow (CF) of 68 and a Trust Flow (TF) of 17. What does this Trust Ratio (TR = 0.25) indicate?",
    [
      "The domain is a pristine government portal that passes maximum editorial PageRank.",
      "The domain possesses an unnatural backlink profile dominated by low-quality directories, blog networks, or automated spam links.",
      "The domain has zero outbound links.",
      "The website is hosted on an unencrypted HTTP connection.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "Under sustainable anchor text governance, what is the recommended maximum threshold for commercial Exact-Match anchor text to prevent Google Penguin algorithmic penalties?",
    [
      "40% to 50% of the total backlink profile",
      "25% to 30% of the total backlink profile",
      "Strictly less than 3% to 5% of the total backlink profile",
      "Exactly 100% of all acquired links",
    ],
    2
  ),
  q(
    "t05-v02-q5",
    "In Semrush's 2026 strategic link acquisition taxonomy, what distinguishes an 'Association Producer' from a 'Link Producer'?",
    [
      "Link Producers are illegal under international trade law; Association Producers are automated bots.",
      "Link Producers build scalable baseline backlink volume (broken link building, resource pages); Association Producers build entity authority and press coverage (proprietary data studies, digital PR).",
      "Association Producers only operate on social media platforms like TikTok.",
      "Link Producers only generate nofollow links.",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "Why is an interactive web tool (e.g., an interactive retirement calculator) considered one of the highest-performing linkable assets in SEO history?",
    [
      "Google Search Console automatically converts interactive tools into paid advertisements.",
      "It solves a common user calculation problem, functioning as an evergreen reference utility that content creators and journalists cite naturally over years.",
      "Interactive tools are legally exempt from Google's helpful content systems.",
      "Interactive tools force visitors to register their credit card information before viewing.",
    ],
    1
  ),
  q(
    "t05-v02-q7",
    "Under the Link ROI Ledger framework, why must a link building campaign be evaluated against a dedicated 'Control Group' of unsupported pages?",
    [
      "To ensure that the web server does not exceed its monthly bandwidth allowance.",
      "To isolate organic traffic and revenue gains attributable specifically to new backlinks from site-wide seasonal trends or brand marketing uplifts.",
      "Because Googlebot refuses to index pages that lack control groups.",
      "To comply with W3C HTML5 semantic standards.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "At which measurement checkpoint in the Link ROI Ledger should marketing leadership calculate formal net financial ROI?",
    [
      "Checkpoint 1 (Days 0 to 30), immediately after links appear in backlink tools.",
      "Checkpoint 2 (Months 3 to 4), based on initial keyword impression movement.",
      "Checkpoint 3 (Months 5 to 6), based on incremental revenue realization against the control group.",
      "Exactly 24 hours after an outreach email is delivered.",
    ],
    2
  ),
  q(
    "t05-v02-q9",
    "According to Google Search Essentials, which rel attribute MUST be applied to hyperlinks embedded within paid advertorials, commercial sponsorships, or affiliate product reviews?",
    ["rel='ugc'", "rel='sponsored'", "rel='author'", "rel='canonical'"],
    1
  ),
  q(
    "t05-v02-q10",
    "Under modern Google algorithmic processing (SpamBrain), when is the use of the Google Disavow Tool officially recommended?",
    [
      "Weekly as part of routine link audit maintenance for all websites.",
      "Exclusively when a website receives a formal Manual Action for unnatural inbound links or faces a catastrophic negative SEO link attack that algorithms fail to neutralize.",
      "Whenever a competitor publishes an article about your brand.",
      "To delete broken 404 pages from the search engine index.",
    ],
    1
  ),
];

const LB_HANDS_ON = [
  q(
    "t05-v03-q1",
    "In Lab 1, when executing a Competitor Backlink Gap Analysis in Semrush or Ahrefs, why should an SEO specialist specifically filter for referring domains that link to at least 2 or 3 competitors simultaneously?",
    [
      "Domains linking to multiple competitors are legally required to give you a backlink upon request.",
      "A domain linking to multiple competing players has demonstrated active linker behavior and strong topical affinity, representing a significantly warmer outreach prospect.",
      "Google automatically penalizes websites that link to fewer than two competitors.",
      "Semrush API only allows exporting data if at least three competitor domains are selected.",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "In Lab 2, what is the primary workflow for mining high-yield Broken Link Building (BLB) opportunities using Ahrefs Site Explorer?",
    [
      "Input your own domain, filter by 200 OK, and delete all external backlinks.",
      "Input a competitor's domain, navigate to 'Pages > Best by links', filter by HTTP 404 Not Found, and sort by Referring Domains descending.",
      "Crawl Google search results using a headless browser to identify pages that load slowly.",
      "Search Wikipedia for dead links and immediately paste your homepage URL directly into the reference section.",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "When vetting a broken link opportunity discovered on a resource page (Lab 2), why should you inspect the original dead URL in the Wayback Machine (web.archive.org) before reaching out?",
    [
      "To verify whether the original page was registered as a United States federal trademark.",
      "To inspect the exact scope, depth, and structure of the original content to ensure your replacement asset matches or exceeds the original standard.",
      "To locate the home address and personal telephone number of the website owner.",
      "To download the competitor's raw database files and server logs.",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "Why is 'Unlinked Brand Mention Mining' (Lab 3) considered the highest-converting tactic in the link acquisition toolkit (averaging 20%-40% win rates)?",
    [
      "Because brand mentions are automatically converted into links by Google Search Console.",
      "The author already knows your brand and has judged your product or content worth citing; the outreach simply requests a low-friction hyperlink addition rather than asking a stranger for a favor.",
      "Brand mentions trigger immediate DMCA copyright removal notices if unlinked.",
      "Websites that mention brands without linking are fined by advertising networks.",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "In the 3-step Skyscraper Technique (Lab 4), what are the core methods for making an existing piece of linkable content 'objectively better'?",
    [
      "Increasing the price of products featured on the page and hiding author bylines.",
      "Enhancing length/comprehensiveness, updating outdated statistics with current data, improving visual UI/UX design, and adding functional utility like interactive tools.",
      "Translating the entire webpage into Latin and adding 50 affiliate banners.",
      "Keyword stuffing the primary phrase into every heading and meta tag.",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "According to Hunter.io's benchmark data across thousands of cold outreach campaigns (Lab 5), what percentage of successful email replies are generated by follow-up emails?",
    [
      "Less than 5%",
      "Exactly 15%",
      "Approximately 66% (two-thirds of all positive responses)",
      "100% of all responses",
    ],
    2
  ),
  q(
    "t05-v03-q7",
    "In outreach campaign operations (Lab 5), why must prospect email lists be verified through tools like NeverBounce before launching a sequence?",
    [
      "NeverBounce automatically writes the outreach email copy using AI.",
      "To identify and remove invalid, disposable, or catch-all addresses, keeping hard bounce rates under 2% and protecting the domain's sender deliverability reputation.",
      "To register the outreach team with ICANN.",
      "To automatically add the recipient as a subscriber to your marketing newsletter.",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "In Lab 5, what is the maximum recommended number of follow-up emails to send in a link building sequence before marking a prospect as closed?",
    [
      "Zero follow-ups; only send the initial pitch.",
      "Exactly two follow-ups (a polite reminder at Day 5-7 and a final 2-line closing email at Day 12-14).",
      "Ten follow-ups sent daily until the webmaster responds.",
      "Send automated emails every 4 hours until a link is placed.",
    ],
    1
  ),
  q(
    "t05-v03-q9",
    "When responding to journalist media queries on platforms like HARO, Featured, or Qwoted (Lab 6), which practice maximizes your chances of earning an editorial press link?",
    [
      "Pitching a generic marketing brochure about your company and attaching a 20MB file.",
      "Responding rapidly within 1-2 hours, providing 2-3 punchy, quotable sentences of direct expert insight, and providing credentials and preferred target URL cleanly.",
      "Asking the journalist to pay a cash editorial sponsorship fee before sharing your advice.",
      "Demanding an exact-match commercial keyword anchor text in your opening sentence.",
    ],
    1
  ),
  q(
    "t05-v03-q10",
    "Why should link builders completely avoid using words like 'backlink', 'SEO', or 'link building' in cold outreach email copy?",
    [
      "These words trigger technical glitches in email software.",
      "These words shift the conversation from a helpful editorial collaboration to an aggressive, transactional sales pitch, triggering immediate skepticism and rejection from editors.",
      "Email clients automatically delete any email containing three-letter acronyms.",
      "Search algorithms automatically detect and penalize any outbound emails discussing SEO.",
    ],
    1
  ),
];

const LB_PROJECT = [
  q(
    "t05-v04-q1",
    "In enterprise link building program governance (LinkBuilder.io), what is the most common operational failure mode that derails large campaigns?",
    [
      "Outreach copy containing minor grammatical spelling errors",
      "Lack of governance, leading to vendor duplication, anchor text policy violations, and approval latency queues",
      "Using Google Search Console instead of Bing Webmaster Tools",
      "Hosting the website on Apache servers rather than Nginx",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "Under Google's Reasonable Surfer Model patent (US9953049B1), which link placement receives the highest algorithmic link equity weight?",
    [
      "A link placed inside the site-wide footer next to copyright notices",
      "A link placed inside an unmoderated blog comment section",
      "A contextual link placed prominently within the main editorial body text near the top of an authoritative, high-traffic page",
      "A link placed inside a right-hand sidebar navigation widget",
    ],
    2
  ),
  q(
    "t05-v04-q3",
    "In Semrush's 2026 strategic acquisition framework, what is the primary operational distinction between a 'Link Producer' and an 'Association Producer'?",
    [
      "Link Producers are automated bot scripts; Association Producers are human marketing managers",
      "Link Producers generate baseline backlink volume via scalable tactical outreach (broken links, resource pages); Association Producers build entity authority and press citations via high-effort assets (data studies, digital PR)",
      "Link Producers only build nofollow links; Association Producers only build sponsored links",
      "Association Producers are illegal under international trade agreements",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "According to Hunter.io benchmark telemetry across thousands of outreach sequences, what percentage of positive replies are generated by follow-up emails?",
    [
      "Less than 5%",
      "Approximately 20%",
      "Roughly 66% (two-thirds of all successful responses)",
      "100% of all responses occur on the first email",
    ],
    2
  ),
  q(
    "t05-v04-q5",
    "When vetting link prospects to eliminate deceptive link farms, what outbound-to-inbound link ratio indicates a 99% probability of an artificial link seller?",
    [
      "An outbound-to-inbound link ratio of 1:10",
      "An outbound-to-inbound link ratio of 1:5",
      "An outbound-to-inbound link ratio of 2:1 or higher (linking out to twice as many domains as link in)",
      "Outbound link ratios have no bearing on backlink quality evaluation",
    ],
    2
  ),
  q(
    "t05-v04-q6",
    "Under sustainable anchor text governance to prevent Google Penguin algorithmic penalties, what is the recommended hard ceiling for Exact-Match commercial keyword anchors?",
    [
      "Strictly less than 3% to 5% of the total backlink profile",
      "Exactly 25% to 35% of the total backlink profile",
      "50% to 60% of the total backlink profile",
      "Exact-match keywords should comprise 100% of incoming links to maximize topical relevance",
    ],
    0
  ),
  q(
    "t05-v04-q7",
    "What is the formula and healthy baseline range for the Majestic Trust Ratio (TR) used in backlink quality audits?",
    [
      "TR = Domain Rating / URL Rating; healthy range is 5.0 to 10.0",
      "TR = Trust Flow (TF) / Citation Flow (CF); healthy organic range is 0.80 to 1.20",
      "TR = Total Backlinks / Referring Domains; healthy range is 100+",
      "TR = Organic Traffic / Organic Keywords; healthy range is 0.10",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "In the Link ROI Ledger framework, why must marketing teams measure campaign impact against a dedicated 'Control Group' of comparable pages?",
    [
      "To ensure web server disk storage does not exceed hosting quotas",
      "To isolate organic traffic and revenue gains attributable specifically to backlinks from site-wide seasonal lifts or overall brand marketing campaigns",
      "Because Googlebot automatically de-indexes pages that lack control groups",
      "To satisfy W3C HTML validation standards",
    ],
    1
  ),
  q(
    "t05-v04-q9",
    "According to Google Search Essentials, which link attribute is legally and algorithmically mandated for paid commercial advertorials and affiliate link insertions?",
    ["rel='ugc'", "rel='follow'", "rel='sponsored'", "rel='author'"],
    2
  ),
  q(
    "t05-v04-q10",
    "Under modern Google algorithmic processing (SpamBrain), when is the official use of the Google Disavow Tool recommended?",
    [
      "Weekly as part of routine link pruning on all healthy websites",
      "Exclusively when a website receives a formal Manual Action in Google Search Console or faces a verified negative SEO link attack",
      "Whenever a competitor acquires a link from a higher Domain Authority site",
      "To delete duplicate internal URLs from Google's index",
    ],
    1
  ),
];

export const SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE5_QUIZZES = {
  "t05-v01": LB_INTRO,
  "t05-v02": LB_CORE,
  "t05-v03": LB_HANDS_ON,
  "t05-v04": LB_PROJECT,
};

export const SEO_SEARCH_ENGINE_OPTIMIZATION_QUIZZES = {
  ...SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE1_QUIZZES,
  ...SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE2_QUIZZES,
  ...SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE3_QUIZZES,
  ...SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE4_QUIZZES,
  ...SEO_SEARCH_ENGINE_OPTIMIZATION_MODULE5_QUIZZES,
};
