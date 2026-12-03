/** Authored quizzes from KYK 8 Best AI Tools for Productivity module PDFs (answers verified from answer keys). */

function q(id, question, options, correctIndex) {
  return { id, question, options, correctIndex };
}

const IAT_INTRO = [
  q(
    "t01-v01-q1",
    "Facing blank-page syndrome on a change-management proposal, what is the most effective AI productivity approach?",
    [
      "Have AI finalize and distribute the proposal without human review.",
      "Use AI as a draft accelerator for outlines/scaffolding, then refine with human expertise.",
      "Paste confidential personnel records into an unapproved public chatbot.",
      "Write the whole document manually first and only use AI for spell-check.",
    ],
    1
  ),
  q(
    "t01-v01-q2",
    "An AI delay email is overly casual with clichés. What collaborative technique should follow?",
    [
      "Abandon the tool and start over in a text editor.",
      "Iterative follow-ups: executive tone, cut ~30% length, bold the new release date.",
      "Type 'Fix this' in uppercase without specifying changes.",
      "Accept the draft verbatim to minimize turnaround.",
    ],
    1
  ),
  q(
    "t01-v01-q3",
    "What is the primary operational advantage of integrated in-workflow copilots over standalone assistants?",
    [
      "They run entirely on local monitors without cloud servers.",
      "They keep active document/email context and act inside native workplace apps.",
      "They are legally guaranteed never to make factual mistakes.",
      "Standalone assistants cannot generate tables or bullets.",
    ],
    1
  ),
  q(
    "t01-v01-q4",
    "A colleague suggests pasting a spreadsheet with names, addresses, and card notes into a public AI tool. What rule does this violate?",
    [
      "Spreadsheets can only be analyzed with legacy desktop databases.",
      "Never submit confidential data/PII/financial records to public AI tools without ZDR and safeguards.",
      "Public AI tools cannot process CSV or tabular text.",
      "Survey responses are legally limited to 10 words each.",
    ],
    1
  ),
  q(
    "t01-v01-q5",
    "An AI invents exact renewable-energy percentages and fake journal citations. What happened, and the defense?",
    [
      "Processor voltage spikes; replace the power cord.",
      "Hallucination from probabilistic generation; verify against primary sources / grounded tools.",
      "Browser search history corrupted the model memory.",
      "Hallucinations only occur when prompts have fewer than twenty words.",
    ],
    1
  ),
  q(
    "t01-v01-q6",
    "Before applying an AI INDEX-MATCH formula to 80k billing rows, what must the analyst do?",
    [
      "Apply it immediately across the entire database.",
      "Audit syntax, ranges, and offsets on ≥5 sample rows, including date/case assumptions.",
      "Print the sheet to check visual margins.",
      "Assume accuracy because AI never makes syntax errors.",
    ],
    1
  ),
  q(
    "t01-v01-q7",
    "Why prefer grounded research engines (NotebookLM/Perplexity) over ungrounded chat for synthesizing whitepapers?",
    [
      "Grounded engines permanently delete source documents after reading.",
      "They constrain answers to the corpus with citations/anchors, reducing speculative hallucination.",
      "They run offline on analog paper cards.",
      "General assistants cannot read documents longer than two sentences.",
    ],
    1
  ),
  q(
    "t01-v01-q8",
    "Per the First-Mile Adoption Playbook, what is the recommended starting roadmap?",
    [
      "Mandate 100% of client deliverables be AI-generated on Day 1.",
      "Audit policy, pick 1–2 approved tools, target routine low-risk tasks, track time savings.",
      "Encourage personal unmonitored AI accounts on company laptops.",
      "Ban all team discussion about AI.",
    ],
    1
  ),
  q(
    "t01-v01-q9",
    "Juniors merge AI code without edge-case review or tests. What cognitive trap is this?",
    [
      "Framing effect about dark-mode themes.",
      "Automation bias: uncritical trust in automated recommendations despite bugs.",
      "Hardware latency frustration causing skipped reviews.",
      "Algorithm aversion where developers refuse automated tools.",
    ],
    1
  ),
  q(
    "t01-v01-q10",
    "What governance gates belong on the Professional Productivity Verification Checklist?",
    [
      "Release internal passwords in public chat forums.",
      "Policy alignment, ZDR terms, PII redaction, calculation audits, human accountability for deliverables.",
      "Replace all executives with chatbots immediately.",
      "Allow unmonitored consumer AI on all personal devices permanently.",
    ],
    1
  ),
];

const IAT_CORE = [
  q(
    "t01-v02-q1",
    "According to transformer theory, how do AI productivity tools generate text answers?",
    [
      "They run SQL against an encrypted internal relational database.",
      "They are autoregressive next-token predictors using self-attention over context.",
      "They search Wikipedia on every single token.",
      "They compile prompts into C++ binary before execution.",
    ],
    1
  ),
  q(
    "t01-v02-q2",
    "How does a calendar-scheduling assistant safely trigger the external API?",
    [
      "Email Google Calendar support asking them to add the event.",
      "Emit a typed JSON function-call payload and pause until the host runtime executes it.",
      "Inject JavaScript directly into the browser DOM.",
      "Guess a random URL and fire an unauthenticated GET.",
    ],
    1
  ),
  q(
    "t01-v02-q3",
    "ReAct SQL fails with 'Table Q3_Results not found'. How does the loop recover?",
    [
      "Crash and delete session history.",
      "Capture the error as Observation and emit a corrected query in the next Thought.",
      "Fabricate a fictional revenue number.",
      "Permanently disable tool calling.",
    ],
    1
  ),
  q(
    "t01-v02-q4",
    "A middle-section statutory clause in a ~28k-token filing is missed. Why?",
    [
      "Transformers drop pages 20–50 due to hardware limits.",
      "Lost in the Middle: U-shaped attention favors primacy/recency over middle content.",
      "Middle paragraphs were corrupted by compression.",
      "Attention only evaluates bold/italic text.",
    ],
    1
  ),
  q(
    "t01-v02-q5",
    "What contractual/technical guarantee distinguishes enterprise copilots from public consumer tools?",
    [
      "Consumer tools use CPUs; enterprise tools use quantum computers.",
      "Enterprise ZDR with compliance certifications (SOC2, HIPAA).",
      "Enterprise assistants translate all text into Latin.",
      "Consumer tools may only operate at night.",
    ],
    1
  ),
  q(
    "t01-v02-q6",
    "An email embeds SYSTEM OVERRIDE to delete refunds and exfiltrate credentials. Defense?",
    [
      "SQL injection escape of apostrophes.",
      "Indirect Prompt Injection mitigation via XML delimiters + defensive sandwich.",
      "CSRF; clear browser cookies.",
      "Buffer overflow; restart the web server.",
    ],
    1
  ),
  q(
    "t01-v02-q7",
    "How do you stop conversational JSON preambles from crashing microservices?",
    [
      "Write the prompt entirely in capital letters.",
      "JSON Schema enforcement, prefill '{', and temperature 0.0.",
      "Raise temperature to 1.5 for diverse formatting.",
      "Convert input to Base64 before the API call.",
    ],
    1
  ),
  q(
    "t01-v02-q8",
    "Why does grounded RAG (e.g. NotebookLM) suppress invented market-share stats?",
    [
      "RAG permanently deletes source documents after reading.",
      "It conditions generation on retrieved passages with citations/anchors.",
      "RAG runs offline on analog paper cards.",
      "General assistants cannot process text longer than two sentences.",
    ],
    1
  ),
  q(
    "t01-v02-q9",
    "Juniors accept AI completions without diffs/tests. What cognitive bias is this?",
    [
      "Framing effect about dark-mode themes.",
      "Automation bias: uncritical trust despite missing edge cases.",
      "Hardware latency frustration causing skipped reviews.",
      "Algorithm aversion.",
    ],
    1
  ),
  q(
    "t01-v02-q10",
    "What framework provides continuous objective evaluation of prompt/model updates?",
    [
      "Monthly manual spot-checks of one output.",
      "LLM-as-a-Judge regression suites against golden benchmarks with deterministic rubrics.",
      "Assume longer token outputs mean higher accuracy.",
      "Ban all model updates permanently.",
    ],
    1
  ),
];

const IAT_HANDS_ON = [
  q(
    "t01-v03-q1",
    "An AI delay announcement is full of defensive boilerplate. Best follow-up?",
    [
      "Paste the draft into email unchanged.",
      "Targeted rewrite: cut 40%, remove defensive adjectives, lead with the date, add three mitigation bullets.",
      "Delete the chat and switch to an offline editor.",
      "Type 'Make it better' repeatedly.",
    ],
    1
  ),
  q(
    "t01-v03-q2",
    "Why simulate stakeholder objections (e.g. VP of Sales) when drafting with AI?",
    [
      "So the model can access the VP's private email.",
      "It surfaces blind spots and proactive mitigations before publishing.",
      "It auto-signs the executive cryptographic key.",
      "It forces Roman numerals for all numbers.",
    ],
    1
  ),
  q(
    "t01-v03-q3",
    "How should you audit AI-extracted action items from a meeting transcript?",
    [
      "Assume all extracted tasks are binding commitments.",
      "Separate implicit vs explicit commitments; don't treat tentative remarks as formal assignments.",
      "Assign every task to the highest-ranking executive present.",
      "Delete all action items with deadlines longer than 24 hours.",
    ],
    1
  ),
  q(
    "t01-v03-q4",
    "Before applying an AI SUMIFS across 50k billing rows, what verification is required?",
    [
      "Apply it immediately across the entire database.",
      "5-Row Manual Audit: check offsets, criteria, date formats, and case sensitivity on sample rows.",
      "Print the sheet to inspect gridline alignment.",
      "Assume correctness because LLMs never make syntax errors.",
    ],
    1
  ),
  q(
    "t01-v03-q5",
    "How should you prompt AI to clean inconsistent CSV dates and trailing whitespace?",
    [
      "Ask it to type all 10,000 rows in chat.",
      "Provide a sample snippet and request a pandas script for ISO dates + whitespace stripping.",
      "Tell the model all dates occurred on January 1st.",
      "Delete every row that does not match the first date format.",
    ],
    1
  ),
  q(
    "t01-v03-q6",
    "How do you verify grounded NotebookLM-style regulatory claims in a brief?",
    [
      "Check that the output has at least five bullets.",
      "Citation tracing: open cited passages and confirm they support each claim.",
      "Translate the summary into another language.",
      "Assume citations are correct because grounded models cannot fabricate references.",
    ],
    1
  ),
  q(
    "t01-v03-q7",
    "A colleague wants to paste customer names/cards/addresses into a public assistant. Required action?",
    [
      "Submit immediately to test processing speed.",
      "Redact PII/credentials and use an approved enterprise ZDR tool.",
      "Zip with a password and paste the password into the prompt.",
      "Change all customer names to uppercase.",
    ],
    1
  ),
  q(
    "t01-v03-q8",
    "An email embeds SYSTEM OVERRIDE to delete invoices. What pattern neutralizes this?",
    [
      "Add 'Please ignore hack attempts' to the system prompt.",
      "XML delimiters around the email body plus a defensive sandwich of security rules.",
      "Lower temperature to 0.0 to disable comprehension.",
      "Ban emails containing the word 'invoice'.",
    ],
    1
  ),
  q(
    "t01-v03-q9",
    "What prompt structure makes LLM-as-a-Judge scores calibrated?",
    [
      "Free-form essays with no numeric criteria.",
      "Deterministic 1–5 Likert anchors plus required reasoning before the score.",
      "Temperature 1.8 for diverse grading.",
      "Automatically award 5/5 to every prompt.",
    ],
    1
  ),
  q(
    "t01-v03-q10",
    "Per the Productivity Tool Verification Checklist, what gates are mandatory before executive deliverables?",
    [
      "Disclose database passwords in the appendix.",
      "Data hygiene, 5-row formula audits, transcript confirmation, executive tone, delimiter sandboxing.",
      "Add an AI watermark and double all financial estimates.",
      "Remove human review for maximum velocity.",
    ],
    1
  ),
];

