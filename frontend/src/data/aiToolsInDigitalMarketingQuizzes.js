/** Authored quizzes from KYK AI Tools in Digital Marketing module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const AIC_INTRO = [
  q(
    "t01-v01-q1",
    "An enterprise marketing department experiences a 200% increase in content demand across digital channels. According to research by Adobe and the Digital Marketing Institute (DMI), what operational reality defines the successful adoption of generative AI tools in content marketing?",
    [
      "AI tools replace the entire marketing department with automated scripts that require zero human oversight.",
      "Generative AI serves as an execution multiplier, saving marketers an average of 2.5 hours per day on drafting, ideation, and repurposing, while human strategic direction and editorial review remain essential to prevent brand dilution.",
      "AI tools are legally prohibited from generating written marketing copy in commercial advertising.",
      "Using AI tools automatically guarantees top organic rankings on Google Search regardless of content quality.",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "A content marketing agency adopts Kerry Harrison's 'The AI Sandwich' operating model. How does this methodology structure the division of labor between human marketers and artificial intelligence systems?",
    [
      "Allowing AI to handle strategic goal setting and final publishing, while human interns format text fonts.",
      "Human Layer 1 establishes strategic goals, audience research, and detailed creative briefs; the AI Middle Layer accelerates drafting, ideation, and asset repurposing; Human Layer 2 performs rigorous fact-checking, voice calibration, and final editorial approval.",
      "Submitting raw prompts into AI tools and posting the output directly to social media without editing.",
      "Running three different AI tools sequentially without human review to automatically eliminate hallucinations.",
    ],
    1
  ),
  q(
    "t01-v01-q3",
    "A B2B SaaS content team curates a specialized AI marketing tech stack. When assigning functional responsibilities between Perplexity AI and Claude (Anthropic), what is the optimal architectural deployment?",
    [
      "Using Perplexity to generate abstract art illustrations and Claude to run SQL database queries.",
      "Deploying Perplexity for search-augmented discovery, statistical verification, and primary source citation; deploying Claude for long-form nuanced drafting, document synthesis, and maintaining consistent brand voice across complex whitepapers.",
      "Using both tools interchangeably for identical single-line prompts to see which runs faster.",
      "Restricting both tools to drafting meta descriptions of fewer than ten words.",
    ],
    1
  ),
  q(
    "t01-v01-q4",
    "An enterprise SEO director updates web content strategy in response to Google's Search Generative Experience (SGE) and AI Overviews. According to Google Search Central's official guidance, what content strategy effectively earns citations in AI answer engines?",
    [
      "Injecting hidden 'llms.txt' files and stuffing keywords into white text at the bottom of the page.",
      "Creating non-commodity, people-first content grounded in E-E-A-T (Experience, Expertise, Authoritativeness, and Trustworthiness) with clear structured Q&A; formatting, firsthand data, and original viewpoints that answer user intent deeply.",
      "Breaking content into tiny 50-word chunks across hundreds of doorway pages to manipulate AI scrapers.",
      "Purchasing mass-generated synthetic backlinks from automated private blog networks.",
    ],
    1
  ),
  q(
    "t01-v01-q5",
    "A corporate marketing team ramps up publishing volume from 4 to 30 blog posts per month by publishing raw AI drafts without human editing. Within 90 days, organic dwell time collapses and reader unsubscribe rates spike. According to Orbit Media's benchmarking and consumer sentiment research, what caused this brand failure?",
    [
      "The company's web hosting server ran out of disk space.",
      "Over-reliance on raw AI drafts flooded the site with generic, formulaic 'AI slop' lacking originality, personal experience, and factual rigor; research shows 49% of consumers perceive AI content quality as declining, while teams using human editors achieve twice the marketing ROI.",
      "Google Search permanently removed the company's domain from the internet.",
      "The AI model automatically inserted competitor logos into every paragraph.",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "A content team hosts a high-value 60-minute customer interview webinar. Following modern AI-assisted repurposing workflows, what tool stack efficiently transforms this single asset into a multi-channel campaign in an afternoon?",
    [
      "Typing the entire audio transcript manually into a spreadsheet.",
      "Using OpusClip to extract engaging short-form video clips with automated captions for social reels, Claude to synthesize the transcript into an in-depth thought leadership blog, Canva Magic Studio to generate promotional carousels, and Buffer to schedule cross-channel distribution.",
      "Deleting the webinar recording and creating ten unrelated text tweets from scratch.",
      "Running an automated voice synthesizer to replace the customer's voice with a robot voice.",
    ],
    1
  ),
  q(
    "t01-v01-q7",
    "When calculating the true financial Return on Investment (ROI) of an AI content marketing initiative, what common accounting omission artificially inflates reported profitability according to Growth Conductor? What cost categories are routinely overlooked",
    [
      "Overcounting the cost of electricity used by the marketing team's laptops.",
      "Counting only the software tool subscription while omitting the costs of human quality assurance (fact-checking and brand voice editing), strategic briefing, distribution, and analytics measurement infrastructure from the total cost denominator.",
      "Assuming that all website visitors immediately purchase products on their first visit.",
      "Subtracting customer lifetime value from the gross marketing budget.",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "An enterprise B2B software company audits content attribution in Google Analytics 4 (GA4). Why does relying on GA4's default 30-day key event lookback window cause healthy content marketing programs to appear unprofitable?",
    [
      "GA4 deletes all historical data every 30 days due to cloud server storage limits.",
      "B2B enterprise sales cycles typically require 90 to 120 days from initial educational content discovery to closed-won revenue; a 30-day lookback window terminates tracking prematurely, stripping top-of-funnel content of its legitimate influenced pipeline credit.",
      "Lookback windows apply exclusively to paid search ads and ignore organic website traffic.",
      "Google Analytics requires a paid enterprise license to measure conversion events longer than 7 days.",
    ],
    1
  ),
  q(
    "t01-v01-q9",
    "Under Singapore's Personal Data Protection Act (PDPA) and IMDA's Model AI Governance Framework, what strict data hygiene rule must digital marketers enforce when using generative AI tools for customer personalization?",
    [
      "Marketers must print all customer emails on physical paper before shredding them.",
      "Marketers must never paste unmasked customer personally identifiable information (PII), NRIC numbers, or confidential financial records into public consumer AI tools without an enterprise Zero Data Retention (ZDR) agreement; data must be anonymized with generic personas.",
      "Companies are legally prohibited from sending personalized emails to customers in Singapore.",
      "All marketing prompts must be submitted in Latin to comply with data privacy laws.",
    ],
    1
  ),
  q(
    "t01-v01-q10",
    "An Indian digital marketing agency prepares a multimedia advertising campaign incorporating synthetic AI voiceovers and virtual avatars. According to India's Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026, and the 5-step ethical checklist, what legal mandate and governance protocol must be executed?",
    [
      "Concealing all AI involvement to prevent consumers from developing skepticism toward the brand.",
      "Complying with India's mandatory labeling of synthetically generated audio and video marketing content, and executing the 5-step checklist: Tell (transparent disclosure), Check (rigorous fact-checking), Protect (data privacy), Respect (creator copyrights), and Own (human accountability for published claims)",
      "Listing the commercial AI software tool as a formal co-author on the company's patent filings.",
      "Removing all human review to achieve maximum content publishing velocity.",
    ],
    1
  ),
];

const AIC_CORE = [
  q(
    "t01-v02-q1",
    "An enterprise consumer brand uses generative AI tools to draft 100 email variations and social posts, but struggles to achieve meaningful conversion lift. According to marketing architecture research by Braze and CDP.com, what fundamental functional distinction separates Generative AI Content from AI Decisioning?",
    [
      "Generative AI operates on mobile apps only, while AI decisioning runs exclusively in email marketing.",
      "Generative AI produces the content library (drafts, headlines, visual variants), while AI decisioning reads live first-party customer behavioral data to select which specific piece each individual customer sees, on which channel, and at what optimal send-time.",
      "AI decisioning is a legal compliance filter that deletes all AI-generated content after 30 days.",
      "Generative AI requires no computing power, whereas AI decisioning runs on quantum mainframes.",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "In academic research on generative AI-driven marketing (Vidrih & Mayahi, arXiv:2303.08320; McKinsey, 2023), how does narrative storytelling powered by sequential transformer models fundamentally outperform traditional raw data reporting?",
    [
      "Storytelling models eliminate the need for customer purchase data entirely.",
      "Generative storytelling transforms cold statistical metrics into coherent, emotionally compelling brand narratives tailored to individual customer preferences and journey stages, significantly boosting brand affinity, recall, and conversion rates.",
      "Storytelling algorithms automatically convert all written content into Latin poetry.",
      "Search engines penalize websites that publish numerical statistics instead of fictional stories.",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "An enterprise content marketing operation structures its stack across the Three Technical Pillars of AI Content Marketing (Braze, CDP.com). What are the three core subsystems that enable scalable content operations?",
    [
      "HTML validators, graphic design monitors, and local printer spoolers.",
      "Generative writing models (drafting and rephrasing), predictive data analysis systems (identifying high-intent topics and audience affinity), and event-driven workflow automation (routing, approval, and multi-channel scheduling)",
      "Search engine scrapers, proxy rotators, and click-fraud generators.",
      "Spreadsheet macros, manual copywriters, and physical post office delivery systems.",
    ],
    1
  ),
  q(
    "t01-v02-q4",
    "A search marketing director optimizes an enterprise knowledge portal for semantic search and AI answer engines. According to SE Ranking and Google Search Central, why has entity-based semantic SEO replaced traditional keyword density optimization? How does semantic entity mapping change",
    [
      "Search engines now rank pages based on the total number of words on the page.",
      "Search engines evaluate relational Knowledge Graphs and dense vector embeddings connecting distinct entities (people, places, concepts), understanding contextual meaning and user intent rather than matching literal keyword string frequencies.",
      "Google has legally prohibited website owners from using keywords in title tags.",
      "Entity SEO applies exclusively to Wikipedia articles and cannot be used by commercial brands.",
    ],
    1
  ),
  q(
    "t01-v02-q5",
    "When a user submits a multi-faceted search inquiry on Google Search, the underlying AI systems execute 'query fan-out' and Retrieval-Augmented Generation (RAG). According to Google Search Central's official guidance, what content architecture best qualifies for citation in AI Overviews?",
    [
      "Creating hundreds of separate 50-word doorway pages targeting every query permutation.",
      "Leading sections with direct, non-commodity answers, structuring content with clear heading hierarchies and tables, and grounding content in E-E-A-T (first-hand experience, data, and author expertise) that RAG systems can extract as verified sources.",
      "Injecting hidden 'llms.txt' files and machine-readable text files into the server root directory.",
      "Purchasing mass-generated synthetic backlinks from private blog networks.",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "A technical SEO consultant advises an e-commerce brand to break all product guide articles into tiny 100-character fragments and deploy a specialized 'llms.txt' file to 'hack' Generative Engine Optimization (GEO). According to Google Search Central's official mythbusting guidance, what is Google's stance on these tactics?",
    [
      "Google requires all websites to implement llms.txt files by 2027 to remain indexed.",
      "Google explicitly ignores llms.txt files and artificial content chunking; Google's neural systems understand multi-topic nuance naturally and reward comprehensive, people-first content rather than manipulative formatting gimmicks.",
      "Content chunking increases organic search rankings by 400% across all queries.",
      "Google bans websites that publish articles longer than 500 words.",
    ],
    1
  ),
  q(
    "t01-v02-q7",
    "In multimodal digital marketing research (Ikeh, 2024), an e-commerce platform integrates customer clickstreams, product reviews, and browsing session dwell time into a data fusion pipeline. How does deep learning (such as LSTM networks) utilize this data to enhance real-time campaign optimization?",
    [
      "By converting all user clickstreams into animated GIF images.",
      "By capturing sequential temporal interaction patterns and combining structured behavioral logs with unstructured sentiment to forecast real-time conversion probability and dynamically trigger personalized creative interventions.",
      "By permanently locking user browser windows until an item is purchased.",
      "By replacing all web analytics with static monthly demographic surveys.",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "A Chief Marketing Officer reviews an AI content marketing initiative that reports a 450% ROI based on a simple 'software subscription vs content agency savings' calculation. According to Hovi Digital Lab and theStacc, what critical three-layer attribution framework must be applied to measure true commercial ROI?",
    [
      "Tracking social media likes, employee happiness, and font readability scores.",
      "Evaluating Layer 1 Campaign Performance (ROAS, CPA, CTR), Layer 2 Pipeline Impact (MQLs, SQLs, pipeline velocity, lead-to-close rates), and Layer 3 Business Outcomes (attributed revenue lift, CAC, CLV, and Marketing Efficiency Ratio MER)",
      "Counting the total number of words generated divided by the number of prompts submitted.",
      "Measuring only final last-click attribution over a 7-day conversion window.",
    ],
    1
  ),
  q(
    "t01-v02-q9",
    "When calculating the true financial return of an AI content marketing program, why does failing to account for human review labor and setting an uncalibrated 30-day attribution window produce invalid ROI figures (theStacc, Growth Conductor)?",
    [
      "Marketing software subscriptions automatically double in price every 30 days.",
      "Software subscriptions represent only 20-30% of true cost—omitting human editing/fact-checking labor understates investment, while a 30-day window prematurely terminates tracking for B2B sales cycles that require 90-120 days of multi-touch content influence.",
      "Human editors are legally prohibited from reviewing AI-generated marketing materials.",
      "Conversion rates cannot be measured after 14 days due to GDPR cookie restrictions.",
    ],
    1
  ),
  q(
    "t01-v02-q10",
    "An enterprise marketing organization deploys generative AI tools across global campaigns in Singapore, India, and the United States. According to institutional ethics guidelines (PRSA, Intelegencia, Singapore PDPA, India IT Rules 2026), what governance protocol and compliance standards must be enforced?",
    [
      "Concealing all AI involvement from consumers and uploading unmasked customer credit card data into public chatbots.",
      "Enforcing Zero Data Retention (ZDR) and customer PII anonymization, complying with synthetic media labeling mandates (India IT Amendment Rules 2026), and executing the 5-step ethical checklist: Tell (transparency), Check (factuality), Protect (privacy), Respect (IP/copyright), and Own (human accountability)",
      "Listing the commercial AI software tool as a 50% copyright co-owner on all marketing assets.",
      "Eliminating human editorial oversight to achieve maximum automated publishing speed.",
    ],
    1
  ),
];

const AIC_HANDS_ON = [
  q(
    "t01-v03-q1",
    "In Lab 1, a digital copywriter prompts ChatGPT with: 'Write a social media ad for our project management software'. The resulting output is filled with generic buzzwords ('revolutionize your workflow', 'unlock seamless synergy') and lacks conversion power. Following the 5-Layer Prompt Engineering framework (Alkemy, EICTA), what structured input eliminates this generic output?",
    [
      "Typing 'make it 100% human-sounding' fifty times in capital letters.",
      "Structuring the input across five explicit layers: Role Definition (senior performance copywriter), Context Loading (brand positioning & ICP specifics), Task Specification (3 Meta feed ad variations), Constraint Setting (banned buzzwords, character limits), and Output Format (numbered options with strategic rationales)",
      "Deleting the ChatGPT account and switching to manual pen and paper writing.",
      "Converting the prompt text into an encrypted binary executable file.",
    ],
    1
  ),
  q(
    "t01-v03-q2",
    "In Lab 1, a B2B marketing team wants to eliminate repetitive re-briefing overhead across daily AI writing sessions. According to prompt architecture best practices (Alkemy, Glean), what practical asset should the team construct once to ground all future drafting sessions?",
    [
      "A 500-page printed PDF manual stored in a physical filing cabinet.",
      "A persistent 150–250 word Brand Context Template that defines the brand identity, Ideal Customer Profile (ICP), core value propositions, tone of voice, and category differentiators, pasted as a system prompt at the start of every session.",
      "A spreadsheet listing every employee's personal home address and phone number.",
      "An automated script that permanently clears the model's memory every five minutes.",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "In Lab 2, a content marketer attempts to generate an entire 2,500-word cornerstone guide on enterprise martech in a single generation prompt. By section 4, the model drifts into circular repetition, forgets earlier definitions, and produces generic filler. What drafting methodology resolves this context window drift (GrowthX AI, TinyFish)?",
    [
      "Allowing the model to run unconstrained for 10,000 words without stopping.",
      "Section-by-section drafting: directing the model to generate one H2 section at a time against an approved outline, evaluating each output before proceeding, and running a dedicated brand voice pass across the assembled draft.",
      "Translating the entire article into German and back to English.",
      "Deleting all headings and formatting the article as a single continuous paragraph.",
    ],
    1
  ),
  q(
    "t01-v03-q4",
    "In Lab 2, during the dedicated brand voice pass on an assembled long-form draft, what specific editorial action is executed to elevate the piece above the statistical average of internet training data?",
    [
      "Adding 20 animated GIF memes into every section.",
      "Executing an explicit voice pass to prune banned clichés (e.g. 'delve', 'tapestry', 'game-changer'), inject proprietary company metrics (e.g. client case study data), harmonize terminology, and ensure smooth transitional bridges between sections.",
      "Running an automated synonym spinner to replace common words with archaic vocabulary.",
      "Removing all author bylines to publish the content anonymously.",
    ],
    1
  ),
  q(
    "t01-v03-q5",
    "In Lab 3, a content team converts an hour-long customer webinar recording into multi-channel marketing assets using Claude and OpusClip. When extracting speaker quotes for a LinkedIn thought leadership post and case study, what critical human verification step is mandatory (TinyFish, Purple Horizons)?",
    [
      "Allowing the AI model to fabricate plausible executive quotes that sound inspirational.",
      "Cross-checking every extracted quote and statistic against the primary audio transcript and timestamps to ensure the AI did not misattribute statements, alter meaning, or synthesize fictional customer endorsements.",
      "Deleting the customer's name and replacing it with a competitor's brand name.",
      "Translating all quotes into Latin to avoid copyright infringement.",
    ],
    1
  ),
  q(
    "t01-v03-q6",
    "In Lab 4, an SEO specialist structures a technical blog post to earn prominent citations in Google AI Overviews and answer engines (Perplexity, ChatGPT Search). According to Google Search Central and Generative Engine Optimization (GEO) principles, how should H2 sections be engineered?",
    [
      "Hiding full paragraphs in white text at the bottom of the webpage.",
      "Placing a concise, non-commodity 45–60 word direct answer paragraph immediately beneath the H2 question heading, supported by structured tables, bullet points, and verified E-E-A-T credentials that AI systems can easily extract as authoritative sources.",
      "Injecting a hidden 'llms.txt' file that instructs search crawlers to ignore competitor sites.",
      "Restricting the page to fewer than 50 total words to accelerate page speed.",
    ],
    1
  ),
  q(
    "t01-v03-q7",
    "In Lab 4, an agency consultant recommends breaking an established 3,000-word comprehensive guide into thirty separate 100-word pages and adding an 'llms.txt' file to 'hack' search engine generative visibility. According to Google Search Central's official guidance, what is Google's stance on this tactic?",
    [
      "Google rewards websites that use llms.txt files with automatic #1 rankings.",
      "Google explicitly ignores llms.txt files and artificial text chunking; Google's neural systems understand multi-topic depth naturally and prioritize comprehensive, people-first content with original expertise rather than manipulative formatting gimmicks.",
      "Google bans all websites that publish content exceeding 1,000 words.",
      "Text chunking is legally required under international digital copyright treaties.",
    ],
    1
  ),
  q(
    "t01-v03-q8",
    "In Lab 5, an enterprise marketing department produces social carousels and ad creatives using Canva Magic Studio and Adobe Firefly. What commercial governance feature justifies selecting Adobe Firefly for enterprise advertising visuals over unvetted public diffusion models?",
    [
      "Adobe Firefly creates animated cartoons faster than traditional video studios.",
      "Adobe Firefly is trained exclusively on licensed Adobe Stock, openly licensed content, and public domain materials, providing enterprise clients with full commercial copyright indemnification against third-party IP infringement claims.",
      "Adobe Firefly deletes all user accounts after 30 days to protect customer privacy.",
      "Adobe Firefly is the only generative image tool that runs without computer hardware.",
    ],
    1
  ),
  q(
    "t01-v03-q9",
    "In Lab 6, a marketing director evaluates an AI content initiative that reports a 600% ROI based solely on 'software subscription cost versus freelance writer hourly fees'. According to Hovi Digital Lab and theStacc, what critical cost categories were omitted that distort the true financial calculation?",
    [
      "The cost of snacks and coffee consumed by the marketing team during brainstorming sessions.",
      "The costs of human quality assurance (fact-checking, editorial review, and voice calibration labor), strategic creative briefing, distribution spend, and analytics measurement infrastructure, which represent up to 70–80% of total program investment.",
      "The cost of replacing the company's central web servers every two weeks.",
      "Subtracting customer lifetime value directly from gross ad spend.",
    ],
    1
  ),
  q(
    "t01-v03-q10",
    "In Lab 6, an Indian digital marketing agency launches an AI-driven video marketing campaign featuring synthetic avatars and AI voiceovers. According to India's Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026, and the 5-step ethical checklist, what legal mandate and governance protocol must be enforced?",
    [
      "Concealing all AI involvement to prevent consumers from developing skepticism toward the brand.",
      "Complying with India's mandatory labeling of synthetically generated audio and video marketing content, ensuring customer PII is scrubbed under PDPA/ZDR, and executing the 5-step checklist: Tell (transparency), Check (factuality), Protect (privacy), Respect (IP/copyright), and Own (human accountability)",
      "Listing the commercial AI software tool as a formal co-author on the company's patent filings.",
      "Removing all human review to achieve maximum content publishing velocity.",
    ],
    1
  ),
];

const AIC_PROJECT = [
  q(
    "t01-v04-q1",
    "An enterprise consumer brand uses generative AI tools to draft 100 email variations and social posts, but struggles to achieve meaningful conversion lift. According to marketing architecture research by Braze and CDP.com, what fundamental functional distinction separates Generative AI Content from AI Decisioning?",
    [
      "Generative AI operates on mobile apps only, while AI decisioning runs exclusively in email marketing.",
      "Generative AI produces the content library (drafts, headlines, visual variants), while AI decisioning reads live first-party customer behavioral data to select which specific piece each individual customer sees, on which channel, and at what optimal send-time.",
      "AI decisioning is a legal compliance filter that deletes all AI-generated content after 30 days.",
      "Generative AI requires no computing power, whereas AI decisioning runs on quantum mainframes.",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "A content marketing agency adopts Kerry Harrison's 'The AI Sandwich' operating model. How does this methodology structure the division of labor between human marketers and artificial intelligence systems?",
    [
      "Allowing AI to handle strategic goal setting and final publishing, while human interns format text fonts.",
      "Human Layer 1 establishes strategic goals, audience research, and detailed creative briefs; the AI Middle Layer accelerates drafting, ideation, and asset repurposing; Human Layer 2 performs rigorous fact-checking, voice calibration, and final editorial approval.",
      "Submitting raw prompts into AI tools and posting the output directly to social media without editing.",
      "Running three different AI tools sequentially without human review to automatically eliminate hallucinations.",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "A B2B SaaS content team curates a specialized AI marketing tech stack. When assigning functional responsibilities between Perplexity AI and Claude (Anthropic), what is the optimal architectural deployment?",
    [
      "Using Perplexity to generate abstract art illustrations and Claude to run SQL database queries.",
      "Deploying Perplexity for search-augmented discovery, statistical verification, and primary source citation; deploying Claude for long-form nuanced drafting, document synthesis, and maintaining consistent brand voice across complex whitepapers.",
      "Using both tools interchangeably for identical single-line prompts to see which runs faster.",
      "Restricting both tools to drafting meta descriptions of fewer than ten words.",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "An enterprise SEO director updates web content strategy in response to Google's Search Generative Experience (SGE) and AI Overviews. According to Google Search Central's official guidance, what content strategy effectively earns citations in AI answer engines?",
    [
      "Injecting hidden 'llms.txt' files and stuffing keywords into white text at the bottom of the page.",
      "Creating non-commodity, people-first content grounded in E-E-A-T (Experience, Expertise, Authoritativeness, and Trustworthiness) with clear structured Q&A; formatting, firsthand data, and original viewpoints that answer user intent deeply.",
      "Breaking content into tiny 50-word chunks across hundreds of doorway pages to manipulate AI scrapers.",
      "Purchasing mass-generated synthetic backlinks from automated private blog networks.",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "A corporate marketing team ramps up publishing volume from 4 to 30 blog posts per month by publishing raw AI drafts without human editing. Within 90 days, organic dwell time collapses and reader unsubscribe rates spike. According to Orbit Media's benchmarking and consumer sentiment research, what caused this brand failure?",
    [
      "The company's web hosting server ran out of disk space.",
      "Over-reliance on raw AI drafts flooded the site with generic, formulaic 'AI slop' lacking originality, personal experience, and factual rigor; research shows 49% of consumers perceive AI content quality as declining, while teams using human editors achieve twice the marketing ROI.",
      "Google Search permanently removed the company's domain from the internet.",
      "The AI model automatically inserted competitor logos into every paragraph.",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "A content team hosts a high-value 60-minute customer interview webinar. Following modern AI-assisted repurposing workflows, what tool stack efficiently transforms this single asset into a multi-channel campaign in an afternoon?",
    [
      "Typing the entire audio transcript manually into a spreadsheet.",
      "Using OpusClip to extract engaging short-form video clips with automated captions for social reels, Claude to synthesize the transcript into an in-depth thought leadership blog, Canva Magic Studio to generate promotional carousels, and Buffer to schedule cross-channel distribution.",
      "Deleting the webinar recording and creating ten unrelated text tweets from scratch.",
      "Running an automated voice synthesizer to replace the customer's voice with a robot voice.",
    ],
    1
  ),
  q(
    "t01-v04-q7",
    "When calculating the true financial Return on Investment (ROI) of an AI content marketing initiative, what common accounting omission artificially inflates reported profitability according to Growth Conductor? What cost categories are routinely overlooked",
    [
      "Overcounting the cost of electricity used by the marketing team's laptops.",
      "Counting only the software tool subscription while omitting the costs of human quality assurance (fact-checking and brand voice editing), strategic briefing, distribution, and analytics measurement infrastructure from the total cost denominator.",
      "Assuming that all website visitors immediately purchase products on their first visit.",
      "Subtracting customer lifetime value from the gross marketing budget.",
    ],
    1
  ),
  q(
    "t01-v04-q8",
    "An enterprise B2B software company audits content attribution in Google Analytics 4 (GA4). Why does relying on GA4's default 30-day key event lookback window cause healthy content marketing programs to appear unprofitable?",
    [
      "GA4 deletes all historical data every 30 days due to cloud server storage limits.",
      "B2B enterprise sales cycles typically require 90 to 120 days from initial educational content discovery to closed-won revenue; a 30-day lookback window terminates tracking prematurely, stripping top-of-funnel content of its legitimate influenced pipeline credit.",
      "Lookback windows apply exclusively to paid search ads and ignore organic website traffic.",
      "Google Analytics requires a paid enterprise license to measure conversion events longer than 7 days.",
    ],
    1
  ),
  q(
    "t01-v04-q9",
    "Under Singapore's Personal Data Protection Act (PDPA) and IMDA's Model AI Governance Framework, what strict data hygiene rule must digital marketers enforce when using generative AI tools for customer personalization?",
    [
      "Marketers must print all customer emails on physical paper before shredding them.",
      "Marketers must never paste unmasked customer personally identifiable information (PII), NRIC numbers, or confidential financial records into public consumer AI tools without an enterprise Zero Data Retention (ZDR) agreement; data must be anonymized with generic personas.",
      "Companies are legally prohibited from sending personalized emails to customers in Singapore.",
      "All marketing prompts must be submitted in Latin to comply with data privacy laws.",
    ],
    1
  ),
  q(
    "t01-v04-q10",
    "An Indian digital marketing agency prepares a multimedia advertising campaign incorporating synthetic AI voiceovers and virtual avatars. According to India's Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026, and the 5-step ethical checklist, what legal mandate and governance protocol must be executed?",
    [
      "Concealing all AI involvement to prevent consumers from developing skepticism toward the brand.",
      "Complying with India's mandatory labeling of synthetically generated audio and video marketing content, and executing the 5-step checklist: Tell (transparent disclosure), Check (rigorous fact-checking), Protect (data privacy), Respect (creator copyrights), and Own (human accountability for published claims)",
      "Listing the commercial AI software tool as a formal co-author on the company's patent filings.",
      "Removing all human review to achieve maximum content publishing velocity.",
    ],
    1
  ),
];

export const AI_TOOLS_IN_DIGITAL_MARKETING_MODULE1_QUIZZES = {
  "t01-v01": AIC_INTRO,
  "t01-v02": AIC_CORE,
  "t01-v03": AIC_HANDS_ON,
  "t01-v04": AIC_PROJECT,
};

const ASEO_INTRO = [
  q(
    "t02-v01-q1",
    "An e-commerce marketing director observes that over 50% of Google queries in their product category now surface Google AI Overviews and AI Mode summaries, while industry data reveals 68% of searches end without a website click. How has this shifted the functional definition of an 'AI SEO Tool' in 2026 (AiTLAS, Rankability)?",
    [
      "AI SEO tools now exclusively replace human web developers with automated code compilers.",
      "The category has split into two: Category 1 optimizes content and backlinks for Google's traditional ranked blue links (Semrush, Surfer, Ahrefs), while Category 2 tracks and improves brand citations and sentiment inside AI-generated answers (AITLAS, Rankability, Peec AI)",
      "AI SEO tools are legally prohibited from tracking organic Google search results.",
      "AI SEO tools only operate on social media platforms like TikTok and Instagram.",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "When a potential customer asks an AI engine like Google AI Mode or Perplexity: 'What is the best CRM software for a 50-person consulting firm?', what computational retrieval process does the AI engine execute in the background to formulate its cited answer (Reliablesoft, Search Engine Land)?",
    [
      "The AI model queries only the website that paid the highest sponsored advertisement bid.",
      "The AI model executes Query Fan-Out: breaking the prompt into multiple concurrent background sub-searches (e.g. pricing, integration, user reviews), retrieving top organic pages, and synthesizing a consolidated answer with citation links via RAG.",
      "The AI model searches only documents written in Latin before 1990",
      "The AI model generates an answer purely from memory without searching the live web.",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "An enterprise SEO team uses traditional SEO platforms (such as Semrush and Surfer SEO) to optimize blog posts to rank #1 on Google. However, when prospective buyers ask ChatGPT or Gemini for vendor recommendations, their brand is completely omitted from the AI's answer. What operational blind spot explains this discrepancy (AiTLAS, Semrush Enterprise)?",
    [
      "ChatGPT and Gemini refuse to index websites with domain authority below 90",
      "Traditional SEO tools only measure ranked blue-link SERPs, keyword volume, and backlink counts; they cannot monitor prompt share of voice, AI citation sources, or conversational sentiment inside closed LLM answer engines.",
      "Websites ranking #1 on Google are automatically blocked by AI web scrapers.",
      "Traditional SEO platforms do not function on desktop web browsers.",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "A content team notices that their generic blog post '7 Tips for Small Business Accounting' is frequently summarized by Google AI Overviews, but the AI never cites or links to their domain. According to Google Search Central's official guidance and Reliablesoft, why was the page omitted from citations? What is 'commodity content' and",
    [
      "The article did not include an animated video GIF in the header.",
      "The content was generic 'commodity content' that merely repeated common knowledge already widespread online; AI engines treat commodity information as general knowledge and synthesize answers without citing, reserving citations for non-commodity pages with original E-E-A-T depth and proprietary data.",
      "The article had more than 1,000 words, which exceeds Google's indexing capacity.",
      "The website was missing an 'llms.txt' file in its root directory.",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "In academic research on Generative Search Engine Optimization (CC-GSEO-Bench, arXiv:2402.16893), which content enrichment and formatting strategy achieved the highest empirical score across Exposure, Faithful Credit, and Causal Impact in generative search answers?",
    [
      "Repeating the primary target keyword 50 times in white text at the bottom of the page.",
      "Direct quotations and cited credible sources ('More Quotes' & 'Citing Credible Sources'), supported by structured comparison tables and factual data, which facilitate the LLM's ability to attribute and cite claims accurately.",
      "Rewriting all sentences using poetic rhyming couplets.",
      "Converting the entire webpage into an image file.",
    ],
    1
  ),
  q(
    "t02-v01-q6",
    "An agency engineering team builds an 'Agentic SEO Workflow' (Search Engine Land, Nikki Lam). Rather than typing one-off prompts into ChatGPT, how does an agentic system automate content optimization at enterprise scale?",
    [
      "An autonomous script that posts random unedited AI text directly to WordPress without review.",
      "A centralized pipeline connecting automated live SERP scraping (via DataForSEO), vector embedding keyword clustering, prompt engineering with domain variables, structured content brief generation, and human strategist QA verification.",
      "A software program that sends automated spam emails to competitor webmasters.",
      "A script that downloads competitors' websites and re-uploads them under new domain names.",
    ],
    1
  ),
  q(
    "t02-v01-q7",
    "A technical SEO consultant advises an e-commerce brand to break all articles into tiny 100-character fragments and deploy a specialized 'llms.txt' file in the root directory to 'hack' Generative Engine Optimization (GEO). According to Google Search Central's official guidance, what is Google's stance on this tactic?",
    [
      "Google requires all websites to implement llms.txt files by 2027 to remain indexed.",
      "Google explicitly ignores llms.txt files and artificial content chunking; Google's neural systems understand multi-topic depth naturally and prioritize comprehensive, people-first content with original expertise rather than manipulative formatting gimmicks.",
      "Content chunking increases organic search rankings by 400% across all queries.",
      "Google bans websites that publish articles longer than 500 words.",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "An SEO analyst wants to track how often their company is appearing in Google's generative search experiences. In late 2026,",
    [
      "Google Ads Keyword Planner",
      "Google Search Console's Generative AI performance report, which displays impression counts for pages surfaced in AI Overviews and AI Mode.",
      "Google Maps Street View console",
      "Google Play Store developer console",
    ],
    1
  ),
  q(
    "t02-v01-q9",
    "A digital marketing agency reviews third-party research showing that Reddit, YouTube, Wikipedia, and LinkedIn are among the most frequently cited sources in AI-generated answers. What reputation and off-page strategy should the agency prioritize to improve client AI visibility (Reliablesoft)?",
    [
      "Creating thousands of fake bot accounts on Reddit to upvote corporate sales pitches.",
      "Building genuine off-site presence: engaging in real community discussions on Reddit, publishing clear YouTube explainer videos with full transcripts, and encouraging authentic customer reviews, establishing internet-wide consensus that LLMs recognize as trusted authority.",
      "Paying private blog networks (PBNs) to generate 10,000 automated forum profile links.",
      "Filing legal lawsuits against review websites that post neutral ratings.",
    ],
    1
  ),
  q(
    "t02-v01-q10",
    "An enterprise marketing organization evaluates its AI SEO tool stack across 200 client accounts. According to the Professional AI SEO Verification Checklist and ethical standards (Search Engine Land, AiTLAS), what unified operational protocol must the team maintain?",
    [
      "Relying 100% on automated AI content generators without human review to maximize daily article output.",
      "Combining traditional SEO research tools (for technical health, rankings, and backlinks) with dedicated AI visibility platforms (for prompt tracking and AEO citations), enforcing human fact-checking on all AI drafts, structuring content with direct Q&A; blocks, and avoiding deceptive algorithm manipulation.",
      "Banning all organic search optimization and spending 100% of marketing budgets on television commercials.",
      "Publishing false customer testimonials generated by chatbots to boost online sentiment.",
    ],
    1
  ),
];

const ASEO_CORE = [
  q(
    "t02-v02-q1",
    "In modern information retrieval and search engine theory (OrganiKPI, Couler, SE Ranking), how do High-Dimensional Vector Embeddings fundamentally overcome the historical 'vocabulary mismatch' limitation inherent in traditional lexical BM25 algorithms?",
    [
      "Vector search models translate all queries into binary machine code before scanning text.",
      "Vector models map words, queries, and documents into a continuous high-dimensional geometric space (768+ dimensions) where semantically related concepts share close proximity via cosine similarity, matching intent even when authors use distinct vocabularies.",
      "Vector models permanently restrict search queries to fewer than ten characters.",
      "BM25 keyword matching was declared illegal under international copyright law.",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "When a search engine like Google transitions from keyword indexing to Entity-Based Search, how do algorithms represent real-world concepts and disambiguate terms with multiple meanings (e.g. 'Apple' the tech brand vs 'apple' the fruit)?",
    [
      "By counting which word has more vowels in the title tag.",
      "By parsing statements into subject-predicate-object semantic triples and mapping entities into interconnected Knowledge Graphs, using surrounding context vectors to disambiguate identical tokens.",
      "By randomly selecting one definition and permanently ignoring the other.",
      "By requiring webmasters to pay a sponsored ad bid to claim specific word meanings.",
    ],
    1
  ),
  q(
    "t02-v02-q3",
    "In generative search environments (Google AI Overviews, Perplexity Pro Search, ChatGPT Search), what computational process occurs when a user submits a multi-faceted prompt like: 'What is the best enterprise ERP for multi-currency manufacturing'?",
    [
      "The AI model queries only the single webpage that paid the highest sponsored advertisement bid.",
      "The engine executes Query Fan-Out: breaking the prompt into multiple concurrent background sub-queries targeting pricing, compliance, and user reviews, retrieving top pages, and synthesizing a cited answer via RAG.",
      "The AI model searches only documents written before 1990 stored on offline magnetic tape.",
      "The AI model generates an answer purely from memory without accessing web indices.",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "A content team notices that their generic blog post '7 Tips for Small Business Accounting' is frequently summarized by Google AI Overviews, but the AI never cites or links to their domain. According to Google Search Central's official guidance and Reliablesoft, why was the page omitted from citations? What is 'commodity content' and",
    [
      "The article did not include an animated video GIF in the header.",
      "The content was generic 'commodity content' that merely repeated common knowledge already widespread online; AI engines treat commodity information as general knowledge and synthesize answers without citing, reserving citations for non-commodity pages with original E-E-A-T depth and proprietary data.",
      "The article had more than 1,000 words, which exceeds Google's indexing capacity.",
      "The website was missing an 'llms.txt' file in its root directory.",
    ],
    1
  ),
  q(
    "t02-v02-q5",
    "In academic research on Generative Search Engine Optimization (CC-GSEO-Bench, arXiv:2402.16893), which content enrichment and formatting strategy achieved the highest empirical score across Exposure, Faithful Credit, and Causal Impact in generative search answers?",
    [
      "Repeating the primary target keyword 50 times in white text at the bottom of the page.",
      "Direct quotations and cited credible sources ('More Quotes' & 'Citing Credible Sources'), supported by structured comparison tables and factual data, which facilitate the LLM's ability to attribute and cite claims accurately.",
      "Rewriting all sentences using poetic rhyming couplets.",
      "Converting the entire webpage into an image file.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "An agency engineering team builds an 'Agentic SEO Workflow' (Search Engine Land, Nikki Lam). Rather than typing one-off prompts into ChatGPT, how does an agentic system automate content optimization at enterprise scale?",
    [
      "An autonomous script that posts random unedited AI text directly to WordPress without review.",
      "A centralized pipeline connecting automated live SERP scraping (via DataForSEO), vector embedding keyword clustering, prompt engineering with domain variables, structured content brief generation, and human strategist QA verification.",
      "A software program that sends automated spam emails to competitor webmasters.",
      "A script that downloads competitors' websites and re-uploads them under new domain names.",
    ],
    1
  ),
  q(
    "t02-v02-q7",
    "A technical SEO consultant advises an e-commerce brand to break all articles into tiny 100-character fragments and deploy a specialized 'llms.txt' file in the root directory to 'hack' Generative Engine Optimization (GEO). According to Google Search Central's official guidance, what is Google's stance on this tactic?",
    [
      "Google requires all websites to implement llms.txt files by 2027 to remain indexed.",
      "Google explicitly ignores llms.txt files and artificial content chunking; Google's neural systems understand multi-topic depth naturally and prioritize comprehensive, people-first content with original expertise rather than manipulative formatting gimmicks.",
      "Content chunking increases organic search rankings by 400% across all queries.",
      "Google bans websites that publish articles longer than 500 words.",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "An enterprise webmaster manages crawler access in robots.txt. If the company wants its content surfaced and cited in ChatGPT Search and Perplexity while preventing its proprietary text from being used to train future foundation models, how must robots.txt be configured?",
    [
      "Disallowing all user agents completely using 'Disallow: /' across the entire site.",
      "Allowing search retrieval bots (e.g. OAI-SearchBot, PerplexityBot) while adding Disallow directives for model training scrapers (e.g. GPTBot, Google-Extended), ensuring search referral visibility without uncompensated training scraping.",
      "Deleting the robots.txt file permanently from the server.",
      "Switching all web pages from HTTPS to unencrypted HTTP.",
    ],
    1
  ),
  q(
    "t02-v02-q9",
    "A digital marketing agency reviews third-party research showing that Reddit, YouTube, Wikipedia, and LinkedIn are among the most frequently cited sources in AI-generated answers. What reputation and off-page strategy should the agency prioritize to improve client AI visibility (Reliablesoft)?",
    [
      "Creating thousands of fake bot accounts on Reddit to upvote corporate sales pitches.",
      "Building genuine off-site presence: engaging in real community discussions on Reddit, publishing clear YouTube explainer videos with full transcripts, and encouraging authentic customer reviews, establishing internet-wide consensus that LLMs recognize as trusted authority.",
      "Paying private blog networks (PBNs) to generate 10,000 automated forum profile links.",
      "Filing legal lawsuits against review websites that post neutral ratings.",
    ],
    1
  ),
  q(
    "t02-v02-q10",
    "An enterprise marketing organization evaluates its AI SEO tool stack across 200 client accounts. According to the Professional AI SEO Architecture Verification Checklist, what unified operational protocol must the team maintain?",
    [
      "Relying 100% on automated AI content generators without human review to maximize daily article output.",
      "Combining traditional SEO research tools (for technical health, rankings, and backlinks) with dedicated AI visibility platforms (for prompt tracking and AEO citations), enforcing human fact-checking on all AI drafts, structuring content with direct Q&A; blocks, and avoiding deceptive algorithm manipulation.",
      "Banning all organic search optimization and spending 100% of marketing budgets on television commercials.",
      "Publishing false customer testimonials generated by chatbots to boost online sentiment.",
    ],
    1
  ),
];

const ASEO_HANDS_ON = [
  q(
    "t02-v03-q1",
    "In Lab 1, a digital marketing team audits brand presence across generative answer engines using an AI visibility tracking platform (such as AITLAS or Rankability). When testing high-intent commercial prompts (e.g. 'What is the top enterprise warehouse management software for retail?'), what multi-engine diagnostic metrics must the team inspect?",
    [
      "The number of animated GIFs displayed on the search engine's homepage.",
      "Brand Mention Status (whether the brand was recommended), Share of Voice SOV (ranking in the top 3 recommendations), sentiment classification, and the specific third-party source URLs (e.g. Reddit, G2, YouTube) cited by the model.",
      "The amount of server RAM consumed by the user's laptop during the query.",
      "The length of the search engine's privacy policy document.",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "In Lab 1, the AI citation audit reveals that while competitors are consistently cited in ChatGPT Search and Perplexity, the student's company is omitted despite having higher traditional domain authority. Upon inspecting the cited sources, the student observes competitors are mentioned across prominent Reddit threads and YouTube review videos. What tactical off-page action resolves this citation deficit?",
    [
      "Submitting automated spam complaints to delete competitor Reddit accounts.",
      "Executing an off-site digital PR and community engagement sprint: participating authentically in relevant Reddit discussions, publishing detailed YouTube video reviews with clear transcripts, and gathering verified customer reviews to build internet-wide consensus.",
      "Repeating the target brand name 100 times in hidden white text on the company homepage.",
      "Deleting the company website and operating exclusively via direct mail flyers.",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "In Lab 2, an SEO specialist uses NLP tools (such as Surfer SEO or spaCy) to extract semantic entities from top-ranking SERP competitors. Why is analyzing entity co-occurrence and topical density superior to traditional keyword density matching?",
    [
      "Entity tools automatically purchase expired domain names to redirect traffic.",
      "Entity extraction identifies missing conceptual sub-topics, industry standards, and related technologies (e.g. RFID tracking, multi-carrier APIs) that search Knowledge Graphs expect in comprehensive topical guides, allowing the author to eliminate knowledge gaps.",
      "Entity extraction reduces the total word count of an article to under 100 words.",
      "Entity tools convert all text into binary machine code before publishing.",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "In Lab 2, the student authors Schema.org structured data to disambiguate the brand in machine-readable search Knowledge Graphs. Why is structuring markup as an interconnected JSON-LD '@graph' array with '@id' node references superior to isolated, disconnected schema blocks?",
    [
      "Connected graph arrays compress webpage image files by 80%",
      "Interconnected '@graph' arrays use explicit '@id' node identifiers to link the Organization, its Software Product, and the Article Author together into a unified relational Knowledge Graph that search indexers can parse without entity confusion.",
      "Disconnected schema blocks are legally prohibited by search engine webmaster guidelines.",
      "Connected schema graphs force Google to index the website within 60 seconds.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "In Lab 3, a content creator optimizes an informational guide for Google AI Overviews and featured snippets. What structural copy pattern should be placed immediately beneath each question-formatted H2 heading (e.g. 'How Does Cloud ERP Reduce Logistics Costs?')?",
    [
      "A long 500-word personal anecdote about the author's childhood vacations.",
      "A concise, non-commodity 45–60 word direct answer paragraph that defines the core concept and directly satisfies user search intent without conversational filler, followed by structured bullet points or data tables.",
      "An embedded video autoplaying at maximum audio volume.",
      "A pop-up form asking the visitor for their credit card information.",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "In Lab 3, when comparing multiple enterprise software platforms, why does converting bulleted feature lists into a clean HTML table element dramatically improve generative citation rates (CC-GSEO-Bench, arXiv:2402.16893)?",
    [
      "HTML tables increase the webpage font size automatically.",
      "Structured comparison tables provide clear row-and-column data mappings (feature, platform name, capability rating) that LLM document scrapers can easily lift and synthesize directly into conversational comparison cards.",
      "HTML tables block competitor websites from crawling the page.",
      "Generative search engines refuse to read web pages that contain bulleted lists.",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "In Lab 4, an enterprise systems administrator configures server-level crawling access in robots.txt. The company wants its research articles surfaced and cited in ChatGPT Search and Perplexity, but wants to prevent its proprietary text from being scraped to train future foundation models. How must robots.txt be structured?",
    [
      "Disallowing all web crawlers using 'Disallow: /' across the entire website.",
      "Adding 'Allow: /' directives for search retrieval bots (e.g. User-agent: OAI-SearchBot, PerplexityBot) while adding 'Disallow: /' directives for model training scrapers (e.g. User-agent: GPTBot, Google-Extended, ClaudeBot)",
      "Deleting the robots.txt file entirely to make the website invisible to computers.",
      "Renaming the robots.txt file to sitemap.xml.",
    ],
    1
  ),
  q(
    "t02-v03-q8",
    "In Lab 4, an SEO engineer tests whether AI search bots can properly index a React Single-Page Application (SPA). Why must the engineer verify Server-Side Rendering (SSR) rather than relying on Client-Side Rendering (CSR)?",
    [
      "Client-Side Rendering is strictly prohibited by international digital privacy laws.",
      "Many AI crawlers and fast search scrapers operate headless HTTP requests without full JavaScript execution engines; CSR leaves them with an empty HTML root div, whereas SSR delivers fully hydrated text that can be immediately indexed.",
      "Server-Side Rendering permanently deletes all CSS styling from the website.",
      "React applications cannot be connected to the internet without SSR.",
    ],
    1
  ),
  q(
    "t02-v03-q9",
    "In Lab 5, an analyst ingests 1,000 raw keyword search queries into a Python script using Sentence-Transformers and Agglomerative Clustering. How does semantic clustering prevent the common SEO failure of 'keyword cannibalization'?",
    [
      "It automatically submits copyright infringement notices against competitor blogs.",
      "It groups semantically similar queries sharing identical search intent and SERP overlap into unified topic clusters, ensuring that one comprehensive pillar page targets the entire cluster rather than publishing 10 thin, competing pages.",
      "It deletes all keywords that have fewer than 100 monthly searches.",
      "It forces search engines to rank the homepage for all 1,000 keywords.",
    ],
    1
  ),
  q(
    "t02-v03-q10",
    "In Lab 6, an analytics lead establishes an enterprise tracking dashboard to monitor organic performance in 2026. According to the Professional AI SEO Verification Checklist, what dual telemetry setup captures both Google AI Overviews and conversational AI referral traffic?",
    [
      "Monitoring vanity social media follower counts while ignoring Google Search Console.",
      "Isolating Generative AI performance impressions in Google Search Console to track AI Overview reach, paired with custom GA4 referral channel groupings filtering sessions from chatgpt.com, perplexity.ai, and copilot.microsoft.com.",
      "Deleting all web analytics tools to rely exclusively on physical telephone inquiries.",
      "Assuming that all website traffic originated from paid search advertisements.",
    ],
    1
  ),
];

const ASEO_PROJECT = [
  q(
    "t02-v04-q1",
    "An e-commerce marketing director observes that over 50% of Google queries in their product category now surface Google AI Overviews and AI Mode summaries, while industry data reveals 68% of searches end without a website click. How has this shifted the functional definition of an 'AI SEO Tool' in 2026 (AiTLAS, Rankability)?",
    [
      "AI SEO tools now exclusively replace human web developers with automated code compilers.",
      "The category has split into two: Category 1 optimizes content and backlinks for Google's traditional ranked blue links (Semrush, Surfer, Ahrefs), while Category 2 tracks and improves brand citations and sentiment inside AI-generated answers (AITLAS, Rankability, Peec AI)",
      "AI SEO tools are legally prohibited from tracking organic Google search results.",
      "AI SEO tools only operate on social media platforms like TikTok and Instagram.",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "When a potential customer asks an AI engine like Google AI Mode or Perplexity: 'What is the best CRM software for a 50-person consulting firm?', what computational retrieval process does the AI engine execute in the background to formulate its cited answer (Reliablesoft, Search Engine Land)?",
    [
      "The AI model queries only the website that paid the highest sponsored advertisement bid.",
      "The AI model executes Query Fan-Out: breaking the prompt into multiple concurrent background sub-searches (e.g. pricing, integration, user reviews), retrieving top organic pages, and synthesizing a consolidated answer with citation links via RAG.",
      "The AI model searches only documents written in Latin before 1990",
      "The AI model generates an answer purely from memory without searching the live web.",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "An enterprise SEO team uses traditional SEO platforms (such as Semrush and Surfer SEO) to optimize blog posts to rank #1 on Google. However, when prospective buyers ask ChatGPT or Gemini for vendor recommendations, their brand is completely omitted from the AI's answer. What operational blind spot explains this discrepancy (AiTLAS, Semrush Enterprise)?",
    [
      "ChatGPT and Gemini refuse to index websites with domain authority below 90",
      "Traditional SEO tools only measure ranked blue-link SERPs, keyword volume, and backlink counts; they cannot monitor prompt share of voice, AI citation sources, or conversational sentiment inside closed LLM answer engines.",
      "Websites ranking #1 on Google are automatically blocked by AI web scrapers.",
      "Traditional SEO platforms do not function on desktop web browsers.",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "A content team notices that their generic blog post '7 Tips for Small Business Accounting' is frequently summarized by Google AI Overviews, but the AI never cites or links to their domain. According to Google Search Central's official guidance and Reliablesoft, why was the page omitted from citations? What is 'commodity content' and",
    [
      "The article did not include an animated video GIF in the header.",
      "The content was generic 'commodity content' that merely repeated common knowledge already widespread online; AI engines treat commodity information as general knowledge and synthesize answers without citing, reserving citations for non-commodity pages with original E-E-A-T depth and proprietary data.",
      "The article had more than 1,000 words, which exceeds Google's indexing capacity.",
      "The website was missing an 'llms.txt' file in its root directory.",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "In academic research on Generative Search Engine Optimization (CC-GSEO-Bench, arXiv:2402.16893), which content enrichment and formatting strategy achieved the highest empirical score across Exposure, Faithful Credit, and Causal Impact in generative search answers?",
    [
      "Repeating the primary target keyword 50 times in white text at the bottom of the page.",
      "Direct quotations and cited credible sources ('More Quotes' & 'Citing Credible Sources'), supported by structured comparison tables and factual data, which facilitate the LLM's ability to attribute and cite claims accurately.",
      "Rewriting all sentences using poetic rhyming couplets.",
      "Converting the entire webpage into an image file.",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "An agency engineering team builds an 'Agentic SEO Workflow' (Search Engine Land, Nikki Lam). Rather than typing one-off prompts into ChatGPT, how does an agentic system automate content optimization at enterprise scale?",
    [
      "An autonomous script that posts random unedited AI text directly to WordPress without review.",
      "A centralized pipeline connecting automated live SERP scraping (via DataForSEO), vector embedding keyword clustering, prompt engineering with domain variables, structured content brief generation, and human strategist QA verification.",
      "A software program that sends automated spam emails to competitor webmasters.",
      "A script that downloads competitors' websites and re-uploads them under new domain names.",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "A technical SEO consultant advises an e-commerce brand to break all articles into tiny 100-character fragments and deploy a specialized 'llms.txt' file in the root directory to 'hack' Generative Engine Optimization (GEO). According to Google Search Central's official guidance, what is Google's stance on this tactic?",
    [
      "Google requires all websites to implement llms.txt files by 2027 to remain indexed.",
      "Google explicitly ignores llms.txt files and artificial content chunking; Google's neural systems understand multi-topic depth naturally and prioritize comprehensive, people-first content with original expertise rather than manipulative formatting gimmicks.",
      "Content chunking increases organic search rankings by 400% across all queries.",
      "Google bans websites that publish articles longer than 500 words.",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "An enterprise webmaster manages crawler access in robots.txt. If the company wants its content surfaced and cited in ChatGPT Search and Perplexity while preventing its proprietary text from being used to train future foundation models, how must robots.txt be configured?",
    [
      "Disallowing all user agents completely using 'Disallow: /' across the entire site.",
      "Allowing search retrieval bots (e.g. OAI-SearchBot, PerplexityBot) while adding Disallow directives for model training scrapers (e.g. GPTBot, Google-Extended), ensuring search referral visibility without uncompensated training scraping.",
      "Deleting the robots.txt file permanently from the server.",
      "Switching all web pages from HTTPS to unencrypted HTTP.",
    ],
    1
  ),
  q(
    "t02-v04-q9",
    "A digital marketing agency reviews third-party research showing that Reddit, YouTube, Wikipedia, and LinkedIn are among the most frequently cited sources in AI-generated answers. What reputation and off-page strategy should the agency prioritize to improve client AI visibility (Reliablesoft)?",
    [
      "Creating thousands of fake bot accounts on Reddit to upvote corporate sales pitches.",
      "Building genuine off-site presence: engaging in real community discussions on Reddit, publishing clear YouTube explainer videos with full transcripts, and encouraging authentic customer reviews, establishing internet-wide consensus that LLMs recognize as trusted authority.",
      "Paying private blog networks (PBNs) to generate 10,000 automated forum profile links.",
      "Filing legal lawsuits against review websites that post neutral ratings.",
    ],
    1
  ),
  q(
    "t02-v04-q10",
    "An enterprise marketing leadership team designs a 90-day AI SEO and AEO adoption roadmap across 200 web properties. According to institutional governance and technical frameworks (Search Engine Land, AiTLAS), what sequence of milestones ensures sustainable, compliant scaling?",
    [
      "Immediately replacing all company content writers with uninspected automated bulk text generators on Day 1",
      "Days 1–30: Audit top 20 commercial prompts in AITLAS/Rankability, establish robots.txt crawler rules (allowing SearchBot while managing GPTBot), and implement JSON-LD Schema graph arrays; Days 31–60: Add 50-word direct answer blocks beneath H2 headings, inject HTML comparison tables, and execute an off-site community sprint across Reddit, YouTube, and G2; Days 61–90: Isolate GSC Generative AI impressions, configure GA4 AI referral channels, build Looker Studio executive attribution dashboards, and present client portfolio defense.",
      "Banning all organic search optimization and spending 100% of marketing budgets on television commercials.",
      "Publishing false customer testimonials generated by chatbots to boost online sentiment.",
    ],
    1
  ),
];

export const AI_TOOLS_IN_DIGITAL_MARKETING_MODULE2_QUIZZES = {
  "t02-v01": ASEO_INTRO,
  "t02-v02": ASEO_CORE,
  "t02-v03": ASEO_HANDS_ON,
  "t02-v04": ASEO_PROJECT,
};

const AAC_INTRO = [
  q(
    "t03-v01-q1",
    "A direct-to-consumer (DTC) performance marketing team struggles with a production bottleneck: their internal design studio requires 56 hours to produce 20 creative variations for a new product launch, leading to rapid ad fatigue. According to industry research (IAB, MMA Global, The Branded Agency), how does an AI ad creative pipeline transform performance marketing operations?",
    [
      "AI tools replace the need for an advertising budget by generating free clicks directly from search engines.",
      "AI pipelines automate background diffusion, product alpha-matting, and copywriting, compressing 20-variation production times from 56 hours down to under 7 hours while maintaining brand kit consistency across multiple canvas aspect ratios.",
      "AI ad creation software legally prohibits advertisers from A/B testing copy headlines.",
      "AI tools only generate text ads and cannot produce visual banners or video assets.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "A growth marketing lead launches a paid social campaign on Meta and TikTok using a single, high-performing video creative. By Day 10, the campaign frequency reaches 4.2, the Click-Through Rate (CTR) collapses by 65%, and the Cost Per Acquisition (CPA) doubles. What operational phenomenon occurred, and how do AI creative workflows resolve it? What causes creative fatigue and",
    [
      "The social media platform experienced a hardware server failure that deleted user engagement data.",
      "Creative fatigue caused by banner blindness and repeated audience exposure; resolved by deploying AI generators to refresh visual backgrounds, headline hooks, and format variations weekly without redesigning campaigns from scratch.",
      "The target audience permanently deleted their social media accounts after viewing the ad multiple times.",
      "The ad account ran out of digital storage memory.",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "Digital performance advertising has evolved across three distinct technological eras: Static Banners, Template-Based Dynamic Creative Optimization (DCO), and Multimodal Generative Synthesis. According to academic and industry frameworks (IJERT, Omneky), what is the core limitation of template-based DCO that generative AI overcomes?",
    [
      "DCO systems run exclusively on television broadcasts and cannot display on mobile devices.",
      "DCO relies on rigid, pre-defined templates that merely swap text strings and cutouts, producing repetitive and formulaic visuals that audiences learn to ignore; generative AI synthesizes entirely new contextual scenes, lighting, and tailored copy from scratch.",
      "DCO requires human artists to manually paint each pixel by hand.",
      "DCO platforms are legally restricted to monochrome black-and-white graphics.",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "A performance copywriter designs social media ad banners for a mobile feed. In visual conversion psychology, what is the '3-Second Visual Hook' rule, and how should canvas space be architected to maximize thumb-stopping power?",
    [
      "The product should be hidden behind a dark filter to create suspense for 10 seconds.",
      "The product must occupy 30% to 50% of the canvas with sharp focal contrast, vibrant complementary color palettes, and directional cues guiding the viewer's eye directly to the headline and primary CTA button within 3 seconds of mobile scrolling.",
      "The ad must contain at least 200 words of fine print explaining the company's corporate history.",
      "The ad must be displayed upside down to force the user to rotate their phone.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "A media buyer launches an omnichannel campaign across Instagram Feed, Stories, and Reels. Post-campaign analytics indicate that the 9:16 vertical video ads achieved poor conversion because the primary call-to-action button and brand logo were obscured by the platform's UI icons and caption overlays. What technical layout rule was violated?",
    [
      "Placing all text elements in the extreme bottom 10% of the video canvas.",
      "Safe zone compliance: in 9:16 vertical formats, all critical text, logos, and CTA buttons must be constrained within the central safe viewport, leaving top profile headers and bottom caption/icon zones clear of vital information.",
      "Rendering all videos in horizontal 16:9 aspect ratios regardless of mobile placement.",
      "Removing all text from the ad entirely",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "A performance marketing agency tests two visual creative variants on TikTok and Instagram Reels: Variant 1 is a glossy $10,000 corporate 3D studio commercial, while Variant 2 is an AI-generated authentic smartphone UGC-style video with native text overlay stickers. Why does native UGC-style creative consistently achieve higher engagement and conversion rates on social feeds?",
    [
      "UGC formats are legally required by international broadcast advertising standards.",
      "UGC formats blend seamlessly into organic social feeds without triggering immediate banner blindness, generating higher 3-second hook retention and lower CPA than disruptive, commercial-looking studio banners.",
      "Corporate studio commercials cannot be played on mobile smartphone screens.",
      "Social algorithms delete corporate video ads after 100 impressions.",
    ],
    1
  ),
  q(
    "t03-v01-q7",
    "An e-commerce brand notices that two competing advertisers bid the exact same maximum CPC bid ($2.00) in a Meta ad auction, yet Advertiser A consistently wins placements at a lower clearing cost than Advertiser B. According to Meta's Total Value auction formula (Total Value = Bid x Estimated Action Rate + Ad Quality), how does higher creative quality reduce actual clearing costs?",
    [
      "Higher creative quality bypasses the auction entirely and purchases ad space directly from platform engineers.",
      "Higher ad quality and estimated action rates increase the overall Total Value score, allowing engaging, high-relevance creatives to win auctions at lower clearing CPCs via second-price auction mechanics.",
      "Platform algorithms penalize advertisers who change creative backgrounds frequently.",
      "Advertiser B is charged an automatic 50% penalty fee for using non-standard aspect ratios.",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "A digital marketing director evaluates 50 candidate ad banner variations before allocating a $50,000 paid media budget. Rather than spending budget to test all 50 live in the auction, the director runs them through a predictive AI scoring engine (such as AdCreative.ai). How do predictive creative scoring models evaluate candidate ads before live auction spending?",
    [
      "The model polls employees via email to vote on their favorite color scheme.",
      "Trained on billions of historical ad impressions and conversion outcomes, the model analyzes color contrast, product visual prominence, text-to-image ratios, and emotional appeals to predict conversion probability scores.",
      "The model runs a live simulation by purchasing fake bot clicks from private servers.",
      "The model assigns random scores from 1 to 100 based on the file name length.",
    ],
    1
  ),
  q(
    "t03-v01-q9",
    "A marketing team adopts 'The AI Sandwich' operating model for paid ad creative generation. How does this methodology structure the division of labor between human marketers and AI generative engines?",
    [
      "Allowing AI models to set the total campaign budget and make final financial decisions autonomously.",
      "Human Layer 1 defines audience personas, emotional angles, and brand guidelines; AI Layer 2 accelerates production by generating dozens of background scenes, headline options, and multi-format sizes; Human Layer 3 audits brand voice, verifies factual claims, and approves final ad exports.",
      "Publishing raw, uninspected AI outputs directly into active campaigns without human review.",
      "Banning all generative software to rely exclusively on manual hand-drawn sketches.",
    ],
    1
  ),
  q(
    "t03-v01-q10",
    "An enterprise healthcare and financial brand deploys generative AI tools to create visual ad campaigns. Corporate legal counsel requires verification that all assets comply with intellectual property laws and consumer protection regulations (FTC, ASCI, India IT Rules 2026). According to the Professional AI Ad Creative Verification Checklist, what governance standards must be enforced?",
    [
      "Publishing unverified claims and concealing all AI involvement to maximize short-term click volume.",
      "Using commercially indemnified generative models (such as Adobe Firefly), embedding cryptographically signed C2PA provenance metadata, ensuring synthetic media disclosures comply with regulatory mandates, and conducting human editorial fact-checking on all claims and discount codes.",
      "Banning all advertising and deleting the company's social media accounts permanently.",
      "Listing the generative AI software tool as a formal co-author on the company's trademark filings.",
    ],
    1
  ),
];

const AAC_CORE = [
  q(
    "t03-v02-q1",
    "A direct-to-consumer (DTC) performance marketing team transitions from traditional Dynamic Creative Optimization (DCO) to modern multimodal generative AI ad platforms (such as Ad Genie or AdCreative AI). According to industry research (IJERT, IAB), what fundamental technical capability distinguishes multimodal generative AI ad platforms from traditional template-based DCO engines?",
    [
      "Generative platforms operate exclusively on mobile devices and cannot generate desktop display banners.",
      "Multimodal generative platforms combine automated visual background diffusion, product alpha-matting, and LLM copywriting to synthesize entirely new photorealistic assets from scratch, rather than merely swapping pre-rendered text into fixed static templates.",
      "Traditional DCO engines generate 3D animated video avatars automatically without code.",
      "Generative ad platforms are legally prohibited from integrating with programmatic ad exchanges.",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "A paid media buyer launches a paid social campaign on Meta and TikTok testing new product messaging. Following the 3x3x2 matrix testing framework (OMR Masterclass, adsventure), the buyer configures 3 distinct hooks, 3 visual styles, and 2 calls-to-action. How does launching all 18 permutations into an algorithmic campaign (such as Meta Advantage+ or CBO) optimize ad performance?",
    [
      "It forces the social platform to spend exactly 1/18th of the budget on every single creative variation permanently.",
      "It provides the platform's multi-armed bandit algorithms with diverse creative variance, allowing machine learning to automatically allocate budget to winning hook-visual-CTA combinations while suppressing ad fatigue.",
      "It causes the ad account to reset its learning phase every 24 hours.",
      "It guarantees that the first ad variant launched will win 100% of impressions.",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "An e-commerce brand notices that two competing advertisers bid the exact same maximum CPC bid ($2.00) in a Meta ad auction, yet Advertiser A consistently wins placements at a lower clearing cost than Advertiser B. According to Meta's Total Value auction formula (Total Value = Bid x Estimated Action Rate + Ad Quality), how does higher creative quality reduce actual clearing costs?",
    [
      "Higher creative quality bypasses the auction entirely and purchases ad space directly from platform engineers.",
      "Higher ad quality and estimated action rates increase the overall Total Value score, allowing engaging, high-relevance creatives to win auctions at lower clearing CPCs via second-price auction mechanics.",
      "Platform algorithms penalize advertisers who change creative backgrounds frequently.",
      "Advertiser B is charged an automatic 50% penalty fee for using non-standard aspect ratios.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "A growth marketing team scales budget on a single high-performing video ad creative. By Day 10, the campaign frequency reaches 4.2, the CTR drops by 65%, and the CPA doubles. What operational phenomenon occurred, and how do AI creative workflows systematically resolve it? What causes ad creative fatigue and",
    [
      "The social media platform experienced a server outage that corrupted user click histories.",
      "Creative fatigue caused by banner blindness and repeated audience exposure; resolved by deploying AI generators to refresh visual backgrounds, headline hooks, and aspect-ratio permutations weekly without redesigning campaigns from scratch.",
      "The target audience permanently deleted their social media accounts after seeing the ad.",
      "The ad account ran out of digital storage space.",
    ],
    1
  ),
  q(
    "t03-v02-q5",
    "A performance marketing agency tests two visual creative variants on TikTok and Instagram Reels: Variant 1 is a glossy $10,000 corporate 3D studio commercial, while Variant 2 is an AI-generated authentic smartphone UGC-style video with native text overlay stickers. Why does native UGC-style creative consistently achieve higher engagement and conversion rates on short-form video feeds (OMR Masterclass)?",
    [
      "UGC formats are legally required by international broadcast advertising standards.",
      "UGC formats blend seamlessly into organic social feeds without triggering immediate banner blindness, generating higher 3-second hook retention and lower CPA than disruptive, commercial-looking studio banners.",
      "Corporate studio commercials cannot be played on mobile smartphone screens.",
      "Social algorithms delete corporate video ads after 100 impressions.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "A mobile app developer launches a 9:16 vertical video ad campaign on Instagram Stories and TikTok. Post-campaign diagnostics reveal that click-through rates were 40% below benchmark because the primary CTA button and brand logo were covered by platform UI elements. What technical layout standard must AI ad creative tools enforce to prevent UI obstruction?",
    [
      "Centering all text within a 50x50 pixel box in the extreme top-right corner of the canvas.",
      "Safe zone compliance: keeping all critical text, logos, and CTA buttons within the central safe viewport to prevent visual occlusion by bottom caption overlays, like buttons, and top profile headers.",
      "Removing all CTA buttons from the video and instructing users to memorize the brand URL.",
      "Running video ads exclusively in landscape 16:9 format on mobile feeds.",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "A digital marketing director evaluates 50 candidate ad banner variations before allocating a $50,000 paid media budget. Rather than spending budget to test all 50 live in the auction, the director runs them through a predictive AI scoring engine (such as AdCreative.ai). How do predictive creative scoring models evaluate candidate ads before live auction spending?",
    [
      "The model polls employees via email to vote on their favorite color scheme.",
      "Trained on billions of historical ad impressions and conversion outcomes, the model analyzes color contrast, product visual prominence, text-to-image ratios, and emotional appeals to predict conversion probability scores.",
      "The model runs a live simulation by purchasing fake bot clicks from private servers.",
      "The model assigns random scores from 1 to 100 based on the file name length.",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "An AI ad generation pipeline (such as the Ad Genie research framework) ingests raw flat-lay photos of athletic footwear and automatically generates photorealistic advertising banners. What sequential computer vision and diffusion process enables end-to-end scene generation?",
    [
      "Converting the product image into a vector SVG file and stretching it across the canvas.",
      "Deep segmentation models (e.g. U-2-Net / rembg) perform alpha-matting to isolate the product cleanly, followed by a latent diffusion model using ControlNet to generate a contextual, perspective-matched 3D background with photorealistic lighting.",
      "Downloading random background images from public search engines without licensing.",
      "Applying a simple Gaussian blur filter over the entire canvas.",
    ],
    1
  ),
  q(
    "t03-v02-q9",
    "An enterprise healthcare and financial brand deploys generative AI image tools to create advertising visuals. Corporate legal counsel requires proof that the generated visual assets will not expose the firm to third-party copyright lawsuits. What technical and licensing standard protects enterprises against intellectual property infringement in AI ad generation (Adobe Firefly, IAB Playbook)?",
    [
      "Signing a waiver promising to delete all visual ads after 30 days.",
      "Using models trained exclusively on licensed stock, public domain, or authorized datasets (such as Adobe Firefly) that provide commercial copyright indemnification and embed cryptographically signed C2PA Content Credentials metadata certifying synthetic provenance.",
      "Using open-source diffusion models trained on unvetted public web scrapings without license checks.",
      "Claiming that generative AI imagery is legally exempt from all intellectual property laws.",
    ],
    1
  ),
  q(
    "t03-v02-q10",
    "An agency prepares an automated AI ad generation pipeline generating 1,000 localized ad variants across international markets. According to the Professional AI Ad Creative Verification Checklist and regulatory mandates (IAB, FTC, India IT Rules 2026), what unified validation gates must be enforced before campaign launch?",
    [
      "Publishing all 1,000 ad variants automatically without human review to maximize speed.",
      "Verifying safe zone compliance, checking brand kit color/font fidelity, fact-checking all product claims and discount codes, confirming commercial copyright clearance, and complying with synthetic media labeling mandates.",
      "Banning all A/B testing and running only one single creative variant per year.",
      "Listing the commercial AI software tool as a formal co-author on the company's trademark filings.",
    ],
    1
  ),
];

const AAC_HANDS_ON = [
  q(
    "t03-v03-q1",
    "In Lab 1, a performance marketing designer extracts product cutouts from raw e-commerce photography using an automated segmentation pipeline (such as U-2-Net / rembg). What critical visual artifact occurs if the alpha-matting threshold is improperly calibrated, and how does proper segmentation fix it?",
    [
      "The image file permanently corrupts into black-and-white pixels.",
      "Jagged, pixelated halo borders and clipped translucent edges (e.g. on glass bottles or mesh fabrics); resolved by generating soft, continuous alpha-channel gradations that preserve subtle reflections and natural contact shadows.",
      "The product changes into an entirely different product category.",
      "The segmentation tool deletes the background file from the cloud server.",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "In Lab 2, a student uses a latent diffusion model with ControlNet depth conditioning to place a skincare serum bottle into a Scandinavian bathroom scene. Why is locking the product with a ControlNet depth map essential prior to running background diffusion inpainting?",
    [
      "ControlNet increases the download speed of the image by 500%",
      "ControlNet locks the product's precise 3D geometry, aspect ratio, and label typography, preventing diffusion hallucination from warping brand logos or melting product boundaries while allowing the background scene to generate photorealistic lighting and shadows around it.",
      "ControlNet automatically translates all product labels into five languages.",
      "ControlNet converts the image into an animated 3D video file.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "In Lab 3, a performance copywriter prompts a language model to generate ad headlines for a mobile paid social campaign. If the headline exceeds 30 characters on a mobile screen, what UX defect occurs in the ad feed, and how does constraint prompting solve it?",
    [
      "The social media platform permanently bans the advertiser's ad account.",
      "The headline is truncated with an ellipsis (...), cutting off the value proposition and CTA; resolved by enforcing strict character ceilings (e.g. maximum 30 characters for headlines, 125 characters for primary text) directly in the prompt parameter schema.",
      "The ad text is automatically converted into uppercase letters.",
      "The mobile device automatically plays an audio alarm.",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "In Lab 4, an automated rendering script generates 9:16 vertical video and image creatives for TikTok and Instagram Reels. Why must the layout engine enforce a 250px bottom margin and 150px top margin safe zone?",
    [
      "Safe zones reduce server hosting costs by decreasing file size.",
      "Safe zones prevent critical headlines, logos, and CTA buttons from being covered by platform interface elements (account handles, music sound tags, engagement icons, and device camera notches)",
      "Safe zones ensure the image will only display on desktop computers.",
      "Safe zones prevent competitor advertisers from downloading the creative.",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "In Lab 5, a paid media buyer builds a structured 3x3x2 testing matrix for an e-commerce campaign. What are the three core structural dimensions of this testing discipline, and how many unique creative permutations does it generate?",
    [
      "3 target countries x 3 bid amounts x 2 ad accounts = 18 campaigns.",
      "3 Hook Angles (Pain, Proof, Benefit) x 3 Visual Execution Styles (Hero 3D, UGC, Before/After) x 2 CTAs (Direct vs Risk-Reversal) = 18 unique creative permutations.",
      "3 font sizes x 3 background colors x 2 borders = 18 static banners.",
      "3 video lengths x 3 voiceover languages x 2 music tracks = 18 radio ads.",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "In Lab 5, after deploying the 18-creative matrix into a Meta Advantage+ / Campaign Budget Optimization (CBO) campaign, how do multi-armed bandit algorithms allocate the daily ad spend across variants?",
    [
      "The algorithm divides the budget equally (1/18th per ad) every single day permanently.",
      "The algorithm dynamically tests variants and funnels the vast majority of spend toward the winning hook-visual-CTA combinations that generate the highest estimated action rate and engagement value.",
      "The algorithm pauses the campaign after 100 impressions to await manual review.",
      "The algorithm allocates all budget to the variant with the largest image file size.",
    ],
    1
  ),
  q(
    "t03-v03-q7",
    "In Lab 6, a growth marketing lead tracks ad performance in Meta Ads Manager. The ad frequency reaches 4.5 and the Click-Through Rate (CTR) declines by 35% over a 10-day period. What diagnosis applies, and what automated action should the team execute? What metric threshold signals creative fatigue and",
    [
      "The landing page server crashed; the team must switch hosting providers.",
      "Ad creative fatigue has occurred due to audience over-exposure; the team must refresh the creative matrix by generating new visual backgrounds and hook angles without resetting the campaign learning phase.",
      "The ad account was flagged for spam; all ads must be deleted.",
      "The target audience has permanently ceased buying products online.",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "In Lab 6, an enterprise marketing team audits its generative visual assets for legal compliance. How does inspecting C2PA Content Credentials metadata protect the brand against fraud and regulatory scrutiny?",
    [
      "C2PA credentials encrypt the image file so competitors cannot view it.",
      "C2PA embeds cryptographically signed, tamper-evident metadata that certifies the asset's generative AI provenance, model origin, and edit history, complying with synthetic media disclosure regulations.",
      "C2PA credentials automatically file copyright registration documents with the government.",
      "C2PA guarantees that the ad will achieve at least a 5% click-through rate.",
    ],
    1
  ),
  q(
    "t03-v03-q9",
    "In Lab 6, during pre-launch quality assurance, a human reviewer discovers that an AI copywriting tool generated a promotional headline: 'Get 50% Off Lifetime Supply Free!' which was not authorized by the client. What human-in-the-loop operating protocol prevents this defect from reaching live ad auctions?",
    [
      "Publishing the ad immediately and waiting for customer complaints.",
      "The AI Sandwich quality assurance gate: enforcing mandatory human editorial review to fact-check all pricing, promotional offers, and product claims before pushing assets to production ad accounts.",
      "Relying on the ad platform's automated review bot to catch promotional errors.",
      "Instructing the AI model to promise that it will never hallucinate.",
    ],
    1
  ),
  q(
    "t03-v03-q10",
    "An agency media director prepares an end-to-end AI ad creative campaign for a global consumer electronics client. According to the Professional AI Ad Creative Verification Checklist, what unified validation steps must be completed prior to campaign publication?",
    [
      "Publishing unreviewed AI drafts immediately to maximize deployment speed.",
      "Verifying safe zone margins across 1:1 and 9:16 canvases, checking brand kit color/font fidelity, validating factual accuracy of claims and discounts, confirming commercial copyright clearance on diffusion backgrounds, and deploying at least 3 distinct hook variations.",
      "Banning all A/B testing and running only one single creative asset per quarter.",
      "Disclosing corporate banking passwords in public Slack channels to facilitate reviews.",
    ],
    1
  ),
];

const AAC_PROJECT = [
  q(
    "t03-v04-q1",
    "A direct-to-consumer (DTC) performance marketing team transitions from traditional Dynamic Creative Optimization (DCO) to modern multimodal generative AI ad platforms (such as Ad Genie or AdCreative AI). According to industry research (IJERT, IAB), what fundamental technical capability distinguishes multimodal generative AI ad platforms from traditional template-based DCO engines?",
    [
      "Generative platforms operate exclusively on mobile devices and cannot generate desktop display banners.",
      "Multimodal generative platforms combine automated visual background diffusion, product alpha-matting, and LLM copywriting to synthesize entirely new photorealistic assets from scratch, rather than merely swapping pre-rendered text into fixed static templates.",
      "Traditional DCO engines generate 3D animated video avatars automatically without code.",
      "Generative ad platforms are legally prohibited from integrating with programmatic ad exchanges.",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "A performance marketing agency tests two visual creative variants on TikTok and Instagram Reels: Variant 1 is a glossy $10,000 corporate 3D studio commercial, while Variant 2 is an AI-generated authentic smartphone UGC-style video with native text overlay stickers. Why does native UGC-style creative consistently achieve higher engagement and conversion rates on social feeds?",
    [
      "UGC formats are legally required by international broadcast advertising standards.",
      "UGC formats blend seamlessly into organic social feeds without triggering immediate banner blindness, generating higher 3-second hook retention and lower CPA than disruptive, commercial-looking studio banners.",
      "Corporate studio commercials cannot be played on mobile smartphone screens.",
      "Social algorithms delete corporate video ads after 100 impressions.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "An e-commerce brand notices that two competing advertisers bid the exact same maximum CPC bid ($2.00) in a Meta ad auction, yet Advertiser A consistently wins placements at a lower clearing cost than Advertiser B. According to Meta's Total Value auction formula (Total Value = Bid x Estimated Action Rate + Ad Quality), how does higher creative quality reduce actual clearing costs?",
    [
      "Higher creative quality bypasses the auction entirely and purchases ad space directly from platform engineers.",
      "Higher ad quality and estimated action rates increase the overall Total Value score, allowing engaging, high-relevance creatives to win auctions at lower clearing CPCs via second-price auction mechanics.",
      "Platform algorithms penalize advertisers who change creative backgrounds frequently.",
      "Advertiser B is charged an automatic 50% penalty fee for using non-standard aspect ratios.",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "A growth marketing team scales budget on a single high-performing video ad creative. By Day 10, the campaign frequency reaches 4.2, the CTR drops by 65%, and the CPA doubles. What operational phenomenon occurred, and how do AI creative workflows systematically resolve it? What causes ad creative fatigue and",
    [
      "The social media platform experienced a server outage that corrupted user click histories.",
      "Creative fatigue caused by banner blindness and repeated audience exposure; resolved by deploying AI generators to refresh visual backgrounds, headline hooks, and aspect-ratio permutations weekly without redesigning campaigns from scratch.",
      "The target audience permanently deleted their social media accounts after seeing the ad.",
      "The ad account ran out of digital storage space.",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "A paid media buyer launches a paid social campaign on Meta and TikTok testing new product messaging. Following the 3x3x2 matrix testing framework (OMR Masterclass, adsventure), the buyer configures 3 distinct hooks, 3 visual styles, and 2 calls-to-action. How does launching all 18 permutations into an algorithmic campaign (such as Meta Advantage+ or CBO) optimize ad performance?",
    [
      "It forces the social platform to spend exactly 1/18th of the budget on every single creative variation permanently.",
      "It provides the platform's multi-armed bandit algorithms with diverse creative variance, allowing machine learning to automatically allocate budget to winning hook-visual-CTA combinations while suppressing ad fatigue.",
      "It causes the ad account to reset its learning phase every 24 hours.",
      "It guarantees that the first ad variant launched will win 100% of impressions.",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "A mobile app developer launches a 9:16 vertical video ad campaign on Instagram Stories and TikTok. Post-campaign diagnostics reveal that click-through rates were 40% below benchmark because the primary CTA button and brand logo were covered by platform UI elements. What technical layout standard must AI ad creative tools enforce to prevent UI obstruction?",
    [
      "Centering all text within a 50x50 pixel box in the extreme top-right corner of the canvas.",
      "Safe zone compliance: keeping all critical text, logos, and CTA buttons within the central safe viewport to prevent visual occlusion by bottom caption overlays, like buttons, and top profile headers.",
      "Removing all CTA buttons from the video and instructing users to memorize the brand URL.",
      "Running video ads exclusively in landscape 16:9 format on mobile feeds.",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "A digital marketing director evaluates 50 candidate ad banner variations before allocating a $50,000 paid media budget. Rather than spending budget to test all 50 live in the auction, the director runs them through a predictive AI scoring engine (such as AdCreative.ai). How do predictive creative scoring models evaluate candidate ads before live auction spending?",
    [
      "The model polls employees via email to vote on their favorite color scheme.",
      "Trained on billions of historical ad impressions and conversion outcomes, the model analyzes color contrast, product visual prominence, text-to-image ratios, and emotional appeals to predict conversion probability scores.",
      "The model runs a live simulation by purchasing fake bot clicks from private servers.",
      "The model assigns random scores from 1 to 100 based on the file name length.",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "An AI ad generation pipeline (such as the Ad Genie research framework) ingests raw flat-lay photos of athletic footwear and automatically generates photorealistic advertising banners. What sequential computer vision and diffusion process enables end-to-end scene generation?",
    [
      "Converting the product image into a vector SVG file and stretching it across the canvas.",
      "Deep segmentation models (e.g. U-2-Net / rembg) perform alpha-matting to isolate the product cleanly, followed by a latent diffusion model using ControlNet to generate a contextual, perspective-matched 3D background with photorealistic lighting.",
      "Downloading random background images from public search engines without licensing.",
      "Applying a simple Gaussian blur filter over the entire canvas.",
    ],
    1
  ),
  q(
    "t03-v04-q9",
    "An enterprise healthcare and financial brand deploys generative AI image tools to create advertising visuals. Corporate legal counsel requires proof that the generated visual assets will not expose the firm to third-party copyright lawsuits. What technical and licensing standard protects enterprises against intellectual property infringement in AI ad generation (Adobe Firefly, IAB Playbook)?",
    [
      "Signing a waiver promising to delete all visual ads after 30 days.",
      "Using models trained exclusively on licensed stock, public domain, or authorized datasets (such as Adobe Firefly) that provide commercial copyright indemnification and embed cryptographically signed C2PA Content Credentials metadata certifying synthetic provenance.",
      "Using open-source diffusion models trained on unvetted public web scrapings without license checks.",
      "Claiming that generative AI imagery is legally exempt from all intellectual property laws.",
    ],
    1
  ),
  q(
    "t03-v04-q10",
    "An enterprise marketing leadership team establishes a 90-day AI ad creative scaling roadmap across multiple product categories. According to the Professional AI Ad Creative Verification Checklist and regulatory mandates (IAB, FTC, India IT Rules 2026), what structured sequence of milestones operationalizes compliant, high-ROAS creative execution?",
    [
      "Immediately firing all human copywriters and generating 10,000 uninspected ad variants on Day 1",
      "Days 1–30: Ingest brand kit typography and HEX colors, configure 1:1 and 9:16 safe zone templates, and set up product alpha-matting; Days 31–60: Deploy ControlNet diffusion inpainting, launch the 3x3x2 multivariate matrix, and enable Advantage+ delivery; Days 61–90: Integrate predictive scoring, automate fatigue refreshes, embed C2PA provenance credentials, and present portfolio defense.",
      "Banning all A/B testing and running only one single creative asset per quarter.",
      "Publishing deceptive promotional claims generated by chatbots to boost click volume.",
    ],
    1
  ),
];

export const AI_TOOLS_IN_DIGITAL_MARKETING_MODULE3_QUIZZES = {
  "t03-v01": AAC_INTRO,
  "t03-v02": AAC_CORE,
  "t03-v03": AAC_HANDS_ON,
  "t03-v04": AAC_PROJECT,
};

const CBM_INTRO = [
  q(
    "t04-v01-q1",
    "An online retailer notices that 41% of consumers prefer messaging to phone or email support, but website visitors abandon shopping carts whenever support agents are offline. According to academic research (Chauhan, 2026; Chris Messina), how does 'Conversational Commerce' fundamentally transform this customer experience?",
    [
      "Conversational commerce eliminates website checkouts and forces all purchases to happen via physical mail.",
      "It replaces one-way passive browsing and static forms with real-time, interactive two-way dialogue, delivering 24/7 instant product guidance, answering pre-purchase questions, and qualifying buyers on their preferred messaging channels.",
      "It prohibits human sales representatives from interacting with online consumers.",
      "It requires all customer inquiries to be answered strictly in video format.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "In the structural taxonomy of chatbots (Zhang, 2025; Atlantis Press), virtual assistants are categorized across four primary technical axes: Communication Mode, Goal, Domain, and Approach. Which of the following correctly pairs a chatbot classification with its technical definition?",
    [
      "Communication mode is strictly limited to microwave radio signals.",
      "Approach classifies bots into Rule-based (fixed if-then decision trees), Retrieval-based (selecting pre-written responses via semantic matching), and Generative-based (large language models synthesizing dynamic answers in real time)",
      "Domain classification separates bots into those that run on laptops vs desktop PCs.",
      "Goal-oriented bots only operate when connected to municipal government databases.",
    ],
    1
  ),
  q(
    "t04-v01-q3",
    "An enterprise B2B software company implements a chatbot strictly on its pricing and contact pages. After 60 days, chat-assisted pipeline is stagnant. According to Lift AI's buyer intent research (Don Simpson), what fundamental structural flaw explains why page-based chatbot targeting fails?",
    [
      "Pricing pages automatically disable chatbot widgets due to browser firewall rules.",
      "Studies show that 88% of prospective enterprise buyers never visit the pricing page before abandoning; intent-based AI targeting evaluates real-time behavioral signals across all anonymous visitors to score intent with 85%+ accuracy.",
      "B2B buyers only interact with chatbots when accessing websites via gaming consoles.",
      "Chatbots placed on contact pages legally require manual user registration.",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "A chief marketing officer reviews research on the operational impact of chatbots in marketing (Hemanath et al., 2024; Journal of Informatics Education and Research). According to published empirical findings, what operational performance lift can an enterprise expect from a mature chatbot deployment?",
    [
      "A 100% reduction in all website traffic and complete elimination of marketing staff.",
      "A 60% increase in customer inquiry handling capacity, a 40% reduction in response times, an 80% automated resolution rate for routine questions without human intervention, and a 35% increase in conversion rates.",
      "A 50% increase in customer wait times and an 80% drop in brand customer satisfaction.",
      "Chatbots only operate during business hours and cannot resolve customer questions.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "In an empirical study on customer engagement across digital commerce platforms (Chauhan, 2026; IJCRM), 100 consumers were surveyed regarding the most useful features of conversational AI. What did the study reveal as the primary benefit valued by online shoppers?",
    [
      "The ability to play automated video game minigames inside the chat window.",
      "24/7 Support availability (40%), followed by Instant Replies (30%) and Personalized Recommendations (20%), proving that immediacy and continuous access drive customer satisfaction.",
      "Automated marketing advertisements that pop up every 30 seconds.",
      "The requirement to provide credit card numbers before asking a question.",
    ],
    1
  ),
  q(
    "t04-v01-q6",
    "Wembley Stadium, hosting events for up to 90,000 attendees, deployed an AI-powered frontline chatbot. According to published case study telemetry, what business outcome was achieved within eight months of deployment?",
    [
      "Wembley Stadium was forced to double its phone support team to handle angry fans.",
      "The chatbot generated over $1.5M in revenue in 8 months, handled up to 12,000 monthly chats regarding ticketing and merchandise, and allowed the organization to remove its public customer service phone number from the website.",
      "The chatbot caused a complete collapse in stadium ticket sales.",
      "The system could only process queries written in Latin.",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "Global furniture retailer IKEA launched its AI virtual assistant 'Billie' to handle customer service across digital touchpoints. According to company reports, what scale of operational efficiency did Billie deliver?",
    [
      "Billie resolved fewer than 2% of customer queries, leading to immediate cancellation.",
      "Billie handled approximately 47% of all customer inquiries (equating to 3.2 million interactions), resulting in nearly €13 million in operational savings while freeing human staff for complex consultations.",
      "Billie replaced 100% of store personnel across all global IKEA retail locations.",
      "Billie only functioned on social media platforms and was absent from the website.",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "Consumer research across live chat interactions reveals that up to 29% of customers cite scripted, impersonal responses and dead-end conversation loops as their biggest frustration. What architectural protocol prevents customer alienation when automated bots encounter complex queries (Up North Media, Master of Code)?",
    [
      "Programming the bot to repeat 'I do not understand' indefinitely until the user closes the window.",
      "Context-preserving human escalation handoffs: detecting query complexity or negative sentiment, transferring the user to a live agent, and passing the full chat transcript and intent data so the customer never repeats information.",
      "Permanently blocking users who ask questions containing more than 15 words.",
      "Shutting down the chat server whenever an unrecognized keyword is submitted.",
    ],
    1
  ),
  q(
    "t04-v01-q9",
    "In an analytical study of 180 digital consumers (Lakshmi, Palaniappan & Rathimeena, 2026), statistical testing examined customer perceptions of chatbot marketing. What did the study conclude regarding consumer privacy and security concerns?",
    [
      "Consumers have zero privacy concerns and prefer sharing all personal passwords with chatbots.",
      "Concerns regarding the misuse of personal information and the need for clear transparency in data usage significantly influence customer trust, requiring businesses to enforce robust data protection and explicit privacy disclosures.",
      "Privacy laws only apply to email marketing and do not cover chatbot conversations.",
      "Consumers over 50 years old refuse to use digital devices.",
    ],
    1
  ),
  q(
    "t04-v01-q10",
    "An enterprise e-commerce brand establishes a production chatbot marketing strategy across its website, WhatsApp, and Instagram channels. According to the Professional Chatbot Marketing Pre-Launch Verification Checklist and implementation roadmap (Up North Media, ChatBot.com), what unified sequence of validation gates must be verified before launch?",
    [
      "Deploying an unmonitored chatbot without testing and letting it make unverified sales promises.",
      "Defining a clear job description (support vs lead gen), calibrating intent-based triggers, building fallback routes with clarifying questions, validating seamless human handoffs with context transfer, and ensuring strict data privacy and PII protection.",
      "Restricting the chatbot exclusively to answering store hours and disabling all product links.",
      "Publishing customer chat transcripts publicly on social media to prove engagement.",
    ],
    1
  ),
];

const CBM_CORE = [
  q(
    "t04-v02-q1",
    "An enterprise technology architect evaluates a corporate conversational assistant using the Dragon1 Enterprise Architecture Framework. What structural division of responsibilities defines the Four-Tier Chatbot Architecture (Dragon1)?",
    [
      "Four identical database servers running in parallel without business logic.",
      "A Presentation Layer (chat UI/client software), a Business Logic Layer (search, answering, NLU, and dialogue decision engine), a Data Layer (database with questions, answers, and context), and a Communication/API Layer (external enterprise services and backends)",
      "Four separate customer service agents typing responses manually.",
      "A hardware framework consisting of keyboard, mouse, monitor, and printer.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "In consumer behavior and digital customer experience research (BPAS Journals, 2024; Oliver, 1980), how does Expectation-Confirmation Theory (ECT) explain consumer satisfaction during chatbot marketing interactions?",
    [
      "Satisfaction is determined solely by the number of words displayed on the chat widget.",
      "Consumer satisfaction is determined by the gap between prior expectations and actual perceived performance across speed, accuracy, friendliness, availability, ease of use, and helpfulness; confirming or exceeding expectations builds trust and purchase intention.",
      "Consumers expect chatbots to replace all human contact permanently.",
      "Satisfaction is completely independent of response speed or answer accuracy.",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "In theoretical modeling of conversational marketing engagement (Zhang, 2025; Chauhan, 2026), customer engagement is formulated as CE = K * (R + P + I). What do the core variables in this mathematical equation represent?",
    [
      "R = Radio signals, P = Printing speed, I = Internet bandwidth.",
      "R = Response speed and 24/7 availability, P = Personalization depth, and I = Interactive participation triggers.",
      "R = Retail store size, P = Product inventory count, I = Inflation rate.",
      "R = Return on investment, P = Profit margin, I = Interest rate.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "A conversational AI engineer configures the text preprocessing pipeline for an e-commerce customer support chatbot (IJIERT, IJRASET). In what sequential order does raw user input flow to prepare text for numerical feature vectorization?",
    [
      "Publishing text directly to the database before reading the user's message.",
      "Tokenization (breaking text into word units), Lowercasing & Noise Removal (stripping non-alphanumeric symbols), Stop-Word Removal (eliminating high-frequency grammatical words), and Stemming/Lemmatization (reducing words to their root lemma)",
      "Encrypting text with RSA private keys and sending it via email.",
      "Translating words into binary ASCII code without tokenization.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "In retrieval-based conversational AI systems (IJIERT, 2021), a customer support bot matches an incoming user query against a corpus of pre-approved answer documents. What mathematical scoring metric evaluates semantic similarity between the query vector and document vectors?",
    [
      "Calculating the arithmetic difference between the word count of the query and the answer.",
      "Cosine Similarity: Sim(q, d) = (q · d) / (||q|| ||d||), computing the cosine of the angle between non-zero TF-IDF or embedding vectors in multi-dimensional space to score semantic overlap.",
      "Measuring the file download latency across fiber-optic cables.",
      "Multiplying the character count by the user's IP address.",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "In empirical research across 28 enterprise customer service chatbots (Vasquez-Correa et al., arXiv:2112.08332), researchers identified a core set of 'universal intents' representing 38% of all user requests. Which of the following represents a universal customer service intent identified across multiple industries?",
    [
      "Automated stock market high-frequency algorithmic trading.",
      "Salutation, Yes/No, Switch to human agent, Change password, FAQs, Farewell, Attention line, Positive comments, Help, and Petitions/Complaints/Claims (PCC)",
      "Video game graphic rendering and physics simulation.",
      "Automated medical surgical robotics control.",
    ],
    1
  ),
  q(
    "t04-v02-q7",
    "In performance benchmarking of customer service chatbot systems (IJRASET, 2025), researchers evaluated system response latency against the number of concurrent active users. What critical scalability bottleneck was observed as concurrency expanded from 150 to 1,000 active users?",
    [
      "Response latency remained perfectly flat at 0.01 seconds regardless of user count.",
      "Response time remained minimal under 150 users (0.82s), but scaled non-linearly under heavy concurrency, reaching 7.62s at 500 users and peaking at 19.70s at 1,000 users, indicating infrastructure queuing bottlenecks.",
      "The chatbot crashed permanently when user count reached 50 active users.",
      "Latency decreased as more users joined the server simultaneously.",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "In modern conversational AI architecture (conversational-ai.io, 2026), what structural difference distinguishes Pattern 1 (Text Chat with Tools) from Pattern 2 (RAG Knowledge Assistant)?",
    [
      "Pattern 1 operates only on voice telephone lines, while Pattern 2 runs exclusively via SMS.",
      "Pattern 1 equips the LLM with typed function schemas to execute actions against external APIs/databases (e.g. order tracking or booking), whereas Pattern 2 injects retrieved knowledge-base passages into the LLM context to answer questions with verified citations.",
      "Pattern 2 does not use artificial intelligence or natural language models.",
      "Pattern 1 is restricted to offline desktop computers without internet access.",
    ],
    1
  ),
  q(
    "t04-v02-q9",
    "An enterprise marketing team deploys an AI targeting engine (such as the Lift AI framework) on its corporate web property. Rather than firing chat pop-ups across all pages or relying strictly on pricing page visits, how does machine learning intent scoring optimize sales pipeline generation?",
    [
      "By blocking all visitors who do not agree to pay an upfront consultation fee.",
      "By analyzing real-time micro-behaviors (scroll velocity, dwell time, referrer source) across anonymous visitors to predict a Buyer Probability Score with 85%+ accuracy, routing high-scoring prospects to live SDRs while nurturing low-scoring visitors with automated flows.",
      "By sending automated unsolicited marketing emails to visitors' personal computers.",
      "By forcing every visitor to complete a 50-question mandatory survey before viewing content.",
    ],
    1
  ),
  q(
    "t04-v02-q10",
    "An enterprise marketing and customer service department deploys conversational AI bots across European and Asian markets. According to the FATP Ethical AI Framework (Bitra, 2025; IIP Series) and regulatory mandates (GDPR, PDPA, India IT Rules 2026), what governance standards must be enforced?",
    [
      "Concealing all AI involvement from users and selling unmasked conversation transcripts to data brokers.",
      "Adhering to FATP principles: Fairness (subgroup error rate disparity <10%), Accountability (named human owners), Transparency (XAI explainability and clear AI disclosure), and Privacy Protection (zero-party data consent, PII redaction, and Zero Data Retention terms)",
      "Banning all customer service automation and returning to physical paper mail support.",
      "Requiring all chatbot code to be written exclusively in assembly language.",
    ],
    1
  ),
];

const CBM_HANDS_ON = [
  q(
    "t04-v03-q1",
    "In Lab 1, a conversational marketer designs a new lead generation assistant on Voiceflow. When configuring the Start Block, what user interface pattern best minimizes initial cognitive friction and encourages instant user engagement (Voiceflow, SupportGPT)?",
    [
      "Forcing the user to download a mobile app and create an account before sending a message.",
      "Authoring a welcoming greeting paired with 3-4 clickable quick-reply buttons (e.g. 'Explore Pricing', 'Product Demo', 'Customer Support') while concurrently listening for free-text natural language inputs via intent blocks.",
      "Playing an automated 3-minute video that cannot be paused or skipped.",
      "Demanding credit card details before displaying any message.",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "In Lab 1, a student connects an intent block to capture pricing questions. Why is binding session variables (such as {user_name}, {lead_budget}, and {company_size}) essential for multi-turn dialogue management?",
    [
      "Variables permanently encrypt the user's hard drive for security auditing.",
      "Session variables persist user state and data inputs across divergent conversation paths, allowing subsequent logic blocks and CRM webhooks to reference previously answered details without re-asking.",
      "Variables are used exclusively to change the widget's background color.",
      "Variables automatically publish the user's conversation to public social media feeds.",
    ],
    1
  ),
  q(
    "t04-v03-q3",
    "In Lab 2, a B2B SaaS company replaces its static 'Contact Sales' form with an interactive lead qualification chatbot. To avoid overwhelming visitors, how does progressive profiling operate within the conversation flow (Bitontree, Voiceflow)?",
    [
      "Asking 25 complex questions simultaneously in a single continuous paragraph.",
      "Asking conversational questions sequentially (e.g. primary challenge, team size, timeline), computing a dynamic composite Lead Score (Score >= 75), and routing qualified buyers to calendar booking while directing low scorers to automated nurture flows.",
      "Disqualifying all visitors who do not use corporate email addresses within 5 seconds.",
      "Forcing users to solve mathematical equations before continuing the conversation.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "In Lab 3, an engineer connects a 20-page product manual PDF to a chatbot's Knowledge Base using Retrieval-Augmented Generation (RAG). What system prompt guardrail prevents the language model from hallucinating non-existent features or making unauthorized pricing commitments?",
    [
      "Instructing the model to guess whenever information is missing from the document.",
      "Enforcing a strict negative constraint prompt: 'Answer strictly based on the provided knowledge base context. If the answer cannot be verified, state that you do not have documentation and offer to connect with human specialists; do not fabricate pricing or capabilities.'.",
      "Setting model temperature to 2.0 to encourage creative answers.",
      "Deleting the knowledge base after each user interaction.",
    ],
    1
  ),
  q(
    "t04-v03-q5",
    "In Lab 3, when evaluating vector search performance in the Knowledge Base, how does adjusting the cosine similarity threshold (e.g. setting threshold = 0.75) optimize answer precision and prevent irrelevant responses?",
    [
      "It permanently limits the chatbot to English language queries only.",
      "It filters out low-confidence document chunks whose vector embeddings fall below the semantic similarity threshold, preventing the LLM from ingesting loosely related context that could trigger hallucinations.",
      "It accelerates the user's computer processor speed.",
      "It increases the number of ad banners shown to the visitor.",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "In Lab 4, an automated chatbot qualifies an enterprise buyer and triggers an HTTP POST webhook to synchronize the record with HubSpot CRM. If the webhook receives an HTTP 400 Bad Request error from the CRM API, what was the most probable implementation defect (Bitontree, Velaro)?",
    [
      "The customer's mobile phone ran out of battery.",
      "The JSON payload schema was misconfigured or missing required field mappings (e.g. invalid email format or unmapped property names) that violated the CRM's API validation schema.",
      "The chatbot software was deleted from the internet.",
      "The CRM server is prohibited from accepting data on weekdays.",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "In Lab 4, after qualifying an enterprise buyer with a lead score of 90, how should the chatbot orchestrate real-time notification dispatch to prevent response latency?",
    [
      "Waiting 48 hours to send a batch email summary to sales managers.",
      "Simultaneously pushing the structured contact record to the CRM via webhook and triggering an instant webhook alert into the internal sales Slack channel (#sales-inbound) with lead attributes and direct calendar booking links.",
      "Sending a postal letter to the client's corporate office.",
      "Disabling the chat widget to prevent further inquiries.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "In Lab 5, a customer expresses extreme frustration regarding a shipping delay and types: 'This is completely unacceptable, cancel my order right now!'. What automated escalation protocol should the conversational flow execute?",
    [
      "Repeating the standard FAQ greeting three times to calm the user down.",
      "Triggering a sentiment analysis threshold (Sentiment = NEGATIVE) or fallback rule that immediately transfers the user to a live support queue, passing the full conversation transcript and order ID so the human agent has complete context.",
      "Disconnecting the user session and closing the browser tab.",
      "Charging a cancellation fee to the user's account automatically.",
    ],
    1
  ),
  q(
    "t04-v03-q9",
    "In Lab 6, a growth marketer audits the chatbot's node analytics in Voiceflow and discovers that 45% of visitors drop off at a specific question: 'What is your annual IT budget?'. What iterative A/B optimization improves overall completion rates?",
    [
      "Forcing users to answer the budget question before showing any product information.",
      "Modifying the node to use low-friction multiple-choice budget ranges (e.g. '<$10k', '$10k-$50k', '$50k+') or moving the question later in the conversation after demonstrating product value.",
      "Deleting all other questions and asking only for the user's credit card number.",
      "Replacing the chat widget with an unskippable video advertisement.",
    ],
    1
  ),
  q(
    "t04-v03-q10",
    "In Lab 6, an enterprise marketing team launches its omnichannel chatbot across website, WhatsApp, and Facebook Messenger. According to the Professional Chatbot Implementation Verification Checklist and data privacy regulations (GDPR, Singapore PDPA, India IT Rules 2026), what unified validation steps must be completed before public release?",
    [
      "Publishing unverified bots without testing to capture leads as quickly as possible.",
      "Verifying full path coverage with zero dead-end traps, testing RAG guardrails against hallucinations, confirming live CRM webhook sync with HTTP 200 responses, validating context-preserving human escalation, and obtaining explicit user consent for zero-party data storage.",
      "Banning all human support agents and relying 100% on automated bots permanently.",
      "Disclosing corporate database passwords in the chat widget header.",
    ],
    1
  ),
];

const CBM_PROJECT = [
  q(
    "t04-v04-q1",
    "An enterprise technology architect evaluates a corporate conversational marketing assistant using the Dragon1 Enterprise Architecture Framework. What structural division of responsibilities defines the Four-Tier Chatbot Architecture (Dragon1)?",
    [
      "Four identical database servers running in parallel without business logic.",
      "A Presentation Layer (chat UI/client software), a Business Logic Layer (search, answering, NLU, and dialogue decision engine), a Data Layer (database with questions, answers, and context), and a Communication/API Layer (external enterprise services and backends)",
      "Four separate customer service agents typing responses manually.",
      "A hardware framework consisting of keyboard, mouse, monitor, and printer.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "In consumer behavior and digital customer experience research (BPAS Journals, 2024; Oliver, 1980), how does Expectation-Confirmation Theory (ECT) explain consumer satisfaction during chatbot marketing interactions?",
    [
      "Satisfaction is determined solely by the number of words displayed on the chat widget.",
      "Consumer satisfaction is determined by the gap between prior expectations and actual perceived performance across speed, accuracy, friendliness, availability, ease of use, and helpfulness; confirming or exceeding expectations builds trust and purchase intention.",
      "Consumers expect chatbots to replace all human contact permanently.",
      "Satisfaction is completely independent of response speed or answer accuracy.",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "An enterprise B2B software company implements a chatbot strictly on its pricing and contact pages. After 60 days, chat-assisted pipeline is stagnant. According to Lift AI's buyer intent research (Don Simpson), what fundamental structural flaw explains why page-based chatbot targeting fails?",
    [
      "Pricing pages automatically disable chatbot widgets due to browser firewall rules.",
      "Studies show that 88% of prospective enterprise buyers never visit the pricing page before abandoning; intent-based AI targeting evaluates real-time behavioral signals across all anonymous visitors to score intent with 85%+ accuracy.",
      "B2B buyers only interact with chatbots when accessing websites via gaming consoles.",
      "Chatbots placed on contact pages legally require manual user registration.",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "A chief marketing officer reviews research on the operational impact of chatbots in marketing (Hemanath et al., 2024; Journal of Informatics Education and Research). According to published empirical findings, what operational performance lift can an enterprise expect from a mature chatbot deployment?",
    [
      "A 100% reduction in all website traffic and complete elimination of marketing staff.",
      "A 60% increase in customer inquiry handling capacity, a 40% reduction in response times, an 80% automated resolution rate for routine questions without human intervention, and a 35% increase in conversion rates.",
      "A 50% increase in customer wait times and an 80% drop in brand customer satisfaction.",
      "Chatbots only operate during business hours and cannot resolve customer questions.",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "In empirical research across 28 enterprise customer service chatbots (Vasquez-Correa et al., arXiv:2112.08332), researchers identified a core set of 'universal intents' representing 38% of all user requests. Which of the following represents a universal customer service intent identified across multiple industries?",
    [
      "Automated stock market high-frequency algorithmic trading.",
      "Salutation, Yes/No, Switch to human agent, Change password, FAQs, Farewell, Attention line, Positive comments, Help, and Petitions/Complaints/Claims (PCC)",
      "Video game graphic rendering and physics simulation.",
      "Automated medical surgical robotics control.",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "In an enterprise Knowledge Base RAG setup, an engineer connects a 20-page product manual PDF to a conversational bot. What system prompt guardrail prevents the language model from hallucinating non-existent features or making unauthorized pricing commitments?",
    [
      "Instructing the model to guess whenever information is missing from the document.",
      "Enforcing a strict negative constraint prompt: 'Answer strictly based on the provided knowledge base context. If the answer cannot be verified, state that you do not have documentation and offer to connect with human specialists; do not fabricate pricing or capabilities.'.",
      "Setting model temperature to 2.0 to encourage creative answers.",
      "Deleting the knowledge base after each user interaction.",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "Wembley Stadium, hosting events for up to 90,000 attendees, deployed an AI-powered frontline chatbot. According to published case study telemetry, what business outcome was achieved within eight months of deployment?",
    [
      "Wembley Stadium was forced to double its phone support team to handle angry fans.",
      "The chatbot generated over $1.5M in revenue in 8 months, handled up to 12,000 monthly chats regarding ticketing and merchandise, and allowed the organization to remove its public customer service phone number from the website.",
      "The chatbot caused a complete collapse in stadium ticket sales.",
      "The system could only process queries written in Latin.",
    ],
    1
  ),
  q(
    "t04-v04-q8",
    "Consumer research across live chat interactions reveals that up to 29% of customers cite scripted, impersonal responses and dead-end conversation loops as their biggest frustration. What architectural protocol prevents customer alienation when automated bots encounter complex queries (Up North Media, Master of Code)?",
    [
      "Programming the bot to repeat 'I do not understand' indefinitely until the user closes the window.",
      "Context-preserving human escalation handoffs: detecting query complexity or negative sentiment, transferring the user to a live agent, and passing the full chat transcript and intent data so the customer never repeats information.",
      "Permanently blocking users who ask questions containing more than 15 words.",
      "Shutting down the chat server whenever an unrecognized keyword is submitted.",
    ],
    1
  ),
  q(
    "t04-v04-q9",
    "In performance benchmarking of customer service chatbot systems (IJRASET, 2025), researchers evaluated system response latency against the number of concurrent active users. What critical scalability bottleneck was observed as concurrency expanded from 150 to 1,000 active users?",
    [
      "Response latency remained perfectly flat at 0.01 seconds regardless of user count.",
      "Response time remained minimal under 150 users (0.82s), but scaled non-linearly under heavy concurrency, reaching 7.62s at 500 users and peaking at 19.70s at 1,000 users, indicating infrastructure queuing bottlenecks.",
      "The chatbot crashed permanently when user count reached 50 active users.",
      "Latency decreased as more users joined the server simultaneously.",
    ],
    1
  ),
  q(
    "t04-v04-q10",
    "An enterprise marketing leadership team designs a 90-day chatbot marketing adoption roadmap across web, WhatsApp, and CRM systems. According to the FATP Ethical AI Framework (Bitra, 2025; IIP Series) and regulatory mandates (GDPR, PDPA, India IT Rules 2026), what structured sequence of milestones operationalizes compliant, high-ROI conversational execution?",
    [
      "Deploying an unmonitored chatbot without testing and letting it make unverified sales promises on Day 1",
      "Days 1–30: Map top 20 customer inquiries into universal intents, establish response baselines, and enforce PII redaction rules; Days 31–60: Connect vector knowledge bases with RAG guardrails, deploy intent scoring (Score >= 75), and configure live-agent handoffs; Days 61–90: Enable transactional CRM webhooks, monitor CSAT and conversion metrics, and optimize dialogue flows under FATP governance.",
      "Banning all customer service automation and returning exclusively to physical paper mail support.",
      "Publishing customer chat transcripts publicly on social media to prove engagement.",
    ],
    1
  ),
];

export const AI_TOOLS_IN_DIGITAL_MARKETING_MODULE4_QUIZZES = {
  "t04-v01": CBM_INTRO,
  "t04-v02": CBM_CORE,
  "t04-v03": CBM_HANDS_ON,
  "t04-v04": CBM_PROJECT,
};

const AW_INTRO = [
  q(
    "t05-v01-q1",
    "An enterprise marketing department transitions from manual spreadsheet uploads and ad-hoc email blasts to an automated workflow pipeline. According to industry research (Atlassian, BMV System Integration), what operational transformation and lead velocity acceleration occur?",
    [
      "Automated workflows eliminate the need for computer networks and run on physical printers.",
      "Workflows automate data synchronization, intent scoring, and messaging across connected tools in real time, reducing campaign deployment times by up to 80%, slashing operational costs by 30-50%, and accelerating lead response times to under 60 seconds.",
      "Automated workflows permanently prohibit marketing teams from running paid advertisements.",
      "Workflows only function when connected directly to municipal banking databases.",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "An e-commerce marketing operations lead constructs an abandoned cart recovery sequence. What are the four core anatomical building blocks that govern the structure of every professional marketing automation workflow (Atlassian)?",
    [
      "Hardware routers, physical ethernet cables, computer monitors, and keyboards.",
      "Triggers (event/schedule initiators), Conditions/Filters (branching logic gates), Delays (cadence control timers), and Actions (execution tasks across CRMs, email, and messaging services)",
      "Spreadsheet cells, formula bars, pivot tables, and chart macros.",
      "Graphic design layers, color swatches, vector shapes, and canvas rulers.",
    ],
    1
  ),
  q(
    "t05-v01-q3",
    "A B2B technology company transitions from static rules-based marketing automation (e.g. rigid if-this-then-that Zapier chains) to Agentic AI Workflows. According to strategic research by McKinsey and Digital Applied, what technical capability distinguishes agentic workflows from traditional rules?",
    [
      "Agentic AI workflows only operate on mainframe supercomputers built before 1990",
      "Agentic workflows incorporate foundation language models and predictive machine learning to parse unstructured natural language, dynamically score customer intent, formulate autonomous multi-step execution plans, and synthesize personalized copy in real time.",
      "Agentic AI workflows replace all website checkout pages with automated chatbot games.",
      "Traditional rules-based workflows are legally mandated by international trade treaties.",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "A performance marketing team configures an inbound lead capture automation connecting a website contact form to Salesforce CRM and Slack. Why is an event-driven webhook trigger fundamentally superior to a scheduled polling trigger (e.g. checking for new form rows every 15 minutes)?",
    [
      "Polling triggers consume 100% of website bandwidth within 5 minutes.",
      "Event-driven webhooks push JSON payloads instantaneously the millisecond a lead submits a form, eliminating response lag and preventing lead drop-off while saving API task quotas compared to repetitive timer polling.",
      "Webhooks automatically translate all incoming leads into five different foreign languages.",
      "Polling triggers are legally prohibited under federal data privacy legislation.",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "A SaaS marketing team designs an automated multi-touch customer onboarding workflow. After a user registers, the workflow inserts a 48-hour delay condition block. How does behavioral condition branching prevent customer alienation and drive software adoption during onboarding?",
    [
      "By locking the user's software account until they agree to purchase an enterprise upgrade.",
      "By evaluating whether the user has completed key product activation milestones (e.g. creating their first project); if completed, the workflow branches to advanced feature tips, whereas if uncompleted, it triggers helpful setup assistance.",
      "By sending 50 automated promotional emails simultaneously to force user engagement.",
      "By deleting the user's profile data after 48 hours to protect server memory.",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "An online retail brand configures an automated abandoned cart recovery workflow. To maximize recovered revenue without conditioning customers to abandon carts intentionally for discounts, what multi-step timing and incentive architecture should be deployed?",
    [
      "Sending an instant 90% discount code within 30 seconds of cart abandonment.",
      "Deploying a multi-stage sequence: Step 1 (1 hour): A helpful, service-oriented reminder checking for checkout friction; Step 2 (24 hours): Social proof and urgency message; Step 3 (48 hours): A modest time-limited discount incentive for high-value carts.",
      "Permanently banning customers from the website if they fail to complete checkout within 10 minutes.",
      "Relying exclusively on postal direct mail sent two weeks later.",
    ],
    1
  ),
  q(
    "t05-v01-q7",
    "An automation developer creates a workflow in Make.com that triggers when a 'CRM Contact is Updated', processes lead score calculations, and writes the updated lead score back to that same CRM contact record. What dangerous system defect will occur if exclusion filters are omitted? What architectural anti-pattern occurs",
    [
      "The CRM server physically overheats and powers off.",
      "A circular recursive trigger loop: the action step updating the record re-fires the 'Contact Updated' trigger continuously, causing an infinite execution cycle that rapidly exhausts monthly task quotas and crashes account limits; prevented by adding a filter (Status != 'Processed')",
      "The database automatically converts all contact names into hexadecimal code.",
      "The CRM software is permanently uninstalled from the internet.",
    ],
    1
  ),
  q(
    "t05-v01-q8",
    "During a major Black Friday promotional campaign, an e-commerce brand's transactional SMS provider experiences an unexpected outage and returns HTTP 503 Unavailable. How does an automated Dead-Letter Queue (DLQ) and exponential backoff retry pattern safeguard marketing operations?",
    [
      "The workflow immediately deletes all pending customer orders to prevent server congestion.",
      "The engine retries failed requests using exponential backoff with jitter (2^n + random delay); if all retries are exhausted, it routes the failed payload to a Dead-Letter Queue (DLQ) for inspection while keeping the primary queue running.",
      "The workflow forces customers to re-type their mobile phone numbers into the checkout terminal.",
      "The system shuts down all marketing activities for 30 days.",
    ],
    1
  ),
  q(
    "t05-v01-q9",
    "A healthcare technology enterprise with strict HIPAA, GDPR, and Singapore PDPA compliance requirements must deploy complex multi-branch marketing automations. Why does the enterprise choose self-hosted n8n over multi-tenant cloud platforms like Zapier?",
    [
      "n8n operates without electrical power and uses analog mechanical gears.",
      "Self-hosted n8n runs in an on-premises or private cloud Docker container, ensuring 100% data sovereignty and keeping sensitive patient and customer PII within the enterprise network perimeter without sharing data with multi-tenant SaaS servers.",
      "Cloud platforms like Zapier are legally prohibited from processing business emails.",
      "n8n guarantees that all marketing emails will achieve a 100% open rate.",
    ],
    1
  ),
  q(
    "t05-v01-q10",
    "An enterprise marketing leadership team establishes a standardized workflow deployment protocol across global business units. According to the Professional Marketing Automation Verification Checklist, what unified operational gates must be certified prior to activating live customer workflows?",
    [
      "Activating unmonitored automated workflows without testing to capture leads as quickly as possible.",
      "Verifying instant event-driven webhook triggers, confirming input validation and spam filters, implementing recursive loop exclusion filters, routing failures to monitored Dead-Letter Queues, and strictly enforcing unsubscribe preferences and GDPR/PDPA privacy compliance.",
      "Banning all multi-channel automation and operating exclusively via manual phone calls.",
      "Publishing customer contact lists publicly on social media to prove workflow efficiency.",
    ],
    1
  ),
];

const AW_CORE = [
  q(
    "t05-v02-q1",
    "An enterprise marketing technology architect designs an automated lead lifecycle engine across CRM, email, and social ad systems. In workflow engine theory (as modeled by IBM and cloud systems like Couler), why are complex automated processes formally structured as Directed Acyclic Graphs (DAGs) rather than unconstrained cyclic graphs?",
    [
      "DAGs restrict processing to mobile device batteries only.",
      "DAGs enforce clear topological execution ordering with defined dependencies between task vertices while strictly prohibiting cyclic loops, preventing infinite deadlocks and enabling horizontal parallel execution of independent branches.",
      "DAGs eliminate the need for computer RAM by running in CPU L1 cache exclusively.",
      "Cyclic graphs were legally banned from software engineering by international copyright treaties.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "An automated marketing subscription workflow receives customer payment events via webhooks from Stripe. Due to a momentary network timeout between Stripe and the webhook gateway, Stripe re-transmits the exact same 'payment_succeeded' event payload three times. How does an idempotent consumer pattern protect customers?",
    [
      "The system executes the workflow three times, charging the customer's credit card three times.",
      "The system records a unique idempotency key (such as the event ID); when duplicate payloads arrive, the system recognizes the existing key, acknowledges HTTP 200, and suppresses duplicate account provisioning or double-billing.",
      "The system permanently bans the customer's IP address.",
      "The system crashes to alert developers of the duplicate event.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "An enterprise digital marketing team configures an inbound lead capture automation connecting a website contact form to Salesforce CRM and Slack. Why is an event-driven webhook push trigger fundamentally superior to a scheduled polling trigger (e.g. checking for new form rows every 15 minutes)?",
    [
      "Polling triggers consume 100% of website bandwidth within 5 minutes.",
      "Event-driven webhooks push JSON payloads instantaneously the millisecond a lead submits a form, eliminating response lag and preventing lead drop-off while saving API task quotas compared to repetitive timer polling.",
      "Webhooks automatically translate all incoming leads into five different foreign languages.",
      "Polling triggers are legally prohibited under federal data privacy legislation.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "During the execution of a 12-step enterprise customer onboarding pipeline spanning 14 days, a worker server experiences a physical hardware crash at step 8. When the workflow engine spins up a replacement worker, how does state persistence and checkpointing prevent data corruption?",
    [
      "The engine immediately drops all database tables and restarts from step 1",
      "The engine reads the persistent state database, verifies that steps 1 through 7 completed successfully with recorded outputs, and resumes execution seamlessly at step 8 without re-executing upstream tasks.",
      "The engine automatically translates all customer data into Latin before rebooting.",
      "The engine requests the user to manually re-type all data into the terminal. AUTOMATION WORKFLOWS CORE CONCEPTS CAPSTONE EXAMINATION & ASSESSMENT.",
    ],
    1
  ),
  q(
    "t05-v02-q5",
    "In traditional workflow automation, pipelines often broke whenever customers submitted messy, unformatted free-text inquiries or scanned PDF receipts with varying layouts. How does modern AI Workflow Automation (e.g. integrating LLM steps in Zapier, Make, or n8n) resolve this historical vulnerability?",
    [
      "AI models automatically rewrite the computer operating system to accept malformed data.",
      "By incorporating foundation language models that perform cognitive parsing, semantic classification, and structured entity extraction, transforming messy unstructured natural language into strictly formatted JSON payloads matching database schemas.",
      "AI models reject all inputs that contain punctuation marks or numbers.",
      "By converting all incoming emails into 3D animated video avatars.",
    ],
    1
  ),
  q(
    "t05-v02-q6",
    "In multi-step automated prompt chaining pipelines, why is passing clean, structured JSON payloads between pipeline hops superior to forwarding the entire raw conversational history and source documents across every step?",
    [
      "Passing raw text reduces cloud GPU clock speeds.",
      "Pruning conversational history and passing only structured JSON isolates each cognitive task, maintaining context within high-attention boundary zones and eliminating U-shaped 'Lost in the Middle' retrieval degradation.",
      "JSON payloads cannot be intercepted by network firewalls.",
      "Language models are technically incapable of processing text longer than two sentences.",
    ],
    1
  ),
  q(
    "t05-v02-q7",
    "A B2B technology company transitions from static rules-based marketing automation to Agentic AI Workflows. According to strategic research by McKinsey and Digital Applied, what technical capability distinguishes agentic workflows from traditional rules?",
    [
      "Agentic AI workflows only operate on mainframe supercomputers built before 1990",
      "Agentic workflows incorporate foundation language models and predictive machine learning to parse unstructured natural language, dynamically score customer intent, formulate autonomous multi-step execution plans, and synthesize personalized copy in real time.",
      "Agentic AI workflows replace all website checkout pages with automated chatbot games.",
      "Traditional rules-based workflows are legally mandated by international trade treaties.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "An engineer builds an automation that triggers when a row is updated in an Airtable base, processes the data, and writes a status update back to that same Airtable row. When activated, the workflow executes 10,000 tasks in 10 minutes, consuming the entire monthly account budget. What architectural defect caused this failure? What dangerous anti-pattern occurs",
    [
      "A hardware memory leak in the cloud provider's physical router.",
      "A circular recursive trigger loop: the action step modifying the record re-fired the 'Record Updated' trigger continuously, causing an infinite execution cycle; mitigated by adding conditional filters (e.g. 'Status is not Completed') or using dedicated trigger timestamp fields.",
      "The database ran out of alphanumeric characters.",
      "The Airtable API was permanently deleted by the automation platform.",
    ],
    1
  ),
  q(
    "t05-v02-q9",
    "A healthcare technology enterprise with strict HIPAA, GDPR, and Singapore PDPA compliance requirements must deploy complex multi-branch marketing automations. Why does the enterprise choose self-hosted n8n over multi-tenant cloud platforms like Zapier?",
    [
      "n8n operates without electrical power and uses analog mechanical gears.",
      "Self-hosted n8n runs in an on-premises or private cloud Docker container, ensuring 100% data sovereignty and keeping sensitive customer PII within the enterprise network perimeter without sharing data with multi-tenant SaaS servers.",
      "Cloud platforms like Zapier are legally prohibited from processing business emails.",
      "n8n guarantees that all marketing emails will achieve a 100% open rate. AUTOMATION WORKFLOWS CORE CONCEPTS CAPSTONE EXAMINATION & ASSESSMENT.",
    ],
    1
  ),
  q(
    "t05-v02-q10",
    "During a major promotional campaign, an e-commerce brand's transactional SMS provider experiences an unexpected outage and returns HTTP 503 Unavailable. How does an automated Dead-Letter Queue (DLQ) and exponential backoff retry pattern safeguard marketing operations?",
    [
      "The workflow immediately deletes all pending customer orders to prevent server congestion.",
      "The engine retries failed requests using exponential backoff with jitter (2^n + random delay); if all retries are exhausted, it routes the failed payload to a Dead-Letter Queue (DLQ) for inspection while keeping the primary queue running.",
      "The workflow forces customers to re-type their mobile phone numbers into the checkout terminal.",
      "The system shuts down all marketing activities for 30 days.",
    ],
    1
  ),
];

const AW_HANDS_ON = [
  q(
    "t05-v03-q1",
    "In Lab 1, an automation engineer provisions a Webhook trigger in Make.com to capture inbound leads from a landing page form. When configuring the pipeline, why should an input validation filter block be positioned immediately following the webhook node?",
    [
      "Validation filters permanently encrypt the webhook URL so competitors cannot find it.",
      "Early validation filters check data syntax (e.g. verifying email structure and minimum company size), terminating spam or malformed submissions immediately and preventing unnecessary downstream API credit consumption and CRM database pollution.",
      "Validation filters force the user to download a mobile app before submitting the form.",
      "Validation filters convert all incoming form text into uppercase Latin letters.",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "In Lab 2, an e-commerce automation engineer in Make.com receives an order webhook containing a nested array of 5 purchased line items. What happens if the engineer connects a database insert module directly to the array without using an Iterator and Aggregator module? What common architectural error occurs",
    [
      "The database automatically deletes all past customer records permanently.",
      "A Cartesian fanout or array serialization error occurs, where the database either rejects the nested JSON array or inserts duplicate rows for every order; resolved by using an Iterator to process line items individually and an Aggregator to recombine them.",
      "The workflow engine permanently locks the computer's CPU clock speed.",
      "The line items are converted into animated video files.",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "In Lab 2, when designing multi-branch decision logic on a Make.com visual canvas, what is the specific function of a Router module paired with filter conditions?",
    [
      "Routers connect physical Wi-Fi hardware cables to the user's laptop.",
      "Routers split a single execution stream into multiple divergent paths, evaluating filter conditions on each branch (e.g. Branch 1 for VIP orders, Branch 2 for standard fulfillment, Branch 3 for international customs) to execute tailored actions.",
      "Routers automatically delete uncompleted tasks after 30 seconds.",
      "Routers convert incoming text into audio phone calls.",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "In Lab 3, a healthcare software company deploys an AI Agent workflow using self-hosted n8n in an on-premises Docker container. Why does the enterprise choose self-hosted n8n over multi-tenant cloud platforms like Zapier for processing patient inquiries?",
    [
      "Self-hosted n8n operates without internet connectivity or electrical power.",
      "Self-hosted n8n guarantees 100% data sovereignty, keeping sensitive patient and customer personally identifiable information (PII) within the enterprise private network perimeter to comply with strict HIPAA, GDPR, and Singapore PDPA regulations.",
      "Cloud platforms like Zapier are legally prohibited from integrating with CRM databases.",
      "n8n automatically guarantees that all marketing emails will achieve a 100% open rate.",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "In Lab 3, when configuring an AI Agent node in n8n, why must the engineer attach a Window Buffer Memory node alongside the language model?",
    [
      "Memory buffer nodes increase the physical RAM capacity of the server.",
      "The memory buffer node retains previous conversational turns and intermediate tool execution results in active memory, allowing the AI agent to reference prior context during multi-step reasoning without restarting from scratch.",
      "Memory buffers automatically translate all output into German.",
      "Memory buffer nodes prevent the user from typing messages longer than 10 words.",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "In Lab 4, an automation pipeline ingests unstructured customer emails and passes them to an LLM extraction node to output structured JSON matching a SQL schema. What prompt engineering and configuration parameters prevent conversational chatter (e.g. 'Here is your JSON:') from crashing database inserts?",
    [
      "Setting model temperature to 1.5 and asking the model to be polite.",
      "Setting temperature to 0.0, enforcing strict JSON schema validation, prefilling response tokens with '{', and providing explicit field keys so the model outputs raw, valid JSON exclusively.",
      "Deleting all commas and brackets from the incoming email text.",
      "Running the prompt through an image-generation model first.",
    ],
    1
  ),
  q(
    "t05-v03-q7",
    "In Lab 5, an automated pipeline sends batch requests to an external enrichment API that returns HTTP 429 (Too Many Requests). If the automation immediately retries every failed request with a fixed 1-second timer, what system failure is likely to occur? What failure phenomenon occurs",
    [
      "The computer monitor overheats and shuts off.",
      "A 'thundering herd' cascade: thousands of concurrent retries assault the already struggling API server at synchronized intervals, worsening congestion collapse; prevented by exponential backoff (2^n) with randomized jitter.",
      "The API automatically downgrades all accounts to free trial tiers.",
      "The server permanently switches all responses into hexadecimal code.",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "In Lab 5, when an incoming webhook payload persistently fails due to corrupted data after exhausting all automated retries, what architectural mechanism isolates the failure without stopping the main workflow queue?",
    [
      "Deleting the customer's account and terminating the workflow permanently.",
      "Routing the poisoned payload into a Dead-Letter Queue (DLQ) for inspection and alerting engineers via Slack, allowing the primary execution queue to continue processing healthy transactions uninterrupted.",
      "Shutting down the company's website until the issue is resolved.",
      "Sending the corrupted payload to all sales reps via email attachment.",
    ],
    1
  ),
  q(
    "t05-v03-q9",
    "In Lab 6, an automated workflow is designed to execute financial refunds and credit disbursements. According to enterprise governance best practices, what safety mechanism must be placed immediately prior to the payment execution node?",
    [
      "Allowing the automation to process unlimited financial payouts with zero human visibility.",
      "An interactive Human-in-the-Loop approval gate (such as an approval button in Slack or email) requiring authorized human verification before the disbursement action executes, alongside automated audit logging.",
      "Banning all customer refunds permanently to simplify database operations.",
      "Disclosing corporate banking login passwords in public Slack channels.",
    ],
    1
  ),
  q(
    "t05-v03-q10",
    "In Lab 6, an automation team conducts an end-to-end simulation using Postman to dispatch 10 synthetic test payloads simulating valid leads, edge cases, and malformed inputs. According to the Professional Marketing Automation Implementation Verification Checklist, what unified operational gates must be certified before going live?",
    [
      "Publishing unmonitored automated workflows without testing to capture leads as quickly as possible.",
      "Verifying idempotency key deduplication, confirming JSON schema output validation on AI prompt steps, implementing recursive loop exclusion filters, ensuring Dead-Letter Queue routing for failed payloads, and gating high-stakes actions behind human approvals.",
      "Banning all automated workflows and returning exclusively to manual data entry in spreadsheets.",
      "Publishing customer contact lists publicly on social media to prove workflow efficiency.",
    ],
    1
  ),
];

const AW_PROJECT = [
  q(
    "t05-v04-q1",
    "An enterprise marketing department transitions from manual spreadsheet uploads and ad-hoc email blasts to an automated workflow pipeline. According to industry research (Atlassian, BMV System Integration), what operational transformation and lead velocity acceleration occur?",
    [
      "Automated workflows eliminate the need for computer networks and run on physical printers.",
      "Workflows automate data synchronization, intent scoring, and messaging across connected tools in real time, reducing campaign deployment times by up to 80%, slashing operational costs by 30-50%, and accelerating lead response times to under 60 seconds.",
      "Automated workflows permanently prohibit marketing teams from running paid advertisements.",
      "Workflows only function when connected directly to municipal banking databases.",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "In workflow engine theory (as modeled by IBM and cloud orchestration systems like Couler), why are complex enterprise marketing automations formally architected as Directed Acyclic Graphs (DAGs) rather than unconstrained cyclic graphs?",
    [
      "DAGs restrict processing to mobile device batteries only.",
      "DAGs enforce clear topological execution ordering with defined dependencies between task vertices while strictly prohibiting cyclic loops, preventing infinite deadlocks and enabling horizontal parallel execution of independent branches.",
      "DAGs eliminate the need for computer RAM by running in CPU L1 cache exclusively.",
      "Cyclic graphs were legally banned from software engineering by international copyright treaties.",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "An automated marketing subscription workflow receives customer payment events via webhooks from Stripe. Due to a momentary network timeout between Stripe and the webhook gateway, Stripe re-transmits the exact same 'payment_succeeded' event payload three times. How does an idempotent consumer pattern protect customers?",
    [
      "The system executes the workflow three times, charging the customer's credit card three times.",
      "The system records a unique idempotency key (such as the event ID); when duplicate payloads arrive, the system recognizes the existing key, acknowledges HTTP 200, and suppresses duplicate account provisioning or double-billing.",
      "The system permanently bans the customer's IP address.",
      "The system crashes to alert developers of the duplicate event.",
    ],
    1
  ),
  q(
    "t05-v04-q4",
    "A performance marketing team configures an inbound lead capture automation connecting a website contact form to Salesforce CRM and Slack. Why is an event-driven webhook push trigger fundamentally superior to a scheduled polling trigger (e.g. checking for new form rows every 15 minutes)?",
    [
      "Polling triggers consume 100% of website bandwidth within 5 minutes.",
      "Event-driven webhooks push JSON payloads instantaneously the millisecond a lead submits a form, eliminating response lag and preventing lead drop-off while saving API task quotas compared to repetitive timer polling.",
      "Webhooks automatically translate all incoming leads into five different foreign languages.",
      "Polling triggers are legally prohibited under federal data privacy legislation.",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "A B2B technology company transitions from static rules-based marketing automation (e.g. rigid if-this-then-that Zapier chains) to Agentic AI Workflows. According to strategic research by McKinsey and Digital Applied, what technical capability distinguishes agentic workflows from traditional rules?",
    [
      "Agentic AI workflows only operate on mainframe supercomputers built before 1990",
      "Agentic workflows incorporate foundation language models and predictive machine learning to parse unstructured natural language, dynamically score customer intent, formulate autonomous multi-step execution plans, and synthesize personalized copy in real time.",
      "Agentic AI workflows replace all website checkout pages with automated chatbot games.",
      "Traditional rules-based workflows are legally mandated by international trade treaties.",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "In multi-step automated prompt chaining pipelines, why is passing clean, structured JSON payloads between pipeline hops superior to forwarding the entire raw conversational history and source documents across every step?",
    [
      "Passing raw text reduces cloud GPU clock speeds.",
      "Pruning conversational history and passing only structured JSON isolates each cognitive task, maintaining context within high-attention boundary zones and eliminating U-shaped 'Lost in the Middle' retrieval degradation.",
      "JSON payloads cannot be intercepted by network firewalls.",
      "Language models are technically incapable of processing text longer than two sentences.",
    ],
    1
  ),
  q(
    "t05-v04-q7",
    "An automation developer creates a workflow in Make.com that triggers when a 'CRM Contact is Updated', processes lead score calculations, and writes the updated lead score back to that same CRM contact record. What dangerous system defect will occur if exclusion filters are omitted? What architectural anti-pattern occurs",
    [
      "The CRM server physically overheats and powers off.",
      "A circular recursive trigger loop: the action step updating the record re-fires the 'Contact Updated' trigger continuously, causing an infinite execution cycle that rapidly exhausts monthly task quotas and crashes account limits; prevented by adding a filter (Status != 'Processed')",
      "The database automatically converts all contact names into hexadecimal code.",
      "The CRM software is permanently uninstalled from the internet.",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "During a major promotional campaign, an e-commerce brand's transactional SMS provider experiences an unexpected outage and returns HTTP 503 Unavailable. How does an automated Dead-Letter Queue (DLQ) and exponential backoff retry pattern safeguard marketing operations?",
    [
      "The workflow immediately deletes all pending customer orders to prevent server congestion.",
      "The engine retries failed requests using exponential backoff with jitter (2^n + random delay); if all retries are exhausted, it routes the failed payload to a Dead-Letter Queue (DLQ) for inspection while keeping the primary queue running.",
      "The workflow forces customers to re-type their mobile phone numbers into the checkout terminal.",
      "The system shuts down all marketing activities for 30 days.",
    ],
    1
  ),
  q(
    "t05-v04-q9",
    "A healthcare technology enterprise with strict HIPAA, GDPR, and Singapore PDPA compliance requirements must deploy complex multi-branch marketing automations. Why does the enterprise choose self-hosted n8n over multi-tenant cloud platforms like Zapier?",
    [
      "n8n operates without electrical power and uses analog mechanical gears.",
      "Self-hosted n8n runs in an on-premises or private cloud Docker container, ensuring 100% data sovereignty and keeping sensitive patient and customer PII within the enterprise network perimeter without sharing data with multi-tenant SaaS servers.",
      "Cloud platforms like Zapier are legally prohibited from processing business emails.",
      "n8n guarantees that all marketing emails will achieve a 100% open rate.",
    ],
    1
  ),
  q(
    "t05-v04-q10",
    "An enterprise marketing leadership team establishes a 90-day automation scaling roadmap across multiple operational departments. According to the Professional Marketing Automation Implementation Verification Checklist, what structured sequence of milestones operationalizes compliant, high-ROI workflow execution?",
    [
      "Immediately replacing all company employees with uninspected automated bots on Day 1",
      "Days 1–30: Map journey bottlenecks, deploy instant webhook lead capture, establish schema validation filters, and enforce zero-data retention policies; Days 31–60: Migrate to visual DAG routing in Make.com/n8n, deploy cognitive document parsing, and build DLQs; Days 61–90: Deploy autonomous n8n AI Agent nodes, gate high-stakes financial payouts behind human approval buttons, and monitor telemetry.",
      "Banning all digital workflows and operating exclusively via manual phone calls.",
      "Publishing customer contact lists publicly on social media to prove workflow efficiency.",
    ],
    1
  ),
];

export const AI_TOOLS_IN_DIGITAL_MARKETING_MODULE5_QUIZZES = {
  "t05-v01": AW_INTRO,
  "t05-v02": AW_CORE,
  "t05-v03": AW_HANDS_ON,
  "t05-v04": AW_PROJECT,
};

export const AI_TOOLS_IN_DIGITAL_MARKETING_QUIZZES = {
  ...AI_TOOLS_IN_DIGITAL_MARKETING_MODULE1_QUIZZES,
  ...AI_TOOLS_IN_DIGITAL_MARKETING_MODULE2_QUIZZES,
  ...AI_TOOLS_IN_DIGITAL_MARKETING_MODULE3_QUIZZES,
  ...AI_TOOLS_IN_DIGITAL_MARKETING_MODULE4_QUIZZES,
  ...AI_TOOLS_IN_DIGITAL_MARKETING_MODULE5_QUIZZES,
};
