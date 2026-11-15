// Currency exchange rate (1 USD ≈ 120 BDT)
export const USD_TO_BDT_RATE = 120;

export function formatCurrency(amount, currency = 'BDT') {
  if (currency === 'USD') {
    const usdVal = (amount / USD_TO_BDT_RATE).toFixed(2);
    return `$${usdVal}`;
  }
  return `৳${Number(amount).toLocaleString('en-US')}`;
}

export function formatPrice(price, currency = 'BDT') {
  return formatCurrency(price, currency);
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getStatusColor(status) {
  switch (status) {
    case 'Pending':
      return 'bg-amber-500/10 text-amber-500 border border-amber-500/30';
    case 'Approved':
      return 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30';
    case 'Delivered':
      return 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/30';
    case 'Cancelled':
      return 'bg-rose-500/10 text-rose-500 border border-rose-500/30';
    default:
      return 'bg-slate-500/10 text-slate-500 border border-slate-500/30';
  }
}

export function getStatusEnglish(status) {
  switch (status) {
    case 'Pending': return 'Pending Verification';
    case 'Approved': return 'Approved (Credentials Active)';
    case 'Delivered': return 'Delivered';
    case 'Cancelled': return 'Cancelled';
    default: return status;
  }
}

export const CATEGORIES = [
  { id: 'all', name: 'All Tools', description: 'Browse all available AI and digital software', icon: '⚡' },
  { id: 'ai-writing', name: 'AI Writing & LLMs', description: 'ChatGPT, Claude 3.5, Gemini Advanced', icon: '✍️', count: 3 },
  { id: 'ai-image', name: 'AI Image Generation', description: 'Midjourney, Leonardo AI, Ideogram', icon: '🎨', count: 3 },
  { id: 'ai-video', name: 'AI Video Generation', description: 'Pictory AI, Runway Gen-2, HeyGen, InVideo', icon: '🎬', count: 4 },
  { id: 'audio-voice', name: 'Text-to-Audio / Voice', description: 'ElevenLabs, Murf AI, Speechify', icon: '🎙️', count: 3 },
  { id: 'design-bundles', name: 'Design & Bundles', description: 'Canva Pro, Envato Elements, Freepik', icon: '💎', count: 3 },
  { id: 'seo-marketing', name: 'SEO & Marketing', description: 'Semrush Guru, Ahrefs, Ubersuggest, Moz', icon: '📈', count: 4 },
];

export const DEMO_PRODUCTS = [
  // 1. AI Writing & LLMs
  {
    id: 'chatgpt-plus',
    name: 'ChatGPT Plus (GPT-4o)',
    tagline: 'GPT-4o, DALL·E 3, Web Browsing & Advanced Data Analysis',
    description: 'Get priority access to OpenAI’s flagship GPT-4o model, high-speed responses, voice mode, custom GPTs, code execution, and high-resolution DALL·E 3 generation.',
    category: 'ai-writing',
    category_name: 'AI Writing & LLMs',
    tool_type: 'both',
    price_shared: 550, // BDT (~$4.58)
    price_personal: 2400, // BDT (~$20)
    original_price: 3000,
    warranty: '30-Day Full Replacement Warranty',
    delivery_time: '5 to 15 Minutes',
    is_in_stock: true,
    rating: 4.9,
    reviews: 412,
    badge: 'Best Seller 🔥',
    variants: [
      { type: 'Shared', label: 'Shared Account (1 Device)', price: 550, access: 'Shared Secure Browser Session Credentials' },
      { type: 'Personal', label: 'Personal Email (Private Access)', price: 2400, access: 'Direct Invitation / Upgrade to Your Own Email' }
    ],
    features: ['GPT-4o & GPT-4 Priority Engine', 'DALL·E 3 High-Res Image Generation', 'Custom GPTs & Data Interpreter', '30-Day Instant Replacement Guarantee'],
    icon: '🤖'
  },
  {
    id: 'gemini-advanced',
    name: 'Gemini Advanced (2TB Cloud)',
    tagline: 'Google Ultra 1.5 Pro AI with 2TB Google One Cloud Backup',
    description: 'Experience Google’s breakthrough 1M token context window for large document comprehension, Google Workspace integration, and 2TB high-speed cloud storage.',
    category: 'ai-writing',
    category_name: 'AI Writing & LLMs',
    tool_type: 'private',
    price_shared: 0,
    price_personal: 2200,
    original_price: 2800,
    warranty: '30-Day Replacement Warranty',
    delivery_time: '5 to 20 Minutes',
    is_in_stock: true,
    rating: 4.8,
    reviews: 198,
    badge: 'Popular ✨',
    variants: [
      { type: 'Personal', label: 'Personal Gmail (Own Account)', price: 2200, access: 'Applied Directly to Your Personal Gmail' }
    ],
    features: ['Gemini 1.5 Pro with 1M Token Context', '2TB Google One Cloud Backup', 'Google Docs & Workspace Automation', 'Zero Latency Response'],
    icon: '✨'
  },
  {
    id: 'claude-pro',
    name: 'Claude 3.5 Sonnet Pro',
    tagline: 'World’s top AI model for coding, nuanced reasoning & Artifacts',
    description: 'Anthropic’s highest-rated model. Claude 3.5 Sonnet excels at coding, complex multi-step reasoning, creative writing, and interactive live previews with Artifacts.',
    category: 'ai-writing',
    category_name: 'AI Writing & LLMs',
    tool_type: 'both',
    price_shared: 650,
    price_personal: 2600,
    original_price: 3200,
    warranty: '30-Day Full Replacement',
    delivery_time: '10 to 25 Minutes',
    is_in_stock: true,
    rating: 4.95,
    reviews: 320,
    badge: 'Top Rated 🚀',
    variants: [
      { type: 'Shared', label: 'Shared Pro Access', price: 650, access: 'Managed Pro Workspace Session' },
      { type: 'Personal', label: 'Personal Mail Pro Account', price: 2600, access: '100% Private Pro Subscription on Your Email' }
    ],
    features: ['Claude 3.5 Sonnet & Claude Opus', 'Interactive Artifacts Live Preview', 'Industry-Leading Coding Benchmarks', '24/7 Replacement Support'],
    icon: '🧠'
  },

  // 2. AI Image Generation
  {
    id: 'midjourney-pro',
    name: 'Midjourney Pro / Standard',
    tagline: 'Hyper-realistic AI image synthesis & photorealistic art',
    description: 'The creative standard for graphic designers, digital artists, and film directors. Produce photorealistic imagery, cinematic character concepts, and marketing assets.',
    category: 'ai-image',
    category_name: 'AI Image Generation',
    tool_type: 'both',
    price_shared: 500,
    price_personal: 3600,
    original_price: 4200,
    warranty: '30-Day Replacement Warranty',
    delivery_time: '5 to 15 Minutes',
    is_in_stock: true,
    rating: 4.9,
    reviews: 580,
    badge: 'Top Choice 🎨',
    variants: [
      { type: 'Shared', label: 'Shared Discord Server Access', price: 500, access: 'Private Bot Channel on Curated Discord Server' },
      { type: 'Personal', label: 'Personal Private Discord Key', price: 3600, access: 'Standard Plan Activated on Your Discord Account' }
    ],
    features: ['Fast GPU Hours & Unlimited Relaxed Mode', 'Full Commercial Usage Rights', 'V6.1 Ultra-Photorealistic Rendering', 'Clean & Secure Bot Workspace'],
    icon: '⛵'
  },
  {
    id: 'leonardo-ai',
    name: 'Leonardo.AI Apprentice / Artisan',
    tagline: '8,500+ Daily Fast Tokens, AI Canvas & Motion Video Generation',
    description: 'Tailored for game designers, animators, and digital artists. Generate game assets, photorealistic portraits, and motion clips with prompt control.',
    category: 'ai-image',
    category_name: 'AI Image Generation',
    tool_type: 'shared',
    price_shared: 450,
    price_personal: 0,
    original_price: 2400,
    warranty: '15-Day Replacement Warranty',
    delivery_time: '10 to 30 Minutes',
    is_in_stock: true,
    rating: 4.7,
    reviews: 145,
    badge: 'Hot Deal 🔥',
    variants: [
      { type: 'Shared', label: 'Shared Panel', price: 450, access: 'Direct Web Dashboard Credentials' },
      { type: 'Personal', label: 'Personal Private Key', price: 1800, access: 'Activated on Your Own Email Address' }
    ],
    features: ['8,500+ Daily Fast Tokens', 'AI Motion Video Generator', 'Private Generation Mode', 'Custom AI Model Training Engine'],
    icon: '🔮'
  },
  {
    id: 'ideogram-pro',
    name: 'Ideogram Pro',
    tagline: 'Flawless typography, typography art, poster & logo design',
    description: 'The world’s best AI image generator for rendering legible typography, signage, posters, logo concepts, and vector-style t-shirt artwork.',
    category: 'ai-image',
    category_name: 'AI Image Generation',
    tool_type: 'shared',
    price_shared: 420,
    price_personal: 0,
    original_price: 2500,
    warranty: '15-Day Warranty',
    delivery_time: '10 to 25 Minutes',
    is_in_stock: true,
    rating: 4.75,
    reviews: 110,
    badge: 'Designer Special 💎',
    variants: [
      { type: 'Shared', label: 'Shared Access', price: 420, access: 'Shared Pro Browser Workspace' }
    ],
    features: ['Crisp & Flawless Typography Rendering', 'Private Prompt Visibility Mode', 'High-Resolution Vector Graphics Ready', 'Fast Processing Queues'],
    icon: '🅰️'
  },

  // 3. AI Video Generation
  {
    id: 'pictory-ai',
    name: 'Pictory AI Premium',
    tagline: 'Script to Video, Faceless Video Automation & Auto Captions',
    description: 'Transform blog posts, scripts, or webinars into high-engagement YouTube automation videos, TikToks, and Reels with automatic subtitles and stock assets.',
    category: 'ai-video',
    category_name: 'AI Video Generation',
    tool_type: 'shared',
    price_shared: 480,
    price_personal: 0,
    original_price: 2900,
    warranty: '15-Day Warranty',
    delivery_time: '5 to 20 Minutes',
    is_in_stock: true,
    rating: 4.8,
    reviews: 230,
    badge: 'Creator Choice 🎬',
    variants: [
      { type: 'Shared', label: 'Shared Web Panel', price: 480, access: 'Shared Pro Creator Dashboard' }
    ],
    features: ['Script-to-Video Workflow', '3M+ Premium Royalty-Free Video Clips', 'Automatic Captions & Subtitles', '1080p No-Watermark HD Export'],
    icon: '📹'
  },
  {
    id: 'runway-gen2',
    name: 'Runway Gen-2 & Gen-3 Alpha',
    tagline: 'Hollywood-grade cinematic AI video synthesis & motion brush',
    description: 'Generate cinematic video shots from text, images, or reference videos with granular camera controls, director mode, and frame interpolation.',
    category: 'ai-video',
    category_name: 'AI Video Generation',
    tool_type: 'private',
    price_shared: 0,
    price_personal: 3200,
    original_price: 4000,
    warranty: '15-Day Warranty',
    delivery_time: '10 to 30 Minutes',
    is_in_stock: true,
    rating: 4.9,
    reviews: 184,
    badge: 'Cinematic 🎥',
    variants: [
      { type: 'Shared', label: 'Shared Credits Panel', price: 650, access: 'Shared Credit Workspace' },
      { type: 'Personal', label: 'Personal Workspace', price: 3200, access: 'Dedicated Private Creator Seat' }
    ],
    features: ['Gen-3 Alpha & Gen-2 Engines', 'Motion Brush & Director Camera', '4K High-Res Video Upscaling', 'Fast Cloud Render Farm'],
    icon: '⚡'
  },
  {
    id: 'heygen',
    name: 'HeyGen AI Talking Avatars',
    tagline: 'Photorealistic AI Talking Avatars & Multi-Language Video Dubbing',
    description: 'Build professional corporate training videos, sales pitches, and social shorts with realistic digital human presenters and voice lip-sync.',
    category: 'ai-video',
    category_name: 'AI Video Generation',
    price_shared: 700,
    price_personal: 3500,
    original_price: 4500,
    warranty: '15-Day Replacement',
    delivery_time: '15 to 30 Minutes',
    is_in_stock: true,
    rating: 4.85,
    reviews: 95,
    badge: 'Digital Avatar 👤',
    variants: [
      { type: 'Shared', label: 'Shared Team Seat', price: 700, access: 'Shared Studio Workspace' },
      { type: 'Personal', label: 'Private Pro Account', price: 3500, access: 'Dedicated Private Creator Account' }
    ],
    features: ['100+ Realistic AI Human Avatars', 'Natural Voice Lip-Sync Engine', 'Voice Cloning in 40+ Languages', '1080p Crystal Clear Renders'],
    icon: '🎭'
  },
  {
    id: 'invideo-ai',
    name: 'InVideo AI Plus',
    tagline: 'Prompt to complete video with script, clips, and voiceovers',
    description: 'Simply type a single prompt and InVideo AI generates a fully-edited video with narration, background music, B-roll clips, and transitions.',
    category: 'ai-video',
    category_name: 'AI Video Generation',
    price_shared: 520,
    price_personal: 2400,
    original_price: 3100,
    warranty: '15-Day Warranty',
    delivery_time: '5 to 20 Minutes',
    is_in_stock: true,
    rating: 4.75,
    reviews: 210,
    badge: 'Super Fast 🚀',
    variants: [
      { type: 'Shared', label: 'Shared Plan', price: 520, access: 'Shared Plus Workspace' },
      { type: 'Personal', label: 'Personal Plus', price: 2400, access: 'Private 50-Min AI Video Generation' }
    ],
    features: ['iStock & Shutterstock Footages Included', 'Automated Human-Sounding Voiceover', 'TikTok & Shorts Aspect Ratios', 'Zero Watermark Exports'],
    icon: '🎞️'
  },

  // 4. Text-to-Audio / Voice
  {
    id: 'elevenlabs-pro',
    name: 'ElevenLabs Pro Voice',
    tagline: 'The most realistic AI voice generator and instant voice cloner',
    description: 'Top-tier realistic AI audio synthesis for YouTube videos, audiobooks, podcasts, and video games with natural emotional inflections.',
    category: 'audio-voice',
    category_name: 'Text-to-Audio / Voice',
    price_shared: 490,
    price_personal: 2600,
    original_price: 3300,
    warranty: '30-Day Full Warranty',
    delivery_time: '5 to 15 Minutes',
    is_in_stock: true,
    rating: 4.95,
    reviews: 380,
    badge: 'Best Voice 🎙️',
    variants: [
      { type: 'Shared', label: 'Shared 100k Character Credits', price: 490, access: 'Shared Pro Character Pool' },
      { type: 'Personal', label: 'Personal Creator Tier (Dedicated)', price: 2600, access: 'Private 100k Monthly Credits + Voice Cloning' }
    ],
    features: ['Instant Voice Cloning System', 'Natural Accents in 29+ Languages', 'Commercial Distribution Rights', 'Studio Quality Uncompressed Audio'],
    icon: '🗣️'
  },
  {
    id: 'murf-ai',
    name: 'Murf AI Pro Studio',
    tagline: 'Versatile AI voiceover studio with timeline video sync',
    description: 'Designed for e-learning, corporate presentations, and product explainers with granular pitch, emphasis, and pronunciation adjustments.',
    category: 'audio-voice',
    category_name: 'Text-to-Audio / Voice',
    price_shared: 420,
    price_personal: 2100,
    original_price: 2800,
    warranty: '15-Day Warranty',
    delivery_time: '10 to 25 Minutes',
    is_in_stock: true,
    rating: 4.7,
    reviews: 90,
    badge: 'Studio Quality 🎚️',
    variants: [
      { type: 'Shared', label: 'Shared Studio Access', price: 420, access: 'Shared Web Studio Workspace' },
      { type: 'Personal', label: 'Personal Pro User', price: 2100, access: 'Private Unlimited Download Account' }
    ],
    features: ['120+ Natural Human Voices', 'Pitch & Speed Timeline Control', 'Background Music Library', 'Full Commercial Copyright Included'],
    icon: '🎧'
  },
  {
    id: 'speechify',
    name: 'Speechify Premium Voice',
    tagline: 'Listen to any doc, PDF, or web article with natural celebrity voices',
    description: 'World-famous text-to-speech app for books, PDFs, and articles with celebrity narrations from Snoop Dogg, Gwyneth Paltrow, and realistic narrators.',
    category: 'audio-voice',
    category_name: 'Text-to-Audio / Voice',
    price_shared: 380,
    price_personal: 1900,
    original_price: 2400,
    warranty: '30-Day Warranty',
    delivery_time: '5 to 15 Minutes',
    is_in_stock: true,
    rating: 4.65,
    reviews: 130,
    badge: 'Productivity 📖',
    variants: [
      { type: 'Shared', label: 'Shared Mobile & Web Login', price: 380, access: 'Shared Mobile & Desktop Workspace' },
      { type: 'Personal', label: 'Personal Premium Subscription', price: 1900, access: '1-Year Dedicated Private License' }
    ],
    features: ['Up to 4.5x Reading Speeds', 'Optical Character Recognition (OCR)', 'Chrome Extension & Mobile App Sync', 'Natural Human Intonation'],
    icon: '📚'
  },

  // 5. Design & Bundles
  {
    id: 'canva-pro',
    name: 'Canva Pro (1-Year / Lifetime)',
    tagline: 'Unlimited templates, Brand Kit, Magic Studio & 100M+ assets',
    description: 'The ultimate tool for social media banners, presentations, pitch decks, and brand identity. Applied directly to your personal Gmail account.',
    category: 'design-bundles',
    category_name: 'Design & Bundles',
    tool_type: 'both',
    price_shared: 150,
    price_personal: 490,
    original_price: 1200,
    warranty: '1-Year Full Replacement Guarantee',
    delivery_time: '1 to 10 Minutes',
    is_in_stock: true,
    rating: 4.95,
    reviews: 920,
    badge: 'Mega Seller 💎',
    variants: [
      { type: 'Shared', label: 'Edu/Team Invite (Own Gmail)', price: 150, access: 'Private Upgrade on Your Own Gmail' },
      { type: 'Personal', label: 'Private Brand Kit Team Member', price: 490, access: 'Full Private Brand Kit & Magic Studio Tools' }
    ],
    features: ['100M+ Premium Stock Photos & Videos', 'One-Click Background Remover', 'Magic Resize & AI Studio', 'Direct Invitation to Your Own Gmail'],
    icon: '✨'
  },
  {
    id: 'envato-elements',
    name: 'Envato Elements Premium',
    tagline: 'Millions of WordPress themes, templates, audio, stock footage',
    description: 'A goldmine for web developers and video editors. Unlimited downloads for WordPress themes, plugins, Premiere Pro templates, and audio effects.',
    category: 'design-bundles',
    category_name: 'Design & Bundles',
    tool_type: 'shared',
    price_shared: 350,
    price_personal: 0,
    original_price: 4500,
    warranty: '30-Day Replacement Guarantee',
    delivery_time: '5 to 15 Minutes',
    is_in_stock: true,
    rating: 4.9,
    reviews: 640,
    badge: 'Dev Special 💻',
    variants: [
      { type: 'Shared', label: 'Shared Downloader Panel / Account', price: 350, access: 'High-Speed Unlimited Downloader Gateway' },
      { type: 'Personal', label: 'Personal Official Subscription', price: 3800, access: 'Official Single User Commercial License' }
    ],
    features: ['Unlimited Digital Asset Downloads', 'Premium WordPress Themes & Plugins', 'Video Templates & Motion Graphics', 'Licensed Music & Sound Effects'],
    icon: '🌿'
  },
  {
    id: 'freepik-premium',
    name: 'Freepik Premium',
    tagline: 'Vector assets, PSD mockups, stock photos & Flaticon icons',
    description: 'Essential for UI/UX designers and digital marketers. Download 100 high-quality vectors, PSD mockups, and photos daily with commercial licenses.',
    category: 'design-bundles',
    category_name: 'Design & Bundles',
    price_shared: 290,
    price_personal: 2200,
    original_price: 2900,
    warranty: '30-Day Warranty',
    delivery_time: '5 to 15 Minutes',
    is_in_stock: true,
    rating: 4.8,
    reviews: 290,
    badge: 'Design Best 🖌️',
    variants: [
      { type: 'Shared', label: 'Shared Direct Access', price: 290, access: 'Shared Cloud Downloader' },
      { type: 'Personal', label: 'Personal Account', price: 2200, access: 'Private Account with 100 Daily Downloads' }
    ],
    features: ['Millions of Curated PSDs & Vectors', 'No Attribution Required', 'Flaticon Premium Access Included', 'High-Speed Direct Download Links'],
    icon: '⚡'
  },

  // 6. SEO & Marketing
  {
    id: 'semrush-guru',
    name: 'Semrush Guru Plan',
    tagline: 'Keyword research, competitor analysis & live backlink audit',
    description: 'The industry-standard SEO and competitive intelligence suite. Audit keywords, monitor organic rankings, and spy on competitor traffic.',
    category: 'seo-marketing',
    category_name: 'SEO & Marketing',
    tool_type: 'shared',
    price_shared: 490,
    price_personal: 0,
    original_price: 9000,
    warranty: '30-Day Full Warranty',
    delivery_time: '5 to 15 Minutes',
    is_in_stock: true,
    rating: 4.9,
    reviews: 430,
    badge: 'SEO King 📈',
    variants: [
      { type: 'Shared', label: 'Shared Cloud Gateway (One-Click)', price: 490, access: 'One-Click Cloud Browser Gateway' },
      { type: 'Personal', label: 'Personal Direct Workspace', price: 7500, access: 'Private Official License Seat' }
    ],
    features: ['Unlimited Keyword Magic Tool Access', 'Competitor Organic Traffic & Ad Spy', 'Backlink Audit & Link Building CRM', 'Content Marketing Toolkit'],
    icon: '🎯'
  },
  {
    id: 'ahrefs-access',
    name: 'Ahrefs Standard / Advanced',
    tagline: 'World’s best backlink index and live organic keyword tracker',
    description: 'Uncover the exact keywords and backlinks your competitors rank for. The most trusted web crawler behind Google itself.',
    category: 'seo-marketing',
    category_name: 'SEO & Marketing',
    price_shared: 650,
    price_personal: 9500,
    original_price: 11000,
    warranty: '30-Day Warranty',
    delivery_time: '10 to 25 Minutes',
    is_in_stock: true,
    rating: 4.95,
    reviews: 310,
    badge: 'High Demand 🔥',
    variants: [
      { type: 'Shared', label: 'Shared Cloud Gateway', price: 650, access: 'Secure Browser Extension Gateway' },
      { type: 'Personal', label: 'Dedicated Account', price: 9500, access: 'Private Dedicated Seat' }
    ],
    features: ['Site Explorer & Live Backlink Profiles', 'Keyword Explorer & SERP Breakdown', 'Content Explorer for Trending Topics', 'Daily Fresh Indexing'],
    icon: '⚡'
  },
  {
    id: 'ubersuggest-pro',
    name: 'Ubersuggest Pro (Lifetime)',
    tagline: 'Neil Patel’s beginner-friendly SEO & domain audit tool',
    description: 'Simple and effective keyword research, daily rank tracking, site speed auditing, and competitor domain overviews.',
    category: 'seo-marketing',
    category_name: 'SEO & Marketing',
    price_shared: 250,
    price_personal: 1200,
    original_price: 1800,
    warranty: '1-Year Warranty',
    delivery_time: '5 to 15 Minutes',
    is_in_stock: true,
    rating: 4.65,
    reviews: 180,
    badge: 'Affordable 💰',
    variants: [
      { type: 'Shared', label: 'Shared Pro Access', price: 250, access: 'Shared Pro Workspace' },
      { type: 'Personal', label: 'Personal Lifetime Seat', price: 1200, access: 'Private Lifetime License' }
    ],
    features: ['Daily Automated Keyword Tracking', 'On-Page SEO Health Audits', 'Content Ideas Generator', 'Competitor Top Pages Breakdown'],
    icon: '📊'
  },
  {
    id: 'moz-pro',
    name: 'Moz Pro Medium',
    tagline: 'Official Domain Authority (DA) & Page Authority (PA) tracking',
    description: 'The pioneer of Domain Authority metrics. Analyze backlink toxicity, track search visibility, and run technical crawl audits.',
    category: 'seo-marketing',
    category_name: 'SEO & Marketing',
    price_shared: 320,
    price_personal: 2200,
    original_price: 2800,
    warranty: '30-Day Warranty',
    delivery_time: '5 to 15 Minutes',
    is_in_stock: true,
    rating: 4.7,
    reviews: 115,
    badge: 'Authority Checker 🔍',
    variants: [
      { type: 'Shared', label: 'Shared Cloud Login', price: 320, access: 'Shared Pro Workspace' },
      { type: 'Personal', label: 'Personal Seat', price: 2200, access: 'Private Pro Workspace' }
    ],
    features: ['Real-Time DA & PA Metrics', 'Link Explorer & Spam Score Auditing', 'On-Page Optimization Grader', 'Custom White-Label Reports'],
    icon: '🏷️'
  }
];

// Live Social Proof Notification simulation items
export const LIVE_SOCIAL_PROOF_EVENTS = [
  { city: 'Dhaka (Dhanmondi)', tool: 'ChatGPT Plus (GPT-4o)', type: 'Shared Account', time: '2 mins ago' },
  { city: 'Chittagong (GEC)', tool: 'Midjourney Pro', type: 'Shared Discord', time: '4 mins ago' },
  { city: 'Sylhet (Uposhahar)', tool: 'Canva Pro (1-Year)', type: 'Personal Gmail', time: '1 min ago' },
  { city: 'Dhaka (Mirpur)', tool: 'Claude 3.5 Sonnet Pro', type: 'Personal Mail', time: '6 mins ago' },
  { city: 'Rajshahi', tool: 'Semrush Guru Plan', type: 'Cloud Gateway', time: '9 mins ago' },
  { city: 'Khulna', tool: 'ElevenLabs Pro Voice', type: 'Shared Credits', time: '3 mins ago' },
  { city: 'Dhaka (Uttara)', tool: 'Pictory AI Premium', type: 'Shared Panel', time: '5 mins ago' },
  { city: 'Barishal', tool: 'Envato Elements Premium', type: 'Downloader', time: '12 mins ago' },
  { city: 'Bogra', tool: 'Gemini Advanced (2TB)', type: 'Personal Gmail', time: '8 mins ago' },
  { city: 'Dhaka (Gulshan)', tool: 'Runway Gen-2', type: 'Shared Credits', time: '15 mins ago' }
];

// Payment channels metadata
export const PAYMENT_METHODS = {
  bkash: {
    name: 'bKash Personal',
    number: '018XXXXXXXX (Send Money)',
    instructions: 'Send Money from your bKash app and enter the Transaction ID (TrxID) below.',
    badge: 'Most Popular 🚀',
    currency: 'BDT'
  },
  nagad: {
    name: 'Nagad Personal',
    number: '017XXXXXXXX (Send Money)',
    instructions: 'Send Money from your Nagad app and enter the Transaction ID (TrxID) below.',
    badge: 'Zero Cashout Fee ⚡',
    currency: 'BDT'
  },
  rocket: {
    name: 'Rocket Personal',
    number: '019XXXXXXXX-X (Send Money)',
    instructions: 'Send Money from your Rocket account and enter the TrxID below.',
    badge: 'DBBL Rocket 🏦',
    currency: 'BDT'
  },
  binance: {
    name: 'Binance Pay (USDT Pay ID)',
    number: 'Pay ID: 789456123 (Nickname: ToolsHub)',
    instructions: 'Global & crypto customers can transfer USDT directly to our Binance Pay ID and submit the Order TrxID.',
    badge: 'Global / Crypto (USD) 🌐',
    currency: 'USD'
  },
  bank: {
    name: 'Bank Transfer (BD Local)',
    number: 'City Bank / BRAC Bank (A/C: 1502XXXXXXXX)',
    instructions: 'Make an online bank transfer and submit the transaction reference or deposit slip number.',
    badge: 'Direct Bank 🏛️',
    currency: 'BDT'
  }
};