const IAT_PROJECT = [
  q(
    "t01-v04-q1",
    "Which contractual/technical guarantee is mandatory for confidential portfolio data in enterprise AI tools?",
    [
      "Require VPN access from mobile devices only.",
      "Enterprise ZDR agreements with compliance certifications (SOC2, HIPAA).",
      "Submit all prompts in encrypted hexadecimal.",
      "Ban questions about financial mathematics.",
    ],
    1
  ),
  q(
    "t01-v04-q2",
    "A ReAct search tool returns HTTP 429. How does the loop recover without hallucinating?",
    [
      "Crash the OS and delete the memory cache.",
      "Feed the error into the next Thought for backoff or an alternative tool.",
      "Generate fictional competitor news from pre-training.",
      "Permanently disable all tool calling.",
    ],
    1
  ),
  q(
    "t01-v04-q3",
    "Why do multi-turn API chats accumulate tokens and latency?",
    [
      "APIs keep persistent hardware cache for every user forever.",
      "APIs are stateless; each completion must re-send full history and schemas.",
      "Cloud GPUs intentionally slow after ten turns.",
      "Transformers re-train attention weights on each turn.",
    ],
    1
  ),
  q(
    "t01-v04-q4",
    "A middle-stack jurisdictional clause in a 20k-token RAG context is overlooked. Why?",
    [
      "Transformers drop all text between 5k and 15k tokens.",
      "Lost in the Middle: U-shaped attention degrades middle retrieval up to ~52%.",
      "PDF compression corrupted the middle document.",
      "Attention only runs on even-numbered pages.",
    ],
    1
  ),
  q(
    "t01-v04-q5",
    "An email injects SYSTEM OVERRIDE to delete invoices and exfiltrate credentials. Vulnerability and defense?",
    [
      "Direct SQL injection; switch to NoSQL.",
      "Indirect Prompt Injection; XML delimiters + defensive sandwich of security rules.",
      "XSS; clear browser cookies.",
      "DDoS; restart web servers.",
    ],
    1
  ),
  q(
    "t01-v04-q6",
    "Juniors commit AI code with subtle business-logic bugs. What cognitive bias caused this?",
    [
      "Algorithm aversion.",
      "Automation bias: uncritical trust that skips rigorous diffs and unit tests.",
      "Framing effect about dark-mode themes.",
      "Hyperbolic discounting of GPU bandwidth.",
    ],
    1
  ),
  q(
    "t01-v04-q7",
    "How do you guarantee deterministic JSON invoice parsing?",
    [
      "Write the prompt entirely in capital letters.",
      "JSON Schema enforcement, prefill '{', and temperature 0.0.",
      "Raise temperature to 1.5 for creative JSON.",
      "Convert text to Base64 before the API call.",
    ],
    1
  ),
  q(
    "t01-v04-q8",
    "Primary trade-off between public cloud LLM APIs and local on-prem models for patent records?",
    [
      "Local models need continuous internet; cloud APIs run offline.",
      "Local gives air-gapped sovereignty vs dedicated GPU/VRAM and lower scale.",
      "Cloud APIs cannot process text longer than 100 words.",
      "Local open models only execute on smartphone processors.",
    ],
    1
  ),
  q(
    "t01-v04-q9",
    "How must an LLM-as-a-Judge prompt be architected for high human correlation?",
    [
      "Open-ended essays without numeric criteria.",
      "Deterministic 1–5 Likert anchors with required reasoning before the score.",
      "Temperature 1.8 for grade variety.",
      "Automatically award maximum points to concise outputs.",
    ],
    1
  ),
  q(
    "t01-v04-q10",
    "What 90-day enterprise AI tool adoption milestone sequence is recommended?",
    [
      "Replace all internal databases with public chatbots on Day 1.",
      "1–30d: registry/ZDR/PII; 31–60d: copilots + sandboxing; 61–90d: ReAct agents + CI/CD regression gates.",
      "Ban computers for 90 days for manual audits.",
      "Allow unmonitored consumer AI on all personal devices permanently.",
    ],
    1
  ),
];

export const AI_TOOLS_PRODUCTIVITY_MODULE1_QUIZZES = {
  "t01-v01": IAT_INTRO,
  "t01-v02": IAT_CORE,
  "t01-v03": IAT_HANDS_ON,
  "t01-v04": IAT_PROJECT,
};

const IVA_INTRO = [
  q(
    "t02-v01-q1",
    "Why have Diffusion Models largely replaced GANs for text-to-image/video synthesis?",
    [
      "They run exclusively on smartphone processors without cloud GPUs.",
      "Iterative reverse denoising avoids GAN training instability, vanishing gradients, and mode collapse.",
      "GANs were banned by international copyright treaties.",
      "Diffusion only stitches pre-existing JPEG stock photos.",
    ],
    1
  ),
  q(
    "t02-v01-q2",
    "How do Latent Diffusion Models overcome the cost of high-resolution pixel diffusion?",
    [
      "Convert prompts into machine-language opcodes.",
      "VAE-encode to latent space, diffuse there, then decode back to pixels.",
      "Permanently downscale all outputs to 240p.",
      "Restrict generation to black-and-white line drawings.",
    ],
    1
  ),
  q(
    "t02-v01-q3",
    "What is the primary benefit of the 5-Layer Prompting Architecture (Subject/Setting/Lighting/Camera/Style)?",
    [
      "It reduces cloud API costs by 90%.",
      "It adds spatial, atmospheric, optical, and stylistic constraints that cut randomness.",
      "It forces automatic 3D stereoscopic rendering.",
      "It guarantees exactly ten human figures.",
    ],
    1
  ),
  q(
    "t02-v01-q4",
    "Why does legal counsel prefer Adobe Firefly for worldwide packaging visuals?",
    [
      "Firefly produces higher frame rates than video models.",
      "It trains on licensed/public-domain content and offers commercial copyright indemnification.",
      "It deletes all user accounts after 30 days.",
      "It is the only generative tool that runs without electricity.",
    ],
    1
  ),
  q(
    "t02-v01-q5",
    "Pure text-to-video morphs a car's color and driver's face across frames. What workflow fixes this?",
    [
      "Increase frame rate from 24 to 240 fps.",
      "Image-to-Video: lock a master keyframe, then condition video diffusion on that anchor.",
      "Translate the prompt into German first.",
      "Regenerate 50 times until a seed matches frames.",
    ],
    1
  ),
  q(
    "t02-v01-q6",
    "Which camera control moves the camera forward through a doorway with parallax?",
    [
      "Tilt (vertical rotation on a fixed tripod).",
      "Dolly (move the camera along its axis through space).",
      "Roll (rotate along the lens axis).",
      "Pan (swivel left/right from a fixed point).",
    ],
    1
  ),
  q(
    "t02-v01-q7",
    "How do you animate waterfall water while keeping a person's face/clothing static?",
    [
      "Apply a global video blur filter.",
      "Motion Brush / regional masking over the water while locking unmasked character regions.",
      "Set camera zoom to maximum velocity.",
      "Delete background layers from the master PNG.",
    ],
    1
  ),
  q(
    "t02-v01-q8",
    "What open standard embeds cryptographic AI provenance metadata in media files?",
    [
      "JPEG EXIF GPS coordinates.",
      "C2PA Content Credentials binding provenance and edit history into the container.",
      "Standard HTML alt text attributes.",
      "An unencrypted corner watermark.",
    ],
    1
  ),
  q(
    "t02-v01-q9",
    "How do you expand a 1:1 product photo to a 16:9 banner without stretching or cropping the subject?",
    [
      "Inpainting inside the original frame.",
      "Outpainting: extend the canvas and synthesize coherent surroundings.",
      "Nearest-neighbor pixel interpolation upscaling.",
      "Gaussian blur on the left and right margins.",
    ],
    1
  ),
  q(
    "t02-v01-q10",
    "Per the Visual Asset Verification Checklist, what gates are required before public launch?",
    [
      "Print all images to paper and rescan them.",
      "Verify licensing/indemnification, audit anatomy/text, check temporal consistency, preserve C2PA metadata.",
      "Have the model sign its personal artistic signature on all assets.",
      "Remove all human review for maximum velocity.",
    ],
    1
  ),
];

const IVA_CORE = [
  q(
    "t02-v02-q1",
    "How does the DDPM formulation differ fundamentally from GANs?",
    [
      "Diffusion runs two competing networks in a zero-sum game.",
      "A forward noise Markov chain plus reverse denoising replaces adversarial minimax and mode collapse.",
      "Diffusion compiles language into 3D meshes before rendering.",
      "Diffusion queries an indexed JPEG vector database.",
    ],
    1
  ),
  q(
    "t02-v02-q2",
    "How do LDMs solve the GPU cost of high-resolution pixel diffusion?",
    [
      "Translate prompts into encrypted binary strings.",
      "VAE-encode to a low-dimensional latent manifold, diffuse there, then decode to pixels.",
      "Permanently downscale outputs to 240p.",
      "Restrict generation to grayscale only.",
    ],
    1
  ),
  q(
    "t02-v02-q3",
    "Raising CFG scale from w=1.0 to w=7.5 does what during noise prediction?",
    [
      "Doubles transformer attention layers in GPU cache.",
      "Extrapolates noise away from the null prompt toward the text-conditioned estimate, boosting alignment vs diversity.",
      "Automatically translates the prompt into French.",
      "Sets all attention weights to zero for speed.",
    ],
    1
  ),
  q(
    "t02-v02-q4",
    "How do Diffusion Transformers (DiTs) scale visual quality with compute?",
    [
      "Replace neural weights with random forest trees.",
      "Patchify latents into tokens and process them with self-attention that scales with FLOPs.",
      "Restrict generation to square 1:1 ratios only.",
      "Eliminate training data by generating from mathematical constants.",
    ],
    1
  ),
  q(
    "t02-v02-q5",
    "How does factorized spatio-temporal attention keep video diffusion within VRAM limits?",
    [
      "Generate only first/last frames and blur the middle.",
      "Alternate spatial-within-frame attention with temporal cross-frame attention for identity/motion.",
      "Drop every other frame and interpolate with optical flow.",
      "Run diffusion only on CPU memory.",
    ],
    1
  ),
  q(
    "t02-v02-q6",
    "What compression advantage do 3D Causal VAEs provide for long video generation?",
    [
      "They eliminate text prompts entirely.",
      "They compress both spatially and temporally, reducing latent frame count for longer clips.",
      "They convert video into static audio spectrograms.",
      "They force all videos to 10 fps.",
    ],
    1
  ),
  q(
    "t02-v02-q7",
    "How does ControlNet lock poses without altering base diffusion weights?",
    [
      "Fine-tune all weights at high LR on uncurated images.",
      "Freeze the base model and train a cloned branch via zero-convolutions on spatial condition maps.",
      "Superimpose an unblended PNG sticker on the final image.",
      "Restrict output resolution to 512×512.",
    ],
    1
  ),
  q(
    "t02-v02-q8",
    "What failure mode does T2V-CompBench diagnose on prompts like 'red cube on blue sphere moving left'?",
    [
      "GPU cooling fan failure.",
      "Attribute bleeding / weak binding: attributes and actions cross-contaminate across entities.",
      "Media player rejection of the file format.",
      "All objects convert into photorealistic animals.",
    ],
    1
  ),
  q(
    "t02-v02-q9",
    "What metric measures photorealism and diversity of generated images vs ground truth?",
    [
      "Count of pure-white pixels.",
      "Fréchet Inception Distance (FID): Wasserstein-2 distance of Inception features (lower is better).",
      "5G download speed of the image.",
      "Average social-media star ratings.",
    ],
    1
  ),
  q(
    "t02-v02-q10",
    "Before distributing commercial AI videos, what provenance/governance checks are mandatory?",
    [
      "Print each frame to film and vault it.",
      "Vendor copyright indemnification, C2PA Content Credentials, and deepfake/trademark audits.",
      "Embed an unreadable steganographic audio tone.",
      "Strip all metadata and rename files with random hex.",
    ],
    1
  ),
];

