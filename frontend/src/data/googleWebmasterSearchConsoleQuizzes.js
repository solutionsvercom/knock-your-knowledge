/** Authored quizzes from KYK Google Webmaster & Search Console module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const GSC_OV_INTRO = [
  q(
    "t01-v01-q1",
    "In digital marketing analytics architecture (About Search Console - Google Help; Orbit Media Studios; iMark Infotech), how does the fundamental purpose of Google Search Console (GSC) differ from Google Analytics 4 (GA4)?",
    [
      "GSC tracks user behavior inside native mobile apps, while GA4 only tracks desktop computers.",
      "GSC provides pre-click search engine results page (SERP) performance data directly from Google (queries, impressions, rankings, crawl health), whereas GA4 tracks post-click user behavior on the website (sessions, engagement time, conversions)",
      "GSC is a paid subscription enterprise software, whereas GA4 is completely free of charge.",
      "GSC is designed exclusively for graphic designers, while GA4 is designed for computer programmers.",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "When adding a new web property to Google Search Console (FAQ: Verification - Google Search Central; Semrush, 2026), what primary operational advantage does a 'Domain Property' (e.g., example.com) provide over a 'URL-Prefix Property'?",
    [
      "Domain properties automatically guarantee page-one organic rankings on Google within 24 hours.",
      "A Domain property encompasses all subdomains (www, m, blog, dev) and both HTTP and HTTPS protocols under a single aggregated property using DNS TXT verification, eliminating data fragmentation.",
      "Domain properties can be verified using an HTML meta tag in WordPress without domain access.",
      "Domain properties are only supported for websites operating in North America.",
    ],
    1
  ),
  q(
    "t01-v01-q3",
    "In the Google Search Console Performance report, what does the 'Average Position' metric represent mathematically (Performance report Help; Digicobweb, 2026)?",
    [
      "The exact, static organic rank your website holds for its single most popular keyword.",
      "An impression-weighted average of the topmost URL ranking from your site across all queries, locations, devices, and search instances that triggered an impression during the selected date range.",
      "The average number of seconds a user spends viewing search results before clicking.",
      "The physical geographic distance between the searcher and Google's data center.",
    ],
    1
  ),
  q(
    "t01-v01-q4",
    "What critical historical data shift occurred in GSC Performance reporting around September 10–11, 2025 that analysts must account for during year-over-year comparisons (Digicobweb, 2026)?",
    [
      "Google deleted all historical search data prior to 2025 to comply with privacy laws.",
      "Google removed support for the legacy #=100 scraping parameter, eliminating automated rank-checker bot views and causing raw impressions to drop 20–50% to reflect clean, human-only searches.",
      "Google began charging website owners a 5-cent fee per recorded organic impression.",
      "Organic search clicks were permanently replaced by.",
    ],
    1
  ),
  q(
    "t01-v01-q5",
    "While investigating the 'URL Inspection Tool' for a recently published article (Google Help; Semrush; Henry Purchase, 2026), an SEO specialist finds that the 'Google-Selected Canonical' differs from the 'User-Declared Canonical.' What does this diagnostic signal indicate?",
    [
      "The website server has suffered a catastrophic physical hardware failure.",
      "Googlebot evaluated the page as duplicate or near-identical to another URL on the web, overriding the webmaster's declared canonical tag and assigning indexing equity to a different preferred version.",
      "The website must immediately be submitted to the Google Disavow Links tool.",
      "The webmaster must renew their domain registration with ICANN.",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "In the GSC 'Page Indexing' report (formerly Index Coverage) (Google Search Central; Daniel Waisberg), how should a digital marketer evaluate URLs flagged under 'Alternate page with proper canonical tag'?",
    [
      "As a critical technical emergency that requires deleting all affected pages immediately.",
      "As healthy, expected technical behavior where Google successfully recognized an intentional canonical directive (e.g., mobile m. URLs, tracking parameters), correctly indexing only the master canonical page.",
      "As evidence that the website has been infected by third-party malware.",
      "As a manual action penalty issued by Google's webspam team.",
    ],
    1
  ),
  q(
    "t01-v01-q7",
    "In the Core Web Vitals report within Search Console (Search Console Help; DreamHost), what three user experience metrics are evaluated using real-world field data from the Chrome User Experience Report (CrUX)?",
    [
      "Bounce Rate, Time on Page, and Return Visits.",
      "Largest Contentful Paint (LCP <= 2.5s), Interaction to Next Paint (INP <= 200ms), and Cumulative Layout Shift (CLS <= 0.10)",
      "Domain Authority, Page Authority, and Trust Flow.",
      "Server CPU Load, Memory Consumption, and Bandwidth.",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "An SEO analyst inspects the GSC Performance report and discovers a cornerstone service page ranking at Average Position 4.2 with 12,000 monthly impressions, but generating only 120 clicks (1.0% CTR). How should the team act on this data?",
    [
      "Delete the service page and create five new duplicate pages.",
      "Execute a CTR repair workflow: rewrite the title tag and meta description to front-load primary search keywords, address search intent directly, and add compelling value propositions to boost CTR toward the 5–8% benchmark.",
      "Submit an urgent URL removal request in Google Search Console.",
      "Block the page in robots.txt so",
    ],
    1
  ),
  q(
    "t01-v01-q9",
    "In Search Console's governance architecture, what is the primary operational distinction between the 'Manual Actions' report and the 'Security Issues' report (Google Help; La Teva Web)?",
    [
      "Manual actions apply only to e-commerce stores, while security issues apply only to blogs.",
      "Manual Actions represent human-reviewed penalties for violating Google's spam policies (e.g., unnatural links, cloaking), whereas Security Issues alert webmasters to external threats like malware, hacking, or phishing detected on the site.",
      "Manual actions cannot be resolved, while security issues are automatically fixed by Google.",
      "There is no difference; both reports display identical data.",
    ],
    1
  ),
  q(
    "t01-v01-q10",
    "What is the strategic SEO purpose of submitting an XML sitemap (e.g., sitemap_index.xml) through Google Search Console (iMark Infotech; Henry Purchase; Portable Entrepreneur)?",
    [
      "It guarantees that 100% of submitted URLs will rank in Position 1 on Google Search.",
      "It provides Googlebot with a structured architectural roadmap of all canonical pages, accelerating crawl discovery, highlighting parsing errors, and exposing gaps between discovered and indexed URLs.",
      "It automatically encrypts the website with an SSL certificate.",
      "It eliminates the need for internal links across the website.",
    ],
    1
  ),
];

const GSC_OV_CORE = [
  q(
    "t01-v02-q1",
    "In Google Search Console telemetry architecture (What are impressions, position, and clicks? - Google Help; DadSEO, 2026), why does the sum of page-level impressions in the 'Pages' tab frequently exceed the total impressions displayed on the main property chart?",
    [
      "Because the Pages tab includes paid Google Ads impressions while the main chart excludes them.",
      "Under property-level aggregation, if multiple URLs from the same domain appear on a single search results page, they are counted as 1 single impression; under page-level grouping, each individual URL receives 1 impression, causing the sum of page impressions to exceed property totals.",
      "Because page-level data includes impressions from desktop computers only.",
      "The difference is caused by time-zone rounding errors in Google Cloud servers.",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "When configuring a bulk data export of Search Console data to Google Cloud BigQuery (About bulk data export to BigQuery - Google Help; DadSEO), what is the primary schema difference between 'search_data_site_impression' and 'search_data_url_impression'?",
    [
      "The site impression table contains user credit card records, while the URL table contains email addresses.",
      "The 'site_impression' table aggregates metrics at the property domain level (deduplicating multiple page appearances per query), while the 'url_impression' table records metrics for each specific landing page URL.",
      "The site impression table updates monthly, while the URL table updates once every 5 years.",
      "The URL table is restricted to video search results, while the site table is restricted to Google Images.",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "In the GSC 'Page Indexing' report (Page indexing report - Google Help; Internet Marketing Media, 2026), what is the critical diagnostic distinction between 'Discovered – currently not indexed' and 'Crawled – currently not indexed'?",
    [
      "'Discovered' applies only to WordPress blogs, while 'Crawled' applies only to Shopify stores.",
      "'Discovered' means Google knows the URL exists but has not fetched it yet (often due to crawl budget/server load limits or low internal linking), whereas 'Crawled' means Googlebot fetched and rendered the page but deliberately decided not to index it due to content quality, thinness, or duplication.",
      "'Crawled' indicates a manual action penalty, while 'Discovered' indicates malware infection.",
      "There is no technical distinction; both terms are used interchangeably by Google.",
    ],
    1
  ),
  q(
    "t01-v02-q4",
    "While inspecting an e-commerce product URL in GSC, an SEO analyst discovers the status: 'Duplicate, Google chose different canonical than user.' What underlying technical issue does this indicate (URL Inspection tool Help; Google Help)?",
    [
      "The website domain name has expired and must be repurchased.",
      "Googlebot evaluated the tested page and determined that its content is near-identical to another URL, overriding the webmaster's declared rel='canonical' tag and selecting an alternative URL as the authoritative version to index.",
      "The web server returned an HTTP 500 internal server error during crawling.",
      "The URL has been permanently removed by a legal DMCA takedown request.",
    ],
    1
  ),
  q(
    "t01-v02-q5",
    "Around September 10–11, 2025, many website owners observed a 20% to 50% drop in total impressions in Google Search Console with stable clicks and rankings. What caused this sudden shift (Digicobweb, 2026)?",
    [
      "Google penalized 50% of the web for using artificial intelligence content.",
      "Google deprecated the legacy #=100 search parameter, preventing automated rank-checker scraping bots from loading 100 search results at once and resetting impressions to reflect genuine human search exposure.",
      "Google Search Console stopped tracking impressions from mobile smartphones.",
      "Google switched all organic search results to paid Google Ads placements.",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "In advanced GSC data analysis using Python (DadSEO, 2026), what programmatic logic detects 'Keyword Cannibalization' across a multi-thousand-row query-page dataset?",
    [
      "Sorting URLs in alphabetical order and deleting all URLs ending in .html.",
      "Grouping data by 'Query' and filtering for queries with significant impression volume where the count of distinct ranking URLs (page_count = df.groupby('Query') .nunique()) is greater than 1",
      "Multiplying total clicks by average position and discarding negative numbers.",
      "Converting all text strings into MD5 cryptographic hashes.",
    ],
    1
  ),
  q(
    "t01-v02-q7",
    "According to official Google Search Central documentation on Site Moves and Migrations (developers.google.com), under which specific scenario is submitting a 'Change of Address' in Google Search Console required?",
    [
      "When migrating a website from HTTP to HTTPS on the same domain.",
      "When permanently moving from one domain or subdomain to another (e.g., example.com to new-example.com, or a.example.com to b.example.com)",
      "When updating URL paths within the same domain (e.g., example.com/page-1 to example.com/page-2)",
      "When switching between www and non-www versions on the same domain.",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "In the 'Striking Distance Opportunity Matrix' (DadSEO, 2026; Semrush, 2026), why are search queries ranking between Average Positions 4.0 and 9.9 with high impressions considered the highest ROI optimization targets?",
    [
      "Because Google automatically pays website owners for every page ranking in positions 4 through 9",
      "Because these queries already appear on page one and possess validated domain relevance; improving their snippet appeal or moving them up by 2–4 positions captures exponential CTR increases (3x to 5x clicks) without building new pages.",
      "Because positions 4 through 9 are exempt from Google Core algorithm updates.",
      "Because positions 4 through 9 generate more voice search traffic than position 1",
    ],
    1
  ),
  q(
    "t01-v02-q9",
    "In Google Search result position methodology (What are impressions, position, and clicks? - Google Help; HubSpot), how does Google determine whether an on-SERP element occupies a valid position placeholder?",
    [
      "Every single word displayed on the search page occupies an independent position.",
      "Only elements that contain at least one link leading outside of Google Search to an external website occupy a position; query refinement carousels and ad blocks do not occupy position placeholders.",
      "Position is determined strictly by the alphabetical order of the domain name.",
      "Elements on the right-hand secondary side of desktop results are always assigned position 100",
    ],
    1
  ),
  q(
    "t01-v02-q10",
    "In GSC crawl and index troubleshooting (Page indexing report Help; Search Central), what constitutes a 'Soft 404' error and what is the proper engineering remediation?",
    [
      "The server experiences an electrical power outage; fix by replacing server batteries.",
      "The server returns an HTTP 200 OK success header, but Google's crawler evaluates the page content as blank, thin, or an error message; fix by configuring the server to return a genuine HTTP 404/410 status code or adding substantive content.",
      "The page is blocked by a robots.txt disallow rule; fix by deleting robots.txt.",
      "The page contains more than 10 internal links; fix by removing all links.",
    ],
    1
  ),
];

const GSC_OV_HANDS_ON = [
  q(
    "t01-v03-q1",
    "In Lab 1, a digital marketing student attempts to verify a root 'Domain Property' (example.com) in Google Search Console. Why does GSC reject the student's attempt to use an HTML meta tag or Google Analytics tracking code for verification?",
    [
      "Because HTML meta tags are prohibited on commercial websites under international law.",
      "Because a Domain Property aggregates all present and future subdomains (www, m, blog, dev) and protocols (http/https); proof of authority over the entire domain can only be established at the DNS level via a DNS TXT or CNAME record.",
      "Because Google Analytics tracking code only functions on mobile applications.",
      "Because GSC requires paying a $50 domain verification fee.",
    ],
    1
  ),
  q(
    "t01-v03-q2",
    "In Lab 1, an enterprise marketing team successfully links its Google Search Console property to Google Analytics 4 (GA4). What operational advantage does this product association unlock in GA4 reporting?",
    [
      "It allows GA4 to delete spam comments on the company's YouTube channel.",
      "It populates dedicated Search Console reports in GA4 (Queries and Google Organic Search Traffic), seamlessly bridging pre-click search impressions and rankings with post-click on-site engagement and revenue conversions.",
      "It automatically ranks the website #1 on Google for all linked search queries.",
      "It eliminates the need to run Google Ads campaigns.",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "In Lab 2, an SEO specialist authors a custom regex filter in the GSC Performance report: ^(who|what|where|when|why|how)[\\s]. What specific query segment is this regular expression designed to isolate?",
    [
      "Brand navigational queries typed by existing registered users.",
      "Informational question queries, allowing the team to discover user questions and optimize content for Featured Snippets, People Also Ask (PAA), and AI Overviews.",
      "Transactional e-commerce queries containing credit card numbers.",
      "Search queries originating exclusively from tablet computers.",
    ],
    1
  ),
  q(
    "t01-v03-q4",
    "In Lab 2's device performance analysis, an analyst discovers that a key landing page achieves an Average Position of 2.1 on both Desktop and Mobile, but exhibits an 18.5% CTR on Desktop compared to only 6.2% on Mobile. What is the most probable technical cause?",
    [
      "Mobile searchers are legally prevented from clicking on position 2 results.",
      "The page title tag is too long (>55 characters) and gets truncated on smaller mobile screens, or mobile SERP layout features (e.g., AI Overviews, image carousels) push the organic result below the mobile fold.",
      "Google Search Console data on mobile devices is simulated and inaccurate.",
      "The website has been blacklisted on cellular networks.",
    ],
    1
  ),
  q(
    "t01-v03-q5",
    "In Lab 3, a developer uses the URL Inspection Tool to debug a React single-page application. When inspecting the 'View Crawled Page > HTML' tab, the developer notices that the main body text is completely missing, showing only an empty DOM shell. What technical failure does this reveal?",
    [
      "Googlebot's Web Rendering Service (WRS) failed to execute client-side JavaScript before taking the snapshot, meaning Google is indexing an empty page.",
      "The website hosting server has run out of hard drive space.",
      "The website developer forgot to install an SSL security certificate.",
      "This is normal expected behavior; Google never executes JavaScript.",
    ],
    0
  ),
  q(
    "t01-v03-q6",
    "In Lab 3, after optimizing an existing high-value service page, what is the proper operational protocol to notify Google of the changes immediately?",
    [
      "Call Google headquarters customer service by phone.",
      "Enter the URL into the URL Inspection tool, click 'Test Live URL' to verify rendering, and click 'Request Indexing' to submit the URL to Googlebot's priority recrawl queue.",
      "Delete the URL and republish it under a completely new slug.",
      "Post the link 50 times on Reddit to trigger web spiders.",
    ],
    1
  ),
  q(
    "t01-v03-q7",
    "In Lab 4, an e-commerce website has 1,500 discontinued product pages flagged in GSC under 'Not found (404)'. If these dead URLs possess high-value external backlinks, how should the technical SEO team remediate them?",
    [
      "Leave them as 404 errors so Google forgets about them.",
      "Implement permanent 301 redirects mapping each discontinued product to its closest relevant live category or replacement product, preserving backlink equity and preventing user bounce.",
      "Redirect all 1,500 URLs to the website homepage simultaneously.",
      "Block all 1,500 URLs using a disallow rule in robots.txt.",
    ],
    1
  ),
  q(
    "t01-v03-q8",
    "In Lab 4's sitemap synchronization exercise, a webmaster submits a sitemap index containing 10,000 URLs. Search Console reports: 'Discovered pages: 10,000; Indexed pages: 3,200'. Where should the analyst investigate to diagnose the remaining 6,800 unindexed URLs?",
    [
      "In the Core Web Vitals report under Mobile usability.",
      "In the 'Page Indexing' report under 'Why pages aren't indexed', inspecting specific rejection reasons such as 'Crawled - currently not indexed', 'Duplicate without user-selected canonical', or 'Soft 404'.",
      "In the Google Merchant Center product inventory feed.",
      "In the DNS registrar's MX mail exchange records.",
    ],
    1
  ),
  q(
    "t01-v03-q9",
    "In Lab 5, an analyst mines 90-day GSC performance data to execute the 'Striking Distance' optimization protocol. A core guide ranks at Average Position 5.8 with 25,000 monthly impressions and a 1.9% CTR (benchmark is ~5.0%). How should the team optimize this asset?",
    [
      "Delete the guide and start over from scratch.",
      "Execute a CTR metadata repair: rewrite the title tag to front-load primary target keywords within 50–55 characters, author an action-oriented meta description matching user search intent, and add Schema markup for rich snippets.",
      "Submit a URL removal request in Google Search Console.",
      "Disavow all internal links pointing to the guide.",
    ],
    1
  ),
  q(
    "t01-v03-q10",
    "In Lab 6, a data engineer authors a Python script using the Google API Client Library to extract Search Console performance logs. Why is setting up automated Python extraction superior to manual CSV exports from the web UI?",
    [
      "Python scripts can artificially inflate organic click counts.",
      "The web UI caps exports at 1,000 rows and restricts history to 16 months, whereas the Python API allows paginated queries up to 25,000 rows per call, multi-dimension clustering, and automated ingestion into Google BigQuery for permanent data warehousing.",
      "The Python API automatically writes meta descriptions using artificial intelligence.",
      "Manual CSV exports are prohibited by Google's Terms of Service.",
    ],
    1
  ),
];

const GSC_OV_PROJECT = [
  q(
    "t01-v04-q1",
    "In modern search analytics architecture (About Search Console - Google Help; Orbit Media Studios; iMark Infotech), why is Google Search Console considered the single indispensable source of truth for organic pre-click search telemetry?",
    [
      "Because GSC legally owns all website domains registered with ICANN.",
      "Because GSC logs raw, un-sampled search data directly from Google's internal indexing servers (queries, impressions, CTR, rankings, crawl errors), whereas third-party tools rely on external scraper bots and third-party panels.",
      "Because GSC automatically eliminates the need for website hosting servers.",
      "Because GSC only displays data for websites that spend at least $10,000 monthly on Google Ads.",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "When structuring an enterprise web property in GSC (FAQ: Verification - Google Search Central; Semrush, 2026), what primary technical advantage does a 'Domain Property' (e.g., example.com) provide over a 'URL-Prefix Property'?",
    [
      "Domain properties automatically generate artificial intelligence blog posts.",
      "Domain properties aggregate all present and future subdomains (www, m, blog, dev) and protocols (http/https) into a single unified property using DNS TXT verification, preventing data fragmentation across separate silos.",
      "Domain properties can be verified using an HTML meta tag on a single landing page.",
      "Domain properties delete all historical 404 errors automatically.",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "In Google Search Console telemetry aggregation rules (What are impressions, position, and clicks? - Google Help; DadSEO, 2026), why does the sum of page-level impressions in the 'Pages' tab exceed the total impressions displayed on the main property chart?",
    [
      "The main chart excludes searches conducted on weekends.",
      "Under property-level aggregation, multiple URLs from the same domain appearing on a single search results page are counted as 1 single impression, whereas page-level grouping assigns 1 impression to each distinct URL.",
      "The Pages tab includes paid search ads while the main chart excludes them.",
      "Google Search Console uses different algorithms for desktop and mobile devices.",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "In the GSC 'Page Indexing' report (Page indexing report - Google Help; Internet Marketing Media, 2026), what is the underlying root cause of URLs categorized as 'Discovered – currently not indexed'?",
    [
      "The website has been subjected to a formal DMCA copyright strike.",
      "Google knows the URL exists (via sitemap or link), but Googlebot has not yet fetched the page—often because crawling was postponed to avoid overloading host server capacity, or internal link depth is too low.",
      "The page contains more than five images and cannot be rendered.",
      "The page was rejected by",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "While auditing an e-commerce website using GSC's URL Inspection Tool, an SEO specialist discovers the status: 'Duplicate, Google chose different canonical than user.' What does this diagnostic signal indicate?",
    [
      "The server hosting the website has suffered an unrecoverable hardware failure.",
      "Googlebot evaluated the page content as near-identical to an alternative URL, overriding the webmaster's declared rel='canonical' tag and selecting a different authoritative URL to index.",
      "The URL was permanently deleted by an automated security system.",
      "The website is legally prohibited from using canonical tags.",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "In enterprise big data SEO architecture (About bulk data export to BigQuery - Google Help; DadSEO), why do enterprise organizations configure daily automated bulk data exports to Google Cloud BigQuery?",
    [
      "To bypass GSC's native UI limits (the 1,000-row export cap and 16-month data purge), establishing a permanent, un-truncated data warehouse for multi-year trend analysis and custom machine-learning modeling.",
      "To automatically send marketing email newsletters to searchers.",
      "BigQuery export is required to verify ownership of a website in GSC.",
      "It eliminates all monthly server hosting costs for the website.",
    ],
    0
  ),
  q(
    "t01-v04-q7",
    "Around September 10–11, 2025, website owners worldwide observed an abrupt 20% to 50% decrease in total impressions in Google Search Console, while clicks and average rankings remained unaffected. What caused this data shift (Digicobweb, 2026)?",
    [
      "Google penalized all websites using responsive design templates.",
      "Google deprecated support for the legacy #=100 parameter, eliminating automated rank-checker scraping bot impressions and resetting data to reflect clean human search exposure.",
      "Google Search Console stopped tracking impressions originating from mobile devices.",
      "Google Ads absorbed 50% of all organic search placements.",
    ],
    1
  ),
  q(
    "t01-v04-q8",
    "In the 'Striking Distance Opportunity Matrix' (DadSEO, 2026; Semrush, 2026), an analyst identifies a commercial guide ranking at Average Position 5.4 with 30,000 monthly impressions and a 1.8% CTR (benchmark is ~5.0%). How should the team optimize this asset?",
    [
      "Immediately delete the guide and republish it under a new domain name.",
      "Execute a CTR metadata repair: rewrite the title tag to front-load primary target keywords within 50–55 characters, author a compelling meta description matching user search intent, and implement Schema markup for rich snippets.",
      "Submit a URL removal request inside Google Search Console.",
      "Block the page in robots.txt so",
    ],
    1
  ),
  q(
    "t01-v04-q9",
    "In advanced GSC data engineering using Python (DadSEO, 2026), what programmatic logic detects 'Keyword Cannibalization' across a multi-thousand-row query-page dataset?",
    [
      "Calculating the square root of total clicks for each page.",
      "Grouping the dataset by 'Query' and filtering for queries with high impression volume where the count of distinct ranking URLs (df.groupby('Query') .nunique()) is greater than 1",
      "Converting all URLs to uppercase text strings.",
      "Sorting URLs by character length in descending order.",
    ],
    1
  ),
  q(
    "t01-v04-q10",
    "An SEO agency presents a 90-day Search Console scaling roadmap to an executive leadership team. How should the execution phases be structured across three 30-day operating horizons?",
    [
      "Days 1–30: Purchasing automated backlinks; Days 31–60: Spamming competitor forums; Days 61–90: Deleting dead pages.",
      "Days 1–30: Audit, Verification & Pipeline Setup (Domain property via DNS TXT, GA4 link, sitemaps, BigQuery export); Days 31–60: Striking Distance CTR Sprint & Coverage Remediation (Positions 4.0–9.9 metadata rewrites, canonical fixes, mobile CWV); Days 61–90: Cannibalization Pruning & Enterprise Attribution (Python cannibalization audit, 301 consolidation, Looker Studio dashboards, revenue reporting)",
      "Days 1–30: Brainstorming; Days 31–60: Waiting for rankings; Days 61–90: Final report.",
      "All tasks should be completed on day 1 with zero ongoing monitoring.",
    ],
    1
  ),
];

export const GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE1_QUIZZES = {
  "t01-v01": GSC_OV_INTRO,
  "t01-v02": GSC_OV_CORE,
  "t01-v03": GSC_OV_HANDS_ON,
  "t01-v04": GSC_OV_PROJECT,
};

const PR_INTRO = [
  q(
    "t02-v01-q1",
    "In digital marketing analytics architecture (Performance report Help; Digicobweb, 2026; Ethoseo), how does the fundamental purpose of the Google Search Console (GSC) Performance report differ from Google Analytics 4 (GA4)?",
    [
      "GSC tracks user behavior inside native mobile apps, while GA4 only tracks desktop computers.",
      "GSC provides pre-click search engine results page (SERP) performance data directly from Google's live server logs (exact queries, impressions, rankings, CTR), whereas GA4 tracks post-click user behavior after arrival on the website (sessions, engagement time, conversions)",
      "GSC is a paid enterprise subscription software, whereas GA4 is free of charge.",
      "GSC only reports data for paid Google Ads campaigns.",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "In the Google Search Console Performance report, what constitutes a valid 'Impression' for a web search result (What are impressions, position, and clicks? - Google Help; Balzac: AI)?",
    [
      "The user must click on the search result and spend at least 30 seconds reading the page.",
      "A URL logs an impression whenever it appears on the current viewable page of search results that a user navigated to, regardless of whether it was scrolled into the user's immediate viewport.",
      "An impression is only counted if the URL ranks in Position 1 on Google Search.",
      "The user must hover their mouse cursor directly over the search link for 3 seconds.",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "How is the 'Average Position' metric mathematically calculated across a date range in the GSC Performance Report (Google Help; Digicobweb; DadSEO)?",
    [
      "It is the static, unchanging organic rank of your site's most popular keyword.",
      "It is an impression-weighted arithmetic mean of the topmost URL ranking across all search queries and impression events: Average Position = ∑(Rank × Impressions) ÷ Total Impressions.",
      "It is the average number of words contained in the website's meta description tag.",
      "It divides total clicks by total impressions.",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "In the GSC Performance Report, why does the sum of page-level impressions in the 'Pages' tab frequently exceed the 'Total Impressions' shown on the main property scorecard (Google Help; Balzac: AI)?",
    [
      "Because the Pages tab includes impressions from social media platforms.",
      "Under property-level aggregation, multiple URLs from the same domain appearing on a single search results page are counted as 1 single impression, whereas page-level grouping assigns 1 impression to each distinct URL that appeared.",
      "The Pages tab includes paid Google Ads impressions while the main chart excludes them.",
      "The discrepancy is caused by server caching errors in Google Cloud.",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "Around September 10–11, 2025, website owners worldwide observed an abrupt 20% to 50% decrease in total impressions in Google Search Console, while clicks and average rankings remained unaffected. What caused this data shift (Digicobweb, 2026)?",
    [
      "Google penalized all websites using responsive design templates.",
      "Google deprecated support for the legacy #=100 search scraping parameter, eliminating automated rank-checker scraping bot impressions and resetting data to reflect clean human search exposure.",
      "Google Search Console stopped tracking impressions originating from mobile devices.",
      "Google Ads absorbed 50% of all organic search placements.",
    ],
    1
  ),
  q(
    "t02-v01-q6",
    "In the Google Search Console interface, how are impressions and clicks from Google's Generative AI features (AI Overviews and AI Mode) accounted for in performance reporting (Balzac: AI, 2026; Digicobweb)?",
    [
      "They are completely hidden from Search Console and cannot be measured.",
      "They are aggregated directly into standard 'Web Search' performance metrics, logging impressions and clicks whenever an AI overview links to or cites your domain.",
      "They are placed in a separate paid subscription report called 'Gemini Insights'.",
      "AI Overviews traffic is reported exclusively in Google Merchant Center.",
    ],
    1
  ),
  q(
    "t02-v01-q7",
    "In the Performance Report's dimensions, what is the primary operational difference between the 'Google Discover' report and the standard 'Search type: Web' report (Google Help; Seer Interactive)?",
    [
      "Web Search is for mobile devices, while Discover is exclusively for desktop computers.",
      "Web Search reflects user-initiated, query-driven intent (the user typed a keyword), whereas Discover reflects predictive, query-less content pushed to mobile users based on algorithmic interest graphs.",
      "Google Discover requires paying an entry advertising fee to Google.",
      "Discover data is updated once a year, while Web Search updates daily.",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "An SEO analyst inspects the GSC Performance report and discovers a high-value commercial guide ranking at Average Position 5.2 with 40,000 monthly impressions, but generating only 600 clicks (1.5% CTR, where page-one benchmark is ~5.0%). How should the team optimize this asset (Ethoseo; Digicobweb)?",
    [
      "Delete the guide and start over from scratch under a new URL.",
      "Execute a CTR metadata repair: rewrite the title tag to front-load primary target keywords within 50–55 characters, author an action-oriented meta description matching user search intent, and implement Schema markup for rich snippets.",
      "Submit a URL removal request inside Google Search Console.",
      "Block the page in robots.txt so Google stops showing it in search results.",
    ],
    1
  ),
  q(
    "t02-v01-q9",
    "When comparing performance across the 'Devices' dimension tab in GSC, an analyst notes that a product page achieves Position 2.2 on both Desktop and Mobile, but exhibits a 19.0% CTR on Desktop versus only 6.5% on Mobile. What is the most probable technical explanation (Digicobweb, 2026; Sudip Bishwokarma)?",
    [
      "Mobile searchers are legally prevented from clicking on position 2 results.",
      "The page title tag is too long (>55 characters) and gets truncated on smaller mobile screens, or mobile SERP layout features (e.g., AI Overviews, image carousels) push the organic result below the mobile fold.",
      "Mobile search data in Search Console is simulated and inaccurate.",
      "The website has been blacklisted on cellular networks.",
    ],
    1
  ),
  q(
    "t02-v01-q10",
    "What historical data retention window does the Google Search Console web interface provide for performance reporting (Performance report Help; DadSEO)?",
    [
      "30 days only",
      "Up to 16 months of rolling daily historical data.",
      "Exactly 10 years",
      "Unlimited lifetime data with zero expiration.",
    ],
    1
  ),
];

const PR_CORE = [
  q(
    "t02-v02-q1",
    "In Google Search Console telemetry methodology (What are impressions, position, and clicks? - Google Help; Whiteseo), Query 1 returns your domain at positions 2, 4, and 6 on the SERP, while Query 2 returns your domain at positions 3, 5, and 9. What is the calculated Average Position reported in the Performance chart across these two queries?",
    [
      "Average Position = 4.8",
      "Average Position = 2.5, because Google takes the topmost position occupied by any link to your property for each query (position 2 for Query 1, position 3 for Query 2) and averages those topmost values",
      "Average Position = 1.0, because position 2 is rounded up to position 1",
      "Average Position = 6.0, representing the median position",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "In GSC data aggregation heuristics (Dimensions and data groupings - Google Help; Whiteseo; Balzac: AI), why does summing impressions across all individual rows in the 'Pages' tab mathematically exceed the total impressions displayed on the main property chart?",
    [
      "The Pages tab includes paid Google Ads impressions while the main chart excludes them.",
      "Under property-level aggregation (the main chart), if multiple URLs from the same domain appear on a single search results page, they are counted as 1 single impression; under page-level grouping (the Pages tab), each individual URL receives 1 impression, causing the sum of page impressions to exceed property totals.",
      "The Pages tab includes impressions from desktop computers only.",
      "The discrepancy is caused by time-zone rounding errors in Google Cloud servers.",
    ],
    1
  ),
  q(
    "t02-v02-q3",
    "When analyzing position placeholders on a Google SERP (What are impressions, position, and clicks? - Google Help; HubSpot), why does a carousel of refined Google searches (e.g., related query carousels) or a block of Google Ads not push down the organic position number of elements below it?",
    [
      "Every single word displayed on the search page occupies an independent position.",
      "Only elements that contain at least one link leading outside of Google Search to an external website (non-query-refinement links) occupy a position; query refinement carousels and ad blocks do not occupy position placeholders and do not affect position numbering.",
      "Position is determined strictly by the alphabetical order of the domain name.",
      "Google Ads always occupy negative position numbers (-1, -2)",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "When comparing Google Search Console Clicks with Google Analytics 4 (GA4) Sessions for organic search (Using Search Console and Google Analytics Data for SEO - Google Developers), why can a website record 1,000 GSC clicks but only 750 GA4 organic sessions?",
    [
      "GA4 only tracks users who purchase products on the website.",
      "GSC logs the click instantly on Google's servers before the user reaches the site, whereas GA4 requires page load, JavaScript execution, and cookie consent; users bouncing during page load, on slow connections, or using ad/tracker blockers register a GSC click but no GA4 session.",
      "GSC counts impressions as clicks when CTR is below 1%",
      "GA4 deletes organic sessions originating from mobile devices.",
    ],
    1
  ),
  q(
    "t02-v02-q5",
    "In GSC troubleshooting (Troubleshooting data discrepancies - Google Help; Whiteseo), why does summing the clicks across all rows in the Queries tab in the table add up to less than the 'Total Clicks' shown on the top-level chart?",
    [
      "The Queries tab deletes queries that contain numbers or punctuation.",
      "Tables display a maximum of 1,000 rows, and Google omits rare queries searched a very small number of times ('anonymized queries') from the query table to protect user privacy, while keeping them in the chart totals.",
      "Clicks from desktop computers are excluded from the Queries tab.",
      "The chart total includes clicks from competitor websites.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "In date and time zone processing (Dimensions and data groupings - Google Help; Troubleshooting data discrepancies), what time zone does Google Search Console use to process and label daily search performance data (in all views except the 24-hour view)?",
    [
      "Greenwich Mean Time (GMT / UTC+00:00)",
      "Pacific Time (PT), based in California; GA4 properties configured to different local time zones with large offsets (e.g., IST or AEST) will experience daily date misalignments.",
      "The local time zone of the person currently viewing the report.",
      "Eastern Standard Time (EST / UTC-05:00)",
    ],
    1
  ),
  q(
    "t02-v02-q7",
    "In the Search Console API (Getting your performance data - Google Developers), what is the primary operational distinction between setting aggregationType: 'byProperty' versus aggregationType: 'byPage' in a searchAnalytics.query request?",
    [
      "'byProperty' applies only to WordPress sites, while 'byPage' applies only to Shopify stores.",
      "'byProperty' aggregates metrics at the property domain level (deduplicating multiple page appearances per SERP, ideal for accurate macro counts), whereas 'byPage' groups metrics by individual page URL (essential for page-level auditing and per-page rank evaluation)",
      "'byProperty' deletes all historical data older than 30 days.",
      "'byPage' converts all search queries into uppercase text.",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "When querying the Search Console API for performance logs (Getting your performance data - Google Developers), what is the maximum number of rows returned in a single API response (rowLimit), and how do developers retrieve larger datasets?",
    [
      "rowLimit = 1,000 rows; larger datasets cannot be retrieved via API.",
      "rowLimit = 25,000 rows per request; developers paginate through results by incrementing startRow (e.g., startRow = i * 25000) in a loop until an empty row response is returned.",
      "rowLimit = 1,000,000 rows in a single API call.",
      "The API does not have pagination; it only returns the top 10 rows.",
    ],
    1
  ),
  q(
    "t02-v02-q9",
    "In the Search Appearance dimension (Dimensions and data groupings - Google Help; Getting your performance data), why can't searchAppearance be requested as a column alongside other dimensions like page or query in a single API call?",
    [
      "Search appearance data is copyrighted by external advertising networks.",
      "Search appearance data requires a two-step query process: first querying with searchAppearance as the sole dimension to identify active types, then running a second query filtering by that specific search appearance type with other dimensions.",
      "Search appearance is only available to Google employees.",
      "Search appearance can only be viewed in Google Sheets.",
    ],
    1
  ),
  q(
    "t02-v02-q10",
    "In URL assignment rules (What are impressions, position, and clicks? - Google Help; Dimensions and data groupings), how does Search Console handle performance data when multiple URLs point to what is essentially the same page (such as separate mobile and desktop URLs)?",
    [
      "Search Console creates two separate competing properties and splits the data randomly.",
      "Click, impression, and position data for all URL variations are assigned to the Google-selected Canonical URL, consolidating reporting into a single authoritative URL in the Performance report.",
      "Search Console deletes all performance data for mobile URLs.",
      "Webmasters must manually add mobile clicks to desktop clicks in an external spreadsheet.",
    ],
    1
  ),
];

const PR_HANDS_ON = [
  q(
    "t02-v03-q1",
    "In Lab 1, an SEO analyst sets up a date comparison in GSC: 'Compare last 28 days to previous period'. After the comparison generates differential columns in the table, the analyst sorts the 'Pages' tab by 'Clicks Difference' in ascending order (lowest/most negative numbers at the top). What critical diagnostic insight does this sorting immediately reveal?",
    [
      "It displays the landing pages that achieved the highest percentage increase in social media shares.",
      "It instantly isolates the specific URLs that suffered the steepest absolute decline in organic search clicks over the last month, highlighting emergency targets for technical audits or content refreshes.",
      "It lists all pages that contain broken JavaScript code.",
      "It automatically submits disavow requests for toxic backlinks.",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "In Lab 2, a digital marketing student configures a custom regex query filter: ^(who|what|where|when|why|how)[\\s]. What specific query bucket is this regular expression designed to extract, and how should an SEO team capitalize on it?",
    [
      "It extracts navigational queries typed by users searching for brand login pages.",
      "It extracts informational question queries, enabling the editorial team to craft on-page FAQ blocks, satisfy user search intent, and target Featured Snippets and People Also Ask (PAA) boxes.",
      "It extracts e-commerce transaction queries containing credit card numbers.",
      "It filters out all search traffic coming from mobile smartphones.",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "In Lab 2's brand segmentation exercise, why is using a negative regular expression (Query > Doesn't match regex > .*(brand|brandname|brnd).*) considered superior to simply filtering by 'Queries containing' a competitor's name?",
    [
      "Negative regex automatically deletes competitor websites from Google Search.",
      "It strips out all variations and misspellings of the company's brand name simultaneously, isolating pure non-branded organic acquisition demand to measure true market expansion.",
      "Negative regex is the only filter method supported on Google Chrome.",
      "It guarantees a 100% click-through rate across all remaining queries.",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "In Lab 3, an analyst isolates queries ranking in 'Striking Distance' (Average Position between 4.0 and 9.9) and identifies a high-volume query: 'enterprise crm software' (Position 5.2, 35,000 monthly impressions, but only a 1.6% CTR). The page-one benchmark CTR is 5.0%. What is the proper tactical remediation?",
    [
      "Delete the landing page and publish five duplicate versions.",
      "Execute an organic CTR metadata rewrite: optimize the title tag to front-load the primary target keyword within 50–55 characters, craft an action-oriented meta description matching search intent, and add Schema markup for rich snippets.",
      "Submit an urgent URL removal request in Google Search Console.",
      "Block the page using robots.txt so Google stops reporting low CTR.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "In Lab 4's device parity analysis, an analyst discovers that a core landing page achieves Average Position 2.1 on both Desktop and Mobile, but exhibits an 18.5% CTR on Desktop compared to only 6.2% on Mobile. What is the most probable technical cause?",
    [
      "Mobile searchers are legally prevented from clicking on position 2 results.",
      "The page title tag exceeds 55 characters and gets truncated on smaller mobile viewports, or mobile SERP layout features (e.g., AI Overviews, image carousels) push the organic result below the mobile fold.",
      "Google Search Console data on mobile devices is simulated and inaccurate.",
      "The website has been blacklisted on cellular networks.",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "In Lab 4, an e-commerce publisher evaluates traffic from Google Discover. What visual and technical requirements must the publisher meet to maximize organic visibility and click volume in Discover feeds?",
    [
      "Articles must contain zero images and be formatted entirely in black-and-white text.",
      "Content must feature compelling, high-resolution lead images that are at least 1200px wide, implemented with the max-image-preview:large robots meta tag, and adhere to helpful content standards without clickbait titles.",
      "Publishers must pay a monthly advertising fee directly to Google News.",
      "Discover feeds only show articles published within the last 15 minutes.",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "In Lab 5, an analyst reviews the 'Search Appearance' dimension tab and filters by 'Product Snippets'. What specific quantitative metric uplift is evaluated during this exercise?",
    [
      "The reduction in web server electricity consumption.",
      "The relative Click-Through Rate (CTR) lift delivered by structured schema data (star ratings, price, in-stock badges) compared to standard plain-text blue link snippets.",
      "The total number of customer credit cards processed on the website.",
      "The speed at which Googlebot crawls XML sitemaps.",
    ],
    1
  ),
  q(
    "t02-v03-q8",
    "In Lab 5, a developer attempts to author a Python API script requesting 'searchAppearance' as a dimension alongside 'page' and 'query' in a single API call, but receives an API error. Why is this request rejected (Google Developers)?",
    [
      "The Search Console API does not support search appearance data under any circumstances.",
      "In the Search Console API, searchAppearance cannot be combined directly as a column dimension with other dimensions; developers must use a two-step query: query searchAppearance alone to discover active types, then filter by that specific appearance type while requesting other dimensions.",
      "Developers must pay Google Cloud a $500 fee per searchAppearance request.",
      "The searchAppearance dimension is only available to certified Google Partners.",
    ],
    1
  ),
  q(
    "t02-v03-q9",
    "In Lab 6, a data engineer authors a Python automation script using the Search Console API (searchAnalytics.query). Why does the script incorporate automated pagination by incrementing startRow in a loop (startRow = i * 25000)?",
    [
      "Because the Google API server crashes if startRow is omitted.",
      "Because each API call returns a maximum of 25,000 rows (rowLimit = 25000); pagination loops allow the engineer to extract tens of thousands of long-tail search queries without row truncation.",
      "Because Google charges lower fees for requests that use pagination.",
      "Pagination is legally required by international web standards.",
    ],
    1
  ),
  q(
    "t02-v03-q10",
    "In Lab 6's Looker Studio dashboard setup, why does connecting the native Google Search Console connector with 'Site Impression' aggregation report lower total impression numbers than 'URL Impression' aggregation?",
    [
      "Site Impression aggregation excludes all searches conducted on mobile devices.",
      "Under Site Impression (property-level) aggregation, multiple URLs from the same domain appearing on a single search results page are deduplicated into 1 single impression, whereas URL Impression counts each individual ranking URL separately.",
      "URL Impression aggregation includes paid Google Ads impressions.",
      "The connector experiences data loss when blending with Google Sheets.",
    ],
    1
  ),
];

const PR_PROJECT = [
  q(
    "t02-v04-q1",
    "In digital marketing analytics architecture (About Search Console - Google Help; Digicobweb, 2026; Ethoseo), why is the Google Search Console (GSC) Performance Report considered the single indispensable source of truth for organic pre-click search demand?",
    [
      "Because GSC legally owns all website domains registered with ICANN.",
      "Because GSC records exact human search interactions directly from Google's internal server logs (exact queries, impressions, rankings, CTR), whereas third-party SEO tools rely on external scraper bots, keyword sample panels, and estimated search volumes.",
      "Because GSC automatically eliminates the need for website hosting servers.",
      "Because GSC only displays data for websites that spend at least $10,000 monthly on Google Ads.",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "In GSC telemetry aggregation heuristics (Dimensions and data groupings - Google Help; Whiteseo; Balzac: AI), why does summing impressions across all individual rows in the 'Pages' tab mathematically exceed the total impressions displayed on the main property chart?",
    [
      "The Pages tab includes paid Google Ads impressions while the main chart excludes them.",
      "Under property-level aggregation (the main chart), if multiple URLs from the same domain appear on a single search results page, they are counted as 1 single impression; under page-level grouping (the Pages tab), each individual URL receives 1 impression, causing the sum of page impressions to exceed property totals.",
      "The Pages tab includes impressions from desktop computers only.",
      "The discrepancy is caused by time-zone rounding errors in Google Cloud servers.",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "In Google Search Console telemetry methodology (What are impressions, position, and clicks? - Google Help; Whiteseo), Query 1 displays your site at positions 2, 4, and 6 on the SERP, while Query 2 displays your site at positions 3, 5, and 9. What is the calculated Average Position reported across these two queries?",
    [
      "Average Position = 4.8",
      "Average Position = 2.5, because Google takes the topmost position occupied by any link to your property for each query (position 2 for Query 1, position 3 for Query 2) and calculates the arithmetic mean of those topmost values",
      "Average Position = 1.0, because position 2 is rounded up to position 1",
      "Average Position = 6.0, representing the median position",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "When analyzing position placeholders on a Google SERP (What are impressions, position, and clicks? - Google Help; HubSpot), why does an interactive carousel of refined searches (e.g., related query suggestions) or a block of Google Ads not push down the organic position number of elements below it?",
    [
      "Every single word displayed on the search page occupies an independent position.",
      "Only elements that contain at least one link leading outside of Google Search to an external website (non-query-refinement links) occupy a position placeholder; internal query refinement carousels and ad blocks do not occupy positions and do not alter organic ranking values.",
      "Position is determined strictly by the alphabetical order of the domain name.",
      "Google Ads always occupy negative position numbers (-1, -2)",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "When reconciling Google Search Console Clicks with Google Analytics 4 (GA4) Sessions for organic search (Using Search Console and Google Analytics Data for SEO - Google Developers), why can a website record 1,000 GSC clicks but only 720 GA4 organic sessions?",
    [
      "GA4 only tracks users who purchase products on the website.",
      "GSC logs the click instantly on Google's servers before the user reaches the site, whereas GA4 requires page load, JavaScript execution, and cookie consent; users bouncing during page load, on slow mobile connections, or using ad/tracker blockers register a GSC click but no GA4 session.",
      "GSC counts impressions as clicks when CTR is below 1%",
      "GA4 deletes organic sessions originating from mobile devices.",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "In date and time zone processing (Dimensions and data groupings - Google Help; Troubleshooting data discrepancies), what time zone does Google Search Console use to process and label daily search performance data (in all views except the 24-hour view)?",
    [
      "Greenwich Mean Time (GMT / UTC+00:00)",
      "Pacific Time (PT), based in California; GA4 properties configured to different local time zones with large offsets (e.g., IST or AEST) will experience daily date misalignments.",
      "The local time zone of the person currently viewing the report.",
      "Eastern Standard Time (EST / UTC-05:00)",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "In advanced query segmentation (30 Search Console Regex Patterns for SEO Analysis - Screpy; Aubrey Yung), why is authoring a negative regular expression (Query > Doesn't match regex > .*(brand|brandname|brnd).*) essential for assessing true SEO performance?",
    [
      "Negative regex automatically deletes competitor websites from Google Search.",
      "It eliminates all branded navigational queries and common misspellings simultaneously, isolating pure non-branded organic acquisition demand to measure genuine market expansion and SEO reach.",
      "Negative regex is the only filter method supported on Google Chrome.",
      "It guarantees a 100% click-through rate across all remaining queries.",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "In the 'Striking Distance Opportunity Matrix' (DadSEO, 2026; Semrush, 2026), an analyst identifies a commercial guide ranking at Average Position 5.4 with 35,000 monthly impressions and a 1.7% CTR (benchmark is ~5.0%). How should the team optimize this asset?",
    [
      "Immediately delete the guide and republish it under a new domain name.",
      "Execute a CTR metadata repair: rewrite the title tag to front-load primary target keywords within 50–55 characters, author an action-oriented meta description matching user search intent, and implement Schema markup for rich snippets.",
      "Submit a URL removal request inside Google Search Console.",
      "Block the page in robots.txt so Google stops showing it in search results.",
    ],
    1
  ),
  q(
    "t02-v04-q9",
    "When analyzing the 'Search Appearance' dimension tab in GSC (Dimensions and data groupings - Google Help), what quantitative impact do rich results such as 'Product Snippets' and 'Merchant Listings' typically have on organic performance?",
    [
      "They reduce web server CPU usage by 50%",
      "They enhance SERP visual prominence with star ratings, pricing, and in-stock badges, typically delivering a 20% to 50% relative Click-Through Rate (CTR) lift over standard plain text blue link snippets.",
      "They permanently remove all Google Ads from search results.",
      "They only function when users search using voice assistants.",
    ],
    1
  ),
  q(
    "t02-v04-q10",
    "In enterprise big data SEO architecture (Getting your performance data - Google Developers; DadSEO), why do enterprise organizations configure automated Search Console API pipelines and BigQuery bulk exports?",
    [
      "Because the Google API server crashes if automated pipelines are not used.",
      "To overcome native GSC web UI limits (the 1,000-row export cap and 16-month data purge), utilizing paginated API queries up to 25,000 rows per request (rowLimit=25000) and streaming un-truncated search logs to BigQuery for permanent multi-year warehousing.",
      "Because BigQuery export is required to verify ownership of a website in GSC.",
      "It eliminates all monthly server hosting costs for the website.",
    ],
    1
  ),
];

export const GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE2_QUIZZES = {
  "t02-v01": PR_INTRO,
  "t02-v02": PR_CORE,
  "t02-v03": PR_HANDS_ON,
  "t02-v04": PR_PROJECT,
};

const IC_INTRO = [
  q(
    "t03-v01-q1",
    "In technical search engine optimization (Page indexing report - Search Console Help; Google Explains How to Use Search Console's Index Coverage Report), why is the Index Coverage (Page Indexing) report considered the foundational prerequisite for organic search performance?",
    [
      "Because Search Console legally owns all registered website domain names.",
      "Because a webpage cannot rank or generate organic impressions on Google unless it is first successfully crawled, rendered, and stored in Google's search index; the Coverage report provides direct transparency into which pages are indexed versus blocked.",
      "Because the Index Coverage report automatically pays website owners for every page indexed.",
      "Because it is the only tool that allows webmasters to delete competitor websites.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "In the Google Search Console Index Coverage report, what are the four primary top-level status categories used to classify all discovered website URLs (Index coverage status in Search Console - Google Training; Onely)?",
    [
      "High, Medium, Low, and Critical",
      "Error (red), Valid with warnings (yellow), Valid / Indexed (green), and Excluded / Not indexed (grey)",
      "Paid, Organic, Direct, and Referral",
      "Desktop, Mobile, Tablet, and Smart TV",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "In the Index Coverage report, what is the critical technical distinction between 'Discovered – currently not indexed' and 'Crawled – currently not indexed' (Discovered, Currently Not Indexed; Rank Math; Emergent)?",
    [
      "'Discovered' applies only to WordPress sites, while 'Crawled' applies only to Shopify stores.",
      "'Discovered' means Google knows the URL exists but has postponed crawling it (often due to host server load limits, crawl budget constraints, or low internal linking), whereas 'Crawled' means Googlebot successfully fetched and rendered the page but deliberately decided not to index it due to content quality, thinness, or duplication.",
      "'Crawled' indicates a manual webspam penalty, while 'Discovered' indicates a server hardware crash.",
      "There is no technical distinction; both terms are synonyms used randomly by Google.",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "An SEO auditor discovers that 250 high-priority product pages are flagged with the Error status: 'Submitted URL marked noindex'. What architectural conflict does this error signify (All Google Search Console Indexing Statuses Explained - IndexProbe; Conductor)?",
    [
      "The website server has exceeded its monthly bandwidth limit.",
      "An XML sitemap submitted to Google explicitly requests that these URLs be indexed, but the actual HTML source code of the pages contains a conflicting tag or X-Robots-Tag HTTP header instructing Google not to index them.",
      "The URLs are blocked by Cloudflare's security firewall.",
      "The website has been permanently removed from Google Search.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "While investigating excluded URLs in GSC, an analyst observes 400 URLs categorized under 'Soft 404'. What technical mechanism causes a Soft 404, and how should it be remediated (Search Console Help; Supple Digital; Artlogic Support)?",
    [
      "The server power supply has failed; fix by replacing the physical hardware.",
      "The web server returns an HTTP 200 OK success header, but Google's Web Rendering Service evaluates the page as empty, thin, or an error page; fix by configuring the server to return a genuine HTTP 404 or 410 Gone status code, or adding substantive commercial content.",
      "The page contains more than 10 internal links; fix by removing all links.",
      "The page is blocked by a robots.txt rule; fix by deleting robots.txt.",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "In the Page Indexing report, how should a digital marketer evaluate 1,200 URLs flagged under 'Alternate page with proper canonical tag' (Emergent; Onely; Search Engine Journal)?",
    [
      "As a catastrophic emergency requiring immediate rollback of the entire website.",
      "As healthy, expected technical behavior where Google successfully recognized an intentional canonical directive (e.g., mobile m. URLs, desktop variants, or tracking parameters), correctly channeling indexing equity to the master canonical page.",
      "As evidence that the website has been hacked by third-party malware.",
      "As a manual action penalty issued by Google's webspam team.",
    ],
    1
  ),
  q(
    "t03-v01-q7",
    "If an enterprise e-commerce website experiences a sudden spike in 'Server error (5xx)' in the Coverage report, what underlying technical issue is occurring (Conductor; The MAD, 2026)?",
    [
      "Google has changed its company name",
      "Googlebot encountered server crashes, database connection pool exhaustion, PHP execution timeouts, or CDN gateway connection drops (e.g., HTTP 500, 502, 503) that prevented it from accessing and crawling pages.",
      "The website visitors are using outdated web browsers.",
      "The website has too many social media followers.",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "While auditing a cornerstone article using GSC's URL Inspection Tool, an SEO specialist finds that the 'Google-Selected Canonical' differs from the 'User-Declared Canonical.' What does this diagnostic signal reveal (URL Inspection tool Help; Semrush, 2026)?",
    [
      "The domain registration has expired and must be renewed.",
      "Googlebot determined that the tested page is near-identical or duplicate to another URL, overriding the webmaster's declared rel='canonical' tag and selecting a different authoritative URL to index.",
      "The website must immediately be submitted to the Google Disavow Links tool.",
      "The page is legally prohibited from using HTML heading tags.",
    ],
    1
  ),
  q(
    "t03-v01-q9",
    "After web developers deploy a technical fix to eliminate a site-wide 5xx server error, what is the proper operational procedure to notify Google and monitor resolution inside Search Console (Google Training; Conductor; Search Engine Journal)?",
    [
      "Send an email to Google customer support and wait 6 months.",
      "Open the specific error details page in the Index Coverage report and click 'Validate Fix'; Googlebot will initiate priority recrawling of affected sample URLs and update the validation status from 'Started' to 'Passed'.",
      "Delete the entire Search Console property and create a new one.",
      "Post the fixed URLs on Twitter 100 times",
    ],
    1
  ),
  q(
    "t03-v01-q10",
    "At the top of the Index Coverage report, what operational advantage does switching the sitemaps dropdown filter from 'All known pages' to 'All submitted pages' provide (Page indexing report Help; Supple Digital)?",
    [
      "It displays all Google Ads keywords used by competitors.",
      "It filters out legacy, orphan, and historical URLs, isolating indexing health strictly to the active, priority commercial URLs that the marketing team explicitly submitted via XML sitemaps.",
      "It automatically encrypts the website with an SSL certificate.",
      "It eliminates all monthly web hosting expenses.",
    ],
    1
  ),
];

const IC_CORE = [
  q(
    "t03-v02-q1",
    "In crawl budget economics (Google Search Technical Requirements; Arkay Apps; Lucien Solutions, 2026), what determines a website's 'Hostload Limit' (Crawl Capacity), and how does Googlebot adjust its crawling behavior when server latency increases?",
    [
      "The Hostload Limit is set by the website's domain registrar and can never be changed.",
      "It is determined dynamically by the hosting server's responsiveness (TTFB) and HTTP 5xx error rates; if server response times slow down or 5xx errors increase, Googlebot automatically throttles down its simultaneous connections to avoid crashing the server.",
      "Googlebot increases crawl speed by 500% when a server experiences downtime.",
      "The Hostload Limit is based strictly on the number of social media followers the website owns.",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "In the Index Coverage report (Page indexing report - Search Console Help; Rank Math), an analyst observes 5,000 URLs under 'Discovered – currently not indexed' and 2,000 URLs under 'Crawled – currently not indexed'. What fundamental architectural difference separates these two categories?",
    [
      "'Discovered' URLs are WordPress pages, while 'Crawled' URLs are Shopify pages.",
      "For 'Discovered' URLs, Google knows the URL exists but postponed fetching it (due to crawl capacity/hostload limits or deep internal link depth), whereas for 'Crawled' URLs, Googlebot fetched and rendered the page code but deliberately rejected indexing it due to content quality, thinness, or duplication.",
      "'Crawled' indicates a manual spam penalty, while 'Discovered' indicates an SSL security certificate error.",
      "There is no technical difference; both terms are used interchangeably by Googlebot.",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "In technical search audits (Soft 404 Errors: What They Mean And How To Fix Them; Search Console Help), why does Google classify a URL that responds with an HTTP 200 OK header as a 'Soft 404' error?",
    [
      "Because the website server has experienced a power outage.",
      "Because Googlebot's Web Rendering Service analyzes the rendered DOM and detects that the page content is empty, missing, displays an error message (e.g., '0 products found', 'Out of stock'), or contains thin placeholder text despite the 200 OK header.",
      "Because the page contains more than three image files.",
      "Because the webmaster forgot to submit an XML sitemap to Google.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "While auditing an enterprise catalog in GSC, an SEO analyst discovers the status: 'Duplicate, Google chose different canonical than user.' What underlying algorithmic mechanism causes Google to override the user-declared rel='canonical' tag (URL Inspection tool Help; Onely)?",
    [
      "The website domain name has expired",
      "The canonical tag is treated as an advisory hint, not an absolute directive; Google's clustering algorithms determined that external signals (internal link anchor text, XML sitemap inclusion, redirects, or near-identical body text) point more strongly to an alternative master URL.",
      "The website has been infected by cryptocurrency mining malware.",
      "The user-declared canonical tag was written in uppercase letters.",
    ],
    1
  ),
  q(
    "t03-v02-q5",
    "In robots directives governance (Blocked by robots.txt vs Indexed, Though Blocked | Onely), why can a URL that is disallowed in robots.txt still appear in Google search results with the status 'Indexed, though blocked by robots.txt'?",
    [
      "Google ignores all robots.txt files on websites that use HTTPS.",
      "A disallow rule in robots.txt prevents Googlebot from crawling/fetching the page content, but it does NOT prevent Google from indexing the URL if external links or internal anchor text point to it; Google simply indexes the URL without descriptive page text.",
      "The URL was submitted by a competitor in Google Search Console.",
      "The robots.txt file was created in Microsoft Word.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "If a webmaster wants to permanently ensure that a private staging page is completely excluded from Google Search results, why is adding 'Disallow: /staging/' in robots.txt considered an anti-pattern (Blocked by robots.txt vs Indexed, Though Blocked | Onely; Search Console Help)?",
    [
      "Because robots.txt files are legally public documents.",
      "Because blocking the page in robots.txt prevents Googlebot from crawling the page to read the tag; if external links exist, the page can still be indexed as 'Indexed, though blocked'. The correct approach is allowing crawl access while serving a noindex tag.",
      "Because robots.txt only applies to desktop computers, not mobile devices.",
      "Because disallow rules slow down server database operations.",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "In the Index Coverage report, how does Google treat URLs flagged under 'Duplicate without user-selected canonical' (Page indexing report Help; Rank Math)?",
    [
      "Google permanently blacklists the entire website from the search index.",
      "Google identifies a set of duplicate URLs where the webmaster failed to specify a rel='canonical' tag; Google's algorithms choose one URL as the canonical version to index, and exclude all other duplicates.",
      "Google automatically generates a 301 redirect between the pages.",
      "Google charges a $10 fee for every duplicate URL identified.",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "According to Google Search Central technical guidelines (Google Search Technical Requirements), what are the maximum file size and URL count limits for a single uncompressed XML sitemap file?",
    [
      "1,000 URLs or 1MB uncompressed",
      "50,000 URLs or 50MB uncompressed; sites exceeding these limits must split their URLs across multiple sitemap files referenced inside a sitemap index file (sitemap_index.xml)",
      "1,000,000 URLs or 500MB uncompressed",
      "There are no limits; a single sitemap can contain unlimited URLs.",
    ],
    1
  ),
  q(
    "t03-v02-q9",
    "An e-commerce engineering team observes that thousands of newly published product pages remain stuck in 'Discovered – currently not indexed' for months. What internal architectural remediation directly targets the root cause of this bottleneck (Arkay Apps; Lucien Solutions, 2026)?",
    [
      "Changing the font color on all product pages to dark blue.",
      "Optimizing internal link hierarchy by reducing click depth (ensuring core products are reachable within <= 3 clicks from the homepage), featuring new products on category hubs, and reducing server TTFB under 200ms to lift crawl capacity.",
      "Deleting all customer reviews from the website.",
      "Blocking all image files in robots.txt",
    ],
    1
  ),
  q(
    "t03-v02-q10",
    "In Google Search Console, what operational requirement must be satisfied before clicking 'Validate Fix' on an error state such as 'Submitted URL marked noindex' (Google Training; Conductor; Page indexing report Help)?",
    [
      "The website owner must verify their identity using a passport.",
      "The engineering fix must already be fully deployed in production across all affected URLs (e.g., removing the noindex tag or removing the URLs from the XML sitemap); Googlebot will immediately crawl a sample of URLs to verify that the error no longer occurs before initiating a broader validation pass.",
      "The website must spend at least $1,000 on Google Ads.",
      "The Search Console property must be deleted and re-created.",
    ],
    1
  ),
];

const IC_HANDS_ON = [
  q(
    "t03-v03-q1",
    "In Lab 1, a digital marketing student audits an enterprise website with over 50,000 discovered URLs. Why does the lab instructor require the student to switch the Page Indexing report dropdown from 'All known pages' to 'All submitted pages' before beginning error triage?",
    [
      "Because 'All known pages' deletes historical search analytics data.",
      "Because 'All submitted pages' filters out legacy redirected URLs, untracked tracking parameters, and accidental orphan pages, isolating indexing errors strictly to the core commercial URLs that the business explicitly wants indexed via XML sitemaps.",
      "Because 'All known pages' is only supported on mobile devices.",
      "Because switching to 'All submitted pages' automatically ranks all pages in Position 1",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "In Lab 2, an SEO engineer investigates a sudden spike of 300 URLs under 'Server error (5xx)'. When executing a terminal cURL command simulating Googlebot (curl -I -A 'Googlebot' [URL]), the server returns HTTP 503 Service Unavailable. What underlying technical failure does this indicate?",
    [
      "The website visitors forgot to install an ad-blocker.",
      "The hosting web server, database, or backend application is crashing, timing out, or temporarily overloaded under Googlebot's simultaneous request load, preventing Googlebot from fetching the page code.",
      "The website domain name has been seized by the government.",
      "The website has been permanently blacklisted for copyright infringement.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "In Lab 2, an e-commerce catalog has 150 primary category pages flagged with the Error status: 'Submitted URL marked noindex'. How should the technical SEO team resolve this conflict?",
    [
      "Leave the noindex tag in place and delete the categories from the website navigation.",
      "Remove the tag or X-Robots-Tag HTTP response header from the category template in production, and verify that the XML sitemap continues to submit the URLs.",
      "Block all category URLs using a Disallow directive in robots.txt.",
      "Redirect all 150 category pages to the website homepage.",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "In Lab 3, an analyst exports 500 URLs categorized under 'Soft 404'. 350 of these URLs are discontinued products that have zero remaining inventory and no historical search impressions or backlinks. What is the correct engineering fix?",
    [
      "Keep returning HTTP 200 OK and display a 'Product Not Found' message.",
      "Configure the web server or CMS to return a genuine HTTP 404 Not Found or HTTP 410 Gone status code, explicitly signaling to Googlebot that the page is permanently dead.",
      "Redirect all 350 dead product pages simultaneously to the homepage.",
      "Add 10,000 words of Lorem Ipsum filler text to each product page.",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "In Lab 3, 50 of the discontinued product URLs flagged as Soft 404 possess valuable external editorial backlinks from major news publications. How should the team treat these specific URLs differently from zero-value dead pages?",
    [
      "Configure the server to return an HTTP 500 error.",
      "Implement permanent 301 redirects mapping each high-value dead product directly to its closest relevant live category page or exact replacement product model, preserving accumulated backlink PageRank equity.",
      "Block the URLs using robots.txt so Google cannot find them.",
      "Submit a legal DMCA takedown request to Google.",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "In Lab 4, a developer uses the URL Inspection Tool to debug a client-side JavaScript landing page. When clicking 'View Crawled Page > HTML', the developer observes that critical commercial product text is missing from the rendered DOM. What does this diagnostic signal reveal?",
    [
      "Googlebot's Web Rendering Service (WRS) failed to execute client-side JavaScript (or encountered an execution timeout/exception), causing Google to index a thin or empty page.",
      "The website hosting server has run out of physical disk space.",
      "The website developer forgot to install an SSL security certificate.",
      "This is normal expected behavior; Google never executes JavaScript.",
    ],
    0
  ),
  q(
    "t03-v03-q7",
    "In Lab 4, after deploying a substantive content expansion and schema markup update on an existing commercial page, what is the proper operational protocol to notify Google immediately?",
    [
      "Call Google corporate headquarters by phone.",
      "Enter the URL into the URL Inspection tool, click 'Test Live URL' to verify that the live DOM renders properly, and click 'Request Indexing' to submit the URL to Googlebot's priority recrawl queue.",
      "Delete the URL and republish it under a completely new permalink slug.",
      "Post the link 50 times on social media to attract web spiders.",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "In Lab 5, an analyst investigates URLs flagged as 'Duplicate, Google chose different canonical than user'. The inspected URL (https://example.com/shoes) declares itself as canonical, but Google selects https://example.com/footwear as canonical. What diagnostic step identifies why Google overrode the tag?",
    [
      "Check the website's favicon image file format.",
      "Audit the site's internal link graph, navigation menus, and XML sitemaps to verify whether internal links predominantly point to /footwear rather than /shoes, or if /footwear possesses stronger external backlink equity and identical text.",
      "Verify whether the domain registrar supports DNSSEC.",
      "Change the website language from English to Spanish.",
    ],
    1
  ),
  q(
    "t03-v03-q9",
    "In Lab 6, an enterprise website publishes 120,000 product pages. How must the technical architecture team structure its XML sitemaps to adhere to official Google technical requirements (Google Search Technical Requirements)?",
    [
      "Place all 120,000 URLs in a single massive sitemap.xml file.",
      "Split the URLs across multiple sitemap files containing no more than 50,000 URLs and 50MB uncompressed each (e.g., sitemap1.xml, sitemap2.xml, sitemap3.xml), and assemble them under a single master sitemap_index.xml file submitted to GSC.",
      "Compress all URLs into a password-protected ZIP archive.",
      "Submit individual URLs one by one through the URL Inspection tool.",
    ],
    1
  ),
  q(
    "t03-v03-q10",
    "In Lab 6, after developers eliminate a site-wide 5xx server error in production, the SEO lead opens the error report in GSC and clicks 'Validate Fix'. What occurs next in the Google Search Console validation lifecycle (How long does it take for index coverage issues validation - Google Help)?",
    [
      "The issue status immediately changes to 'Passed' within 5 seconds without Googlebot checking.",
      "Googlebot performs an immediate quick check on a sample of URLs; if they pass, the status changes to 'Started', and Googlebot progressively recrawls the remaining affected URLs over 1 to 2 weeks before finally updating the state to 'Passed'.",
      "The entire website is suspended from search for 30 days during review.",
      "Google sends a certified paper letter to the company's physical address.",
    ],
    1
  ),
];

const IC_PROJECT = [
  q(
    "t03-v04-q1",
    "In technical search engine optimization (Page indexing report - Search Console Help; Google Explains How to Use Index Coverage), why is the Index Coverage report considered the absolute prerequisite for organic search traffic generation?",
    [
      "Because GSC legally owns all website domains registered with ICANN.",
      "Because a webpage cannot rank, appear in AI Overviews, or earn organic search impressions unless Google successfully fetches, renders, and stores it in the search index; the Coverage report provides first-party transparency into which pages are indexed versus blocked.",
      "Because the Index Coverage report automatically pays website owners for every page indexed.",
      "Because it is the only tool that allows webmasters to delete competitor websites.",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "In the Google Search Console Page Indexing report, what operational advantage does switching the sitemaps dropdown filter from 'All known pages' to 'All submitted pages' provide (Page indexing report Help; Conductor)?",
    [
      "It displays all Google Ads keywords used by competitors.",
      "It filters out legacy redirected URLs, untracked tracking parameters, and accidental orphan pages, isolating indexing errors strictly to the core commercial URLs that the business explicitly submitted via XML sitemaps.",
      "It automatically encrypts the website with an SSL security certificate.",
      "It eliminates all monthly web hosting expenses.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "In the Index Coverage report, what is the critical architectural distinction between 'Discovered – currently not indexed' and 'Crawled – currently not indexed' (Discovered, Currently Not Indexed; Rank Math; Emergent)?",
    [
      "'Discovered' applies only to WordPress sites, while 'Crawled' applies only to Shopify stores.",
      "'Discovered' means Google knows the URL exists but postponed crawling it (due to host server load limits, crawl budget constraints, or low internal linking), whereas 'Crawled' means Googlebot successfully fetched and rendered the page code but deliberately decided not to index it due to content quality, thinness, or duplication.",
      "'Crawled' indicates a manual webspam penalty, while 'Discovered' indicates a server hardware crash.",
      "There is no technical distinction; both terms are synonyms used randomly by Google.",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "An SEO auditor discovers that 200 primary product pages are flagged with the Error status: 'Submitted URL marked noindex'. What architectural conflict does this error signify (All Google Search Console Indexing Statuses Explained - IndexProbe; Conductor)?",
    [
      "The website server has exceeded its monthly bandwidth limit.",
      "An XML sitemap submitted to Google explicitly requests that these URLs be indexed, but the actual HTML source code of the pages contains a conflicting tag or X-Robots-Tag HTTP header instructing Google not to index them.",
      "The URLs are blocked by Cloudflare's security firewall.",
      "The website has been permanently removed from Google Search.",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "While investigating excluded URLs in GSC, an analyst observes 450 URLs categorized under 'Soft 404'. What technical mechanism causes a Soft 404, and how should it be remediated (Search Console Help; Supple Digital; Artlogic Support)?",
    [
      "The server power supply has failed; fix by replacing the physical hardware.",
      "The web server returns an HTTP 200 OK success header, but Google's Web Rendering Service evaluates the page as empty, thin, or an error page (e.g., 'Out of stock', '0 products found'); fix by configuring the server to return a genuine HTTP 404 or 410 Gone status code, or adding substantive commercial content.",
      "The page contains more than 10 internal links; fix by removing all links.",
      "The page is blocked by a robots.txt rule; fix by deleting robots.txt.",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "In the Page Indexing report, how should a digital marketer evaluate 1,500 URLs flagged under 'Alternate page with proper canonical tag' (Emergent; Onely; Search Engine Journal)?",
    [
      "As a catastrophic emergency requiring immediate rollback of the entire website.",
      "As healthy, expected technical behavior where Google successfully recognized an intentional canonical directive (e.g., mobile m. URLs, desktop variants, or tracking parameters), correctly channeling indexing equity to the master canonical page.",
      "As evidence that the website has been hacked by third-party malware.",
      "As a manual action penalty issued by Google's webspam team.",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "In robots directives governance (Blocked by robots.txt vs Indexed, Though Blocked | Onely), why can a URL that is disallowed in robots.txt still appear in Google search results with the status 'Indexed, though blocked by robots.txt'?",
    [
      "Google ignores all robots.txt files on websites that use HTTPS.",
      "A disallow rule in robots.txt prevents Googlebot from crawling/fetching the page content, but it does NOT prevent Google from indexing the URL if external links or internal anchor text point to it; Google simply indexes the URL without descriptive page text.",
      "The URL was submitted by a competitor in Google Search Console.",
      "The robots.txt file was created in Microsoft Word.",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "While auditing a cornerstone article using GSC's URL Inspection Tool, an SEO specialist finds that the 'Google-Selected Canonical' differs from the 'User-Declared Canonical.' What does this diagnostic signal reveal (URL Inspection tool Help; Semrush, 2026)?",
    [
      "The domain registration has expired and must be renewed.",
      "Googlebot determined that the tested page is near-identical or duplicate to another URL, overriding the webmaster's declared rel='canonical' tag because external signals (internal link anchor text, XML sitemap inclusion, redirects) point more strongly to an alternative master URL.",
      "The website must immediately be submitted to the Google Disavow Links tool.",
      "The page is legally prohibited from using HTML heading tags.",
    ],
    1
  ),
  q(
    "t03-v04-q9",
    "According to Google Search Central technical guidelines (Google Search Technical Requirements), what are the maximum file size and URL count limits for a single uncompressed XML sitemap file?",
    [
      "1,000 URLs or 1MB uncompressed",
      "50,000 URLs or 50MB uncompressed; sites exceeding these limits must split their URLs across multiple sitemap files referenced inside a master sitemap index file (sitemap_index.xml)",
      "1,000,000 URLs or 500MB uncompressed",
      "There are no limits; a single sitemap can contain unlimited URLs.",
    ],
    1
  ),
  q(
    "t03-v04-q10",
    "An SEO agency presents a 90-day technical indexing recovery roadmap to an executive leadership team. How should the execution phases be structured across three 30-day operating horizons?",
    [
      "Days 1–30: Purchasing automated backlinks; Days 31–60: Spamming competitor forums; Days 61–90: Deleting dead pages.",
      "Days 1–30: P0 Triage & Sitemaps (All submitted pages slicing, 5xx server fixes, rogue noindex removal, sitemap chunking); Days 31–60: Soft 404 & Canonical Triage (HTTP 404/410 enforcement, 301 backlink redirects, internal link anchor alignment); Days 61–90: Crawl Budget & Quality Optimization (crawl waste pruning, depth <= 3 clicks, thin content enrichment, validation tracking to 'Passed')",
      "Days 1–30: Brainstorming; Days 31–60: Waiting for crawl; Days 61–90: Final report.",
      "All tasks should be completed on day 1 with zero ongoing monitoring.",
    ],
    1
  ),
];

export const GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE3_QUIZZES = {
  "t03-v01": IC_INTRO,
  "t03-v02": IC_CORE,
  "t03-v03": IC_HANDS_ON,
  "t03-v04": IC_PROJECT,
};

const CWV_INTRO = [
  q(
    "t04-v01-q1",
    "In Google Search ranking architecture and modern web performance engineering (Understanding Core Web Vitals and Google search results; web.dev), what is the official role of Core Web Vitals (CWV)?",
    [
      "Core Web Vitals replace relevant page content as the single deciding factor for ranking #1 on Google.",
      "Core Web Vitals are a foundational set of user-centric field metrics evaluating page loading, interactivity, and visual stability, serving as an official Page Experience ranking signal and an algorithmic tiebreaker among similarly relevant pages.",
      "Core Web Vitals only apply to websites built on Google Cloud Platform.",
      "Core Web Vitals are an optional paid feature inside Google Ads.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "As of 2024–2026, which three specific metrics officially constitute Google's Core Web Vitals (Core Web Vitals - web.dev; Interaction to Next Paint - web.dev)?",
    [
      "Time to First Byte (TTFB), First Contentful Paint (FCP), and Speed Index.",
      "Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS)",
      "Bounce Rate, Average Session Duration, and Pages per Session.",
      "Domain Authority (DA), URL Rating (UR), and Total Backlinks.",
    ],
    1
  ),
  q(
    "t04-v01-q3",
    "What is the target threshold and statistical evaluation standard for a website to achieve a 'Good' score on Largest Contentful Paint (LCP) (Optimize Largest Contentful Paint - web.dev; Digital Vidya)?",
    [
      "LCP must render within 10 seconds for at least 50% of visits",
      "The largest content element must render within 2.5 seconds or less for at least 75% of page visits recorded in real-world field data (CrUX)",
      "LCP must be exactly 0 milliseconds",
      "LCP is measured only on desktop computers running fiber-optic connections",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "What does the Interaction to Next Paint (INP) metric measure, and what is its threshold for a 'Good' user experience (Interaction to Next Paint - web.dev; The Developer's Guide to Improving Core Web Vitals)?",
    [
      "It measures the time taken for a video to start playing automatically.",
      "It measures page responsiveness throughout the entire user visit by capturing the latency of all discrete user interactions (clicks, taps, and key presses); a Good experience requires an INP of 200 milliseconds or less at the 75th percentile.",
      "It measures the download speed of the site's CSS stylesheet.",
      "It measures only the very first click on a page, ignoring all subsequent clicks.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "What specific aspect of user experience does Cumulative Layout Shift (CLS) quantify, and what is the benchmark for passing (Cumulative Layout Shift - web.dev; Search Engine Journal)?",
    [
      "The total number of seconds a user spends reading the page.",
      "Visual stability, measuring unexpected layout shifts of visible elements as content loads; a Good experience requires a CLS score of 0.10 or less at the 75th percentile across session windows.",
      "The total number of links on the page that point to external websites.",
      "The time required to execute server-side database SQL queries.",
    ],
    1
  ),
  q(
    "t04-v01-q6",
    "In web performance analysis, why is Field Data from the Chrome User Experience Report (CrUX) fundamentally different from Lab Data generated by Lighthouse (Search Console Help; Samuel Schmitt; web.dev)?",
    [
      "Lab data is measured from real users, while Field data is generated by automated bots.",
      "Field data aggregates real-world experiences from opted-in Chrome users over a rolling 28-day window across real devices and cellular networks (and is used by Google Search rankings), whereas Lab data is a synthetic snapshot in a controlled environment used primarily for local debugging.",
      "Lab data is only available to certified Google Partners.",
      "There is no difference; both datasets are identical and interchangeable.",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "How does Google Search Console (GSC) structure and evaluate URLs in its dedicated Core Web Vitals report (Core Web Vitals report - Search Console Help; Samuel Schmitt)?",
    [
      "GSC displays a single combined score for desktop and mobile together, ignoring URL structure.",
      "GSC separates performance into distinct Mobile and Desktop reports, algorithmically groups URLs into cohorts sharing similar architectures or templates, and requires all three vitals (LCP, INP, CLS) to be 'Good' for a URL to pass.",
      "GSC deletes URLs from the report if they receive fewer than 100,000 monthly visits.",
      "GSC evaluates Core Web Vitals based on the total number of words on each page.",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "Which of the following elements is eligible to be identified by the browser as the Largest Contentful Paint (LCP) candidate on a web page (Optimize Largest Contentful Paint - web.dev)?",
    [
      "An inline SVG icon that has a width of 16 pixels.",
      "A hero <img> element, an image inside an SVG, a video poster frame, a background image loaded via CSS url(), or a large block-level element containing text nodes.",
      "A hidden metadata tag inside the HTML <head> section.",
      "An external third-party JavaScript tracking pixel.",
    ],
    1
  ),
  q(
    "t04-v01-q9",
    "An e-commerce website suffers from a high CLS score of 0.38 on mobile product pages. Inspection reveals that when product images finish loading, the text description and 'Add to Cart' button jump down by 250 pixels. What is the standard engineering fix (Cumulative Layout Shift - web.dev; WordPress Performance Checklist)?",
    [
      "Remove all images from the product pages",
      "Set explicit width and height attributes on the <img> tags, or use CSS aspect-ratio to reserve layout space in the DOM before the image files finish downloading.",
      "Convert the images to BMP file format",
      "Move the 'Add to Cart' button to the footer of the website.",
    ],
    1
  ),
  q(
    "t04-v01-q10",
    "In JavaScript performance profiling for Interaction to Next Paint (INP), what is considered a 'Long Task' that blocks the browser's main thread and degrades user responsiveness (Interaction to Next Paint - web.dev; The Developer's Guide)?",
    [
      "Any task that downloads an image file larger than 10 Megabytes.",
      "Any JavaScript execution task that occupies the main thread for longer than 50 milliseconds, preventing the browser from responding immediately to user clicks, taps, or key presses.",
      "A CSS file that contains more than 1,000 lines of code.",
      "An HTML document that has more than 50 heading tags.",
    ],
    1
  ),
];

const CWV_CORE = [
  q(
    "t04-v02-q1",
    "In web performance engineering and LCP sub-part decomposition (Optimize Largest Contentful Paint - web.dev; NitroPack Webinar), what are the four discrete latency phases that constitute total Largest Contentful Paint (LCP)?",
    [
      "DNS Lookup, TCP Connect, TLS Handshake, and HTTP Redirect.",
      "Time to First Byte (TTFB), Resource Load Delay, Resource Load Duration, and Element Render Delay.",
      "First Contentful Paint, Speed Index, Total Blocking Time, and Time to Interactive.",
      "HTML Parse, CSS Parse, DOM Construction, and Garbage Collection.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "A technical SEO audit identifies that an e-commerce website has an LCP of 3.8s, where 'Resource Load Delay' accounts for 1.4 seconds. Inspection reveals that the hero image is loaded via a CSS background-image rule and lazy-loaded via JavaScript. What is the standard remediation (Optimize Largest Contentful Paint - web.dev)?",
    [
      "Convert the background image into an animated GIF.",
      "Move the image into the raw HTML using a standard <img> element, assign fetchpriority='high', preload the resource in the document <head> using <link rel='preload' as='image'>, and remove any lazy-loading attributes.",
      "Delete the hero image and replace it with black background color.",
      "Block the image file path in robots.txt",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "On March 12, 2024, Google officially replaced First Input Delay (FID) with Interaction to Next Paint (INP) as a Core Web Vital. What architectural limitation of FID necessitated this replacement (How to optimize web responsiveness with INP; web.dev)?",
    [
      "FID was too difficult for junior developers to pronounce.",
      "FID measured only the Input Delay of the very first user interaction during page load, ignoring all subsequent clicks, taps, keypresses, event processing time, and visual presentation delays across the remainder of the session.",
      "FID was incompatible with Google Analytics 4",
      "FID was only measured on desktop computers, whereas INP is only measured on smart TVs.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "In the browser event loop architecture, an interaction measured by INP is divided into three sequential components. What are these three phases (Interaction to Next Paint - web.dev; NitroPack Webinar)?",
    [
      "Request Time, Response Time, and Download Time.",
      "Input Delay (waiting for queued main-thread tasks to clear), Processing Time (executing JavaScript event callbacks), and Presentation Delay (recalculating styles, layout, and compositing the next frame)",
      "Microtask Queue, Macrotask Queue, and Garbage Collection.",
      "Compile Time, Execution Time, and Memory Deallocation.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "What is the mathematical definition and formula for a single layout shift in Cumulative Layout Shift (CLS) (Cumulative Layout Shift (CLS) - web.dev; Search Engine Journal)?",
    [
      "Layout Shift Score = Total Bytes ÷ Screen Width in Pixels",
      "Layout Shift Score = Impact Fraction × Distance Fraction (where Impact Fraction is the union of visible viewport areas occupied by unstable elements, and Distance Fraction is the maximum movement distance divided by viewport size)",
      "Layout Shift Score = Total Number of DOM Nodes × CSS Rules",
      "Layout Shift Score = Time to First Byte × Bounce Rate",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "In the CLS measurement algorithm, how does Google evaluate shifts occurring across an extended multi-minute user session (Cumulative Layout Shift (CLS) - web.dev; web.dev)?",
    [
      "By summing all layout shifts that ever occurred from page load until tab close without limit.",
      "By grouping shifts into 'Session Windows'—contiguous bursts of shifts with a maximum gap of 1 second between shifts and a maximum window duration of 5 seconds—and reporting the maximum score of any single session window.",
      "By recording only the very first layout shift that occurred within the first 500 milliseconds.",
      "By averaging the shift scores across all open browser tabs simultaneously.",
    ],
    1
  ),
  q(
    "t04-v02-q7",
    "In JavaScript main-thread performance optimization, what technical threshold defines a 'Long Task', and what modern browser API allows developers to yield execution back to the main thread (web.dev; NitroPack)?",
    [
      "Any task running longer than 1 second; yield using window.stop()",
      "Any JavaScript execution task occupying the main thread for longer than 50 milliseconds; developers yield execution using scheduler.yield() (or fallback to setTimeout() / requestAnimationFrame())",
      "Any task that downloads more than 500KB of JSON data; yield using fetch()",
      "Any function containing more than 50 lines of code; yield using return.",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "In Google's ranking algorithms and Search Console reporting, what statistical gate must a website pass to be awarded 'Good' Core Web Vitals status (Understanding Core Web Vitals and Google search results; Search Console Help)?",
    [
      "The average (arithmetic mean) score of all visits must pass the Good threshold.",
      "At least 75% of page visits recorded in real user field data (CrUX) over a rolling 28-day window must achieve the 'Good' threshold across all three vitals (LCP ≤ 2.5s, INP ≤ 200ms, and CLS ≤ 0.10) separately for mobile and desktop.",
      "Exactly 100% of visits must achieve perfect zero-latency performance.",
      "The website must pass Lighthouse synthetic audits on local developer laptops.",
    ],
    1
  ),
  q(
    "t04-v02-q9",
    "When auditing web fonts for Cumulative Layout Shift (CLS), how does deploying the CSS rule 'font-display: optional' prevent unexpected layout shifts during page loading (Cumulative Layout Shift - web.dev; Advanced Core Web Vitals)?",
    [
      "It permanently prevents all text on the webpage from being rendered.",
      "It gives the custom web font a very short download window (~100ms); if the font is not downloaded immediately, the browser falls back to the system font for that page view and caches the web font for subsequent visits, preventing layout-shifting font swaps (FOUT/FOIT)",
      "It converts all text fonts into SVG vector paths.",
      "It automatically encrypts font files using TLS 1.3",
    ],
    1
  ),
  q(
    "t04-v02-q10",
    "In Google Search Console's Core Web Vitals report, why does clicking 'Validate Fix' on an issue (such as 'LCP issue: longer than 2.5s') initiate a 28-day validation period rather than passing immediately (Core Web Vitals report - Search Console Help; Samuel Schmitt)?",
    [
      "Because Google engineers manually inspect every website by hand.",
      "Because Core Web Vitals are based on the Chrome User Experience Report (CrUX), which aggregates rolling 28-day field data from real human users; GSC requires a full 28-day window of live user traffic to mathematically prove that the 75th percentile of visits meets the Good criteria.",
      "Because the Googlebot crawler is programmed to visit websites only once a month.",
      "Because Search Console requires paying a monthly validation fee.",
    ],
    1
  ),
];

const CWV_HANDS_ON = [
  q(
    "t04-v03-q1",
    "In Lab 1, an SEO analyst inputs a product category URL into PageSpeed Insights (PSI). The report shows that the 'This URL' tab has insufficient real-user data, but the 'Origin' tab shows a full 28-day CrUX dataset with an Origin LCP of 3.4 seconds. How should the analyst interpret this data (Core Web Vitals report - Search Console Help)?",
    [
      "The website has been penalized by Google and all organic traffic has been revoked.",
      "The specific URL does not receive enough Chrome user visits individually to populate URL-level CrUX metrics, so Google aggregates all pages across the origin domain; the analyst should use Origin metrics as a proxy and audit URL cohort health inside Google Search Console.",
      "PageSpeed Insights is completely broken and cannot be trusted for performance audits.",
      "The analyst must immediately delete all product categories on the website.",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "In Lab 2, a student developer opens Chrome DevTools Performance panel, applies 'CPU 4x slowdown' and 'Fast 3G' throttling, and records a page reload. In the summary flame chart, what specific diagnostic indicator identifies the LCP candidate element (Optimize Largest Contentful Paint - web.dev)?",
    [
      "A green circle labeled 'FPS 60' in the Frames track.",
      "The 'LCP' badge marker in the Timings track; hovering over or clicking it highlights the exact DOM node candidate in the bottom Summary panel and in the viewport overlay.",
      "An error message in the Console tab showing a 404 file missing.",
      "A blue vertical line labeled 'DOMContentLoaded'.",
    ],
    1
  ),
  q(
    "t04-v03-q3",
    "In Lab 2, inspection of a hero banner reveals that the developer coded: <img src='hero.jpg' loading='lazy'>. Why is adding loading='lazy' to an above-the-fold hero image an architectural anti-pattern for Core Web Vitals (The most effective ways to improve Core Web Vitals - web.dev)?",
    [
      "Because lazy-loading causes the image file size to increase by 500%",
      "Because loading='lazy' delays the start of the image fetch until after the browser builds the layout tree and calculates viewport intersection, adding significant Resource Load Delay (often 500ms–1500ms) directly onto the critical LCP path.",
      "Because Google Chrome permanently crashes whenever it encounters a lazy-loaded image.",
      "Because lazy-loading images is legally prohibited by web accessibility guidelines.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "In Lab 2, how does adding the HTML attribute fetchpriority='high' to a hero image optimize Largest Contentful Paint (The most effective ways to improve Core Web Vitals - web.dev)?",
    [
      "It compresses the image by 90% without any loss of quality.",
      "It instructs the browser's preload scanner and network prioritizer to fetch the hero image with the highest network priority ahead of other non-critical images and deferred scripts, minimizing Resource Load Delay.",
      "It automatically converts the image into an animated WebP file.",
      "It forces the user's mobile device to increase its screen brightness.",
    ],
    1
  ),
  q(
    "t04-v03-q5",
    "In Lab 3, an engineer profiles an interactive product filtering accordion in Chrome DevTools. In the Interactions track, a click interaction shows a duration of 380ms (Needs Improvement), with Processing Time accounting for 290ms. What code implementation directly reduces this processing time (How to optimize web responsiveness with INP - web.dev)?",
    [
      "Wrapping the entire filtering loop inside a synchronous while(true) loop.",
      "Breaking up the heavy synchronous filtering function using modern task-yielding APIs (e.g., await scheduler.yield() or setTimeout()) to allow the browser to paint visual feedback before continuing computation, or offloading calculations to a Web Worker.",
      "Deleting all CSS styling from the accordion component.",
      "Moving the JavaScript file to an external FTP server.",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "In Lab 3, a webmaster audits third-party scripts. The website has 18 analytics tags, advertising beacons, and live-chat widgets loaded synchronously in the document <head>. How does this third-party script bloat specifically degrade Interaction to Next Paint (INP) (Best practices for tags and tag managers - web.dev)?",
    [
      "It causes the server to run out of SSL certificate storage.",
      "The multiple scripts execute heavy synchronous JavaScript on the browser's single main thread, creating long blocking tasks (>50ms) that queue up behind incoming user clicks, severely increasing Input Delay.",
      "It forces the browser to disable hardware-accelerated graphics.",
      "It converts mobile smartphones into desktop workstations.",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "In Lab 4, an SEO analyst enables 'Layout Shift Regions' in Chrome DevTools Rendering drawer. When reloading a blog post, a flash of blue highlights the headline and body paragraphs jumping down as a top advertisement banner loads. What is the standard engineering fix (Cumulative Layout Shift (CLS) - web.dev)?",
    [
      "Remove all advertising banners permanently from the website.",
      "Reserve a static placeholder container for the ad slot using CSS min-height and aspect-ratio, ensuring the space is pre-allocated in the layout tree before the dynamic ad script injects its payload.",
      "Hide the ad banner behind an opacity: 0 rule.",
      "Place the ad banner inside a fixed marquee scrolling tag.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "In Lab 4, an analyst inspects an e-commerce grid where product cards jump unpredictably during loading because image elements lack dimension attributes. What CSS or HTML rule eliminates this layout shift (Cumulative Layout Shift (CLS) - web.dev)?",
    [
      "Setting float: left on all product card containers.",
      "Declaring explicit width and height attributes on the <img> elements (e.g., width='400' height='300') or declaring CSS aspect-ratio: 4 / 3;, allowing the browser to calculate the container aspect ratio before the image bytes download.",
      "Removing the <img> elements and using plain text product descriptions.",
      "Setting font-size: 0px on all product cards.",
    ],
    1
  ),
  q(
    "t04-v03-q9",
    "In Lab 5, an engineering team resolves a site-wide LCP hero image issue across an e-commerce template affecting 12,000 product URLs. In Google Search Console's Core Web Vitals report, the team navigates to the issue details and clicks 'Validate Fix'. What occurs next (Core Web Vitals report - Search Console Help; Samuel Schmitt)?",
    [
      "Google immediately marks the issue as 'Passed' within 60 seconds without checking.",
      "Search Console initiates a continuous 28-day validation cycle; as real Chrome users visit the fixed product URLs, new CrUX field data accumulates over rolling 28 days, and once >= 75% of visits pass, the issue transitions from 'Started' to 'Passed'.",
      "Google sends an automated email warning the webmaster to rollback changes.",
      "Googlebot immediately crawls all 12,000 URLs simultaneously within 5 minutes.",
    ],
    1
  ),
  q(
    "t04-v03-q10",
    "In Lab 5's cohort triage exercise, why does Google Search Console group URLs into cohorts (such as '4,500 URLs sharing LCP issue: longer than 2.5s') rather than reporting each URL individually (Core Web Vitals report - Search Console Help)?",
    [
      "Because Search Console's database has run out of memory to store URLs.",
      "Because many individual URLs lack sufficient traffic volume to generate statistically valid CrUX data independently, and web pages built on shared templates or frameworks exhibit identical performance characteristics; fixing the shared template resolves the issue across the entire cohort.",
      "Because Google evaluates Core Web Vitals based on domain registration dates.",
      "Grouping URLs is an optional feature reserved only for enterprise clients.",
    ],
    1
  ),
];

const CWV_PROJECT = [
  q(
    "t04-v04-q1",
    "In Google organic search ranking architecture and technical SEO (Understanding Core Web Vitals and Google search results; web.dev), what is the official role of Core Web Vitals within the Page Experience system?",
    [
      "Core Web Vitals completely replace relevant content as the single deciding factor for ranking #1 on Google.",
      "Core Web Vitals are user-centric field metrics evaluating page loading, responsiveness, and visual stability, serving as an official Page Experience ranking signal and an algorithmic tiebreaker among pages with similar topical relevance.",
      "Core Web Vitals are an optional paid feature inside Google Ads.",
      "Core Web Vitals only apply to websites built on Google Cloud Platform.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "As of 2024–2026, which three specific metrics constitute Google's official Core Web Vitals, and what is their statistical evaluation gate in field data (Core Web Vitals - web.dev; Interaction to Next Paint - web.dev)?",
    [
      "Time to First Byte (TTFB), First Contentful Paint (FCP), and Speed Index, evaluated at the arithmetic mean.",
      "Largest Contentful Paint (LCP ≤ 2.5s), Interaction to Next Paint (INP ≤ 200ms, which replaced FID on March 12, 2024), and Cumulative Layout Shift (CLS ≤ 0.10), evaluated at the 75th percentile of real user visits over a rolling 28-day window.",
      "Bounce Rate, Average Session Duration, and Pages per Session, evaluated across annual averages.",
      "Domain Authority (DA), Total Backlinks, and Organic CTR, evaluated on desktop computers only.",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "When decomposing Largest Contentful Paint (LCP) into its four sub-part latencies (Optimize Largest Contentful Paint - web.dev; NitroPack Webinar), what are the four sequential phases that engineers must budget within the 2.5-second threshold?",
    [
      "DNS Lookup, TCP Connect, TLS Handshake, and HTTP Redirect.",
      "Time to First Byte (TTFB), Resource Load Delay, Resource Load Duration, and Element Render Delay.",
      "First Contentful Paint, Speed Index, Total Blocking Time, and Time to Interactive.",
      "HTML Parse, CSS Parse, DOM Construction, and Garbage Collection.",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "An enterprise e-commerce audit reveals that an above-the-fold hero image has a Resource Load Delay of 1.2 seconds because it was coded as: <img src='hero.jpg' loading='lazy'>. What is the standard technical fix (The most effective ways to improve Core Web Vitals - web.dev)?",
    [
      "Convert the hero image into an animated GIF file.",
      "Remove loading='lazy' from the hero image, assign fetchpriority='high', and preload the resource in the document <head> using <link rel='preload' as='image'>, ensuring the browser initiates the fetch immediately upon receiving the HTML.",
      "Delete the hero image and replace it with black background color.",
      "Block the image file path in robots.txt",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "On March 12, 2024, Google replaced First Input Delay (FID) with Interaction to Next Paint (INP). What architectural enhancement makes INP a far more comprehensive measure of user responsiveness (Interaction to Next Paint - web.dev)?",
    [
      "INP is measured only on mobile devices running 5G connections",
      "While FID measured only the input delay of the very first interaction during page load, INP assesses responsiveness across the entire user session by measuring the latency of all discrete clicks, taps, and keypresses, capturing Input Delay, Processing Time, and Presentation Delay.",
      "INP measures the download speed of the site's CSS stylesheet",
      "INP is an artificial intelligence algorithm that guesses how fast users read text",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "In JavaScript main-thread performance optimization for INP, what technical threshold defines a 'Long Task', and what modern browser API allows developers to yield execution back to the main thread (web.dev; NitroPack)?",
    [
      "Any task running longer than 1 second; yield using window.stop()",
      "Any JavaScript execution task occupying the main thread for longer than 50 milliseconds; developers yield execution using scheduler.yield() (or fallback to setTimeout() / requestAnimationFrame()), allowing the browser to process user input between task slices.",
      "Any task that downloads more than 500KB of JSON data; yield using fetch()",
      "Any function containing more than 50 lines of code; yield using return.",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "What is the mathematical formula used by Google to calculate a single layout shift in Cumulative Layout Shift (CLS) (Cumulative Layout Shift (CLS) - web.dev; Search Engine Journal)?",
    [
      "Layout Shift Score = Total Bytes ÷ Screen Width in Pixels",
      "Layout Shift Score = Impact Fraction × Distance Fraction (where Impact Fraction is the union of visible viewport areas occupied by unstable elements, and Distance Fraction is the maximum movement distance divided by viewport size)",
      "Layout Shift Score = Total Number of DOM Nodes × CSS Rules",
      "Layout Shift Score = Time to First Byte × Bounce Rate",
    ],
    1
  ),
  q(
    "t04-v04-q8",
    "In the CLS measurement algorithm, how does Google evaluate layout shifts occurring across an extended multi-minute user session (Cumulative Layout Shift (CLS) - web.dev)?",
    [
      "By summing all layout shifts that ever occurred from page load until tab close without limit.",
      "By grouping shifts into 'Session Windows'—contiguous bursts of shifts with a maximum gap of 1 second between shifts and a maximum window duration of 5 seconds—and reporting the maximum score of any single session window.",
      "By recording only the very first layout shift that occurred within the first 500 milliseconds.",
      "By averaging the shift scores across all open browser tabs simultaneously.",
    ],
    1
  ),
  q(
    "t04-v04-q9",
    "In web performance analysis, why is Field Data from the Chrome User Experience Report (CrUX) fundamentally different from Lab Data generated by Lighthouse (Search Console Help; Samuel Schmitt; web.dev)?",
    [
      "Lab data is measured from real users, while Field data is generated by automated bots.",
      "Field data aggregates real-world experiences from opted-in Chrome users over a rolling 28-day window across real devices and cellular networks (and is used by Google Search rankings), whereas Lab data is a synthetic snapshot in a controlled environment used primarily for local debugging.",
      "Lab data is only available to certified Google Partners.",
      "There is no difference; both datasets are identical and interchangeable.",
    ],
    1
  ),
  q(
    "t04-v04-q10",
    "An SEO agency presents a 90-day technical Core Web Vitals scaling roadmap to an enterprise client. How should the execution phases be structured across three 30-day operating horizons?",
    [
      "Days 1–30: Purchasing automated backlinks; Days 31–60: Spamming competitor forums; Days 61–90: Deleting dead pages.",
      "Days 1–30: Audit, Baselines & LCP Quick Wins (CrUX cohort audits, preloading hero LCP with fetchpriority='high', WebP/AVIF compression, Edge CDN caching); Days 31–60: CLS Stabilization & INP Task Yielding (explicit aspect-ratios, ad slot placeholders, scheduler.yield() task slicing, font-display: optional); Days 61–90: GSC Cohort Validation & Enterprise Monitoring (triggering 'Validate Fix', tracking 28-day CrUX recovery to 'Passed', CI/CD performance budgets)",
      "Days 1–30: Brainstorming; Days 31–60: Waiting for crawl; Days 61–90: Final report.",
      "All tasks should be completed on day 1 with zero ongoing monitoring.",
    ],
    1
  ),
];

export const GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE4_QUIZZES = {
  "t04-v01": CWV_INTRO,
  "t04-v02": CWV_CORE,
  "t04-v03": CWV_HANDS_ON,
  "t04-v04": CWV_PROJECT,
};

const SR_INTRO = [
  q(
    "t05-v01-q1",
    "In technical SEO and crawling infrastructure (Build and Submit a Sitemap - Google Developers; robots.txt - Wikipedia),",
    [
      "Robots.txt and XML Sitemaps perform identical tasks and are interchangeable.",
      "XML Sitemaps act as an inclusion protocol providing search engines with a roadmap of preferred canonical URLs to crawl, whereas robots.txt acts as an exclusion protocol (RFC 9309) instructing crawlers which paths they must avoid.",
      "Robots.txt is used by human visitors, while XML Sitemaps are used only by web hosting servers.",
      "XML Sitemaps are required only for paid Google Ads campaigns.",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "According to official Google Search Central documentation and RFC 9309 (How Google Interprets the robots.txt Specification; RFC 9309),",
    [
      "Maximum 10 Megabytes; hosted in any subfolder on the website.",
      "Maximum 500 Kibibytes (512,000 bytes); must be hosted strictly in the top-level root directory of the site on a supported protocol (e.g., https://example.com/robots.txt)",
      "Maximum 50,000 URLs; hosted in the /assets/ directory.",
      "There is no file size limit for robots.txt files.",
    ],
    1
  ),
  q(
    "t05-v01-q3",
    "According to the Sitemaps.org protocol and Google technical requirements (Build and Submit a Sitemap; Sitemaps - Wikipedia),",
    [
      "1,000 URLs and 1 Megabyte",
      "50,000 URLs and 50 Megabytes uncompressed (gzip compression .xml.gz is optionally supported); larger websites must deploy multiple sitemaps grouped in a sitemap index file.",
      "1,000,000 URLs and 500 Megabytes",
      "500 URLs and 500 Kilobytes",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "When constructing an XML sitemap,",
    [
      "<loc> (URL location)",
      "<priority> and <changefreq> are completely ignored by Google; Google relies on its own algorithms to determine recrawl frequency and relative page value.",
      "<lastmod> (last modification date)",
      "<urlset> (root namespace container)",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "In technical SEO governance (Robots.txt vs Noindex: Which One Should You Use and When?; Search Engine Journal),",
    [
      "Because robots.txt files are deleted by Google every 24 hours.",
      "A disallow rule prevents Googlebot from crawling/fetching the page content, but it does NOT prevent Google from indexing the URL if external or internal links point to it; furthermore, Google cannot crawl the page to see any <meta name='robots' content='noindex'> tag.",
      "Because disallow rules only apply to Bing and Yahoo, never Googlebot.",
      "Because disallow rules automatically convert URLs into 301 redirects.",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "In RFC 9309 rule precedence (How Google Interprets the robots.txt Specification), an analyst evaluates the following rules for a crawler visiting https://example.com/downloads/free/software.pdf: User-agent: * Disallow: /downloads/ Allow: /downloads/free/",
    [
      "Disallow: /downloads/ applies because Disallow always takes priority over Allow.",
      "Allow: /downloads/free/ applies because Google uses the longest match (most specific rule based on the character length of the path); here, /downloads/free/ (16 chars) is longer than /downloads/ (11 chars)",
      "Neither applies because the user-agent is a wildcard.",
      "Both rules cancel each other out, causing a 500 server crash.",
    ],
    1
  ),
  q(
    "t05-v01-q7",
    "When conflicting Allow and Disallow rules have the exact same path length (e.g., Allow: /catalog vs. Disallow: /catalog),",
    [
      "Google always chooses the Disallow rule to protect website privacy.",
      "Google chooses the least restrictive rule, meaning the Allow directive takes precedence and the crawler is permitted to fetch the path.",
      "Google flips a coin dynamically on every crawl attempt.",
      "Google ignores the entire robots.txt file for 30 days.",
    ],
    1
  ),
  q(
    "t05-v01-q8",
    "In robots.txt wildcard syntax (How Google Interprets the robots.txt Specification; Semrush),",
    [
      "'*' represents numbers, while '$' represents alphabetical letters.",
      "'*' matches zero or more instances of any valid character, while '$' designates the end of the URL path (e.g., /*.pdf$ matches only URLs ending precisely in .pdf)",
      "'$' indicates paid search ads, while '*' indicates organic search results.",
      "There is no difference; both are deprecated in modern SEO.",
    ],
    1
  ),
  q(
    "t05-v01-q9",
    "In Google Search Console's Sitemaps report, an administrator submits an XML sitemap and observes the status: 'Couldn't fetch'.",
    [
      "The website domain name has been registered for more than 5 years.",
      "The sitemap URL path contains a typo, returns an HTTP 404 error, is blocked by a robots.txt disallow rule, or a security firewall/CDN is blocking Googlebot's crawler from loading the file.",
      "The sitemap contains images rather than text articles.",
      "Google Search Console requires paying an annual sitemap registration fee.",
    ],
    1
  ),
  q(
    "t05-v01-q10",
    "What is the recommended best practice for connecting XML sitemaps to robots.txt to ensure universal auto-discovery by all compliant search engines (Build and Submit a Sitemap; Semrush; Search Engine Journal)?",
    [
      "Manually emailing the sitemap link to web crawler developers.",
      "Adding a 'Sitemap: ' directive anywhere in the robots.txt file (e.g., Sitemap: https://example.com/sitemap_index.xml), which is independent of user-agent lines and universally discovered by all search crawlers.",
      "Encrypting the sitemap file with a password and sharing the key in robots.txt.",
      "Renaming the sitemap file to robots.xml",
    ],
    1
  ),
];

const SR_CORE = [
  q(
    "t05-v02-q1",
    "Under RFC 9309 rules (How Google Interprets the robots.txt Specification), a website's robots.txt defines the following rules within the applicable group: Disallow: /catalog/ Allow: /catalog/specials/summer/",
    [
      "Disallow: /catalog/ applies because Disallow rules always override Allow rules.",
      "Allow: /catalog/specials/summer/ applies because RFC 9309 mandates the longest-match principle; the matching pattern with the greatest character length takes precedence (25 characters vs. 9 characters)",
      "Neither applies because Googlebot does not follow rules with subdirectories.",
      "Both rules cancel out, causing a fatal 500 error in Google Search Console.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "When conflicting Allow and Disallow directives have the exact same character length (e.g., Allow: /products vs. Disallow: /products),",
    [
      "Google always selects the Disallow directive to prioritize privacy.",
      "Google applies the least restrictive rule, meaning the Allow directive takes precedence and Googlebot is permitted to crawl the path.",
      "Google randomly alternates between Allow and Disallow on each crawl attempt.",
      "Google drops the entire domain from the search index.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "When Googlebot requests a website's /robots.txt file and receives an HTTP 503 Service Unavailable response,",
    [
      "Googlebot ignores the error and crawls all URLs as if no robots.txt exists.",
      "Googlebot assumes a full site block (fails safe), halting all crawling across the entire website until the server returns a successful response or 404",
      "Googlebot immediately deletes all indexed pages from search results.",
      "Googlebot switches to using Bing's crawler settings.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "In crawl budget economics (Crawl Budget Management - Google for Developers),",
    [
      "Hostload Limit is set manually by the website owner in Google Analytics.",
      "It is determined dynamically by host server responsiveness (TTFB) and HTTP 5xx error rates; if server response times slow down or 5xx errors increase, Googlebot automatically throttles down its simultaneous connections to avoid crashing the server.",
      "Googlebot increases crawl speed by 300% when server response times slow down.",
      "Hostload Limit applies only to websites hosted on shared servers.",
    ],
    1
  ),
  q(
    "t05-v02-q5",
    "According to official Google guidance (Google Clarifies robots.txt Rules for AI Crawlers),",
    [
      "It is an obsolete crawler that Google retired in 2020",
      "It allows website owners to selectively block their content from being used to train Google's generative AI models (Gemini and Vertex AI) without impacting their site's visibility or ranking in Google Web Search.",
      "Disallowing Google-Extended removes the site completely from Google Search.",
      "It is a specialized crawler used exclusively for indexing Google Maps.",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "In XML sitemap protocol architecture (Build and Submit a Sitemap; Protocol - sitemaps.org),",
    [
      "UNIX epoch timestamps; Google requires daily updates.",
      "W3C Datetime / ISO 8601 format (e.g., YYYY-MM-DD or full timestamp with timezone); Google validates whether the date corresponds to verifiable, substantive content changes rather than arbitrary mass updates.",
      "US standard date format (MM/DD/YYYY); Google updates it automatically.",
      "<lastmod> is required only for e-commerce product pages.",
    ],
    1
  ),
  q(
    "t05-v02-q7",
    "When building specialized media sitemaps (Build and Submit a Sitemap; Digital.gov),",
    [
      "The JSON-LD schema markup extension",
      "The Video Sitemap extension namespace, utilizing child tags such as <video:thumbnail_loc>, <video:title>, <video:description>, and <video:player_loc>.",
      "An HTML5 <video> embed code placed inside the <loc> tag.",
      "An MP4 file uploaded directly into Google Search Console.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "In robots.txt wildcard syntax (How Google Interprets the robots.txt Specification), an administrator configures: Disallow: /*?filter=*",
    [
      "It blocks all pages containing the word 'filter' in the domain name.",
      "It blocks any URL path containing the query parameter '?filter=' regardless of preceding path segments or trailing parameter values, preserving crawl budget on faceted navigation.",
      "It blocks all image files uploaded to the /filter/ directory.",
      "It blocks search engine crawlers from reading JavaScript files.",
    ],
    1
  ),
  q(
    "t05-v02-q9",
    "In Google Search Console's Sitemaps report, an analyst notices that a submitted sitemap displays the status 'Has errors' with the message: 'Invalid XML: unescaped character'.",
    [
      "The sitemap was authored in English rather than Latin.",
      "URLs containing ampersands (&) or quotes were included as raw characters rather than proper XML entity references (e.g., using '&' instead of '&amp;')",
      "The sitemap file was compressed using gzip.",
      "The sitemap contains more than 10 URLs",
    ],
    1
  ),
  q(
    "t05-v02-q10",
    "In canonicalization and crawl governance (Robots.txt vs Noindex: Which One Should You Use and When?),",
    [
      "Because robots.txt files automatically delete canonical tags from databases.",
      "Because Googlebot cannot crawl or fetch the disallowed duplicate page to read the rel='canonical' tag; as a result, Google cannot pass link equity or consolidate ranking signals to the primary canonical URL.",
      "Because canonical tags are only valid on websites that lack robots.txt files.",
      "Because disallowing a URL causes the browser to trigger a 404 error.",
    ],
    1
  ),
];

const SR_HANDS_ON = [
  q(
    "t05-v03-q1",
    "In Lab 1, a student deploys a robots.txt file with the following rules: User-agent: * Disallow: /downloads/ Allow: /downloads/public/",
    [
      "Googlebot is blocked because Disallow rules always take precedence over Allow rules.",
      "Googlebot crawls the file because the Allow directive (/downloads/public/ with 18 characters) is longer and more specific than the Disallow directive (/downloads/ with 11 characters), satisfying the longest-match principle.",
      "Googlebot ignores the file because the user-agent is a wildcard.",
      "Googlebot requests permission from the server administrator by sending an email.",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "In Lab 1, an enterprise robots.txt file contains two distinct user-agent groups: User-agent: * Disallow: /private/ User-agent: Googlebot Disallow: /staging/ If Googlebot visits example.com/private/document.pdf, is it permitted to crawl the file?",
    [
      "No, because Googlebot combines all Disallow rules from both groups together.",
      "Yes, because a specific user-agent group (User-agent: Googlebot) completely overrides the generic wildcard group (User-agent: *); Googlebot only follows the rules declared in its specific group and ignores the /private/ block.",
      "No, because wildcard rules always override named crawlers.",
      "Yes, but only during nighttime hours in California.",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "In Lab 2, an e-commerce catalog suffers from crawl budget exhaustion because Googlebot spends 70% of its daily requests crawling faceted sorting parameters.",
    [
      "Disallow: /*",
      "Disallow: /*?sort=* (which matches and blocks any URL containing the ?sort= parameter, regardless of preceding path segments or trailing values)",
      "Allow: /*?sort=*",
      "Noindex: /*?sort=*",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "In Lab 2,",
    [
      "'Disallow: /*.pdf' applies to mobile devices, while 'Disallow: /*.pdf$' applies to desktop computers.",
      "'Disallow: /*.pdf' blocks any URL containing .pdf anywhere in the path or query string, whereas 'Disallow: /*.pdf$' uses the end-of-URL anchor ($) to block only URLs that end strictly in .pdf, allowing URLs with parameters like /guide.pdf?view=1",
      "The dollar sign ($) indicates that Google must pay a fee to crawl the PDF file.",
      "There is no difference; RFC 9309 treats the dollar sign as an ignored character.",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "In Lab 3, a content publisher wants to prevent its proprietary journalism from being used to train generative AI models while maintaining maximum visibility in Google organic search results.",
    [
      "Disallowing User-agent: Googlebot entirely across the site.",
      "Adding 'User-agent: Google-Extended' followed by 'Disallow: /' in robots.txt; this prevents Google from using the site's content to train Gemini and Vertex AI models without affecting indexing or ranking in Google Web Search.",
      "Encrypting all HTML articles with a password protection popup.",
      "Submitting a legal takedown notice to the Internet Engineering Task Force (IETF)",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "In Lab 4, a student's Python script generates an XML sitemap containing product URLs with tracking parameters, such as example.com/item?category=shoes&brand;=nike.",
    [
      "XML sitemaps cannot contain URLs longer than 20 characters.",
      "The ampersand character (&) in URL query strings must be properly entity-escaped as &amp; (e.g., category=shoes&amp;brand=nike) according to XML schema standards.",
      "Product URLs are legally prohibited from appearing in XML sitemaps.",
      "The sitemap must be written in the Python programming language instead of XML.",
    ],
    1
  ),
  q(
    "t05-v03-q7",
    "In Lab 4, an enterprise portal publishes 140,000 product pages.",
    [
      "Place all 140,000 URLs in a single massive sitemap.xml file.",
      "Split the URLs across multiple child sitemaps containing no more than 50,000 URLs and 50MB uncompressed each (e.g., products_1.xml, products_2.xml, products_3.xml), and group them under a master sitemap_index.xml file using the <sitemapindex> schema.",
      "Delete 90,000 pages so the site fits into a single sitemap.",
      "Zip the URLs into a password-protected RAR archive and upload it via FTP.",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "In Lab 5, an SEO specialist submits a new sitemap index to Google Search Console and observes the status: 'Couldn't fetch'.",
    [
      "Immediately redesign the entire website frontend in React.",
      "Test the sitemap URL via terminal cURL to confirm it returns HTTP 200 OK, verify there are no typos in the submitted path, check that the hosting firewall/CDN does not block Googlebot's user-agent, and verify that robots.txt does not disallow the sitemap path.",
      "Delete the Google Search Console property and register a new domain name.",
      "Wait 12 months for Google's quarterly DNS refresh.",
    ],
    1
  ),
  q(
    "t05-v03-q9",
    "In Lab 5, an audit of a submitted XML sitemap reveals that 500 URLs return HTTP 301 redirects to new locations.",
    [
      "Because redirecting URLs automatically crash Googlebot's servers.",
      "Sitemaps are designed exclusively as an inclusion roadmap for final, canonical URLs returning HTTP 200 OK; including 301 redirects, 404 dead links, or noindexed pages wastes crawl budget and sends conflicting signals to Googlebot.",
      "Because 301 redirects are legally classified as spam by search engines.",
      "Because sitemaps with redirects are billed an extra crawl fee by Google.",
    ],
    1
  ),
  q(
    "t05-v03-q10",
    "In Lab 6, a developer tests a newly published high-priority landing page in GSC's URL Inspection Tool. The inspection result shows 'Crawl allowed? Yes', but 'Indexing allowed? No: detected noindex'.",
    [
      "Add a Disallow rule in robots.txt for that URL.",
      "Remove the conflicting <meta name='robots' content='noindex'> tag or X-Robots-Tag HTTP response header from the live page, click 'Test Live URL' to verify the fix, and click 'Request Indexing' to submit the page to Googlebot's priority recrawl queue.",
      "Change the font size of the page headline to 48 pixels.",
      "Rename the URL permalink slug to include the word 'indexed'.",
    ],
    1
  ),
];

const SR_PROJECT = [
  q(
    "t05-v04-q1",
    "An enterprise robots.txt file contains the following rules: User-agent: * Disallow: /catalog/ Allow: /catalog/special-offer.html When Googlebot requests https://example.com/catalog/special-offer.html, what action does it take under RFC 9309 rules, and why?",
    [
      "Googlebot is blocked from crawling because Disallow rules always take precedence over Allow rules regardless of path length.",
      "Googlebot crawls the file because the Allow directive (/catalog/special-offer.html with 27 characters) is longer and more specific than the Disallow directive (/catalog/ with 9 characters), satisfying the longest-match principle.",
      "Googlebot returns a server error because conflicting directives in the same user-agent group are invalid.",
      "Googlebot sends an automated notification to Search Console.",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "A company adds a <meta name=\"robots\" content=\"noindex\"> tag to a portal to exclude it from search, but also adds Disallow: /portal/ to robots.txt. Why does this create an indexing paradox?",
    [
      "The page is immediately removed from search results within 5 minutes.",
      "Because Googlebot is disallowed from fetching the page by robots.txt, it can never load the HTML to read the noindex meta tag; if external or internal links point to the URL, Google may still index it as 'Indexed, though blocked by robots.txt'.",
      "The web server automatically issues a permanent 301 redirect.",
      "Google flags the website with an error in Search Console.",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "An enterprise catalog contains 320,000 product URLs. According to the sitemaps.org protocol and Google documentation, how should these URLs be structured in XML sitemaps?",
    [
      "All 320,000 URLs can be combined in a single sitemap file as long as it is compressed with gzip.",
      "The sitemaps must be partitioned into multiple files of at most 50,000 URLs and 50MB (uncompressed) each, and linked together via a master Sitemap Index file (<sitemapindex>)",
      "Sitemaps are capped at 10,000 URLs per domain and must be hosted on separate third-party domains.",
      "Google Search Console requires product sitemaps to be submitted via text feeds instead of XML.",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "A technical SEO analyst reviews an XML sitemap and notices <changefreq>daily</changefreq> and <priority>0.9</priority> tags on every URL. How does Googlebot treat these tags?",
    [
      "Googlebot recrawls the site exactly every 24 hours based on the changefreq tag.",
      "Google assigns higher search engine rankings to pages with a priority value of 0.9 compared to 0.5",
      "Google officially ignores both <priority> and <changefreq>, but uses <lastmod> if it is consistently and verifiably accurate.",
      "Google flags the sitemap with a critical warning in Search Console.",
    ],
    2
  ),
  q(
    "t05-v04-q5",
    "An e-commerce sitemap generator outputs URLs containing query strings: https://example.com/item?category=apparel&size=medium. Search Console reports a 'Has errors' status. What is the root cause?",
    [
      "Query parameters are disallowed in XML sitemaps under RFC 9309",
      "The ampersand symbol (&) was not entity-escaped as &amp;, which breaks XML parser validation.",
      "URLs in XML sitemaps cannot exceed 20 characters in length.",
      "Google requires query parameters to be rewritten using hash symbols (#)",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "A company hosts their XML sitemaps on an external subdomain (https://sitemaps.example.com/sitemap.xml). How can the webmaster enable search engines to discover and associate this sitemap with the primary domain (https://example.com)?",
    [
      "It is impossible; sitemaps must always reside on the exact same domain and port.",
      "By adding the directive 'Sitemap: https://sitemaps.example.com/sitemap.xml' to the primary site's robots.txt file at https://example.com/robots.txt, or verifying ownership of both domains in Search Console.",
      "By placing a JavaScript redirect on the primary domain's homepage pointing to the external file.",
      "By adding an HTML meta refresh tag to the root directory.",
    ],
    1
  ),
  q(
    "t05-v04-q7",
    "In the Google Search Console Sitemaps report, a submitted sitemap displays the status 'Couldn't fetch'. Which of the following is the most likely cause?",
    [
      "The sitemap contains more than 100 images.",
      "The sitemap URL path is disallowed by the website's robots.txt file, returns an HTTP 404/5xx error, or requires server authentication credentials.",
      "The sitemap was compressed using gzip (.gz), which Google cannot decompress.",
      "The sitemap was submitted during scheduled maintenance hours.",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "An enterprise publisher wants Googlebot to crawl and index articles for search results, but wants to restrict automated bots from crawling their content. How is this achieved in robots.txt?",
    [
      "Deploy Disallow: / under User-agent: *, which blocks all crawlers equally.",
      "Declare distinct user-agent groups: allow User-agent: Googlebot with Disallow: (empty), while specifying Disallow: / under specific user-agent tokens.",
      "Include a noindex tag in the HTTP 200 header for all user-agents.",
      "Set a crawl-delay of 86400 seconds for all user-agents.",
    ],
    1
  ),
  q(
    "t05-v04-q9",
    "A technical SEO specialist runs a 'Live Test' on a product URL in the GSC URL Inspection tool. The report indicates 'Crawl allowed? No: Blocked by robots.txt', yet under 'Page fetch' it notes 'Indexing allowed? Yes'. Why does this discrepancy exist?",
    [
      "It is a temporary reporting display inconsistency in Search Console.",
      "Because Googlebot is blocked from fetching the page, it cannot inspect the HTML code to find any <meta name=\"robots\" content=\"noindex\"> tags; indexing remains theoretically allowed based on link signals alone.",
      "Google overrides all robots.txt blocks for commercial websites.",
      "The page is automatically treated as canonical by default.",
    ],
    1
  ),
  q(
    "t05-v04-q10",
    "During an enterprise site migration from HTTP to HTTPS with a domain name change, what is the recommended sitemap and robots.txt strategy to accelerate link equity transfer?",
    [
      "Delete the old sitemap immediately from Google Search Console and block the old domain in robots.txt.",
      "Maintain the legacy sitemaps (containing old URLs that now 301 redirect) submitted in Search Console alongside the new sitemaps (containing 200 OK HTTPS URLs), while ensuring robots.txt on both domains permits crawling so Googlebot can verify the 301 redirects.",
      "Point the canonical tag of the new domain to the old domain for 90 days.",
      "Change robots.txt Disallow to Allow: /* on the old domain, but remove all 301 redirects.",
    ],
    1
  ),
];

export const GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE5_QUIZZES = {
  "t05-v01": SR_INTRO,
  "t05-v02": SR_CORE,
  "t05-v03": SR_HANDS_ON,
  "t05-v04": SR_PROJECT,
};

export const GOOGLE_WEBMASTER_SEARCH_CONSOLE_QUIZZES = {
  ...GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE1_QUIZZES,
  ...GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE2_QUIZZES,
  ...GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE3_QUIZZES,
  ...GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE4_QUIZZES,
  ...GOOGLE_WEBMASTER_SEARCH_CONSOLE_MODULE5_QUIZZES,
};