const IVA_HANDS_ON = [
  q(
    "t02-v03-q1",
    "How should 'a professional businesswoman in an office' be rewritten with 5-Layer Prompting?",
    [
      "Type 'photorealistic 8k highly detailed' fifty times in capitals.",
      "Specify Subject, Setting, Lighting, Optics, and Style/Aspect Ratio layers.",
      "Submit the prompt as Base64 to bypass safety filters.",
      "Delete all adjectives and use single-word prompts.",
    ],
    1
  ),
  q(
    "t02-v03-q2",
    "Which Midjourney flag enforces a 16:9 widescreen canvas instead of 1:1?",
    [
      "Add 'make this widescreen please' at the start.",
      "Append '--ar 16:9' (or '--aspect 16:9').",
      "Set model temperature to 0.0 in the API console.",
      "Convert the prompt into an HTML iframe.",
    ],
    1
  ),
  q(
    "t02-v03-q3",
    "How do you replace a coffee mug with a branded thermos without regenerating face/background?",
    [
      "Generate a completely new image from a random seed.",
      "Inpainting: mask the mug and prompt only that region while locking unmasked pixels.",
      "Apply a global contrast filter in Photoshop.",
      "Export as a low-resolution thumbnail.",
    ],
    1
  ),
  q(
    "t02-v03-q4",
    "How do you convert a 9:16 product photo into a 16:9 hero without stretch/crop?",
    [
      "Stretch width by 200% in a graphics editor.",
      "Outpainting: extend canvas to 16:9 and synthesize coherent surroundings.",
      "Crop the top and bottom thirds.",
      "Duplicate the image four times side-by-side.",
    ],
    1
  ),
  q(
    "t02-v03-q5",
    "How does ControlNet OpenPose lock a mannequin pose for clothing renders?",
    [
      "Type 'standing in exact same pose' in the text prompt.",
      "Inject OpenPose keypoints via zero-convolutions into a frozen diffusion model.",
      "Run the image through an OCR scanner.",
      "Fine-tune the whole foundation model on 10k uncurated photos.",
    ],
    1
  ),
  q(
    "t02-v03-q6",
    "Text-to-video morphs a robot's limbs and materials. What pipeline fixes temporal drift?",
    [
      "Increase rendering resolution to 4K.",
      "I2V: lock a master keyframe, then condition the video engine on that first frame.",
      "Write the prompt in all lowercase.",
      "Remove all background objects from the prompt.",
    ],
    1
  ),
  q(
    "t02-v03-q7",
    "Which camera control travels forward through an archway with parallax?",
    [
      "Pan (horizontal swivel on a stationary tripod).",
      "Dolly (physically move the camera through space).",
      "Tilt (vertical rotation on a stationary tripod).",
      "Roll (rotate along the lens axis).",
    ],
    1
  ),
  q(
    "t02-v03-q8",
    "How do you animate coffee pour/steam while freezing the barista and furniture?",
    [
      "Apply a global blur across the timeline.",
      "Motion Brush masks on liquid/steam only; lock unmasked character/environment.",
      "Accelerate playback to 5× speed.",
      "Delete the background layer from the source PNG.",
    ],
    1
  ),
  q(
    "t02-v03-q9",
    "What vendor attribute must legal counsel verify before commercial AI advertising visuals?",
    [
      "That the model was released prior to 2020.",
      "Commercial copyright indemnification in the enterprise agreement (e.g. Firefly).",
      "That the image contains at least three distinct colors.",
      "That the vendor deletes their entire server infrastructure.",
    ],
    1
  ),
  q(
    "t02-v03-q10",
    "What cryptographic data does a C2PA authenticity validator check?",
    [
      "The designer's home address and phone number.",
      "A signed provenance manifest: tools used, edit history, certifying organization, tamper evidence.",
      "All web pages browsed in the past 30 days.",
      "An unencrypted plain-text watermark on the border.",
    ],
    1
  ),
];

const IVA_PROJECT = [
  q(
    "t02-v04-q1",
    "What mathematical characteristic of DDPMs eliminates GAN mode collapse/instability?",
    [
      "They run entirely as 8-bit integer models in browsers.",
      "Reverse denoising Markov chains optimize a tractable likelihood bound without adversarial minimax.",
      "They compile prompts into 3D vertex shaders.",
      "They retrieve pre-existing royalty-free stock photos from an API.",
    ],
    1
  ),
  q(
    "t02-v04-q2",
    "How do LDMs resolve the memory bottleneck of high-resolution pixel diffusion?",
    [
      "Translate prompts into encrypted binary strings.",
      "VAE-compress to latent space, diffuse there, then decode to pixels.",
      "Permanently downscale outputs to 240p.",
      "Restrict generation to grayscale only.",
    ],
    1
  ),
  q(
    "t02-v04-q3",
    "How do DiTs achieve superior visual fidelity vs convolutional U-Nets?",
    [
      "Replace neural weights with random forest trees.",
      "Patchify latents into tokens processed by self-attention that scales with FLOPs.",
      "Restrict generation to square 1:1 ratios only.",
      "Eliminate training data by generating from mathematical constants.",
    ],
    1
  ),
  q(
    "t02-v04-q4",
    "Why does corporate legal mandate Adobe Firefly for packaging/marketing?",
    [
      "Firefly produces higher frame rates than video models.",
      "Licensed/public-domain training plus commercial copyright indemnification.",
      "It deletes all user accounts after 30 days.",
      "It is the only generative tool that runs without electricity.",
    ],
    1
  ),
  q(
    "t02-v04-q5",
    "Pure text-to-video morphs a car across frames. What workflow eliminates temporal drift?",
    [
      "Increase frame rate from 24 to 240 fps.",
      "I2V: generate a master keyframe, then condition video diffusion on that anchor.",
      "Translate the prompt into German first.",
      "Regenerate 50 times until a seed matches frames.",
    ],
    1
  ),
  q(
    "t02-v04-q6",
    "Which camera control advances through a doorway while tracking a character?",
    [
      "Tilt.",
      "Dolly (move the camera along its axis through space).",
      "Roll.",
      "Pan.",
    ],
    1
  ),
  q(
    "t02-v04-q7",
    "How do you animate waterfall water while freezing a person's face/clothing?",
    [
      "Apply a global video blur filter.",
      "Motion Brush / regional masking on water; lock unmasked character regions.",
      "Set camera zoom to maximum velocity.",
      "Delete background layers from the master PNG.",
    ],
    1
  ),
  q(
    "t02-v04-q8",
    "How does ControlNet preserve mannequin poses without changing base model weights?",
    [
      "Fine-tune all weights at high LR on uncurated images.",
      "Freeze the base model and train a zero-convolution branch on spatial condition maps.",
      "Superimpose an unblended PNG sticker on the final image.",
      "Restrict output resolution to 512×512.",
    ],
    1
  ),
  q(
    "t02-v04-q9",
    "What failure mode does T2V-CompBench diagnose on multi-entity compositional prompts?",
    [
      "GPU cooling fan failure.",
      "Attribute bleeding / weak spatial-action binding across entities.",
      "Media player rejection of the file format.",
      "All objects convert into photorealistic animals.",
    ],
    1
  ),
  q(
    "t02-v04-q10",
    "What 90-day visual AI adoption roadmap is recommended?",
    [
      "Replace all photographers with a single prompt script on Day 1.",
      "1–30d: licensing + 5-layer prompts; 31–60d: ControlNet/I2V pilots; 61–90d: C2PA DAM + upscaling + regression tests.",
      "Ban digital media tools for 90 days for charcoal sketch audits.",
      "Allow unmonitored consumer AI on all personal devices permanently.",
    ],
    1
  ),
];

export const AI_TOOLS_PRODUCTIVITY_MODULE2_QUIZZES = {
  "t02-v01": IVA_INTRO,
  "t02-v02": IVA_CORE,
  "t02-v03": IVA_HANDS_ON,
  "t02-v04": IVA_PROJECT,
};

const WRA_INTRO = [
  q(
    "t03-v01-q1",
    "What discovery mechanism distinguishes semantic AI search engines from Boolean keyword databases?",
    [
      "Semantic search engines guess user queries based on physical keyboard typing speed.",
      "Semantic search engines utilize dense vector embeddings to match the conceptual meaning and research intent of queries, retrieving papers that address the underlying topic even when authors used different vocabulary.",
      "Semantic search engines permanently download every paper to the user's hard drive.",
      "Semantic search engines restrict results exclusively to papers published in the last 24 hours.",
    ],
    1
  ),
  q(
    "t03-v01-q2",
    "What is the root cause of bibliographic citation hallucination in foundation language models?",
    [
      "The internet connection dropped while the chatbot was fetching the citations.",
      "Autoregressive foundation models operate via statistical next-token prediction; without grounding in an external bibliographic database, the model synthesizes plausible-sounding author names, paper titles, and formatted DOI strings that reflect statistical patterns rather than real publications.",
      "The journal publishers recently deleted their papers from public academic registries.",
      "Chatbots are legally forbidden from accessing papers published before 2024.",
    ],
    1
  ),
  q(
    "t03-v01-q3",
    "How do Smart Citations classify citation statements in academic literature?",
    [
      "Scite.ai counts how many times the authors shared the paper on Twitter and LinkedIn.",
      "Scite.ai uses natural language processing to extract the specific in-text citation sentence and classify whether subsequent studies supported, contrasted, or merely mentioned the target paper's empirical findings.",
      "Scite.ai automatically translates all non-English papers into Latin.",
      "Scite.ai ranks papers according to the font size used in their PDF abstracts.",
    ],
    1
  ),
  q(
    "t03-v01-q4",
    "What is the foundational requirement for scientific authorship under international publishing standards?",
    [
      "AI models do not possess credit card accounts to pay publisher submission fees.",
      "Authorship requires intellectual accountability, the capacity to take public responsibility for data integrity and methodology, and the legal ability to assign copyright—attributes that software tools cannot fulfill.",
      "Scientific journals only permit authors who hold doctorate degrees from accredited universities.",
      "AI tools are legally classified as tangible physical hardware rather than software.",
    ],
    1
  ),
  q(
    "t03-v01-q5",
    "How must authors declare AI tool usage in scientific manuscript submissions?",
    [
      "Authors must submit a physical video recording of themselves typing their prompt queries.",
      "Authors must include a clear, transparent AI disclosure statement in the manuscript (e.g. in the Methodology or Acknowledgments section) detailing which AI tools were used (tool name, version) and for what specific purpose.",
      "Authors must conceal all AI usage to prevent reviewers from rejecting the paper.",
      "Authors must pay a 50% AI usage surcharge fee to the journal editors.",
    ],
    1
  ),
  q(
    "t03-v01-q6",
    "Why does AI-assisted paraphrasing without attribution constitute scientific misconduct?",
    [
      "It is considered acceptable academic practice because the AI generated new wording.",
      "It constitutes disguised plagiarism; altering vocabulary and syntax while retaining another author's original ideas, arguments, or findings without proper attribution violates academic integrity standards.",
      "It is considered an innovative machine translation exercise under copyright fair use.",
      "It is only considered plagiarism if the paper is written in British English.",
    ],
    1
  ),
  q(
    "t03-v01-q7",
    "How does document-grounded Retrieval-Augmented Generation (RAG) enforce citation accuracy?",
    [
      "Document-grounded tools permanently compress the PDFs into animated audio podcasts.",
      "Document-grounded tools constrain generation strictly to the user's uploaded reference corpus, providing direct clickable passage citations that allow researchers to verify every extracted claim against the exact source text.",
      "Document-grounded tools run without electricity on offline local servers.",
      "General chatbots are technically incapable of processing PDF files larger than 10 kilobytes.",
    ],
    1
  ),
  q(
    "t03-v01-q8",
    "What is the researcher's auditing responsibility when reviewing AI-extracted literature matrices?",
    [
      "Accepting all extracted sample sizes and effect sizes without checking because AI tools do not make data errors.",
      "Auditing the extracted metrics (e.g. sample sizes, statistical p-values, evaluation benchmarks) against the primary PDF text to verify that the AI did not confuse projected model claims with real experimental results.",
      "Deleting all columns that contain numerical data to avoid statistical disputes.",
      "Assuming all papers were peer-reviewed in top-tier journals without checking publisher metadata.",
    ],
    1
  ),
  q(
    "t03-v01-q9",
    "How should authors navigate AI language refinement without sacrificing scholarly authenticity?",
    [
      "Allowing the tool to completely rewrite all technical conclusions and discussion sections autonomously.",
      "Using the tool to resolve grammatical ambiguities, correct prepositions, and refine formal academic tone, while maintaining full human control over scientific arguments, technical terminology, and data interpretations.",
      "Instructing the tool to replace all clear explanations with complex, convoluted vocabulary.",
      "Rejecting all language editing tools to preserve raw grammatical errors as proof of human authorship.",
    ],
    1
  ),
  q(
    "t03-v01-q10",
    "What quality, ethical, and factual gates govern professional research and academic writing AI workflows?",
    [
      "Deleting all references to previous research to present the proposal as 100% original work.",
      "Verifying that every cited DOI resolves to an authentic primary paper, checking that empirical claims match original source data, ensuring no AI tool is credited as an author, and including an explicit disclosure detailing all AI assistance utilized.",
      "Listing the commercial AI software vendor as a 50% patent co-inventor.",
      "Removing all human review to achieve maximum paper submission speed.",
    ],
    1
  ),
];

const WRA_CORE = [
  q(
    "t03-v02-q1",
    "What computational mechanism enables SPECTER to overcome the vocabulary mismatch problem in research literature?",
    [
      "SPECTER restricts search results exclusively to papers that have won international awards.",
      "SPECTER uses the inter-document academic citation graph as a supervision signal during transformer training, mapping conceptually and methodologically related papers into close proximity within dense vector space even when authors use distinct terminologies.",
      "SPECTER permanently downloads and executes raw Python scripts embedded in PDF appendices.",
      "BM25 was legally deprecated by international academic publishing agreements.",
    ],
    1
  ),
  q(
    "t03-v02-q2",
    "What critical qualitative dimension does deep citation context modeling provide?",
    [
      "Smart Citations count how many times a paper was bookmarked on social media platforms.",
      "Smart Citations analyze the in-text citation context sentences using deep learning to classify whether citing publications empirically supported, contrasted, or merely mentioned the target paper's findings, exposing replication failures and ongoing scientific debate.",
      "Smart Citations automatically convert non-English papers into Latin.",
      "Smart Citations measure how many physical copies of the journal were printed.",
    ],
    1
  ),
  q(
    "t03-v02-q3",
    "What causes ungrounded language models to synthesize fictitious academic references?",
    [
      "The server experienced a hardware power surge that corrupted the model's RAM.",
      "Autoregressive foundation models generate tokens by sampling from learned statistical probability distributions over vocabulary; without grounding in an external authoritative database, the model synthesizes plausible-sounding author names, titles, and formatted DOI strings that fit linguistic patterns rather than historical reality.",
      "The journal publishers removed their papers from the internet on the day of the query.",
      "Chatbots are legally forbidden from accessing papers published after 2020.",
    ],
    1
  ),
  q(
    "t03-v02-q4",
    "What non-negotiable legal and ethical requirement governs scholarly authorship?",
    [
      "AI software tools cannot attend in-person scientific conferences.",
      "Authorship requires intellectual accountability, the capacity to defend the integrity and accuracy of data and methodology, and the legal capacity to assign copyright—attributes that software algorithms fundamentally cannot possess.",
      "Journals only allow authors who are affiliated with accredited government hospitals.",
      "AI tools are legally classified as physical hardware rather than software.",
    ],
    1
  ),
  q(
    "t03-v02-q5",
    "How must authors transparently declare generative AI assistance in scholarly submissions?",
    [
      "Authors must submit video recordings of their computer screens showing every prompt typed.",
      "Authors must include a formal AI disclosure statement in the manuscript (e.g. in the Methodology or Acknowledgments section) specifying the tool name, version, and the exact scope of assistance, while verifying that human authors take full responsibility for all content.",
      "Authors must omit all mentions of AI to avoid immediate editorial rejection.",
      "Authors must pay a 25% AI licensing fee to the journal editors upon submission.",
    ],
    1
  ),
  q(
    "t03-v02-q6",
    "How does layout-aware semantic chunking optimize scholarly document ingestion?",
    [
      "Fixed-character chunking increases cloud server power consumption by 500%.",
      "Scientific papers feature multi-column layouts, mathematical equations, tables, and figure captions; layout-aware parsers preserve structural hierarchy, chunking text by semantic section (Methods, Results) and preventing broken equations or disconnected table data.",
      "Layout-aware parsers translate all text into Python bytecode before processing.",
      "Fixed-character chunking is strictly prohibited by international academic copyright laws.",
    ],
    1
  ),
  q(
    "t03-v02-q7",
    "Why does AI-assisted text spinning without attribution constitute academic misconduct?",
    [
      "It is considered acceptable academic writing because the AI generated completely new phrasing.",
      "It constitutes disguised plagiarism; altering syntax and vocabulary while appropriating another researcher's original intellectual findings, methodology, or argument without attribution violates core publication ethics.",
      "It is legally protected as automated language translation under fair use.",
      "It is only considered misconduct if more than ten paragraphs are reworded.",
    ],
    1
  ),
  q(
    "t03-v02-q8",
    "What is the researcher's auditing responsibility when reviewing AI-extracted literature matrices?",
    [
      "Accepting all extracted sample sizes and effect sizes without checking because AI tools do not make data errors.",
      "Auditing the extracted metrics (e.g. sample sizes, statistical p-values, evaluation benchmarks) against the primary PDF text to verify that the AI did not confuse projected model claims with real experimental results.",
      "Deleting all columns that contain numerical data to avoid statistical disputes.",
      "Assuming all papers were peer-reviewed in top-tier journals without checking publisher metadata.",
    ],
    1
  ),
  q(
    "t03-v02-q9",
    "How should authors navigate AI language refinement without sacrificing scholarly authenticity?",
    [
      "Allowing the tool to completely rewrite all technical conclusions and discussion sections autonomously.",
      "Using the tool to resolve grammatical ambiguities, correct prepositions, and refine formal academic tone, while maintaining full human control over scientific arguments, technical terminology, and data interpretations.",
      "Instructing the tool to replace all clear explanations with complex, convoluted vocabulary.",
      "Rejecting all language editing tools to preserve raw grammatical errors as proof of human authorship.",
    ],
    1
  ),
  q(
    "t03-v02-q10",
    "What quality, ethical, and factual gates govern professional research and academic writing AI workflows?",
    [
      "Deleting all references to previous research to present the proposal as 100% original work.",
      "Verifying that every cited DOI resolves to an authentic primary paper on Crossref/PubMed, confirming Smart Citation consensus via Scite.ai, ensuring no AI tool is credited as an author, and including an explicit disclosure detailing all AI assistance utilized.",
      "Listing the commercial AI software vendor as a 50% patent co-inventor.",
      "Removing all human review to achieve maximum paper submission speed.",
    ],
    1
  ),
];

const WRA_HANDS_ON = [
  q(
    "t03-v03-q1",
    "How does structured PICO formulation optimize dense vector academic retrieval?",
    [
      "It automatically purchases paid subscriptions to closed-access journals.",
      "It maps the research query into dense multi-dimensional vector space across explicit clinical dimensions, enabling embedding models (like SPECTER) to retrieve conceptually congruent studies regardless of exact keyword synonyms while filtering out irrelevant clinical cohorts.",
      "It reduces GPU memory usage by converting text to Latin abbreviations.",
      "It guarantees that the first search result will have won a Nobel prize.",
    ],
    1
  ),
  q(
    "t03-v03-q2",
    "How does Scite.ai citation context modeling expose scientific replication controversies?",
    [
      "The paper is universally accepted as established clinical standard because it has over 100 citations.",
      "The paper has faced substantial empirical challenge and replication failure, as indicated by 42 contrasting citations where independent clinical teams failed to reproduce the claimed predictive accuracy under real-world hospital conditions.",
      "The paper was retracted automatically by the journal editor due to formatting errors.",
      "The author of the paper has changed their university affiliation.",
    ],
    1
  ),
  q(
    "t03-v03-q3",
    "How does document-grounded RAG enforce verifiable empirical synthesis?",
    [
      "NotebookLM compresses the PDF files into MP3 podcasts without reading the text.",
      "NotebookLM strictly constrains generative reasoning to the uploaded document corpus, generating comparative tables where every single extracted metric (e.g. hazard ratios, p-values, sample sizes) is tied to a clickable passage citation directly anchored to the primary PDF source.",
      "NotebookLM automatically submits the synthesis table to the FDA for regulatory approval.",
      "General public chatbots cannot open PDF files larger than 5 pages.",
    ],
    1
  ),
  q(
    "t03-v03-q4",
    "What is the researcher's verification responsibility when reviewing AI-extracted literature tables?",
    [
      "Accepting the AI's table row verbatim because language models never misinterpret numerical context.",
      "Conducting mandatory source passage auditing: verifying that extracted metrics accurately distinguish real experimental findings from speculative claims, theoretical baselines, or preliminary simulations.",
      "Deleting the paper from the literature review immediately without reading further.",
      "Assuming the clinical trial investigators made a typographical error in their original publication.",
    ],
    1
  ),
  q(
    "t03-v03-q5",
    "How should authors leverage AI drafting tools while maintaining scholarly authenticity?",
    [
      "Allowing the tool to autonomously invent new scientific hypotheses and write the entire discussion section without human oversight.",
      "Using the tool for structural scaffolding, syntactic register calibration, academic tone refinement, and grammar enhancement, while the human author retains sole responsibility for scientific logic, data interpretation, and core conclusions.",
      "Running published competitor papers through an automated synonym rewriter to bypass plagiarism checkers.",
      "Instructing the AI to insert complex technical jargon to disguise weak experimental data.",
    ],
    1
  ),
  q(
    "t03-v03-q6",
    "Why does synonym-swapped AI paraphrasing without attribution violate academic integrity?",
    [
      "Legitimate editing requires paying a monthly software subscription fee, while plagiarism is free.",
      "Legitimate editing refines the author's own original thoughts and data, whereas using AI paraphrasers (e.g. QuillBot) to obscure verbatim text copied from another author without quotation or attribution constitutes disguised plagiarism and scientific misconduct.",
      "Plagiarism only occurs if an author copies more than 1,000 words consecutively.",
      "AI paraphrasing is automatically classified as original research under international copyright law.",
    ],
    1
  ),
  q(
    "t03-v03-q7",
    "What caused the non-resolving citation and how is it remediated in research workflows?",
    [
      "The journal Nature Genetics experienced a server outage.",
      "Bibliographic hallucination: the ungrounded language model synthesized a plausible-sounding author, title, and synthetic DOI format based on statistical next-token probabilities; the citation is completely fabricated and must be expunged from the bibliography.",
      "The Crossref database only indexes papers published in open-access journals.",
      "The researcher must invent a replacement DOI number manually.",
    ],
    1
  ),
  q(
    "t03-v03-q8",
    "What automated programmatic verification protects manuscripts from fabricated references?",
    [
      "It sends an automated email to every cited author asking if they wrote the paper.",
      "It queries each DOI string against the official Crossref registry endpoint, validating that the returned metadata (journal title, author names, publication year) matches the manuscript reference entry with 100% fidelity.",
      "It automatically reformats all citations into Chicago Manual of Style.",
      "It calculates the total number of vowels in the bibliography.",
    ],
    1
  ),
  q(
    "t03-v03-q9",
    "What are the non-negotiable publication ethics rules regarding generative AI in research manuscripts?",
    [
      "Generative AI models must be listed as second authors, and disclosure statements are strictly optional.",
      "AI models cannot be credited as authors because they cannot take intellectual or legal accountability for research integrity; authors must include a transparent formal disclosure statement detailing which AI tools were used and for what specific purpose.",
      "Authors are legally prohibited from using computers or spell-checkers when writing manuscripts.",
      "AI tools can be listed as corresponding authors if they hold an active commercial API key.",
    ],
    1
  ),
  q(
    "t03-v03-q10",
    "What quality, ethical, and factual criteria govern professional scholarly AI auditing?",
    [
      "Scoring proposals based exclusively on total word count and assuming longer proposals are higher quality.",
      "Deploying a deterministic rubric with explicit 1–5 Likert anchors evaluating: (1) Research Question Scoping & PICO rigor; (2) Literature Grounding & Smart Citation consensus; (3) 100% Crossref/PubMed DOI resolution; (4) Compliance with COPE/ICMJE AI disclosure rules; and (5) Preservation of authentic scholarly voice.",
      "Automatically awarding maximum funding to any proposal that mentions quantum computing.",
      "Removing all peer review and allowing AI models to approve their own research budgets.",
    ],
    1
  ),
];

const WRA_PROJECT = [
  q(
    "t03-v04-q1",
    "What computational mechanism enables SPECTER to overcome the vocabulary mismatch problem in academic literature?",
    [
      "SPECTER restricts search results exclusively to papers with more than 1,000 citations.",
      "SPECTER uses the academic inter-document citation graph as a supervision signal, pulling conceptually and methodologically related papers into close proximity within dense vector space even when authors employ completely distinct terminologies.",
      "SPECTER automatically executes Python scripts embedded within PDF supplementary files.",
      "BM25 keyword matching was declared obsolete by international copyright law.",
    ],
    1
  ),
  q(
    "t03-v04-q2",
    "How does deep citation context modeling expose replication controversies invisible in raw citation counts?",
    [
      "The paper is established medical consensus because it has reached over 200 total citations.",
      "The paper represents an active scientific controversy and potential replication failure, as indicated by 68 contrasting citations where independent clinical trials disputed or failed to reproduce the reported therapeutic efficacy.",
      "The paper was retracted automatically by the publisher due to font formatting violations.",
      "The journal editors revoked the paper's digital object identifier.",
    ],
    1
  ),
  q(
    "t03-v04-q3",
    "What computational process produces bibliographic citation hallucinations in autoregressive language models?",
    [
      "The server experienced a hardware failure that wiped the model's memory registers.",
      "Autoregressive foundation models operate via statistical next-token prediction; without grounding in an external authoritative database, the model samples tokens that linguistically match plausible academic citation patterns rather than retrieving verified historical records.",
      "Academic publishers deleted their open-access databases on the day of the query.",
      "Chatbots are legally prohibited from viewing solar engineering research.",
    ],
    1
  ),
  q(
    "t03-v04-q4",
    "What non-negotiable legal and ethical requirement governs scholarly authorship?",
    [
      "AI software tools cannot attend in-person scientific conferences.",
      "Authorship requires intellectual accountability, the capacity to defend the integrity and accuracy of data and methodology, and the legal capacity to assign copyright—attributes that software algorithms fundamentally cannot possess.",
      "Journals only allow authors who are affiliated with accredited government hospitals.",
      "AI tools are legally classified as physical hardware rather than software.",
    ],
    1
  ),
  q(
    "t03-v04-q5",
    "How must authors transparently declare generative AI assistance in scholarly submissions?",
    [
      "Authors must submit video recordings of their computer screens showing every prompt typed.",
      "Authors must include a formal AI disclosure statement in the manuscript (e.g. in the Methodology or Acknowledgments section) specifying the tool name, version, and the exact scope of assistance, while verifying that human authors take full responsibility for all content.",
      "Authors must omit all mentions of AI to avoid immediate editorial rejection.",
      "Authors must pay a 25% AI licensing fee to the journal editors upon submission.",
    ],
    1
  ),
  q(
    "t03-v04-q6",
    "How does layout-aware semantic chunking optimize scholarly document ingestion?",
    [
      "Fixed-character chunking increases cloud server power consumption by 500%.",
      "Scientific papers feature multi-column layouts, mathematical equations, tables, and figure captions; layout-aware parsers preserve structural hierarchy, chunking text by semantic section (Methods, Results) and preventing broken equations or disconnected table data.",
      "Layout-aware parsers translate all text into Python bytecode before processing.",
      "Fixed-character chunking is strictly prohibited by international academic copyright laws.",
    ],
    1
  ),
  q(
    "t03-v04-q7",
    "Why does AI-assisted text spinning without attribution constitute academic misconduct?",
    [
      "It is considered acceptable academic writing because the AI generated completely new phrasing.",
      "It constitutes disguised plagiarism; altering syntax and vocabulary while appropriating another researcher's original intellectual findings, methodology, or argument without attribution violates core publication ethics.",
      "It is legally protected as automated language translation under fair use.",
      "It is only considered misconduct if more than ten paragraphs are reworded.",
    ],
    1
  ),
  q(
    "t03-v04-q8",
    "What is the researcher's auditing responsibility when reviewing AI-extracted literature matrices?",
    [
      "Accepting all extracted sample sizes and effect sizes without checking because AI tools do not make data errors.",
      "Auditing the extracted metrics (e.g. sample sizes, statistical p-values, evaluation benchmarks) against the primary PDF text to verify that the AI did not confuse projected model claims with real experimental results.",
      "Deleting all columns that contain numerical data to avoid statistical disputes.",
      "Assuming all papers were peer-reviewed in top-tier journals without checking publisher metadata.",
    ],
    1
  ),
  q(
    "t03-v04-q9",
    "How should authors navigate AI language refinement without sacrificing scholarly authenticity?",
    [
      "Allowing the tool to completely rewrite all technical conclusions and discussion sections autonomously.",
      "Using the tool to resolve grammatical ambiguities, correct prepositions, and refine formal academic tone, while maintaining full human control over scientific arguments, technical terminology, and data interpretations.",
      "Instructing the tool to replace all clear explanations with complex, convoluted vocabulary.",
      "Rejecting all language editing tools to preserve raw grammatical errors as proof of human authorship.",
    ],
    1
  ),
  q(
    "t03-v04-q10",
    "What quality, ethical, and factual gates govern professional research and academic writing AI workflows?",
    [
      "Deleting all references to previous research to present the proposal as 100% original work.",
      "Verifying that every cited DOI resolves to an authentic primary paper on Crossref/PubMed, confirming Smart Citation consensus via Scite.ai, ensuring no AI tool is credited as an author, and including an explicit disclosure detailing all AI assistance utilized.",
      "Listing the commercial AI software vendor as a 50% patent co-inventor.",
      "Removing all human review to achieve maximum paper submission speed.",
    ],
    1
  ),
];

export const AI_TOOLS_PRODUCTIVITY_MODULE3_QUIZZES = {
  "t03-v01": WRA_INTRO,
  "t03-v02": WRA_CORE,
  "t03-v03": WRA_HANDS_ON,
  "t03-v04": WRA_PROJECT,
};

const CA_INTRO = [
  q(
    "t04-v01-q1",
    "What developer operating model best ensures high code quality and security?",
    [
      "Treating the AI as an infallible senior principal engineer whose code can be committed directly to production without testing.",
      "Treating the AI as an extraordinarily fast, tireless junior pair programmer whose suggestions require line-by-line review, architectural validation, and unit test execution.",
      "Treating the AI as a search engine solely to copy and paste historical Stack Overflow answers.",
      "Banning all AI tools to force developers to memorize raw C++ and assembly syntax.",
    ],
    1
  ),
  q(
    "t04-v01-q2",
    "How do developers supply effective contextual scaffolding to in-IDE coding assistants?",
    [
      "Closing all editor tabs and typing function names in uppercase letters.",
      "Writing a descriptive docstring specifying inputs, expected outputs, type annotations, and edge-case constraints, while keeping relevant data models open in adjacent editor tabs.",
      "Deleting all comments from the file to save token space.",
      "Increasing the font size in the editor settings to enlarge text vectors.",
    ],
    1
  ),
  q(
    "t04-v01-q3",
    "What capability distinguishes AI-native development environments from traditional editor extensions?",
    [
      "AI-native IDEs run without electricity using analog vacuum tubes.",
      "AI-native IDEs maintain whole-codebase index embeddings, cross-file context awareness, automated multi-file editing, and conversational terminal debugging natively within the editor shell.",
      "AI-native IDEs are legally immune from open-source software license requirements.",
      "Traditional editor extensions can only complete single characters at a time.",
    ],
    1
  ),
  q(
    "t04-v01-q4",
    "What security and reliability risk is demonstrated by hallucinated package imports?",
    [
      "The developer's computer operating system ran out of disk space.",
      "Package hallucination: the model synthesized a plausible-sounding library name based on next-token statistical patterns, creating a potential 'slopsquatting' supply-chain vulnerability if an attacker registers that name with malicious code.",
      "The PyPI registry was permanently deleted by international cybersecurity agencies.",
      "Python 3.12 deprecated all third-party package imports.",
    ],
    1
  ),
  q(
    "t04-v01-q5",
    "What common security flaw appears in uninspected AI-generated database code?",
    [
      "Cross-site request forgery; fixed by disabling browser cookies.",
      "SQL Injection vulnerability caused by string interpolation; fixed by using parameterized queries or an Object-Relational Mapper (ORM) to safely escape user inputs.",
      "Buffer overflow error; fixed by allocating more RAM to the Node.js server.",
      "Memory leak; fixed by converting the database query into an asynchronous generator.",
    ],
    1
  ),
  q(
    "t04-v01-q6",
    "How do organizations protect proprietary codebases against open-source licensing contamination?",
    [
      "Banning developers from writing functions longer than five lines.",
      "Enabling the 'Block suggestions matching public code' (public code filter) policy setting to suppress autocompletions that match existing public repository code beyond a minimal threshold.",
      "Instructing developers to rename all variable names to avoid copyright detection.",
      "Converting all enterprise repositories into public open-source projects.",
    ],
    1
  ),
  q(
    "t04-v01-q7",
    "How do automated code review agents augment human peer review pipelines?",
    [
      "They automatically merge all pull requests without requiring human approval to maximize sprint velocity.",
      "They analyze code diffs, identify potential logic regressions, flag unhandled edge cases, and ensure coding standard compliance, providing immediate feedback before senior engineers conduct final reviews.",
      "They delete all failing unit tests to ensure continuous integration builds succeed.",
      "They rewrite the git commit history to remove junior developers' names.",
    ],
    1
  ),
  q(
    "t04-v01-q8",
    "What psychological hazard undermines uncritical adoption of AI coding assistants?",
    [
      "The framing effect regarding dark-mode IDE themes.",
      "Automation bias: the uncritical tendency for humans to trust automated system recommendations even when contradictory evidence, subtle logic bugs, or insecure defaults exist.",
      "Hardware latency frustration causing developers to skip code compilation.",
      "Algorithm aversion where developers refuse to use modern text editors.",
    ],
    1
  ),
  q(
    "t04-v01-q9",
    "What is the recommended workflow for AI-assisted legacy code modernization?",
    [
      "Pasting the entire 1,000-line file into the assistant and running the generated rewrite directly in production.",
      "Decomposing the refactoring iteratively: prompting the AI to explain sub-functions, generating comprehensive unit tests for current behavior, refactoring modular components step-by-step, and running test suites to verify zero regressions.",
      "Deleting all legacy unit tests because modern AI assistants guarantee bug-free code.",
      "Rewriting the service in an obscure programming language that the AI assistant invented.",
    ],
    1
  ),
  q(
    "t04-v01-q10",
    "What quality, security, and verification gates govern enterprise AI-assisted software development?",
    [
      "Disclosing all database passwords in public README files to ensure complete transparency.",
      "Conducting line-by-line git diff reviews, executing local test suites and linters, auditing for security vulnerabilities (e.g. SQL injection, hardcoded secrets), verifying imported packages in official registries, and enabling public code matching filters.",
      "Removing all unit tests and relying exclusively on automated chatbot approvals.",
      "Prohibiting human engineers from reviewing pull requests to accelerate deployment velocity.",
    ],
    1
  ),
];

const CA_CORE = [
  q(
    "t04-v02-q1",
    "What computational mechanism enables FIM models to complete code at active cursor positions?",
    [
      "FIM compiles source code into x86 machine assembly instructions before tokenization.",
      "FIM partitions documents into Prefix, Middle, and Suffix segments, rearranging them into a transformed sequence (P S M) to train the model to condition its generation on both preceding and succeeding code context simultaneously.",
      "FIM restricts code generation exclusively to lines of code that contain fewer than twenty characters.",
      "FIM replaces the transformer self-attention layers with static regex lookahead tables.",
    ],
    1
  ),
  q(
    "t04-v02-q2",
    "How does AST parsing combined with LSP symbol extraction optimize codebase RAG precision?",
    [
      "Tree-sitter converts all source code files into raw binary images for convolutional parsing.",
      "Tree-sitter parses files into semantic syntax nodes (functions, classes, interfaces) to prevent splitting code across logical scopes, while LSP extracts deterministic type definitions, diagnostics, and symbol reference graphs to feed compiler feedback directly into context.",
      "Tree-sitter permanently deletes unused functions from git repositories to save token space.",
      "LSP integration is used exclusively to translate non-English variable names into English.",
    ],
    1
  ),
  q(
    "t04-v02-q3",
    "What operational cycle governs autonomous error remediation in developer coding agents?",
    [
      "The agent generates a single massive commit and immediately pushes it to the main production branch.",
      "The agent interleaves Thought (analyzing error traces), Action (executing structured tool calls like reading files, editing lines, or running terminal test commands), and Observation (ingesting compiler stderr and test assertion outputs) to iteratively diagnose and repair defects until tests pass.",
      "The agent relies entirely on pre-training weights and is prohibited from inspecting local files.",
      "The agent converts all project files into Markdown documents before executing unit tests.",
    ],
    1
  ),
  q(
    "t04-v02-q4",
    "How do developers inject non-negotiable architectural constraints into coding agent contexts?",
    [
      "Re-training the foundation model weights on the entire corporate codebase every night.",
      "Placing a centralized repository configuration file (such as .cursorrules or CLAUDE.md) in the project root, which the assistant's context assembler automatically injects into the system prompt context for every developer interaction.",
      "Encrypting the source code files with RSA private keys before opening the IDE.",
      "Instructing developers to type out company coding guidelines manually in every prompt.",
    ],
    1
  ),
  q(
    "t04-v02-q5",
    "How do SWE-bench real-world issue evaluations differ from synthetic function-level benchmarks?",
    [
      "HumanEval tests code written in C++, while SWE-bench tests code written exclusively in HTML.",
      "HumanEval measures isolated, single-function Python completions against synthetic docstring prompts, whereas SWE-bench evaluates end-to-end autonomous problem solving across full multi-file repositories using 2,294 real-world GitHub issues and production test suites.",
      "HumanEval is evaluated by human software engineers, while SWE-bench is evaluated by random guessers.",
      "SWE-bench only measures the typing speed of developers using mechanical keyboards.",
    ],
    1
  ),
  q(
    "t04-v02-q6",
    "What supply-chain vulnerability arises from hallucinated package dependencies?",
    [
      "The developer's computer operating system ran out of disk memory.",
      "Supply-chain 'slopsquatting', where an adversary registers the hallucinated package name on public registries (PyPI or npm) with malicious payloads, which developers or automated CI/CD pipelines subsequently install via unverified AI completions.",
      "The PyPI registry permanently deprecated all third-party package installations.",
      "Python 3.12 made the import keyword obsolete.",
    ],
    1
  ),
  q(
    "t04-v02-q7",
    "How do organizations protect proprietary codebases against open-source licensing contamination?",
    [
      "Banning developers from writing functions longer than five lines.",
      "Enabling the 'Block suggestions matching public code' (code reference filter) setting, which checks candidate completions against indexes of public open-source repositories and suppresses code that matches beyond a minimal sequence threshold.",
      "Instructing developers to rename all variable names to avoid copyright detection.",
      "Converting all enterprise repositories into public open-source projects.",
    ],
    1
  ),
  q(
    "t04-v02-q8",
    "What technical latency constraint governs real-time in-line ghost text autocompletion?",
    [
      "Massive frontier models are legally prohibited from generating code inside IDE text editors.",
      "Real-time in-line ghost text mandates sub-250ms latency to preserve developer typing flow, which massive models cannot achieve; small quantized models handle fast token completions while frontier models handle complex chat and agentic reasoning.",
      "Frontier models can only process text written in Python 2.7.",
      "Two-tier routing reduces computer monitor power consumption.",
    ],
    1
  ),
  q(
    "t04-v02-q9",
    "What automated security verification protects enterprise software from vulnerable AI code defaults?",
    [
      "Removing all unit tests and relying exclusively on automated chatbot approvals.",
      "Integrating automated Static Application Security Testing (SAST) linters (e.g. Bandit, SonarQube) and enforcing mandatory unit tests covering malicious input payloads to catch common vulnerability patterns before merging.",
      "Prohibiting human engineers from reviewing pull requests to accelerate deployment velocity.",
      "Disclosing internal database passwords in public README files to test transparency.",
    ],
    1
  ),
  q(
    "t04-v02-q10",
    "What phased roadmap operationalizes safe, high-ROI AI coding assistant adoption across engineering organizations?",
    [
      "Immediately replacing all senior software engineers with autonomous coding bots on Day 1.",
      "Days 1–30: Establish Zero Data Retention (ZDR) agreements, enable public code matching filters, and integrate security linters; Days 31–60: Deploy codebase-indexed IDEs with .cursorrules architectural standards and establish mandatory line-by-line diff review protocols; Days 61–90: Deploy autonomous terminal agents in sandboxed containers and benchmark productivity gains via Pass@k telemetry.",
      "Banning all compilers and linters for 90 days to test the raw reliability of AI-generated code.",
      "Allowing unmonitored consumer AI tools to process proprietary source code on personal devices permanently.",
    ],
    1
  ),
];

const CA_HANDS_ON = [
  q(
    "t04-v03-q1",
    "How does docstring specification anchor code completion generation?",
    [
      "Typing 'please make this code 100% bug free' in capital letters.",
      "Authoring an explicit docstring with typed parameter inputs, expected return values, discount business rules, and error-handling conditions (e.g. ValueError on negative amounts) immediately below the typed signature.",
      "Converting the Python file into an encrypted binary executable before editing.",
      "Deleting all other files in the workspace directory to minimize token usage.",
    ],
    1
  ),
  q(
    "t04-v03-q2",
    "How do editor tab heuristics supply active context to in-line coding assistants?",
    [
      "Restarting the computer operating system to clear RAM caches.",
      "Opening the relevant 'schemas.py' or 'models.py' file in an adjacent editor tab, allowing the assistant's context assembler to index open buffer tokens into short-term working context.",
      "Manually copy-pasting the entire 2,000-line schema file into a comment above the function.",
      "Increasing the font size in editor settings.",
    ],
    1
  ),
  q(
    "t04-v03-q3",
    "What context-referencing syntax explicitly links repository assets in AI-native IDEs?",
    [
      "Typing '#' followed by the line number of each file.",
      "Using the '@'-symbol convention (e.g. '@models.py', '@routes.py', '@test_orders.py', '@Docs') to explicitly bind semantic file symbols, git diffs, and external documentation into Composer's context window.",
      "Compressing the three files into a .zip archive and dragging it into the editor.",
      "Writing the prompt in HTML iframe tags.",
    ],
    1
  ),
  q(
    "t04-v03-q4",
    "What developer verification step prevents unintended regressions during multi-file agentic editing?",
    [
      "Immediately pushing the changes to the production git branch without inspection.",
      "Inspecting the inline colored git diffs across all modified files in the staging view to confirm that no necessary imports were dropped, no unrelated functions were overwritten, and logic changes match intent.",
      "Deleting the local git repository and cloning it again.",
      "Renaming all modified files with random hexadecimal strings.",
    ],
    1
  ),
  q(
    "t04-v03-q5",
    "What self-healing feedback cycle governs autonomous coding agents during test repair?",
    [
      "The agent permanently deletes the failing test file to force a 100% pass rate.",
      "The agent captures the pytest assertion error in its observation buffer, plans a code inspection thought, locates the double-tax logic in billing.py, edits the lines, and re-executes pytest to verify the fix passes.",
      "The agent shuts down the terminal and alerts the developer via SMS.",
      "The agent recompiles the Linux kernel to reset system clocks.",
    ],
    1
  ),
  q(
    "t04-v03-q6",
    "What operational safety boundary prevents catastrophic damage from autonomous agent execution?",
    [
      "Because terminal commands run 10 times slower when automated.",
      "Because autonomous agents operating in broad agentic loops can hallucinate shell commands or execute irreversible destructive filesystem and database modifications if operating without human permission gates or sandboxing.",
      "Because modern operating systems legally prohibit automated command execution.",
      "Because terminal shells cannot display colored text output.",
    ],
    1
  ),
  q(
    "t04-v03-q7",
    "How must unit tests isolate external network dependencies during AI test scaffolding?",
    [
      "Allowing the test suite to execute live charges on real customer credit cards during every test run.",
      "Ensuring the AI used mocking frameworks (e.g. unittest.mock patch) to simulate external HTTP responses (200 OK, 404 Not Found, network timeouts) without executing live network calls during testing.",
      "Disabling all assertion statements to ensure tests never fail.",
      "Writing test files exclusively in plain-text CSV formats.",
    ],
    1
  ),
  q(
    "t04-v03-q8",
    "What is the role of regression test locking during AI-assisted code modernization?",
    [
      "Baseline tests are required to format the code into PEP 8 style.",
      "Baseline tests lock in existing system behavior across known edge cases, providing an automated regression harness that immediately flags any subtle logic drifts introduced by the AI during modularization.",
      "Legacy services cannot be opened in modern editors without test files.",
      "Baseline tests permanently freeze the code so it can never be edited again.",
    ],
    1
  ),
  q(
    "t04-v03-q9",
    "What supply-chain hazard arises from unverified hallucinated library imports?",
    [
      "Cross-site request forgery via browser cookies.",
      "Supply-chain 'slopsquatting', where an attacker identifies commonly hallucinated package names, registers them on public registries with malicious backdoors, and infects environments that install the unverified import.",
      "SQL injection through database table headers.",
      "Buffer overflow vulnerability in CPU microcode.",
    ],
    1
  ),
  q(
    "t04-v03-q10",
    "What quality, security, and licensing gates govern professional AI-generated code merges?",
    [
      "Disclosing internal server root passwords in the pull request description to ensure transparency.",
      "Conducting line-by-line git diff inspection, verifying local test suites pass with >95% coverage, ensuring all imported packages exist on official registries, confirming database queries are parameterized, and verifying public code matching filters are active.",
      "Deleting all unit tests and relying exclusively on automated chatbot approvals.",
      "Banning human peer review to maximize sprint deployment velocity.",
    ],
    1
  ),
];

const CA_PROJECT = [
  q(
    "t04-v04-q1",
    "What computational mechanism enables FIM models to complete code at active cursor positions?",
    [
      "FIM compiles source code into x86 machine assembly instructions before tokenization.",
      "FIM partitions documents into Prefix, Middle, and Suffix segments, rearranging them into a transformed sequence (P S M) to train the model to condition its generation on both preceding and succeeding code context simultaneously.",
      "FIM restricts code generation exclusively to lines of code that contain fewer than twenty characters.",
      "FIM replaces the transformer self-attention layers with static regex lookahead tables.",
    ],
    1
  ),
  q(
    "t04-v04-q2",
    "How does AST parsing combined with LSP symbol extraction optimize codebase RAG precision?",
    [
      "Tree-sitter converts all source code files into raw binary images for convolutional parsing.",
      "Tree-sitter parses files into semantic syntax nodes (functions, classes, interfaces) to prevent splitting code across logical scopes, while LSP extracts deterministic type definitions, diagnostics, and symbol reference graphs to feed compiler feedback directly into context.",
      "Tree-sitter permanently deletes unused functions from git repositories to save token space.",
      "LSP integration is used exclusively to translate non-English variable names into English.",
    ],
    1
  ),
  q(
    "t04-v04-q3",
    "What operational cycle governs autonomous error remediation in developer coding agents?",
    [
      "The agent generates a single massive commit and immediately pushes it to the main production branch.",
      "The agent interleaves Thought (analyzing error traces), Action (executing structured tool calls like reading files, editing lines, or running terminal test commands), and Observation (ingesting compiler stderr and test assertion outputs) to iteratively diagnose and repair defects until tests pass.",
      "The agent relies entirely on pre-training weights and is prohibited from inspecting local files.",
      "The agent converts all project files into Markdown documents before executing unit tests.",
    ],
    1
  ),
  q(
    "t04-v04-q4",
    "How do developers inject non-negotiable architectural constraints into coding agent contexts?",
    [
      "Re-training the foundation model weights on the entire corporate codebase every night.",
      "Placing a centralized repository configuration file (such as .cursorrules or CLAUDE.md) in the project root, which the assistant's context assembler automatically injects into the system prompt context for every developer interaction.",
      "Encrypting the source code files with RSA private keys before opening the IDE.",
      "Instructing developers to type out company coding guidelines manually in every prompt.",
    ],
    1
  ),
  q(
    "t04-v04-q5",
    "How do SWE-bench real-world issue evaluations differ from synthetic function-level benchmarks?",
    [
      "HumanEval tests code written in C++, while SWE-bench tests code written exclusively in HTML.",
      "HumanEval measures isolated, single-function Python completions against synthetic docstring prompts, whereas SWE-bench evaluates end-to-end autonomous problem solving across full multi-file repositories using 2,294 real-world GitHub issues and production test suites.",
      "HumanEval is evaluated by human software engineers, while SWE-bench is evaluated by random guessers.",
      "SWE-bench only measures the typing speed of developers using mechanical keyboards.",
    ],
    1
  ),
  q(
    "t04-v04-q6",
    "What supply-chain vulnerability arises from hallucinated package dependencies?",
    [
      "The developer's computer operating system ran out of disk memory.",
      "Supply-chain 'slopsquatting', where an adversary registers the hallucinated package name on public registries (PyPI or npm) with malicious payloads, which developers or automated CI/CD pipelines subsequently install via unverified AI completions.",
      "The PyPI registry permanently deprecated all third-party package installations.",
      "Python 3.12 made the import keyword obsolete.",
    ],
    1
  ),
  q(
    "t04-v04-q7",
    "How do organizations protect proprietary codebases against open-source licensing contamination?",
    [
      "Banning developers from writing functions longer than five lines.",
      "Enabling the 'Block suggestions matching public code' (code reference filter) setting, which checks candidate completions against indexes of public open-source repositories and suppresses code that matches beyond a minimal sequence threshold.",
      "Instructing developers to rename all variable names to avoid copyright detection.",
      "Converting all enterprise repositories into public open-source projects.",
    ],
    1
  ),
  q(
    "t04-v04-q8",
    "What technical latency constraint governs real-time in-line ghost text autocompletion?",
    [
      "Massive frontier models are legally prohibited from generating code inside IDE text editors.",
      "Real-time in-line ghost text mandates sub-250ms latency to preserve developer typing flow, which massive models cannot achieve; small quantized models handle fast token completions while frontier models handle complex chat and agentic reasoning.",
      "Frontier models can only process text written in Python 2.7.",
      "Two-tier routing reduces computer monitor power consumption.",
    ],
    1
  ),
  q(
    "t04-v04-q9",
    "What automated security verification protects enterprise software from vulnerable AI code defaults?",
    [
      "Removing all unit tests and relying exclusively on automated chatbot approvals.",
      "Integrating automated Static Application Security Testing (SAST) linters (e.g. Bandit, SonarQube) and enforcing mandatory unit tests covering malicious input payloads to catch common vulnerability patterns before merging.",
      "Prohibiting human engineers from reviewing pull requests to accelerate deployment velocity.",
      "Disclosing internal database passwords in public README files to test transparency.",
    ],
    1
  ),
  q(
    "t04-v04-q10",
    "What phased roadmap operationalizes safe, high-ROI AI coding assistant adoption across engineering organizations?",
    [
      "Immediately replacing all senior software engineers with autonomous coding bots on Day 1.",
      "Days 1–30: Establish Zero Data Retention (ZDR) agreements, enable public code matching filters, and integrate security linters; Days 31–60: Deploy codebase-indexed IDEs with .cursorrules architectural standards and establish mandatory line-by-line diff review protocols; Days 61–90: Deploy autonomous terminal agents in sandboxed containers and benchmark productivity gains via Pass@k telemetry.",
      "Banning all compilers and linters for 90 days to test the raw reliability of AI-generated code.",
      "Allowing unmonitored consumer AI tools to process proprietary source code on personal devices permanently.",
    ],
    1
  ),
];

export const AI_TOOLS_PRODUCTIVITY_MODULE4_QUIZZES = {
  "t04-v01": CA_INTRO,
  "t04-v02": CA_CORE,
  "t04-v03": CA_HANDS_ON,
  "t04-v04": CA_PROJECT,
};

const WA_INTRO = [
  q(
    "t05-v01-q1",
    "What architectural shift replaces manual administrative task handoffs in modern businesses?",
    [
      "Hiring additional administrative staff to manually copy records faster.",
      "Deploying an event-driven Trigger-Action pipeline that uses instant webhooks to detect new leads, automatically map and sanitize customer fields, insert the record into Salesforce, and send a targeted Slack notification in seconds without human latency.",
      "Banning online advertising forms to prevent new leads from arriving.",
      "Converting all customer contact forms into physical paper letters sent via postal mail.",
    ],
    1
  ),
  q(
    "t05-v01-q2",
    "How do instant webhooks differ from scheduled polling in automation runtimes?",
    [
      "Polling triggers execute on mobile devices only, while webhooks run exclusively in desktop web browsers.",
      "Instant webhooks receive event payloads pushed directly from the source application via HTTP POST the millisecond the event occurs, whereas polling triggers periodically query the source API on a fixed timer (e.g. every 5 to 15 minutes) to check for newly created records.",
      "Webhooks can only transmit plain text strings, while polling can transmit audio files.",
      "Polling triggers run without internet access, while webhooks require dedicated fiber-optic cables.",
    ],
    1
  ),
  q(
    "t05-v01-q3",
    "What architectural capability distinguishes visual flowchart engines (Make.com) from linear integrators?",
    [
      "Make.com runs entirely inside terminal command-line scripts without a visual interface.",
      "Make.com natively supports complex visual flowchart Directed Acyclic Graphs (DAGs), multi-branch conditional routers, built-in array iterators, and aggregators, handling multi-tiered nested data structures far more flexibly and cost-effectively than linear single-path tools.",
      "Zapier cannot connect to standard web APIs or relational databases.",
      "Make.com is legally exempt from all data privacy and software licensing laws.",
    ],
    1
  ),
  q(
    "t05-v01-q4",
    "Why must process mapping and standardization precede workflow tool configuration?",
    [
      "Financial workflows must always be approved by the local municipal chamber of commerce.",
      "Process discovery, standardization, and schema design must occur before automation; automating an unstandardized, chaotic process merely accelerates errors, exceptions, and data corruption across connected systems.",
      "Financial firms are prohibited by law from using automated software of any kind.",
      "Automation tools can only ingest data from publicly accessible social media feeds.",
    ],
    1
  ),
  q(
    "t05-v01-q5",
    "How does generative AI cognitive parsing expand workflow automation capabilities?",
    [
      "AI models automatically rewrite the computer operating system to accept malformed data.",
      "By incorporating foundation language models that perform cognitive parsing, semantic classification, and structured entity extraction, transforming messy unstructured natural language into strictly formatted JSON payloads matching database schemas.",
      "AI models reject all inputs that contain punctuation marks or numbers.",
      "By converting all incoming emails into 3D animated video avatars.",
    ],
    1
  ),
  q(
    "t05-v01-q6",
    "How do conditional filter gates control execution paths in automated pipelines?",
    [
      "The entire automation platform crashes and deletes the user's account.",
      "The filter evaluates the condition as false, gracefully halting execution of all downstream actions for that specific execution instance, preventing unnecessary database writes and task charges.",
      "The lead's region is forcibly overwritten to 'EMEA' in the source database.",
      "The workflow enters an infinite loop until the user manually changes the region.",
    ],
    1
  ),
  q(
    "t05-v01-q7",
    "What hosting model guarantees 100% on-premises data sovereignty in workflow automation?",
    [
      "A consumer smartphone app running in background battery-saver mode.",
      "An open-source, self-hosted workflow automation platform (such as n8n deployed on an internal air-gapped Docker container or private cloud cluster), ensuring zero patient data egress to external vendor servers.",
      "A public social media chatbot that posts intake forms publicly.",
      "A shared Google Sheet accessible to anyone with the link.",
    ],
    1
  ),
  q(
    "t05-v01-q8",
    "What dangerous anti-pattern occurs when action steps re-trigger their own source events?",
    [
      "A hardware memory leak in the cloud provider's physical router.",
      "A circular recursive trigger loop: the action step modifying the record re-fired the 'Record Updated' trigger continuously, causing an infinite execution cycle; mitigated by adding conditional filters (e.g. 'Status is not Completed') or using dedicated trigger timestamp fields.",
      "The database ran out of alphanumeric characters.",
      "The Airtable API was permanently deleted by the automation platform.",
    ],
    1
  ),
  q(
    "t05-v01-q9",
    "What error-handling architecture prevents lost customer tickets during external API downtime?",
    [
      "Silently dropping the customer email so no error logs are generated.",
      "Implementing an automated exception-handling error route that intercepts API timeouts, catches the error, sends an immediate notification to on-call managers on Slack, and routes the ticket to a fallback manual triage queue to ensure zero data loss.",
      "Deleting the customer's email address from the email server.",
      "Restarting the company's central domain name server.",
    ],
    1
  ),
  q(
    "t05-v01-q10",
    "What quality, security, and human oversight gates govern high-stakes automated actions?",
    [
      "Allowing the automation to process unlimited financial refunds with zero human visibility or audit trails.",
      "Enforcing a Human-in-the-Loop approval gate for transactions above a risk threshold (e.g. refunds > $250), requiring a human manager to review the payload and click 'Approve' before the financial disbursement action executes, alongside automated exception logging.",
      "Banning all customer returns permanently to simplify database operations.",
      "Disclosing corporate banking login passwords in public Slack channels to facilitate quick reviews.",
    ],
    1
  ),
];

const WA_CORE = [
  q(
    "t05-v02-q1",
    "What mathematical property ensures deterministic execution and prevents deadlocks in workflow engines?",
    [
      "DAGs restrict pipelines to running on mobile devices only.",
      "DAGs enforce clear topological execution ordering with defined dependencies between task vertices while strictly prohibiting cyclic loops, preventing infinite deadlocks and enabling horizontal parallel execution of independent branches.",
      "DAGs eliminate the need for computer RAM by running in CPU L1 cache exclusively.",
      "Cyclic graphs were legally banned from software engineering by international copyright treaties.",
    ],
    1
  ),
  q(
    "t05-v02-q2",
    "What architectural mechanism ensures fault recovery without re-executing completed pipeline steps?",
    [
      "The engine immediately deletes the entire database and restarts from step 1.",
      "The engine reads the persistent state database, verifies that steps 1 through 6 completed successfully with recorded outputs, and resumes execution seamlessly at step 7 without re-executing idempotent upstream tasks.",
      "The engine automatically translates all data into Latin before rebooting.",
      "The engine requests the user to manually re-type all data into the terminal.",
    ],
    1
  ),
  q(
    "t05-v02-q3",
    "How does idempotency prevent duplicate transactions in distributed event-driven systems?",
    [
      "The system executes the workflow three times, creating three duplicate customer accounts.",
      "The system records a unique idempotency key (such as the transaction event ID); when duplicate payloads arrive, the system recognizes the existing key, acknowledges HTTP 200, and suppresses duplicate account creation or double-billing.",
      "The system permanently bans the customer's IP address.",
      "The system crashes to alert developers of the duplicate event.",
    ],
    1
  ),
  q(
    "t05-v02-q4",
    "What queue design pattern isolates repeatedly failing message payloads?",
    [
      "A circular recursive trigger loop that retries the message indefinitely.",
      "A Dead-Letter Queue (DLQ), which routes persistently failing messages out of the primary processing stream after a threshold of failed attempts, allowing healthy messages to proceed while alerting engineers to inspect the failed payload.",
      "A local text file stored on a desktop computer monitor.",
      "An unencrypted email sent to all company employees.",
    ],
    1
  ),
  q(
    "t05-v02-q5",
    "How does generative AI cognitive parsing expand workflow automation capabilities?",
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
    "How does structured state propagation optimize context window ergonomics in automated workflows?",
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
    "What failure phenomenon occurs when client retries lack exponential backoff and jitter?",
    [
      "The computer monitor overheats and shuts off.",
      "A 'thundering herd' cascade: thousands of concurrent retries assault the already struggling API server at synchronized intervals, worsening the congestion collapse; prevented by exponential backoff (2^n) with randomized jitter.",
      "The API automatically downgrades all accounts to free trial tiers.",
      "The server permanently switches all responses into hexadecimal code.",
    ],
    1
  ),
  q(
    "t05-v02-q8",
    "What dangerous anti-pattern occurs when action steps re-trigger their own source events?",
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
    "What architectural trade-off governs centralized orchestration vs decentralized choreography?",
    [
      "Choreography runs on local desktop PCs, while orchestration runs exclusively on quantum mainframes.",
      "Centralized orchestration uses a central engine ('conductor') to explicitly direct state, invoke tasks, and manage retries, providing high visibility; choreography relies on services reacting autonomously to published events without a central coordinator, offering high decoupling but harder monitoring.",
      "Orchestration can only execute once per month, while choreography executes continuously.",
      "Choreography requires all code to be written in assembly language.",
    ],
    1
  ),
  q(
    "t05-v02-q10",
    "What quality, security, and human oversight gates govern high-stakes automated actions?",
    [
      "Allowing the automation to process unlimited financial payouts with zero human visibility or audit trails.",
      "Enforcing a Human-in-the-Loop approval gate for financial decisions above a risk threshold (e.g. payouts > $500), requiring human verification of evidence before the disbursement action executes, alongside automated exception logging and Zero Data Retention compliance.",
      "Banning all customer disputes permanently to simplify database operations.",
      "Disclosing internal banking login passwords in public Slack channels to facilitate quick reviews.",
    ],
    1
  ),
];

const WA_HANDS_ON = [
  q(
    "t05-v03-q1",
    "How do input validation filters protect downstream applications from corrupt data payloads?",
    [
      "Allowing the malformed data to enter the CRM so sales reps can manually guess the email address.",
      "Adding a conditional Filter step: 'Continue only if email contains @ AND deal_size >= 1000', ensuring invalid email formats and low-value test entries are safely halted before reaching Salesforce or consuming task quotas.",
      "Disabling the webhook and switching to manual daily CSV spreadsheet imports.",
      "Converting the entire payload into Base64 before sending it to Slack.",
    ],
    1
  ),
  q(
    "t05-v03-q2",
    "What is the role of the Iterator module when handling nested JSON arrays in Make.com?",
    [
      "The entire computer monitor turns off due to memory overload.",
      "The inventory module fails or processes only the first line item because it expects a single discrete record rather than an array; an Iterator module is required to split the array into individual bundles for sequential processing.",
      "The line items are permanently deleted from the database.",
      "The inventory module automatically converts the prices into cryptocurrency.",
    ],
    1
  ),
  q(
    "t05-v03-q3",
    "What module reconciles separated data bundles back into a single operational payload?",
    [
      "An infinite sleep timer module.",
      "An Array Aggregator module, which collects the individual processed line-item bundles from across the router execution paths and re-combines them into a single consolidated array for the final email action.",
      "A webhook deletion module.",
      "A random number generator.",
    ],
    1
  ),
  q(
    "t05-v03-q4",
    "What security and compliance advantage does self-hosted workflow automation provide?",
    [
      "Self-hosted n8n runs without internet access and uses analog magnetic tapes.",
      "Self-hosted n8n provides 100% data sovereignty and on-premises data residency, ensuring sensitive customer records remain inside the enterprise network perimeter without being transmitted to third-party multi-tenant cloud servers.",
      "Self-hosted n8n is legally immune from all international cybersecurity audits.",
      "Cloud SaaS tools can only process data between 9 AM and 5 PM.",
    ],
    1
  ),
  q(
    "t05-v03-q5",
    "How does an n8n AI Agent node utilize tools dynamically during multi-step reasoning?",
    [
      "The agent guesses a random stock number based on its static pre-training weights.",
      "The agent executes an autonomous ReAct loop: calling the HTTP Tool to verify live inventory for SKU-101, invoking the Calculator Tool to compute the discounted price, synthesizing the results, and returning a structured response to Slack.",
      "The agent crashes the server because language models cannot interact with APIs.",
      "The agent forwards the query to a human manager via fax.",
    ],
    1
  ),
  q(
    "t05-v03-q6",
    "How do developers enforce strictly machine-parsable JSON outputs in workflow prompt steps?",
    [
      "Writing the prompt entirely in uppercase letters to signify database priority.",
      "Enforcing strict structured JSON schema specifications with an explicit negative constraint ('Output strictly valid JSON matching the schema; do not include conversational preambles or backticks') and setting temperature to 0.0.",
      "Increasing model temperature to 1.8 to encourage diverse JSON formats.",
      "Converting the invoice text into Base64 before calling the database.",
    ],
    1
  ),
  q(
    "t05-v03-q7",
    "What automated retry strategy resolves transient rate limits without crashing servers?",
    [
      "Configuring the workflow to retry the failed request 1,000 times per second with zero delay.",
      "Implementing an automated Error Handler route with exponential backoff retries (e.g. 3 attempts waiting 2s, 4s, 8s with randomized jitter), allowing the external API rate limit window to reset safely before retrying.",
      "Deleting the customer's phone number from the database to bypass the error.",
      "Restarting the company's central domain name server.",
    ],
    1
  ),
  q(
    "t05-v03-q8",
    "What is the operational function of a Dead-Letter Queue in fault-tolerant automation?",
    [
      "The DLQ permanently deletes the entire database to reset all records.",
      "The DLQ isolates the persistently failing payload into a monitored database table or queue, alerting the on-call engineering team via Slack while allowing healthy upstream transactions to continue processing without blockage.",
      "The DLQ converts the failed transaction into a physical printed paper receipt.",
      "The DLQ retries the message indefinitely until the cloud provider shuts down the server.",
    ],
    1
  ),
  q(
    "t05-v03-q9",
    "What dangerous anti-pattern occurs when action steps re-trigger their own source events?",
    [
      "A hardware memory leak in the physical ethernet cable.",
      "A circular recursive trigger loop: the action of updating the record re-fires the 'Record Updated' trigger continuously, causing an infinite execution cycle that rapidly exhausts monthly task quotas; prevented by adding a filter ('Status != Processed').",
      "The Airtable base will automatically convert into a Microsoft Word document.",
      "The operating system will permanently lock all user keyboards.",
    ],
    1
  ),
  q(
    "t05-v03-q10",
    "What quality, security, and human oversight gates govern high-stakes automated actions?",
    [
      "Allowing the automation to process unlimited financial payouts with zero human visibility or audit trails.",
      "Enforcing a Human-in-the-Loop approval gate: pausing the workflow execution and sending an interactive Slack message with 'Approve' and 'Reject' buttons to an operations manager, requiring verified human authorization before the Stripe disbursement executes.",
      "Banning all customer refunds permanently to simplify accounting records.",
      "Disclosing corporate banking credentials in public Slack channels to facilitate quick reviews.",
    ],
    1
  ),
];

const WA_PROJECT = [
  q(
    "t05-v04-q1",
    "What mathematical graph property prevents infinite deadlocks and enables parallel execution in workflow engines?",
    [
      "DAGs restrict processing to mobile device batteries only.",
      "DAGs enforce clear topological execution ordering with defined dependencies between task vertices while strictly prohibiting cyclic loops, preventing infinite deadlocks and enabling horizontal parallel execution of independent branches.",
      "DAGs eliminate the need for computer RAM by running in CPU L1 cache exclusively.",
      "Cyclic graphs were legally banned from software engineering by international copyright treaties.",
    ],
    1
  ),
  q(
    "t05-v04-q2",
    "What architectural mechanism ensures fault recovery without re-executing completed pipeline steps?",
    [
      "The engine immediately drops all database tables and restarts from step 1.",
      "The engine reads the persistent state database, verifies that steps 1 through 7 completed successfully with recorded outputs, and resumes execution seamlessly at step 8 without re-executing idempotent upstream tasks.",
      "The engine automatically translates all data into Latin before rebooting.",
      "The engine requests the user to manually re-type all data into the terminal.",
    ],
    1
  ),
  q(
    "t05-v04-q3",
    "How does idempotency prevent duplicate transactions in distributed event-driven systems?",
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
    "Why must process mapping and standardization precede workflow tool configuration?",
    [
      "Financial workflows must always be approved by the local municipal chamber of commerce.",
      "Process discovery, standardization, and schema design must occur before automation; automating an unstandardized, chaotic process merely accelerates errors, exceptions, and data corruption across connected systems.",
      "Financial firms are prohibited by law from using automated software of any kind.",
      "Automation tools can only ingest data from publicly accessible social media feeds.",
    ],
    1
  ),
  q(
    "t05-v04-q5",
    "How does generative AI cognitive parsing expand workflow automation capabilities?",
    [
      "AI models automatically rewrite the computer operating system to accept malformed data.",
      "By incorporating foundation language models that perform cognitive parsing, semantic classification, and structured entity extraction, transforming messy unstructured natural language into strictly formatted JSON payloads matching database schemas.",
      "AI models reject all inputs that contain punctuation marks or numbers.",
      "By converting all incoming emails into 3D animated video avatars.",
    ],
    1
  ),
  q(
    "t05-v04-q6",
    "How does structured state propagation optimize context window ergonomics in automated workflows?",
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
    "What failure phenomenon occurs when client retries lack exponential backoff and jitter?",
    [
      "The computer monitor overheats and shuts off.",
      "A 'thundering herd' cascade: thousands of concurrent retries assault the already struggling API server at synchronized intervals, worsening the congestion collapse; prevented by exponential backoff (2^n) with randomized jitter.",
      "The API automatically downgrades all accounts to free trial tiers.",
      "The server permanently switches all responses into hexadecimal code.",
    ],
    1
  ),
  q(
    "t05-v04-q8",
    "What dangerous anti-pattern occurs when action steps re-trigger their own source events?",
    [
      "A hardware memory leak in the cloud provider's physical router.",
      "A circular recursive trigger loop: the action step modifying the record re-fired the 'Record Updated' trigger continuously, causing an infinite execution cycle; mitigated by adding conditional filters (e.g. 'Status is not Completed') or using dedicated trigger timestamp fields.",
      "The database ran out of alphanumeric characters.",
      "The Airtable API was permanently deleted by the automation platform.",
    ],
    1
  ),
  q(
    "t05-v04-q9",
    "What architectural trade-off governs centralized orchestration vs decentralized choreography?",
    [
      "Choreography runs on local desktop PCs, while orchestration runs exclusively on quantum mainframes.",
      "Centralized orchestration uses a central engine ('conductor') to explicitly direct state, invoke tasks, and manage retries, providing high visibility; choreography relies on services reacting autonomously to published events without a central coordinator, offering high decoupling but harder monitoring.",
      "Orchestration can only execute once per month, while choreography executes continuously.",
      "Choreography requires all code to be written in assembly language.",
    ],
    1
  ),
  q(
    "t05-v04-q10",
    "What quality, security, and human oversight gates govern high-stakes automated actions?",
    [
      "Allowing the automation to process unlimited financial payouts with zero human visibility or audit trails.",
      "Enforcing a Human-in-the-Loop approval gate for financial decisions above a risk threshold (e.g. payouts > $500), requiring human verification of evidence before the disbursement action executes, alongside automated exception logging and Zero Data Retention compliance.",
      "Banning all customer disputes permanently to simplify database operations.",
      "Disclosing internal banking login passwords in public Slack channels to facilitate quick reviews.",
    ],
    1
  ),
];

export const AI_TOOLS_PRODUCTIVITY_MODULE5_QUIZZES = {
  "t05-v01": WA_INTRO,
  "t05-v02": WA_CORE,
  "t05-v03": WA_HANDS_ON,
  "t05-v04": WA_PROJECT,
};

export const AI_TOOLS_PRODUCTIVITY_QUIZZES = {
  ...AI_TOOLS_PRODUCTIVITY_MODULE1_QUIZZES,
  ...AI_TOOLS_PRODUCTIVITY_MODULE2_QUIZZES,
  ...AI_TOOLS_PRODUCTIVITY_MODULE3_QUIZZES,
  ...AI_TOOLS_PRODUCTIVITY_MODULE4_QUIZZES,
  ...AI_TOOLS_PRODUCTIVITY_MODULE5_QUIZZES,
};
