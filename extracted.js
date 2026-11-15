
    const USD_RATE = 120;
    let currentCurrency = 'BDT';
    let currentCategory = 'all';

        // Automatic Storage Sanitizer: clears any old corrupted mojibake from previous sessions
    (function sanitizeStorageOnBoot() {
      try {
        const keys = ['toolshub_users', 'toolshub_current_user', 'toolshub_notifications', 'toolshub_orders', 'toolshub_products'];
        keys.forEach(k => {
          let val = localStorage.getItem(k);
          if (val && /[^\x00-\x7F]/.test(val)) {
            val = val.replace(/[^\x00-\x7F]/g, '');
            localStorage.setItem(k, val);
          }
        });
        // Clear cached notifications to ensure clean SVG modals
        if (localStorage.getItem('toolshub_notifications_v3') !== 'true') {
          localStorage.removeItem('toolshub_notifications');
          localStorage.setItem('toolshub_notifications_v3', 'true');
        }
      } catch (e) {
        console.warn('Storage sanitizer note:', e);
      }
    })();

    const CATEGORIES = [
      { 
        id: 'all', 
        name: 'All Tools', 
        iconSvg: '<span class="w-5 h-5 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-sm flex-shrink-0"><svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg></span>' 
      },
      { 
        id: 'ai-writing', 
        name: 'AI Writing & LLMs', 
        iconSvg: '<span class="w-5 h-5 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-sm flex-shrink-0"><svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg></span>' 
      },
      { 
        id: 'ai-image', 
        name: 'AI Image Generation', 
        iconSvg: '<span class="w-5 h-5 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white shadow-sm flex-shrink-0"><svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></span>' 
      },
      { 
        id: 'ai-video', 
        name: 'AI Video Generation', 
        iconSvg: '<span class="w-5 h-5 rounded-lg bg-gradient-to-br from-rose-500 to-red-600 flex items-center justify-center text-white shadow-sm flex-shrink-0"><svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg></span>' 
      },
      { 
        id: 'audio-voice', 
        name: 'Text-to-Audio / Voice', 
        iconSvg: '<span class="w-5 h-5 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white shadow-sm flex-shrink-0"><svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m-4 0h8m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/></svg></span>' 
      },
      { 
        id: 'design-bundles', 
        name: 'Design & Bundles', 
        iconSvg: '<span class="w-5 h-5 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-sm flex-shrink-0"><svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg></span>' 
      },
      { 
        id: 'seo-marketing', 
        name: 'SEO & Marketing', 
        iconSvg: '<span class="w-5 h-5 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm flex-shrink-0"><svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg></span>' 
      },
    ];

    // Helper: Return vibrant, colorful branded SVG icon for any product
    function getProductSvg(p, size = 'large') {
      const name = (p.name || '').toLowerCase();
      const cat = p.category || '';
      const wClass = size === 'small' ? 'w-8 h-8 rounded-lg' : 'w-12 h-12 rounded-2xl';
      const iconSize = size === 'small' ? 'w-4 h-4' : 'w-7 h-7';

      // 1. ChatGPT
      if (name.includes('chatgpt') || name.includes('gpt')) {
        return `<div class="${wClass} bg-gradient-to-tr from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 9.5c-.3-1.6-1.5-2.8-3.1-3.2-.4-.9-1.1-1.7-2-2.1-1.6-.8-3.5-.5-4.8.7-1-.3-2-.2-2.9.3-1.4.8-2.2 2.3-2 3.9-.9.4-1.6 1.2-2 2.1-.7 1.6-.3 3.5.9 4.7-.3 1-.2 2.1.3 3 1 1.7 3 2.7 5 2.4.5.8 1.3 1.5 2.2 1.9 1.6.7 3.5.3 4.7-.9 1 .3 2 .2 2.9-.3 1.4-.8 2.2-2.3 2-3.9.9-.4 1.6-1.2 2-2.1.8-1.6.4-3.5-.8-4.6.3-1 .2-2.1-.4-2.9zM12 15a3 3 0 110-6 3 3 0 010 6z"/></svg></div>`;
      }
      // 2. Gemini Advanced
      else if (name.includes('gemini')) {
        return `<div class="${wClass} bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-blue-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z"/></svg></div>`;
      }
      // 3. Claude
      else if (name.includes('claude')) {
        return `<div class="${wClass} bg-gradient-to-tr from-amber-600 to-orange-700 flex items-center justify-center text-white shadow-md shadow-amber-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 3v18m9-9H3m15.364 6.364L5.636 5.636m12.728 0L5.636 18.364"/></svg></div>`;
      }
      // 4. Midjourney
      else if (name.includes('midjourney')) {
        return `<div class="${wClass} bg-gradient-to-tr from-indigo-700 via-purple-700 to-blue-800 flex items-center justify-center text-white shadow-md shadow-indigo-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg></div>`;
      }
      // 5. Leonardo AI
      else if (name.includes('leonardo')) {
        return `<div class="${wClass} bg-gradient-to-tr from-fuchsia-600 to-purple-700 flex items-center justify-center text-white shadow-md shadow-fuchsia-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg></div>`;
      }
      // 6. Ideogram
      else if (name.includes('ideogram')) {
        return `<div class="${wClass} bg-gradient-to-tr from-amber-500 to-yellow-600 flex items-center justify-center text-white shadow-md shadow-amber-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 20h16M12 4v16m-4-8h8"/></svg></div>`;
      }
      // 7. Pictory / Runway / Video tools
      else if (name.includes('pictory') || name.includes('runway') || name.includes('video') || cat === 'ai-video') {
        return `<div class="${wClass} bg-gradient-to-tr from-rose-600 to-pink-700 flex items-center justify-center text-white shadow-md shadow-rose-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg></div>`;
      }
      // 8. ElevenLabs / Voice tools
      else if (name.includes('eleven') || name.includes('voice') || cat === 'audio-voice') {
        return `<div class="${wClass} bg-gradient-to-tr from-teal-500 to-emerald-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m-4 0h8m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/></svg></div>`;
      }
      // 9. Canva
      else if (name.includes('canva')) {
        return `<div class="${wClass} bg-gradient-to-tr from-cyan-400 via-sky-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-cyan-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg></div>`;
      }
      // 10. Freepik / Flaticon
      else if (name.includes('freepik') || name.includes('flaticon')) {
        return `<div class="${wClass} bg-gradient-to-tr from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-blue-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></div>`;
      }
      // 11. Semrush
      else if (name.includes('semrush')) {
        return `<div class="${wClass} bg-gradient-to-tr from-orange-500 to-red-600 flex items-center justify-center text-white shadow-md shadow-orange-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg></div>`;
      }
      // 12. Ahrefs
      else if (name.includes('ahrefs')) {
        return `<div class="${wClass} bg-gradient-to-tr from-sky-500 to-blue-700 flex items-center justify-center text-white shadow-md shadow-sky-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg></div>`;
      }
      // 13. Fallback by Category
      else if (cat === 'ai-image') {
        return `<div class="${wClass} bg-gradient-to-tr from-purple-500 to-pink-600 flex items-center justify-center text-white shadow-md shadow-purple-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></div>`;
      } else if (cat === 'design-bundles') {
        return `<div class="${wClass} bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md shadow-amber-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg></div>`;
      } else if (cat === 'seo-marketing') {
        return `<div class="${wClass} bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg></div>`;
      } else {
        return `<div class="${wClass} bg-gradient-to-tr from-cyan-600 to-blue-700 flex items-center justify-center text-white shadow-md shadow-cyan-500/25 flex-shrink-0 group-hover:scale-105 transition-transform"><svg class="${iconSize}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg></div>`;
      }
    }
    const DEFAULT_PRODUCTS = [
      {
        id: 'chatgpt-plus',
        name: 'ChatGPT Plus (GPT-4o)',
        tagline: 'GPT-4o, DALLE 3, Browsing & Advanced Data Analysis',
        category: 'ai-writing',
        tool_type: 'both',
        price_shared: 550,
        price_personal: 2400,
        is_in_stock: true,
        warranty: '30-Day Full Replacement',
        rating: 4.9,
        reviews: 412,
        icon: '',
      },
      {
        id: 'gemini-advanced',
        name: 'Gemini Advanced (2TB)',
        tagline: 'Google Ultra 1.5 Pro AI with 2TB Google One Cloud',
        category: 'ai-writing',
        tool_type: 'private',
        price_shared: 0,
        price_personal: 2200,
        is_in_stock: true,
        warranty: '30-Day Warranty',
        rating: 4.8,
        reviews: 198,
        icon: '',
      },
      {
        id: 'claude-pro',
        name: 'Claude 3.5 Sonnet Pro',
        tagline: 'Top coding, reasoning and logic AI model with Artifacts',
        category: 'ai-writing',
        tool_type: 'both',
        price_shared: 650,
        price_personal: 2600,
        is_in_stock: true,
        warranty: '30-Day Full Warranty',
        rating: 4.95,
        reviews: 320,
        icon: '',
      },
      {
        id: 'midjourney-pro',
        name: 'Midjourney Pro / Standard',
        tagline: 'Hyper-realistic AI image generation on Discord',
        category: 'ai-image',
        tool_type: 'both',
        price_shared: 500,
        price_personal: 3600,
        is_in_stock: true,
        warranty: '30-Day Warranty',
        rating: 4.9,
        reviews: 580,
        icon: '',
      },
      {
        id: 'leonardo-ai',
        name: 'Leonardo.AI Artisan',
        tagline: '8,500+ Daily Fast Tokens, Canvas & Motion Video',
        category: 'ai-image',
        tool_type: 'shared',
        price_shared: 450,
        price_personal: 0,
        is_in_stock: true,
        warranty: '15-Day Warranty',
        rating: 4.7,
        reviews: 145,
        icon: '',
      },
      {
        id: 'ideogram-pro',
        name: 'Ideogram Pro Typography',
        tagline: 'Flawless typography, logo generator & vector design',
        category: 'ai-image',
        tool_type: 'shared',
        price_shared: 420,
        price_personal: 0,
        is_in_stock: true,
        warranty: '15-Day Warranty',
        rating: 4.75,
        reviews: 110,
        icon: '',
      },
      {
        id: 'pictory-ai',
        name: 'Pictory AI Premium',
        tagline: 'Script to video, faceless YouTube video & auto captions',
        category: 'ai-video',
        tool_type: 'shared',
        price_shared: 480,
        price_personal: 0,
        is_in_stock: true,
        warranty: '15-Day Warranty',
        rating: 4.8,
        reviews: 230,
        icon: '',
      },
      {
        id: 'runway-gen2',
        name: 'Runway Gen-2 & Gen-3',
        tagline: 'Cinematic AI video synthesis and motion camera',
        category: 'ai-video',
        tool_type: 'private',
        price_shared: 0,
        price_personal: 3200,
        is_in_stock: true,
        warranty: '15-Day Warranty',
        rating: 4.9,
        reviews: 184,
        icon: '',
      },
      {
        id: 'elevenlabs-pro',
        name: 'ElevenLabs Pro Voice',
        tagline: 'Realistic human AI voice cloning & speech synthesis',
        category: 'audio-voice',
        tool_type: 'both',
        price_shared: 490,
        price_personal: 2600,
        is_in_stock: true,
        warranty: '30-Day Warranty',
        rating: 4.95,
        reviews: 380,
        icon: '',
      },
      {
        id: 'canva-pro',
        name: 'Canva Pro (Edu/Private)',
        tagline: '100M+ assets, Brand Kit, Magic Studio, Own Gmail invite',
        category: 'design-bundles',
        tool_type: 'both',
        price_shared: 150,
        price_personal: 490,
        is_in_stock: true,
        warranty: '1-Year Warranty',
        rating: 4.95,
        reviews: 920,
        icon: '',
      },
      {
        id: 'envato-elements',
        name: 'Envato Elements Premium',
        tagline: 'WordPress themes, video footage, audio & graphics',
        category: 'design-bundles',
        tool_type: 'shared',
        price_shared: 350,
        price_personal: 0,
        is_in_stock: true,
        warranty: '30-Day Warranty',
        rating: 4.9,
        reviews: 640,
        icon: '',
      },
      {
        id: 'semrush-guru',
        name: 'Semrush Guru Plan',
        tagline: 'Keyword magic tool, competitor spy & live backlink audit',
        category: 'seo-marketing',
        tool_type: 'shared',
        price_shared: 490,
        price_personal: 0,
        is_in_stock: true,
        warranty: '30-Day Warranty',
        rating: 4.9,
        reviews: 430,
        icon: '',
      }
    ];

    function loadProductsFromStorage() {
      const stored = localStorage.getItem('toolshub_all_products');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error('Error loading stored products:', e);
        }
      }
      const custom = JSON.parse(localStorage.getItem('toolshub_custom_products') || '[]');
      return [...DEFAULT_PRODUCTS, ...custom];
    }

    let PRODUCTS = loadProductsFromStorage();

    function saveProductsToStorage() {
      try {
        localStorage.setItem('toolshub_all_products', JSON.stringify(PRODUCTS));
        const customOnly = PRODUCTS.filter(p => p.is_custom);
        localStorage.setItem('toolshub_custom_products', JSON.stringify(customOnly));
      } catch (e) {
        console.error('Error saving products:', e);
      }
    }

    function loadCartFromStorage() {
      try {
        const saved = localStorage.getItem('toolshub_cart');
        return saved ? JSON.parse(saved) : [];
      } catch (e) {
        return [];
      }
    }

    function saveCartToStorage() {
      try {
        localStorage.setItem('toolshub_cart', JSON.stringify(cart));
      } catch (e) {
        console.error('Error saving cart:', e);
      }
      updateCartBadge();
    }

    let cart = loadCartFromStorage();
        // USER ACCOUNTS STORE & AUTHENTICATION STATE
    const DEFAULT_USERS = [
      {
        name: 'Tanvir Ahmed',
        email: 'tanvir.dev@gmail.com',
        phone: '01712984567',
        password: 'password123',
        created_at: new Date(Date.now() - 86400000 * 30).toISOString()
      },
      {
        name: 'Alex Morgan',
        email: 'alex@creativestudio.io',
        phone: '01812345678',
        password: 'password123',
        created_at: new Date(Date.now() - 86400000 * 20).toISOString()
      },
      {
        name: 'Nusrat Jahan',
        email: 'nusrat.designer@outlook.com',
        phone: '01988223344',
        password: 'password123',
        created_at: new Date(Date.now() - 86400000 * 15).toISOString()
      }
    ];

    let users = JSON.parse(localStorage.getItem('toolshub_users') || 'null');
    if (!users || users.length === 0) {
      users = DEFAULT_USERS;
      localStorage.setItem('toolshub_users', JSON.stringify(users));
    }

    let currentUser = JSON.parse(localStorage.getItem('toolshub_current_user') || 'null');

    function isValidEmail(email) {
      const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
      return re.test(String(email).trim().toLowerCase());
    }

            function updateNavAuth() {
      const container = document.getElementById('nav-auth-container');
      if (!container) return;

      if (currentUser) {
        container.innerHTML = `
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-800 dark:text-slate-200 hidden sm:inline">${currentUser.name}</span>
            <button
              onclick="switchTab('client')"
              id="tab-btn-client"
              class="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-sm transition-all"
            >
              Client Area
            </button>
            <button
              onclick="logoutUser()"
              title="Logout"
              class="px-2.5 py-1.5 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 border border-[#EBE3D5] dark:border-slate-800 text-xs font-semibold transition-colors"
            >
              Logout
            </button>
          </div>
        `;
      } else {
        // Logged out: ONLY clean "Client Area" button without any icon or separate Sign In button
        container.innerHTML = `
          <button
            onclick="switchTab('client')"
            id="tab-btn-client"
            class="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-black text-xs shadow-md shadow-cyan-600/25 transition-all"
          >
            Client Area
          </button>
        `;
      }
    }

    function handleForgotPassword() {
      const email = prompt("Enter your registered email address to receive password reset instructions:");
      if (email) {
        showToast(`Password reset link sent to ${email} (or contact 24/7 WhatsApp support).`);
      }
    }

    function openAuthModal(mode = 'login') {
      switchAuthMode(mode);
      const notice = document.getElementById('auth-checkout-notice');
      if (notice) {
        if (window.__pendingCheckout) {
          notice.classList.remove('hidden');
        } else {
          notice.classList.add('hidden');
        }
      }
      const modal = document.getElementById('auth-modal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeAuthModal() {
      const modal = document.getElementById('auth-modal');
      if (modal) modal.classList.add('hidden');
      window.__pendingCheckout = false;
    }

        function switchAuthMode(mode) {
      const loginForm = document.getElementById('auth-login-form');
      const regForm = document.getElementById('auth-register-form');
      const title = document.getElementById('auth-modal-title');
      const subtitle = document.getElementById('auth-modal-subtitle');

      const loginErr = document.getElementById('login-error-msg');
      const regErr = document.getElementById('reg-error-msg');
      if (loginErr) loginErr.classList.add('hidden');
      if (regErr) regErr.classList.add('hidden');

      if (mode === 'login') {
        if (loginForm) loginForm.classList.remove('hidden');
        if (regForm) regForm.classList.add('hidden');
        if (title) title.innerText = 'Login to your Account';
        if (subtitle) subtitle.innerText = 'Access your purchased tools and digital credentials';
      } else {
        if (loginForm) loginForm.classList.add('hidden');
        if (regForm) regForm.classList.remove('hidden');
        if (title) title.innerText = 'Create your Account';
        if (subtitle) subtitle.innerText = 'Enter your valid email to link your purchased licenses & credentials';
      }
    }

    function togglePasswordVisibility(fieldId) {
      const f = document.getElementById(fieldId);
      if (f) {
        f.type = f.type === 'password' ? 'text' : 'password';
      }
    }

    function handleUserLogin(e) {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const pass = document.getElementById('login-password').value;
      const errBox = document.getElementById('login-error-msg');

      if (!isValidEmail(email)) {
        errBox.innerText = 'Please enter a valid email address (e.g. name@domain.com)';
        errBox.classList.remove('hidden');
        return;
      }

      const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (!found || found.password !== pass) {
        errBox.innerText = "Invalid email or password. If you are a new customer, please click Create Account.";
        errBox.classList.remove('hidden');
        return;
      }

      currentUser = { name: found.name, email: found.email, phone: found.phone };
      localStorage.setItem('toolshub_current_user', JSON.stringify(currentUser));
      updateNavAuth();

      const isPending = window.__pendingCheckout && cart.length > 0;
      window.__pendingCheckout = false;
      closeAuthModal();

      if (isPending) {
        showToast("Logged in! Opening payment page...");
        openCheckoutModal();
      } else {
        showToast("Welcome back, " + found.name + "! Opening your client area...");
        switchTab('client');
      }
    }

    function handleUserRegister(e) {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const pass = document.getElementById('reg-password').value;
      const confirmPass = document.getElementById('reg-confirm-password').value;
      const errBox = document.getElementById('reg-error-msg');

      if (name.length < 2) {
        errBox.innerText = 'Please enter your full name.';
        errBox.classList.remove('hidden');
        return;
      }

      if (!isValidEmail(email)) {
        errBox.innerText = 'Please provide a valid email address (e.g. yourname@gmail.com).';
        errBox.classList.remove('hidden');
        return;
      }

      if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        errBox.innerText = 'An account with this email already exists. Please switch to Sign In.';
        errBox.classList.remove('hidden');
        return;
      }

      if (pass.length < 6) {
        errBox.innerText = 'Password must be at least 6 characters.';
        errBox.classList.remove('hidden');
        return;
      }

      if (pass !== confirmPass) {
        errBox.innerText = 'Passwords do not match. Please verify.';
        errBox.classList.remove('hidden');
        return;
      }

      const newUser = {
        name,
        email: email.toLowerCase(),
        phone,
        password: pass,
        created_at: new Date().toISOString()
      };

      users.unshift(newUser);
      localStorage.setItem('toolshub_users', JSON.stringify(users));

      currentUser = { name: newUser.name, email: newUser.email, phone: newUser.phone };
      localStorage.setItem('toolshub_current_user', JSON.stringify(currentUser));
      updateNavAuth();

      const isPending = window.__pendingCheckout && cart.length > 0;
      window.__pendingCheckout = false;
      closeAuthModal();

      if (isPending) {
        showToast("Account created! Opening payment page...");
        openCheckoutModal();
      } else {
        showToast("Account created! Welcome, " + newUser.name + ".");
        switchTab('client');
      }
    }

    function quickDemoLogin(email) {
      const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (found) {
        currentUser = { name: found.name, email: found.email, phone: found.phone };
        localStorage.setItem('toolshub_current_user', JSON.stringify(currentUser));
        updateNavAuth();

        const isPending = window.__pendingCheckout && cart.length > 0;
        window.__pendingCheckout = false;
        closeAuthModal();

        if (isPending) {
          showToast("Demo logged in! Opening payment page...");
          openCheckoutModal();
        } else {
          showToast("Demo logged in as " + found.name + " (" + found.email + ")!");
          switchTab('client');
        }
      }
    }

    function logoutUser() {
      currentUser = null;
      localStorage.removeItem('toolshub_current_user');
      updateNavAuth();
      showToast("You have been signed out.");
      if (!document.getElementById('view-client').classList.contains('hidden')) {
        renderClientOrders();
      }
    }

    let orders = JSON.parse(localStorage.getItem('toolshub_orders') || 'null');
    if (!orders || orders.length === 0) {
      const now = Date.now();
      orders = [
        {
          id: 'ORD-781923',
          created_at: new Date(now - 3600000 * 2).toISOString(), // 2 hours ago (Today)
          customer_name: 'Tanvir Ahmed',
          customer_email: 'tanvir.dev@gmail.com',
          customer_whatsapp: '01712984567',
          items: [{ name: 'ChatGPT Plus (GPT-4o)', variant: 'Personal', price: 2400, quantity: 1 }],
          total_bdt: 2400,
          payment_method: 'bkash',
          transaction_id: 'BK991823XY',
          status: 'Approved',
          warranty_days_left: 30,
          credentials: {
            login_id: 'tanvir.dev@gmail.com (Personal Gmail Invite)',
            password: 'Team Access Activated via Official Email Link',
            access_url: 'https://chatgpt.com',
            instructions: 'Invitation link sent directly to your Gmail. Accept the team invite and log in with your personal credentials.'
          }
        },
        {
          id: 'ORD-892301',
          created_at: new Date(now - 3600000 * 5).toISOString(), // 5 hours ago (Today)
          customer_name: 'Alex Morgan',
          customer_email: 'alex@creativestudio.io',
          customer_whatsapp: '01812345678',
          items: [{ name: 'Claude 3.5 Sonnet Pro', variant: 'Shared', price: 650, quantity: 1 }],
          total_bdt: 650,
          payment_method: 'nagad',
          transaction_id: 'NG4401923A',
          status: 'Pending',
          warranty_days_left: 30,
          credentials: null
        },
        {
          id: 'ORD-651209',
          created_at: new Date(now - 86400000 * 3).toISOString(), // 3 days ago (This Month)
          customer_name: 'Nusrat Jahan',
          customer_email: 'nusrat.designer@outlook.com',
          customer_whatsapp: '01988223344',
          items: [{ name: 'Midjourney Pro / Standard', variant: 'Personal', price: 3600, quantity: 1 }],
          total_bdt: 3600,
          payment_method: 'binance',
          transaction_id: 'BINANCE-9948102',
          status: 'Approved',
          warranty_days_left: 27,
          credentials: {
            login_id: 'discord_pro_nusrat@toolshub.io',
            password: 'MjPro@2026Secure!',
            access_url: 'https://discord.com',
            instructions: 'Use assigned private bot channel. 30 GPU fast hours loaded.'
          }
        },
        {
          id: 'ORD-541298',
          created_at: new Date(now - 86400000 * 7).toISOString(), // 7 days ago (This Month)
          customer_name: 'Rafiqul Islam',
          customer_email: 'rafiqul.seo@agency.bd',
          customer_whatsapp: '01677334455',
          items: [{ name: 'Semrush Guru Plan', variant: 'Shared', price: 490, quantity: 1 }],
          total_bdt: 490,
          payment_method: 'bkash',
          transaction_id: 'BK77341902',
          status: 'Approved',
          warranty_days_left: 23,
          credentials: {
            login_id: 'semrush_user41@toolshub.pro',
            password: 'Pass@9941#Hub',
            access_url: 'https://semrush.com',
            instructions: 'Login via portable browser session. Do not modify account team limits.'
          }
        },
        {
          id: 'ORD-432109',
          created_at: new Date(now - 86400000 * 35).toISOString(), // 35 days ago (Earlier This Year)
          customer_name: 'Sadia Khan',
          customer_email: 'sadia.marketing@gmail.com',
          customer_whatsapp: '01755112233',
          items: [{ name: 'Canva Pro (Edu/Private)', variant: 'Personal', price: 490, quantity: 1 }],
          total_bdt: 490,
          payment_method: 'nagad',
          transaction_id: 'NG44102938',
          status: 'Approved',
          warranty_days_left: 330,
          credentials: {
            login_id: 'sadia.marketing@gmail.com (Canva Team Invite)',
            password: 'Accepted Canva Enterprise Team',
            access_url: 'https://canva.com',
            instructions: 'Unlimited brand kits and Magic Studio unlocked on personal account.'
          }
        },
        {
          id: 'ORD-321098',
          created_at: new Date(now - 86400000 * 70).toISOString(), // 70 days ago (Earlier This Year)
          customer_name: 'Farhan Chowdhury',
          customer_email: 'farhan.fullstack@dev.co',
          customer_whatsapp: '01844990011',
          items: [{ name: 'Runway Gen-2 & Gen-3', variant: 'Personal', price: 3200, quantity: 1 }],
          total_bdt: 3200,
          payment_method: 'binance',
          transaction_id: 'BINANCE-8810291',
          status: 'Approved',
          warranty_days_left: 0,
          credentials: {
            login_id: 'farhan.fullstack@dev.co (Runway Gen-3)',
            password: 'Full Private Token',
            access_url: 'https://runwayml.com',
            instructions: 'Unlimited generation credits renewed.'
          }
        }
      ];
      localStorage.setItem('toolshub_orders', JSON.stringify(orders));
    }

    function formatMoney(amountBDT) {
      if (currentCurrency === 'USD') {
        return '$' + (amountBDT / USD_RATE).toFixed(2);
      }
      return '' + Number(amountBDT).toLocaleString('en-US');
    }

    function showToast(msg) {
      const toast = document.getElementById('app-toast');
      toast.innerText = msg;
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 3500);
    }

    function updateThemeIcon() {
      const isDark = document.documentElement.classList.contains('dark');
      const btn = document.getElementById('theme-toggle-btn');
      if (btn) {
        btn.innerHTML = isDark
          ? '<svg class="w-4.5 h-4.5 text-amber-400 fill-amber-400" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="currentColor" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>'
          : '<svg class="w-4.5 h-4.5 text-amber-500 fill-amber-500/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>';
      }
    }

    function toggleTheme() {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('toolshub_theme', isDark ? 'dark' : 'light');
      updateThemeIcon();
    }




    function setCurrency(c) {
      currentCurrency = c;
      const bdtBtn = document.getElementById('btn-currency-bdt');
      const usdBtn = document.getElementById('btn-currency-usd');
      if (c === 'BDT') {
        bdtBtn.className = 'px-2 py-0.5 rounded-lg bg-cyan-600 text-white font-bold transition-all shadow-sm';
        usdBtn.className = 'px-2 py-0.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all';
      } else {
        usdBtn.className = 'px-2 py-0.5 rounded-lg bg-cyan-600 text-white font-bold transition-all shadow-sm';
        bdtBtn.className = 'px-2 py-0.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all';
      }
      renderProducts();
      renderCart();
      showToast(`Currency changed to ${c}`);
    }

    function switchTab(tab) {
      ['store', 'client', 'admin'].forEach(t => {
        const el = document.getElementById(`view-${t}`);
        if (el) el.classList.add('hidden');
      });
      const activeEl = document.getElementById(`view-${tab}`);
      if (activeEl) activeEl.classList.remove('hidden');

      if (tab === 'client') renderClientOrders();
      if (tab === 'admin') {
        calculateSalesAnalytics();
        renderAdminOrders();
        renderAdminToolsCatalog();
        renderAdminStock();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function checkAdminUrlAccess() {
      const urlParams = new URLSearchParams(window.location.search);
      const isParamAdmin = urlParams.has('admin') || urlParams.get('access') === 'admin' || urlParams.get('view') === 'admin' || urlParams.get('panel') === 'admin';
      const isHashAdmin = window.location.hash.toLowerCase() === '#admin' || window.location.hash.toLowerCase() === '#admin-panel';

      if (isParamAdmin || isHashAdmin) {
        if (sessionStorage.getItem('toolshub_admin_auth') === 'true') {
          unlockAdminView();
        } else {
          promptAdminAccess(true);
        }
      }
    }

    function promptAdminAccess(fromUrl = false) {
      const code = prompt("Enter Secret Admin Passcode (Default: admin789):");
      if (code === 'admin789' || code === 'toolshub2024') {
        sessionStorage.setItem('toolshub_admin_auth', 'true');
        unlockAdminView();
        showToast("Admin access authorized!");
      } else {
        if (code !== null) {
          alert("Invalid passcode! Access denied.");
        }
        if (fromUrl) {
          switchTab('store');
        }
      }
    }

    function unlockAdminView() {
      const adminNavBtn = document.getElementById('tab-btn-admin');
      if (adminNavBtn) adminNavBtn.classList.remove('hidden');
      switchTab('admin');
    }

    function toggleToolsDropdown() {
      const dd = document.getElementById('nav-tools-dropdown');
      dd.classList.toggle('hidden');
    }

    function closeToolsDropdown() {
      document.getElementById('nav-tools-dropdown').classList.add('hidden');
    }

    function renderDropdownCategories() {
      const container = document.getElementById('dropdown-category-list');
      container.innerHTML = CATEGORIES.filter(c => c.id !== 'all').map(c => `
        <button
          onclick="selectCategory('${c.id}'); closeToolsDropdown(); switchTab('store');"
          class="w-full text-left flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors"
        >
          <span class="flex-shrink-0">${c.iconSvg || ''}</span>
          <span>${c.name}</span>
        </button>
      `).join('');
    }

    function renderCategories() {
      const pills = document.getElementById('category-pills');
      pills.innerHTML = CATEGORIES.map(c => `
        <button onclick="selectCategory('${c.id}')" class="px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
          currentCategory === c.id
            ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
            : 'bg-white dark:bg-[#111827] text-slate-800 dark:text-slate-200 hover:text-sky-600 hover:border-sky-400 border border-[#EBE3D5] dark:border-slate-800 shadow-xs'
        }">
          <span class="flex-shrink-0">${c.iconSvg || ''}</span>
          <span>${c.name}</span>
        </button>
      `).join('');
    }

    function selectCategory(catId) {
      currentCategory = catId;
      renderCategories();
      renderProducts();
    }

    function handleSearch(val) {
      renderProducts(val.toLowerCase().trim());
    }

    // =========================================================================
    // RENDER PRODUCTS: 2 DISTINCT SECTIONS (1. PRIVATE FIRST, 2. SHARED SECOND)
    // =========================================================================
    function renderProducts(searchQuery = '') {
      const privateGrid = document.getElementById('private-products-grid');
      const sharedGrid = document.getElementById('shared-products-grid');

      let filtered = currentCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === currentCategory);

      if (searchQuery) {
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(searchQuery) ||
          p.tagline.toLowerCase().includes(searchQuery)
        );
      }

      const privateTools = filtered.filter(p => !p.tool_type || p.tool_type === 'private' || p.tool_type === 'both');
      const sharedTools = filtered.filter(p => !p.tool_type || p.tool_type === 'shared' || p.tool_type === 'both');

      const countPill = document.getElementById('tool-count-indicator');
      if (countPill) {
        countPill.innerText = `${filtered.length} Tools Available (${privateTools.length} Private, ${sharedTools.length} Shared)`;
      }

      // 1. RENDER PRIVATE TOOLS GRID (SECTION 1)
      if (privateTools.length === 0) {
        privateGrid.innerHTML = `<div class="col-span-full p-8 text-center text-xs text-slate-500">No private tools found matching your criteria.</div>`;
      } else {
        privateGrid.innerHTML = privateTools.map(p => {
          const outOfStock = p.is_in_stock === false;
          return `
            <div class="bg-white dark:bg-[#111827] rounded-2xl border border-[#EBE3D5] dark:border-slate-800 hover:border-rose-400 hover:shadow-xl hover:shadow-rose-900/10 transition-all flex flex-col justify-between overflow-hidden shadow-xs p-5 group relative">
              <!-- Private Badge -->
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900 flex items-center gap-1">
                  <svg class="w-3.5 h-3.5 text-rose-700 dark:text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                  <span>Private Account</span>
                </span>
                <span class="text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1"><svg class="w-3.5 h-3.5 fill-amber-500 text-amber-500" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg><span>${p.rating} (${p.reviews})</span></span>
              </div>

              <div class="flex items-start gap-3 my-2">
                ${p.imageUrl ? `
                  <img src="${p.imageUrl}" alt="${p.name}" class="w-12 h-12 object-contain rounded-2xl p-1.5 bg-rose-50/50 dark:bg-slate-800 border border-rose-100 dark:border-slate-700/50 flex-shrink-0 group-hover:scale-105 transition-transform" onerror="this.onerror=null; this.outerHTML=getProductSvg({name:this.alt,category:''});">
                ` : `
                  ${getProductSvg(p)}
                `}
                <div>
                  <h3 class="font-black text-slate-900 dark:text-white text-base leading-tight">${p.name}</h3>
                  <p class="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">${p.tagline}</p>
                </div>
              </div>

              <!-- Private Features Guarantee -->
              <div class="mt-4 p-3 rounded-xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 space-y-1.5 text-[11px]">
                <p class="text-rose-950 dark:text-rose-300 font-bold flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                  <span>100% Private (Applied to Your Own Email)</span>
                </p>
                <p class="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                  <span>Zero shared history, chats or API prompts</span>
                </p>
                <p class="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-rose-700 dark:text-rose-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                  <span>${p.warranty}</span>
                </p>
              </div>

              <!-- Price & Add Button -->
              <div class="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span class="text-[10px] text-slate-500 dark:text-slate-400 block font-mono uppercase font-bold">Private Price:</span>
                  <span class="text-xl font-black text-slate-900 dark:text-white font-mono">${formatMoney(p.price_personal)}</span>
                </div>

                <button onclick="addToCart('${p.id}', 'Personal')" ${outOfStock ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  outOfStock
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-[#991B1B] hover:bg-[#7f1d1d] text-white shadow-md shadow-[#991B1B]/20'
                }">
                  ${outOfStock ? 'Sold Out' : '+ Add Private'}
                </button>
              </div>
            </div>
          `;
        }).join('');
      }

      // 2. RENDER SHARED TOOLS GRID (SECTION 2)
      if (sharedTools.length === 0) {
        sharedGrid.innerHTML = `<div class="col-span-full p-8 text-center text-xs text-slate-500">No shared tools found matching your criteria.</div>`;
      } else {
        sharedGrid.innerHTML = sharedTools.map(p => {
          const outOfStock = p.is_in_stock === false;
          return `
            <div class="bg-white dark:bg-[#111827] rounded-2xl border border-[#EBE3D5] dark:border-slate-800 hover:border-sky-400 hover:shadow-xl hover:shadow-sky-500/10 transition-all flex flex-col justify-between overflow-hidden shadow-xs p-5 group relative">
              <!-- Shared Badge -->
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800 flex items-center gap-1">
                  <svg class="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                  <span>Shared Seat (1 Device)</span>
                </span>
                <span class="text-[11px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1"><svg class="w-3.5 h-3.5 fill-amber-500 text-amber-500" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg><span>${p.rating} (${p.reviews})</span></span>
              </div>

              <div class="flex items-start gap-3 my-2">
                ${p.imageUrl ? `
                  <img src="${p.imageUrl}" alt="${p.name}" class="w-12 h-12 object-contain rounded-2xl p-1.5 bg-sky-50/60 dark:bg-slate-800 border border-sky-100 dark:border-slate-700/50 flex-shrink-0 group-hover:scale-105 transition-transform" onerror="this.onerror=null; this.outerHTML=getProductSvg({name:this.alt,category:''});">
                ` : `
                  ${getProductSvg(p)}
                `}
                <div>
                  <h3 class="font-black text-slate-900 dark:text-white text-base leading-tight">${p.name}</h3>
                  <p class="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">${p.tagline}</p>
                </div>
              </div>

              <!-- Shared Features Guarantee -->
              <div class="mt-4 p-3 rounded-xl bg-cyan-50/50 dark:bg-cyan-950/20 border border-cyan-100 dark:border-cyan-900/40 space-y-1.5 text-[11px]">
                <p class="text-cyan-900 dark:text-cyan-300 font-bold flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                  <span>Instant 1-30 Min Credentials in Client Area</span>
                </p>
                <p class="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                  <span>Budget-Friendly Rate for Freelancers</span>
                </p>
                <p class="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-cyan-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                  <span>${p.warranty}</span>
                </p>
              </div>

              <!-- Price & Add Button -->
              <div class="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span class="text-[10px] text-slate-500 dark:text-slate-400 block font-mono uppercase font-bold">Shared Price:</span>
                  <span class="text-xl font-black text-slate-900 dark:text-white font-mono">${formatMoney(p.price_shared)}</span>
                </div>

                <button onclick="addToCart('${p.id}', 'Shared')" ${outOfStock ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  outOfStock
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-600/20'
                }">
                  ${outOfStock ? 'Sold Out' : '+ Add Shared'}
                </button>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    function addToCart(prodId, variant = 'Shared') {
      const prod = PRODUCTS.find(p => p.id === prodId);
      if (!prod || prod.is_in_stock === false) {
        showToast('Sorry, this tool is currently out of stock!');
        return;
      }

      const price = variant === 'Personal' ? prod.price_personal : prod.price_shared;
      const cartKey = `${prod.id}-${variant}`;

      const existing = cart.find(i => i.cartKey === cartKey);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({
          cartKey,
          id: prod.id,
          name: prod.name,
          variant,
          price,
          quantity: 1,
          icon: prod.icon
        });
      }

      saveCartToStorage();
      renderCart();
      showToast(`${prod.name} (${variant === 'Personal' ? 'Private Account' : 'Shared Seat'}) added to cart!`);
    }

    function updateCartBadge() {
      const totalCount = cart.reduce((sum, i) => sum + i.quantity, 0);
      const navElem = document.getElementById('nav-cart-count');
      if (navElem) navElem.innerText = totalCount;
      const clientElem = document.getElementById('client-cart-count');
      if (clientElem) clientElem.innerText = totalCount;
    }

    function handleCartButtonClick() {
      if (cart.length === 0) {
        showToast('Your cart is empty! Please select a tool from the catalog first.');
        openCartModal();
        return;
      }

      // If user is logged in: show payment option directly!
      if (currentUser) {
        openCheckoutModal();
      } else {
        // If not logged in: show login or create account option!
        window.__pendingCheckout = true;
        openAuthModal('login');
        showToast('Please Login or Create an Account to proceed to payment.');
      }
    }

    function openCartModal() {
      renderCart();
      const modal = document.getElementById('cart-modal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeCartModal() {
      const modal = document.getElementById('cart-modal');
      if (modal) modal.classList.add('hidden');
    }

    function updateCartQty(cartKey, delta) {
      const item = cart.find(i => i.cartKey === cartKey);
      if (!item) return;
      item.quantity += delta;
      if (item.quantity <= 0) {
        cart = cart.filter(i => i.cartKey !== cartKey);
      }
      saveCartToStorage();
      renderCart();
    }

    function clearCart() {
      if (cart.length === 0) return;
      cart = [];
      saveCartToStorage();
      renderCart();
      showToast('Cart cleared!');
    }

    function removeFromCart(cartKey) {
      cart = cart.filter(i => i.cartKey !== cartKey);
      saveCartToStorage();
      renderCart();
    }

    function renderCart() {
      const list = document.getElementById('cart-items-list');
      const totalElem = document.getElementById('cart-total-amount');
      const checkoutBtn = document.getElementById('btn-cart-checkout');
      if (!list || !totalElem) return;

      if (cart.length === 0) {
        list.innerHTML = `
          <div class="py-8 px-4 text-center text-xs text-slate-500 space-y-3">
            <div class="w-12 h-12 mx-auto rounded-2xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-900/50 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
            </div>
            <div>
              <p class="font-bold text-slate-800 dark:text-slate-200 text-sm">Your shopping cart is empty</p>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Explore our 100% verified tools and add items to your cart.</p>
            </div>
            <button onclick="closeCartModal(); switchTab('store');" class="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors inline-flex items-center gap-1.5 shadow-sm">
              <span>Browse Tools Catalog</span>
              <span>&rarr;</span>
            </button>
          </div>
        `;
        totalElem.innerText = formatMoney(0);
        if (checkoutBtn) {
          checkoutBtn.disabled = true;
          checkoutBtn.classList.add('opacity-50', 'cursor-not-allowed');
        }
        return;
      }

      if (checkoutBtn) {
        checkoutBtn.disabled = false;
        checkoutBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      }

      let total = 0;
      list.innerHTML = cart.map(i => {
        total += i.price * i.quantity;
        const isPersonal = i.variant === 'Personal';
        return `
          <div class="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-[#0B0F19] border border-[#EBE3D5] dark:border-slate-800 text-xs shadow-xs gap-3">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-8 h-8 rounded-xl bg-cyan-100/60 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800/60 flex items-center justify-center shrink-0">
                <span class="text-sm">${i.icon || '⚡'}</span>
              </div>
              <div class="truncate">
                <p class="font-bold text-slate-900 dark:text-white truncate">${i.name}</p>
                <div class="flex items-center gap-1.5 mt-0.5">
                  <span class="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${isPersonal ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400' : 'bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300'}">
                    ${isPersonal ? "Private" : "Shared"}
                  </span>
                  <span class="text-[10px] text-slate-500 font-mono">${formatMoney(i.price)}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-2.5 shrink-0">
              <div class="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 overflow-hidden">
                <button type="button" onclick="updateCartQty('${i.cartKey}', -1)" title="Decrease" class="px-2 py-0.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-xs">-</button>
                <span class="px-2 text-xs font-mono font-bold text-slate-900 dark:text-white">${i.quantity}</span>
                <button type="button" onclick="updateCartQty('${i.cartKey}', 1)" title="Increase" class="px-2 py-0.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-xs">+</button>
              </div>
              <div class="text-right min-w-[65px]">
                <p class="font-mono font-bold text-slate-900 dark:text-white">${formatMoney(i.price * i.quantity)}</p>
                <button type="button" onclick="removeFromCart('${i.cartKey}')" class="text-rose-600 text-[10px] hover:underline font-semibold">Remove</button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      totalElem.innerText = formatMoney(total);
    }

    function openCheckoutModal() {
      if (cart.length === 0) {
        showToast('Please add tools to cart first!');
        return;
      }
      closeCartModal();

      // If user is not logged in: redirect to login / create account modal
      if (!currentUser) {
        window.__pendingCheckout = true;
        openAuthModal('login');
        showToast('Please Login or Create an Account to proceed to payment.');
        return;
      }

      updateCheckoutAuthBanner();
      const currentSelectedMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'bkash';
      updatePaymentInstructions(currentSelectedMethod);
      const modal = document.getElementById('checkout-modal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeCheckoutModal() {
      const modal = document.getElementById('checkout-modal');
      if (modal) modal.classList.add('hidden');
    }

    function updateCheckoutAuthBanner() {
      const banner = document.getElementById('checkout-auth-banner');
      if (!banner) return;
      const totalBDT = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const totalFormatted = formatMoney(totalBDT);
      const itemsSummary = cart.map(i => `${i.name} (${i.variant} x${i.quantity})`).join(', ');

      const passGroup = document.getElementById('checkout-password-group');
      const nameInput = document.getElementById('checkout-name');
      const emailInput = document.getElementById('checkout-email');
      const waInput = document.getElementById('checkout-wa');

      if (currentUser) {
        if (passGroup) passGroup.classList.add('hidden');
        if (nameInput) nameInput.value = currentUser.name || '';
        if (emailInput) {
          emailInput.value = currentUser.email || '';
          emailInput.readOnly = true;
          emailInput.classList.add('bg-slate-100', 'dark:bg-slate-800', 'cursor-not-allowed');
        }
        if (waInput) waInput.value = currentUser.phone || '';

        banner.innerHTML = `
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="font-bold text-slate-900 dark:text-white">Logged In: ${currentUser.name || 'Customer'}</span>
              <span class="text-[10px] font-mono text-cyan-700 dark:text-cyan-400">(${currentUser.email})</span>
            </div>
            <span class="font-mono font-black text-cyan-700 dark:text-cyan-400 text-sm">${totalFormatted}</span>
          </div>
          <p class="text-[10px] text-slate-600 dark:text-slate-400 mt-1 truncate">Tools: ${itemsSummary}</p>
        `;
      }
    }

    function updatePaymentInstructions(method) {
      const box = document.getElementById('payment-instructions-box');
      if (!box) return;
      if (method === 'bkash') {
        box.innerHTML = `
          <div class="space-y-1">
            <p class="font-bold text-cyan-800 dark:text-cyan-300 text-[11px]">bKash Personal Number (Send Money):</p>
            <p class="font-mono text-base font-bold text-slate-900 dark:text-white select-all">01800000000</p>
            <p class="text-[10px] text-slate-600 dark:text-slate-400">Send money via bKash app and enter the Transaction ID (TrxID) below.</p>
          </div>
        `;
      } else if (method === 'nagad') {
        box.innerHTML = `
          <div class="space-y-1">
            <p class="font-bold text-orange-600 text-[11px]">Nagad Personal Number (Send Money):</p>
            <p class="font-mono text-base font-bold text-slate-900 dark:text-white select-all">01700000000</p>
            <p class="text-[10px] text-slate-600 dark:text-slate-400">Send money via Nagad app and enter the Transaction ID (TrxID) below.</p>
          </div>
        `;
      } else if (method === 'rocket') {
        box.innerHTML = `
          <div class="space-y-1">
            <p class="font-bold text-pink-600 text-[11px]">Rocket Personal Number (Send Money):</p>
            <p class="font-mono text-base font-bold text-slate-900 dark:text-white select-all">01900000000-X</p>
            <p class="text-[10px] text-slate-600 dark:text-slate-400">Send money via Rocket and enter the Transaction ID (TrxID) below.</p>
          </div>
        `;
      } else if (method === 'bank') {
        box.innerHTML = `
          <div class="space-y-2">
            <p class="font-bold text-indigo-700 dark:text-indigo-400 text-xs">Direct Bank Transfer Notice:</p>
            <p class="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
              Bank Transfer এর মাধ্যমে পেমেন্ট করতে অনুগ্রহ করে সরাসরি আমাদের সাথে WhatsApp, Telegram অথবা Email এ যোগাযোগ করুন। আমাদের সাপোর্ট টিম তাৎক্ষণিক ব্যাংক অ্যাকাউন্ট নাম্বার ও ভেরিফিকেশন প্রদান করবে।
            </p>
            <div class="flex flex-wrap gap-2 pt-1">
              <a href="https://wa.me/qr/DKQ63DVUF7QGF1?s=r" target="_blank" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1.5 shadow-sm transition-all">
                <span>WhatsApp</span> &rarr;
              </a>
              <a href="https://t.me/toolshubpro" target="_blank" class="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-[11px] flex items-center gap-1.5 shadow-sm transition-all">
                <span>Telegram</span> &rarr;
              </a>
              <a href="mailto:toolshubpro2020@gmail.com" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] flex items-center gap-1.5 shadow-sm transition-all">
                <span>Email: toolshubpro2020@gmail.com</span> &rarr;
              </a>
            </div>
          </div>
        `;
      } else if (method === 'crypto') {
        box.innerHTML = `
          <div class="space-y-2">
            <p class="font-bold text-amber-600 dark:text-amber-400 text-xs">Crypto Payment (USDT / Binance Pay) Notice:</p>
            <p class="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
              Crypto বা USDT এর মাধ্যমে পেমেন্ট করতে সরাসরি আমাদের WhatsApp, Telegram অথবা Email এ যোগাযোগ করুন। আমাদের টিম তাৎক্ষণিক Binance Pay ID বা USDT (TRC20/BEP20) ওয়ালেট অ্যাড্রেস পাঠিয়ে দিবে।
            </p>
            <div class="flex flex-wrap gap-2 pt-1">
              <a href="https://wa.me/qr/DKQ63DVUF7QGF1?s=r" target="_blank" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center gap-1.5 shadow-sm transition-all">
                <span>WhatsApp</span> &rarr;
              </a>
              <a href="https://t.me/toolshubpro" target="_blank" class="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-[11px] flex items-center gap-1.5 shadow-sm transition-all">
                <span>Telegram</span> &rarr;
              </a>
              <a href="mailto:toolshubpro2020@gmail.com" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] flex items-center gap-1.5 shadow-sm transition-all">
                <span>Email: toolshubpro2020@gmail.com</span> &rarr;
              </a>
            </div>
          </div>
        `;
      }
    }

    function handlePlaceOrder(e) {
      e.preventDefault();
      const name = document.getElementById('checkout-name').value.trim();
      const email = document.getElementById('checkout-email').value.trim();
      const wa = document.getElementById('checkout-wa').value.trim();
      const trxid = document.getElementById('checkout-trxid').value.trim();
      const methodRadio = document.querySelector('input[name="paymentMethod"]:checked');
      const method = methodRadio ? methodRadio.value : 'bkash';

      if (!isValidEmail(email)) {
        showToast('Please enter a valid email address (e.g. name@domain.com)');
        return;
      }

      if (!trxid) {
        showToast('Please provide your payment Transaction ID (TrxID)');
        return;
      }

      // If user is not logged in yet, handle registration or login check
      if (!currentUser) {
        const passInput = document.getElementById('checkout-password');
        const password = passInput ? passInput.value : '';

        const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (existing) {
          if (password && existing.password === password) {
            currentUser = { name: existing.name, email: existing.email, phone: existing.phone };
            localStorage.setItem('toolshub_current_user', JSON.stringify(currentUser));
            updateNavAuth();
          } else {
            showToast("This email is already registered. Please Sign In first or enter correct password!");
            closeCheckoutModal();
            openAuthModal('login');
            return;
          }
        } else {
          if (!password || password.length < 6) {
            showToast("Please provide an account password (minimum 6 characters) to secure your tool credentials!");
            return;
          }
          const newUser = {
            name: name || 'Customer',
            email: email.toLowerCase(),
            phone: wa,
            password: password,
            created_at: new Date().toISOString()
          };
          users.unshift(newUser);
          localStorage.setItem('toolshub_users', JSON.stringify(users));
          currentUser = { name: newUser.name, email: newUser.email, phone: newUser.phone };
          localStorage.setItem('toolshub_current_user', JSON.stringify(currentUser));
          updateNavAuth();
        }
      }

      const totalBDT = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const newOrder = {
        id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
        created_at: new Date().toISOString(),
        customer_name: currentUser.name || name,
        customer_email: currentUser.email,
        customer_whatsapp: currentUser.phone || wa,
        items: [...cart],
        total_bdt: totalBDT,
        payment_method: method,
        transaction_id: trxid,
        status: 'Pending',
        warranty_days_left: 30,
        credentials: null
      };

      orders.unshift(newOrder);
      localStorage.setItem('toolshub_orders', JSON.stringify(orders));
      calculateSalesAnalytics();

      cart = [];
      saveCartToStorage();
      closeCheckoutModal();

      showToast("Order placed! Tools linked to " + currentUser.email + ". Redirecting to Client Area...");
      switchTab('client');
    }

        // -------------------------------------------------------------------------
    // NOTIFICATIONS & HELP SUPPORT SYSTEM
    // -------------------------------------------------------------------------
    let notifications = JSON.parse(localStorage.getItem('toolshub_notifications') || 'null');
    if (!notifications || notifications.length === 0) {
      notifications = [
        {
          id: 'notif-1',
          title: 'Welcome to ToolsHub Pro!',
          message: 'Your account is ready. Explore our 100% genuine personal and shared tools catalog.',
          created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
          read: false
        },
        {
          id: 'notif-2',
          title: 'Lightning Turnaround',
          message: 'Our turnaround time is 1 - 30 minutes upon payment verification with full replacement warranty.',
          created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
          read: true
        }
      ];
      localStorage.setItem('toolshub_notifications', JSON.stringify(notifications));
    }
    else {
      notifications = notifications.map(n => ({
        ...n,
        title: (n.title || "").replace(/[^\x20-\x7E]/g, "").trim(),
        message: (n.message || "").replace(/[^\x20-\x7E]/g, "").replace("130 minutes", "1 - 30 minutes").trim()
      }));
      localStorage.setItem('toolshub_notifications', JSON.stringify(notifications));
    }

    function getUnreadNotificationCount() {
      return notifications.filter(n => !n.read).length;
    }

    function addNotification(title, message) {
      const newNotif = {
        id: 'notif-' + Date.now(),
        title,
        message,
        created_at: new Date().toISOString(),
        read: false
      };
      notifications.unshift(newNotif);
      localStorage.setItem('toolshub_notifications', JSON.stringify(notifications));
      updateNavAuth();
      if (!document.getElementById('view-client').classList.contains('hidden')) {
        renderClientOrders();
      }
      showToast(title);
    }

    function openNotificationsModal() {
      renderNotificationsList();
      const modal = document.getElementById('notifications-modal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeNotificationsModal() {
      notifications.forEach(n => n.read = true);
      localStorage.setItem('toolshub_notifications', JSON.stringify(notifications));
      updateNavAuth();
      const modal = document.getElementById('notifications-modal');
      if (modal) modal.classList.add('hidden');
    }

    function clearAllNotifications() {
      notifications = [];
      localStorage.setItem('toolshub_notifications', JSON.stringify(notifications));
      renderNotificationsList();
      updateNavAuth();
      showToast('Notifications cleared.');
    }

    function renderNotificationsList() {
      const container = document.getElementById("notifications-list");
      if (!container) return;
      if (notifications.length === 0) {
        container.innerHTML = `<div class="p-8 text-center text-slate-400">No notifications yet.</div>`;
        return;
      }
      container.innerHTML = notifications.map(n => {
        const cleanTitle = (n.title || "").replace(/[^\x20-\x7E]/g, "").trim();
        const cleanMsg = (n.message || "").replace(/[^\x20-\x7E]/g, "").replace("130 minutes", "1 - 30 minutes").trim();
        return `
          <div class="p-3 rounded-2xl ${n.read ? "bg-slate-50 dark:bg-[#0B0F19]/60 border border-[#EBE3D5] dark:border-slate-800" : "bg-cyan-50/80 dark:bg-cyan-950/40 border border-cyan-300 dark:border-cyan-800/80"} space-y-1">
            <div class="flex items-center justify-between">
              <span class="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 ${!n.read ? "text-cyan-700 dark:text-cyan-400" : ""}">
                <svg class="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span>${cleanTitle}</span>
              </span>
              <span class="text-[9px] font-mono text-slate-400">${new Date(n.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
            </div>
            <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-snug pl-5">${cleanMsg}</p>
          </div>
        `;
      }).join("");
    }

    function openSupportModal() {
      const modal = document.getElementById('support-modal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeSupportModal() {
      const modal = document.getElementById('support-modal');
      if (modal) modal.classList.add('hidden');
    }

    function getFormattedTodayDate() {
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      return new Date().toLocaleDateString('en-US', options);
    }

    // Interactive card toggle state
    let expandedToolCardId = null;
    function toggleToolCard(orderId) {
      expandedToolCardId = expandedToolCardId === orderId ? null : orderId;
      renderClientOrders();
    }

            function renderClientOrders() {
      const container = document.getElementById('client-portal-content');
      if (!container) return;

      if (!currentUser) {
        // RENDER LOGIN FORM DIRECTLY IN CLIENT AREA
        container.innerHTML = `
          <div class="max-w-md mx-auto py-8 px-6 sm:px-8 rounded-3xl bg-white dark:bg-[#111827] border border-cyan-400/50 shadow-xl space-y-4">
            <div class="border-b border-slate-100 dark:border-slate-800 pb-3 text-center">
              <h2 class="text-xl font-black text-slate-900 dark:text-white">Login to your Account</h2>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Access your purchased tools and digital credentials</p>
            </div>

            <!-- LOGIN FORM WITH REQUESTED LABELS -->
            <form onsubmit="handleUserLogin(event)" class="space-y-3.5 text-xs">
              <div id="inline-login-err" class="hidden p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-rose-700 dark:text-rose-400 text-xs font-medium"></div>

              <div>
                <label class="block text-slate-800 dark:text-slate-200 font-bold mb-1">Email</label>
                <input id="login-email" type="email" required placeholder="Enter your email" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-[#EBE3D5] dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 font-medium">
              </div>

              <div>
                <div class="flex items-center justify-between mb-1">
                  <label class="block text-slate-800 dark:text-slate-200 font-bold">Password</label>
                  <button type="button" onclick="togglePasswordVisibility('login-password')" class="text-[10px] text-cyan-600 hover:underline">Show/Hide</button>
                </div>
                <input id="login-password" type="password" required placeholder="Enter your password" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-[#EBE3D5] dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 font-mono">
              </div>

              <!-- Forgot password? -->
              <div class="flex justify-end pt-0.5">
                <button type="button" onclick="handleForgotPassword()" class="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline">
                  Forgot password?
                </button>
              </div>

              <button type="submit" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs shadow-md shadow-cyan-600/20 transition-all">
                Sign In
              </button>

              <!-- Not registered yet? Signup here -->
              <div class="text-center pt-2">
                <button type="button" onclick="openAuthModal('register')" class="text-xs text-cyan-600 dark:text-cyan-400 font-bold hover:underline">
                  Not registered yet? Signup here
                </button>
              </div>

              <!-- Fast Demo Accounts -->
              <div class="pt-3 border-t border-slate-100 dark:border-slate-800">
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Quick 1-Click Demo Testing</p>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" onclick="quickDemoLogin('tanvir.dev@gmail.com')" class="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-[#0B0F19] border border-cyan-200 dark:border-cyan-900/50 text-left transition-colors">
                    <span class="block text-[11px] font-bold text-slate-900 dark:text-white">Tanvir Ahmed</span>
                    <span class="block text-[9px] text-slate-500 font-mono">tanvir.dev@gmail.com</span>
                  </button>
                  <button type="button" onclick="quickDemoLogin('alex@creativestudio.io')" class="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-[#0B0F19] border border-[#EBE3D5] dark:border-slate-800 text-left transition-colors">
                    <span class="block text-[11px] font-bold text-slate-900 dark:text-white">Alex Morgan</span>
                    <span class="block text-[9px] text-slate-500 font-mono">alex@creativestudio.io</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        `;
        return;
      }

      // LOGGED IN USER VIEW - SIMPLE, CLEAN & INTUITIVE DASHBOARD
      const myOrders = orders.filter(o => o.customer_email && o.customer_email.toLowerCase() === currentUser.email.toLowerCase());
      const approvedOrders = myOrders.filter(o => o.status === 'Approved');
      const pendingOrders = myOrders.filter(o => o.status === 'Pending');
      const todayFormatted = getFormattedTodayDate();

      container.innerHTML = `
        <!-- DASHBOARD TOP BAR: GREETING & TODAY'S DATE -->
        <div class="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#111827] border border-[#EBE3D5] dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div>
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/80 border border-cyan-200 dark:border-cyan-800/60 text-[11px] font-mono font-bold text-cyan-800 dark:text-cyan-300 mb-2">
              <svg class="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              <span>Today: ${todayFormatted}</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Hello, ${(currentUser.name || "User").replace(/[^\x20-\x7E]/g, "").trim()}
            </h1>
            <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Registered Email: <strong class="text-slate-800 dark:text-slate-200 font-mono">${currentUser.email}</strong> &bull; 
              Your tools &amp; access credentials are ready below.
            </p>
          </div>

          <!-- Quick Action Buttons: Cart, Help & Support, Notifications, Dark/Light Mode, Buy Tools, Logout -->
          <div class="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <!-- Shopping Cart Button in Client Area -->
            <button
              onclick="handleCartButtonClick()"
              class="relative px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors flex items-center gap-1.5 shadow-xs"
              title="View Shopping Cart"
            >
              <svg class="w-4 h-4 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              <span>Cart</span>
              <span id="client-cart-count" class="px-1.5 py-0.5 rounded-full bg-cyan-600 text-white font-mono text-[9px] font-bold">
                ${cart.reduce((sum, i) => sum + i.quantity, 0)}
              </span>
            </button>

            <!-- Help & Support Button -->
            <button
              onclick="openSupportModal()"
              class="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
              <span>Help &amp; Support</span>
            </button>

            <!-- Notifications Button with Icon in Client Area -->
            <button
              onclick="openNotificationsModal()"
              class="relative px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors flex items-center gap-1.5 shadow-sm"
              title="Notifications"
            >
              <svg class="w-4 h-4 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
              <span>Notifications</span>
              ${getUnreadNotificationCount() > 0 ? `
                <span class="px-1.5 py-0.5 rounded-full bg-rose-500 text-white font-mono text-[9px] font-bold animate-pulse">
                  ${getUnreadNotificationCount()}
                </span>
              ` : ''}
            </button>

            <!-- Dark / Light Mode Switcher inside Dashboard -->
            <button
              onclick="toggleTheme()"
              class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition-colors flex items-center gap-1.5"
              title="Toggle Dark/Light Mode"
            >
              <svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
              <span class="hidden sm:inline">Theme</span>
            </button>

            <!-- Browse Store -->
            <button
              onclick="switchTab('store')"
              class="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition-all flex items-center gap-1.5"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
              <span>Buy Tools</span>
            </button>

            <!-- Logout Button in Dashboard -->
            <button
              onclick="logoutUser()"
              class="px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-900 text-xs font-bold transition-colors flex items-center gap-1.5"
              title="Logout from Account"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
              <span>Logout</span>
            </button>

          </div>
        </div>

        <!-- SIMPLE 3-CARD STATS OVERVIEW -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#EBE3D5] dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-[10px] font-mono font-bold text-slate-400 uppercase block">Total Tools Purchased</span>
              <span class="text-2xl font-black text-slate-900 dark:text-white font-mono mt-0.5 block">${myOrders.reduce((sum, o) => sum + o.items.length, 0)}</span>
            </div>
            <div class="w-11 h-11 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-emerald-200 dark:border-emerald-900/60 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase block">Active Unlocked Tools</span>
              <span class="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono mt-0.5 block">${approvedOrders.length}</span>
            </div>
            <div class="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"/></svg>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-amber-200 dark:border-amber-900/60 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase block">Pending Verification</span>
              <span class="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono mt-0.5 block">${pendingOrders.length}</span>
            </div>
            <div class="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
          </div>
        </div>

        <!-- MAIN SECTION 1: USER'S PURCHASED TOOLS (CLICK TO REVEAL ID/PASS OR PRIVATE ACCESS) -->
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                <svg class="w-5 h-5 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/></svg>
                <span>Your Purchased Tools</span>
                <span class="text-xs font-mono font-normal px-2.5 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800">
                  ${myOrders.length} tool(s) found
                </span>
              </h2>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Click any tool card below to reveal your ID, Password, or Private invitation details.</p>
            </div>
          </div>

          ${myOrders.length === 0 ? `
            <div class="p-12 rounded-3xl bg-white dark:bg-[#111827] border border-dashed border-slate-300 dark:border-slate-800 text-center space-y-3 shadow-sm">
              <div class="w-16 h-16 mx-auto rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800/80 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              </div>
              <h3 class="text-base font-bold text-slate-900 dark:text-white">You haven't bought any tools yet</h3>
              <p class="text-xs text-slate-500 max-w-md mx-auto">Explore our store and get your private or shared tool seats delivered in 1 - 30 minutes.</p>
              <button onclick="switchTab('store')" class="mt-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md transition-all">
                Browse Tools Catalog
              </button>
            </div>
          ` : `
            <div class="space-y-3.5">
              ${myOrders.map(o => {
                const isApproved = o.status === 'Approved' && o.credentials;
                const isExpanded = expandedToolCardId === o.id || (myOrders.length === 1 && isApproved);
                const isPersonal = o.items.some(i => i.variant === 'Personal');

                return `
                  <div class="rounded-3xl bg-white dark:bg-[#111827] border ${
                    isApproved
                      ? 'border-cyan-300 dark:border-cyan-800/80 shadow-sm'
                      : 'border-amber-200 dark:border-amber-900/60'
                  } overflow-hidden transition-all">

                    <!-- CLICKABLE TOOL CARD HEADER -->
                    <div
                      onclick="toggleToolCard('${o.id}')"
                      class="p-5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none"
                    >
                      <div class="flex items-center gap-3.5">
                        <div class="w-12 h-12 rounded-2xl ${
                          isPersonal
                            ? 'bg-gradient-to-tr from-indigo-500 to-purple-600'
                            : 'bg-gradient-to-tr from-cyan-500 to-blue-600'
                        } p-0.5 shadow-md flex-shrink-0">
                          <div class="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center ${
                            isPersonal ? 'text-indigo-400' : 'text-cyan-400'
                          }">
                            ${isPersonal ? `
                              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                            ` : `
                              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                            `}
                          </div>
                        </div>

                        <div>
                          <div class="flex flex-wrap items-center gap-2">
                            <h3 class="font-bold text-slate-900 dark:text-white text-sm">
                              ${o.items.map(i => i.name).join(', ')}
                            </h3>
                            <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${
                              isPersonal
                                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                                : 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800'
                            }">
                              ${isPersonal ? 'Private (Personal Email)' : 'Shared Seat'}
                            </span>
                          </div>
                          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                            Order: ${o.id} &bull; Purchased on: ${new Date(o.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                      </div>

                      <div class="flex items-center justify-between sm:justify-end gap-3">
                        <span class="text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${
                          isApproved
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800'
                            : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border border-amber-300 dark:border-amber-800 animate-pulse'
                        }">
                          ${isApproved ? `
                            <svg class="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                            <span>Access Ready (Click to View)</span>
                          ` : `
                            <svg class="w-3.5 h-3.5 animate-spin text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            <span>Awaiting Admin Approval</span>
                          `}
                        </span>

                        <span class="text-xs text-slate-400 font-bold transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}">
                          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </span>
                      </div>
                    </div>

                    <!-- EXPANDABLE CREDENTIALS / ACCESS AREA -->
                    ${isExpanded ? `
                      <div class="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0B0F19]/50 space-y-4">
                        ${isApproved ? `
                          <div class="space-y-3.5">
                            <div class="flex items-center justify-between">
                              <h4 class="text-xs font-bold uppercase tracking-wider text-cyan-800 dark:text-cyan-400 flex items-center gap-1.5">
                                <svg class="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"/></svg>
                                <span>Unlocked Access Details: ${isPersonal ? 'Private Personal Account' : 'Shared Login Credentials'}</span>
                              </h4>
                              <span class="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                                <svg class="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                                <span>30-Day Warranty Active</span>
                              </span>
                            </div>

                            ${isPersonal ? `
                              <!-- PRIVATE TOOLS ACCESS VIEW -->
                              <div class="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/80 space-y-3 text-xs">
                                <div class="flex items-center gap-2">
                                  <div class="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                                  </div>
                                  <div>
                                    <p class="font-bold text-slate-900 dark:text-white">100% Private Tool (Assigned to Your Personal Email)</p>
                                    <p class="text-[11px] text-indigo-700 dark:text-indigo-400 font-mono">Invite sent / registered under: ${o.credentials.login_id}</p>
                                  </div>
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  <div class="p-3 rounded-xl bg-white dark:bg-[#111827] border border-[#EBE3D5] dark:border-slate-800 shadow-sm flex items-center justify-between">
                                    <div class="min-w-0 pr-2">
                                      <span class="text-[9px] text-slate-400 uppercase font-bold block">Assigned / Invited Email</span>
                                      <span class="font-mono font-bold text-slate-900 dark:text-white text-xs select-all truncate block">${o.credentials.login_id}</span>
                                    </div>
                                    <button onclick="copyToClipboard('${o.credentials.login_id}', 'Email')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                                      Copy
                                    </button>
                                  </div>

                                  <div class="p-3 rounded-xl bg-white dark:bg-[#111827] border border-[#EBE3D5] dark:border-slate-800 shadow-sm flex items-center justify-between">
                                    <div class="min-w-0 pr-2">
                                      <span class="text-[9px] text-slate-400 uppercase font-bold block">Upgrade Key / Token</span>
                                      <span class="font-mono font-bold text-slate-900 dark:text-white text-xs select-all truncate block">${o.credentials.password}</span>
                                    </div>
                                    <button onclick="copyToClipboard('${o.credentials.password}', 'Password')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                                      Copy
                                    </button>
                                  </div>
                                </div>

                                <div class="p-3 rounded-xl bg-white/80 dark:bg-[#111827]/80 border border-indigo-100 dark:border-indigo-900 text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                                  <p><strong>Instructions:</strong> ${o.credentials.instructions}</p>
                                </div>

                                ${o.credentials.access_url ? `
                                  <a href="${o.credentials.access_url}" target="_blank" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-sm transition-all">
                                    <span>Open Official Service Login Portal</span>
                                    <span>&rarr;</span>
                                  </a>
                                ` : ''}
                              </div>
                            ` : `
                              <!-- SHARED TOOLS ACCESS VIEW -->
                              <div class="p-4 rounded-2xl bg-cyan-50/80 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800/80 space-y-3 text-xs">
                                <div class="flex items-center gap-2">
                                  <div class="w-7 h-7 rounded-lg bg-cyan-600 text-white flex items-center justify-center">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                                  </div>
                                  <div>
                                    <p class="font-bold text-slate-900 dark:text-white">Shared Budget Seat Credentials</p>
                                    <p class="text-[11px] text-cyan-700 dark:text-cyan-400">Use the login ID and password below to log into the service.</p>
                                  </div>
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                  <div class="p-3 rounded-xl bg-white dark:bg-[#111827] border border-[#EBE3D5] dark:border-slate-800 shadow-sm flex items-center justify-between">
                                    <div class="min-w-0 pr-2">
                                      <span class="text-[9px] text-slate-400 uppercase font-bold block">Login ID / Username</span>
                                      <span class="font-mono font-bold text-slate-900 dark:text-white text-xs select-all truncate block">${o.credentials.login_id}</span>
                                    </div>
                                    <button onclick="copyToClipboard('${o.credentials.login_id}', 'Login ID')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                                      Copy
                                    </button>
                                  </div>

                                  <div class="p-3 rounded-xl bg-white dark:bg-[#111827] border border-[#EBE3D5] dark:border-slate-800 shadow-sm flex items-center justify-between">
                                    <div class="min-w-0 pr-2">
                                      <span class="text-[9px] text-slate-400 uppercase font-bold block">Assigned Password</span>
                                      <span class="font-mono font-bold text-slate-900 dark:text-white text-xs select-all truncate block">${o.credentials.password}</span>
                                    </div>
                                    <button onclick="copyToClipboard('${o.credentials.password}', 'Password')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                                      Copy
                                    </button>
                                  </div>
                                </div>

                                <div class="p-3 rounded-xl bg-white/80 dark:bg-[#111827]/80 border border-cyan-100 dark:border-cyan-900 text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                                  <p><strong>Rules &amp; Instructions:</strong> ${o.credentials.instructions}</p>
                                </div>

                                ${o.credentials.access_url ? `
                                  <a href="${o.credentials.access_url}" target="_blank" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-sm transition-all">
                                    <span>Open Official Service Login Portal</span>
                                    <span>&rarr;</span>
                                  </a>
                                ` : ''}
                              </div>
                            `}
                          </div>
                        ` : `
                          <!-- PENDING VERIFICATION STATE (LOCKED UNTIL ADMIN PROVIDES ACCESS) -->
                          <div class="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 space-y-2">
                            <div class="flex items-center gap-2">
                              <svg class="w-5 h-5 animate-spin text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                              <h4 class="font-bold text-sm text-amber-800 dark:text-amber-300">Credentials Locked: Admin Verification in Progress</h4>
                            </div>
                            <p class="text-[11px] leading-relaxed text-amber-800 dark:text-amber-300/90">
                              In accordance with our security policy, ID &amp; Password are only revealed once the Admin checks your payment (TrxID: <strong>${o.transaction_id}</strong>) and assigns your credentials.
                            </p>
                            <div class="pt-2 flex flex-wrap items-center gap-2">
                              <span class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/60 font-mono text-[10px] font-bold text-amber-900 dark:text-amber-200">
                                Turnaround: 1 - 30 Minutes
                              </span>
                              <button onclick="openSupportModal()" class="px-3 py-1 rounded-lg bg-white dark:bg-[#111827] border border-amber-300 text-amber-900 dark:text-amber-200 text-[10px] font-bold hover:underline flex items-center gap-1">
                                <span>Need faster response? Chat on WhatsApp</span>
                                <span>&rarr;</span>
                              </button>
                            </div>
                          </div>
                        `}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>

        <!-- MAIN SECTION 2: PURCHASE & ORDER HISTORY (Ager buy kora tools er history) -->
        <div class="space-y-4 pt-6 border-t border-[#EBE3D5] dark:border-slate-800">
          <div class="flex items-center justify-between">
            <h2 class="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <svg class="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>
              <span>Previous Purchase &amp; Order History</span>
              <span class="text-xs font-mono font-normal text-slate-500">
                (${myOrders.length} records)
              </span>
            </h2>
            <span class="text-[11px] text-slate-400">Chronological purchase records</span>
          </div>

          ${myOrders.length === 0 ? `
            <p class="text-xs text-slate-400">No purchase history yet.</p>
          ` : `
            <div class="overflow-x-auto rounded-2xl border border-[#EBE3D5] dark:border-slate-800">
              <table class="w-full text-left text-xs bg-white dark:bg-[#111827]">
                <thead class="bg-slate-50 dark:bg-[#0B0F19]/80 text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase border-b border-[#EBE3D5] dark:border-slate-800">
                  <tr>
                    <th class="p-3.5">Order ID</th>
                    <th class="p-3.5">Purchased Tool(s)</th>
                    <th class="p-3.5">Payment Method</th>
                    <th class="p-3.5">TrxID</th>
                    <th class="p-3.5">Paid Amount</th>
                    <th class="p-3.5">Date</th>
                    <th class="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                  ${myOrders.map(o => `
                    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td class="p-3.5 font-mono font-bold text-slate-900 dark:text-white">${o.id}</td>
                      <td class="p-3.5 font-medium text-slate-800 dark:text-slate-200">
                        ${o.items.map(i => `${i.name} <span class="text-[10px] font-bold text-cyan-600">(${i.variant})</span>`).join(', ')}
                      </td>
                      <td class="p-3.5 font-mono uppercase text-slate-600 dark:text-slate-400 font-bold">${o.payment_method}</td>
                      <td class="p-3.5 font-mono text-[11px] text-slate-500 select-all">${o.transaction_id}</td>
                      <td class="p-3.5 font-mono font-bold text-cyan-700 dark:text-cyan-400">${formatMoney(o.total_bdt)}</td>
                      <td class="p-3.5 text-slate-500 text-[11px]">${new Date(o.created_at).toLocaleDateString()}</td>
                      <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          o.status === 'Approved'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400 border border-amber-300 animate-pulse'
                        }">
                ${o.status === "Approved" ? "Approved" : "Pending"}
                        </span>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>
      `;
    }


    function copyToClipboard(text, label) {
      navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard!`);
    }

    // =========================================================================
    // ADMIN MASTER CONTROLS: TABS, SALES ANALYTICS, CUSTOM TOOL CREATION & ORDERS
    // ===============================================================================================================================================
    // ADMIN MASTER CONTROLS: TABS, SALES ANALYTICS, CUSTOM TOOL CREATION & ORDERS
    // =========================================================================
    let currentAdminSubTab = 'tools';
    let currentOrderFilter = 'all';
    let activeApprovingOrderId = null;

    function switchAdminSubTab(subTab) {
      currentAdminSubTab = subTab;
      ['tools', 'orders', 'stock'].forEach(t => {
        const view = document.getElementById(`admin-subtab-${t}-view`);
        const btn = document.getElementById(`btn-admin-tab-${t}`);
        if (view) view.classList.add('hidden');
        if (btn) {
          btn.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-1.5';
        }
      });

      const activeView = document.getElementById(`admin-subtab-${subTab}-view`);
      const activeBtn = document.getElementById(`btn-admin-tab-${subTab}`);
      if (activeView) activeView.classList.remove('hidden');
      if (activeBtn) {
        activeBtn.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-cyan-600 text-white shadow-sm transition-all flex items-center gap-1.5';
      }

      if (subTab === 'tools') renderAdminToolsCatalog();
      if (subTab === 'orders') renderAdminOrders();
      if (subTab === 'stock') renderAdminStock();
    }

    function lockAdminSession() {
      sessionStorage.removeItem('toolshub_admin_auth');
      const adminNavBtn = document.getElementById('tab-btn-admin');
      if (adminNavBtn) adminNavBtn.classList.add('hidden');
      if (window.history && window.history.replaceState) {
        const cleanUrl = window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
      }
      switchTab('store');
      showToast('Admin session locked. Returned to storefront.');
    }

    // -------------------------------------------------------------------------
    // 1. FINANCIAL SALES ANALYTICS (DAILY, MONTHLY, YEARLY & ALL-TIME REVENUE)
    // -------------------------------------------------------------------------
    function calculateSalesAnalytics() {
      const now = new Date();
      const curDay = now.getDate();
      const curMonth = now.getMonth();
      const curYear = now.getFullYear();

      let dailyBDT = 0;
      let dailyCount = 0;

      let monthlyBDT = 0;
      let monthlyCount = 0;

      let yearlyBDT = 0;
      let yearlyCount = 0;

      let totalBDT = 0;
      let totalCount = orders.length;

      orders.forEach(o => {
        const oDate = new Date(o.created_at || Date.now());
        const amt = Number(o.total_bdt) || 0;
        totalBDT += amt;

        if (oDate.getFullYear() === curYear) {
          yearlyBDT += amt;
          yearlyCount++;

          if (oDate.getMonth() === curMonth) {
            monthlyBDT += amt;
            monthlyCount++;

            if (oDate.getDate() === curDay) {
              dailyBDT += amt;
              dailyCount++;
            }
          }
        }
      });

      // Update Daily
      const dailyElemBDT = document.getElementById('admin-sales-daily-bdt');
      const dailyElemUSD = document.getElementById('admin-sales-daily-usd');
      const dailyElemCount = document.getElementById('admin-sales-daily-count');
      if (dailyElemBDT) dailyElemBDT.innerText = 'Tk ' + dailyBDT.toLocaleString();
      if (dailyElemUSD) dailyElemUSD.innerText = '$' + (dailyBDT / USD_RATE).toFixed(2);
      if (dailyElemCount) dailyElemCount.innerText = `${dailyCount} order${dailyCount === 1 ? '' : 's'} today`;

      // Update Monthly
      const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      const monthElemBDT = document.getElementById('admin-sales-monthly-bdt');
      const monthElemUSD = document.getElementById('admin-sales-monthly-usd');
      const monthElemCount = document.getElementById('admin-sales-monthly-count');
      if (monthElemBDT) monthElemBDT.innerText = 'Tk ' + monthlyBDT.toLocaleString();
      if (monthElemUSD) monthElemUSD.innerText = '$' + (monthlyBDT / USD_RATE).toFixed(2);
      if (monthElemCount) monthElemCount.innerText = `${monthlyCount} orders in ${monthNames[curMonth]}`;

      // Update Yearly
      const yearElemBDT = document.getElementById('admin-sales-yearly-bdt');
      const yearElemUSD = document.getElementById('admin-sales-yearly-usd');
      const yearElemCount = document.getElementById('admin-sales-yearly-count');
      if (yearElemBDT) yearElemBDT.innerText = 'Tk ' + yearlyBDT.toLocaleString();
      if (yearElemUSD) yearElemUSD.innerText = '$' + (yearlyBDT / USD_RATE).toFixed(2);
      if (yearElemCount) yearElemCount.innerText = `${yearlyCount} orders in ${curYear}`;

      // Update Total
      const totalElemBDT = document.getElementById('admin-sales-total-bdt');
      const totalElemUSD = document.getElementById('admin-sales-total-usd');
      const totalElemCount = document.getElementById('admin-sales-total-count');
      if (totalElemBDT) totalElemBDT.innerText = 'Tk ' + totalBDT.toLocaleString();
      if (totalElemUSD) totalElemUSD.innerText = '$' + (totalBDT / USD_RATE).toFixed(2);
      if (totalElemCount) totalElemCount.innerText = `${totalCount} lifetime transactions`;

      // Update Badge counts
      const badgeTools = document.getElementById('badge-admin-tools-count');
      const badgeOrders = document.getElementById('badge-admin-orders-count');
      if (badgeTools) badgeTools.innerText = PRODUCTS.length;
      if (badgeOrders) badgeOrders.innerText = orders.length;
    }

    function filterOrdersByPeriod(period) {
      currentOrderFilter = period;
      switchAdminSubTab('orders');

      // Update filter pill UI
      ['all', 'today', 'month', 'year', 'pending'].forEach(p => {
        const btn = document.getElementById(`filter-btn-${p}`);
        if (btn) {
          if (p === period) {
            btn.className = 'px-2.5 py-1 rounded-lg bg-cyan-600 text-white font-bold transition-all shadow-sm';
          } else {
            btn.className = 'px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 font-semibold transition-all';
          }
        }
      });

      renderAdminOrders();
    }

    // -------------------------------------------------------------------------
    // 2. CUSTOMER PURCHASES & TOOLS TRACKING TABLE
    // -------------------------------------------------------------------------
    function renderAdminOrders() {
      const tbody = document.getElementById('admin-orders-tbody');
      if (!tbody) return;

      const now = new Date();
      const curDay = now.getDate();
      const curMonth = now.getMonth();
      const curYear = now.getFullYear();

      let filteredOrders = [...orders];

      if (currentOrderFilter === 'today') {
        filteredOrders = filteredOrders.filter(o => {
          const d = new Date(o.created_at || Date.now());
          return d.getFullYear() === curYear && d.getMonth() === curMonth && d.getDate() === curDay;
        });
      } else if (currentOrderFilter === 'month') {
        filteredOrders = filteredOrders.filter(o => {
          const d = new Date(o.created_at || Date.now());
          return d.getFullYear() === curYear && d.getMonth() === curMonth;
        });
      } else if (currentOrderFilter === 'year') {
        filteredOrders = filteredOrders.filter(o => {
          const d = new Date(o.created_at || Date.now());
          return d.getFullYear() === curYear;
        });
      } else if (currentOrderFilter === 'pending') {
        filteredOrders = filteredOrders.filter(o => o.status === 'Pending');
      }

      if (filteredOrders.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="7" class="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
              No orders found for the selected filter (${currentOrderFilter.toUpperCase()}).
            </td>
          </tr>
        `;
        return;
      }

      tbody.innerHTML = filteredOrders.map(o => {
        const dateObj = new Date(o.created_at || Date.now());
        const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        const cleanPhone = (o.customer_whatsapp || '').replace(/[^0-9]/g, '');

        return `
          <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
            <!-- Order ID & Time -->
            <td class="p-4">
              <span class="font-mono font-bold text-slate-900 dark:text-white">${o.id}</span>
              <p class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">${formattedDate}</p>
            </td>

            <!-- Customer Details -->
            <td class="p-4">
              <p class="font-bold text-slate-900 dark:text-white text-xs">${o.customer_name}</p>
              <p class="text-[10px] text-slate-500 dark:text-slate-400">${o.customer_email}</p>
              ${o.customer_whatsapp ? `
                <a href="https://wa.me/880${cleanPhone}" target="_blank" class="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold hover:underline mt-0.5">
                  <span>WA: ${o.customer_whatsapp}</span>
                </a>
              ` : '<span class="text-[10px] text-slate-400">No WhatsApp</span>'}
            </td>

            <!-- Tool Purchased & Variant -->
            <td class="p-4">
              ${o.items.map(i => {
                const isPersonal = i.variant === 'Personal';
                return `
                  <div class="my-1">
                    <p class="font-bold text-slate-900 dark:text-white">${i.name}</p>
                    <span class="inline-block mt-0.5 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      isPersonal
                        ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                        : 'bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800'
                    }">
                      ${isPersonal ? "Private (Own Email)" : "Shared Seat"}
                    </span>
                  </div>
                `;
              }).join('')}
            </td>

            <!-- User Paid Amount -->
            <td class="p-4">
              <div class="font-mono font-black text-sm text-slate-900 dark:text-white">Tk ${Number(o.total_bdt).toLocaleString()}</div>
              <div class="text-[10px] font-mono font-bold text-cyan-700 dark:text-cyan-400">$${(Number(o.total_bdt) / USD_RATE).toFixed(2)}</div>
            </td>

            <!-- Payment Method & TrxID -->
            <td class="p-4">
              <span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0B0F19] text-slate-800 dark:text-slate-200 font-mono font-bold uppercase text-[10px] border border-[#EBE3D5] dark:border-slate-800">
                ${o.payment_method}
              </span>
              <p class="font-mono font-bold text-amber-600 dark:text-amber-400 text-xs mt-1 select-all cursor-pointer" title="Click to copy" onclick="navigator.clipboard.writeText('${o.transaction_id}'); showToast('TrxID copied: ${o.transaction_id}')">
                ${o.transaction_id}
              </p>
            </td>

            <!-- Status -->
            <td class="p-4">
              <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${
                o.status === 'Approved'
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800'
                  : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border border-amber-300 dark:border-amber-800'
              }">
                ${o.status === "Approved" ? "Approved" : "Pending"}
              </span>
            </td>

            <!-- Action -->
            <td class="p-4 text-right">
              ${o.status === 'Pending' ? `
                <button onclick="openAdminApproveModal('${o.id}')" class="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition-all flex items-center gap-1.5 ml-auto">
                  <span>Approve &amp; Deliver</span>
                </button>
              ` : `
                <button onclick="openAdminApproveModal('${o.id}')" class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-[11px] font-bold transition-colors ml-auto flex items-center gap-1">
                  <span> Credentials</span>
                </button>
              `}
            </td>
          </tr>
        `;
      }).join('');
    }

    // -------------------------------------------------------------------------
    // 3. ADMIN CREDENTIALS INJECTION MODAL
    // -------------------------------------------------------------------------
    function openAdminApproveModal(orderId) {
      activeApprovingOrderId = orderId;
      const order = orders.find(o => o.id === orderId);
      if (!order) return;

      const modal = document.getElementById('admin-approve-modal');
      const subtitle = document.getElementById('admin-modal-subtitle');
      subtitle.innerText = `Order: ${order.id}  Customer: ${order.customer_name} (${order.customer_email})`;

      const isPersonal = order.items?.[0]?.variant === 'Personal';
      const itemName = order.items?.[0]?.name || 'Tool';

      if (order.credentials) {
        document.getElementById('admin-cred-login').value = order.credentials.login_id || '';
        document.getElementById('admin-cred-pass').value = order.credentials.password || '';
        document.getElementById('admin-cred-url').value = order.credentials.access_url || 'https://chatgpt.com';
        document.getElementById('admin-cred-instructions').value = order.credentials.instructions || '';
      } else {
        document.getElementById('admin-cred-login').value = isPersonal
          ? `${order.customer_email} (Official Team Upgrade)`
          : `user_${order.id.toLowerCase()}@toolshub.pro`;
        document.getElementById('admin-cred-pass').value = isPersonal
          ? 'Check your Gmail for official team invite'
          : `Pass@${Math.floor(1000 + Math.random() * 9000)}#Hub`;
        document.getElementById('admin-cred-url').value = itemName.toLowerCase().includes('midjourney')
          ? 'https://discord.com'
          : 'https://chatgpt.com';
        document.getElementById('admin-cred-instructions').value = isPersonal
          ? 'An official team invite has been dispatched to your email. Click Accept to link your private account.'
          : 'Use provided email & password. 1 User per 1 Device. Do not alter credentials. 30-day warranty active.';
      }

      modal.classList.remove('hidden');
    }

    function closeAdminApproveModal() {
      const modal = document.getElementById('admin-approve-modal');
      if (modal) modal.classList.add('hidden');
      activeApprovingOrderId = null;
    }

    function confirmAdminApproveOrder() {
      if (!activeApprovingOrderId) return;
      const order = orders.find(o => o.id === activeApprovingOrderId);
      if (!order) return;

      const loginId = document.getElementById('admin-cred-login').value.trim();
      const password = document.getElementById('admin-cred-pass').value.trim();
      const accessUrl = document.getElementById('admin-cred-url').value.trim();
      const instructions = document.getElementById('admin-cred-instructions').value.trim();

      order.status = 'Approved';
      order.credentials = {
        login_id: loginId || order.customer_email,
        password: password || 'Protected',
        access_url: accessUrl || 'https://chatgpt.com',
        instructions: instructions || 'Use credentials to log in.'
      };

      localStorage.setItem('toolshub_orders', JSON.stringify(orders));
      closeAdminApproveModal();
      calculateSalesAnalytics();
      renderAdminOrders();
      if (document.getElementById('view-client').classList.contains('hidden') === false) {
        renderClientOrders();
      }

      showToast(` Order ${order.id} approved! Credentials unlocked in Customer Client Area.`);
    }

    // -------------------------------------------------------------------------
    // 4. FRONTEND TOOL CREATION & CATALOG MANAGEMENT
    // -------------------------------------------------------------------------
    function setNewToolEmoji(emoji) {
      document.getElementById('new-tool-icon').value = emoji;
      updateNewToolPreview();
    }

    function handleNewToolTypeChange() {
      const toolType = document.getElementById('new-tool-type').value;
      const sharedBox = document.getElementById('box-price-shared');
      const personalBox = document.getElementById('box-price-personal');
      const sharedInput = document.getElementById('new-tool-price-shared');
      const personalInput = document.getElementById('new-tool-price-personal');
      const hintShared = document.getElementById('hint-shared-disabled');
      const hintPersonal = document.getElementById('hint-personal-disabled');

      if (toolType === 'private') {
        sharedBox.classList.add('opacity-40');
        sharedInput.disabled = true;
        sharedInput.value = '0';
        sharedInput.required = false;
        if (hintShared) hintShared.classList.remove('hidden');

        personalBox.classList.remove('opacity-40');
        personalInput.disabled = false;
        personalInput.required = true;
        if (hintPersonal) hintPersonal.classList.add('hidden');
      } else if (toolType === 'shared') {
        personalBox.classList.add('opacity-40');
        personalInput.disabled = true;
        personalInput.value = '0';
        personalInput.required = false;
        if (hintPersonal) hintPersonal.classList.remove('hidden');

        sharedBox.classList.remove('opacity-40');
        sharedInput.disabled = false;
        sharedInput.required = true;
        if (hintShared) hintShared.classList.add('hidden');
      } else {
        // 'both'
        sharedBox.classList.remove('opacity-40');
        sharedInput.disabled = false;
        sharedInput.required = true;
        if (hintShared) hintShared.classList.add('hidden');

        personalBox.classList.remove('opacity-40');
        personalInput.disabled = false;
        personalInput.required = true;
        if (hintPersonal) hintPersonal.classList.add('hidden');
      }

      updateNewToolPreview();
    }

    function updateNewToolPreview() {
      const toolType = document.getElementById('new-tool-type')?.value || 'both';
      const name = document.getElementById('new-tool-name').value.trim() || 'New Tool';
      const sharedPrice = parseInt(document.getElementById('new-tool-price-shared').value) || 0;
      const personalPrice = parseInt(document.getElementById('new-tool-price-personal').value) || 0;
      const icon = document.getElementById('new-tool-icon').value.trim() || '';
      const imageUrl = document.getElementById('new-tool-image').value.trim();

      const miniIcon = document.getElementById('preview-mini-icon');
      const miniName = document.getElementById('preview-mini-name');
      const miniPrice = document.getElementById('preview-mini-price');

      if (miniName) miniName.innerText = name;
      if (miniPrice) {
        if (toolType === 'private') {
          miniPrice.innerHTML = `<span class="text-indigo-600 dark:text-indigo-400 font-bold">${personalPrice} (Private Only)</span>`;
        } else if (toolType === 'shared') {
          miniPrice.innerHTML = `<span class="text-cyan-700 dark:text-cyan-400 font-bold">${sharedPrice} (Shared Only)</span>`;
        } else {
          miniPrice.innerHTML = `<span class="text-cyan-700 font-bold">${sharedPrice}</span> / <span class="text-indigo-600 font-bold">${personalPrice}</span>`;
        }
      }
      if (miniIcon) {
        if (imageUrl) {
          miniIcon.innerHTML = `<img src="${imageUrl}" class="w-4 h-4 object-contain inline rounded" onerror="this.onerror=null; this.parentElement.innerText='';">`;
        } else {
          miniIcon.innerText = icon;
        }
      }
    }

    function handleAddNewTool(e) {
      e.preventDefault();
      const name = document.getElementById('new-tool-name').value.trim();
      const category = document.getElementById('new-tool-category').value;
      const toolType = document.getElementById('new-tool-type').value;
      const priceShared = toolType === 'private' ? 0 : (parseInt(document.getElementById('new-tool-price-shared').value) || 0);
      const pricePersonal = toolType === 'shared' ? 0 : (parseInt(document.getElementById('new-tool-price-personal').value) || 0);
      const tagline = document.getElementById('new-tool-tagline').value.trim();
      const imageUrl = document.getElementById('new-tool-image').value.trim();
      const icon = document.getElementById('new-tool-icon').value.trim() || '';
      const warranty = document.getElementById('new-tool-warranty').value.trim() || '30-Day Full Replacement';
      const inStock = document.getElementById('new-tool-stock').checked;

      if (!name) {
        showToast('Please enter a tool name!');
        return;
      }

      const newTool = {
        id: 'tool-' + Date.now(),
        name,
        tagline: tagline || 'Premium genuine access with verified login credentials',
        category,
        tool_type: toolType, // 'both' | 'private' | 'shared'
        price_shared: priceShared,
        price_personal: pricePersonal,
        is_in_stock: inStock,
        warranty,
        rating: 5.0,
        reviews: 1,
        icon,
        imageUrl,
        is_custom: true,
        created_at: new Date().toISOString()
      };

      PRODUCTS.unshift(newTool);
      saveProductsToStorage();

      e.target.reset();
      document.getElementById('new-tool-type').value = 'both';
      handleNewToolTypeChange();
      document.getElementById('new-tool-icon').value = '';
      document.getElementById('new-tool-stock').checked = true;
      updateNewToolPreview();

      renderProducts();
      renderAdminToolsCatalog();
      renderAdminStock();
      calculateSalesAnalytics();

      const typeLabel = toolType === 'private' ? 'Private Section' : toolType === 'shared' ? 'Shared Section' : 'Both Sections';
      showToast(` "${name}" published to ToolsHub (${typeLabel})!`);
    }

    function renderAdminToolsCatalog() {
      const tbody = document.getElementById('admin-tools-catalog-tbody');
      if (!tbody) return;

      const countBadge = document.getElementById('badge-admin-tools-count');
      if (countBadge) countBadge.textContent = PRODUCTS.length;

      tbody.innerHTML = PRODUCTS.map(p => {
        const inStock = p.is_in_stock !== false;
        const typeBadge = p.tool_type === 'private'
          ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">Private Only</span>'
          : p.tool_type === 'shared'
            ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">Shared Only</span>'
            : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">Both Plans</span>';

        return `
          <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
            <td class="p-4 flex items-center gap-2.5">
              ${p.imageUrl ? `
                <img src="${p.imageUrl}" alt="${p.name}" class="w-8 h-8 object-contain rounded-lg p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" onerror="this.onerror=null; this.outerHTML=getProductSvg({name:this.alt,category:''},'small');">
              ` : `
                ${getProductSvg(p, 'small')}
              `}
              <div>
                <p class="font-bold text-slate-900 dark:text-white">${p.name}</p>
                <p class="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">${p.tagline || ''}</p>
              </div>
            </td>
            <td class="p-4">${typeBadge}</td>
            <td class="p-4 text-slate-600 dark:text-slate-400 font-mono text-[11px]">${p.category}</td>
            <td class="p-4 font-mono font-bold text-cyan-700 dark:text-cyan-400">
              ${p.tool_type === 'private' ? '<span class="text-slate-400 text-[10px]">N/A</span>' : '৳' + p.price_shared}
            </td>
            <td class="p-4 font-mono font-bold text-indigo-700 dark:text-indigo-400">
              ${p.tool_type === 'shared' ? '<span class="text-slate-400 text-[10px]">N/A</span>' : '৳' + p.price_personal}
            </td>
            <td class="p-4">
              <button onclick="toggleStockAdmin('${p.id}')" title="Click to toggle In Stock / Out of Stock" class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer transition-all flex items-center gap-1.5 shadow-2xs ${
                inStock
                  ? 'bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                  : 'bg-rose-100 hover:bg-rose-200 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
              }">
                <span class="w-1.5 h-1.5 rounded-full ${inStock ? 'bg-emerald-500' : 'bg-rose-500'}"></span>
                <span>${inStock ? 'In Stock' : 'Out of Stock'}</span>
              </button>
            </td>
            <td class="p-4 text-right">
              <div class="flex items-center justify-end gap-1.5">
                <button onclick="openEditToolModal('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-cyan-50 dark:bg-cyan-950 hover:bg-cyan-100 dark:hover:bg-cyan-900 text-cyan-700 dark:text-cyan-300 text-[11px] font-bold border border-cyan-200 dark:border-cyan-800 transition-colors flex items-center gap-1">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                  <span>Edit</span>
                </button>
                ${p.is_custom ? `
                  <button onclick="deleteCustomTool('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950 hover:bg-rose-100 text-rose-700 dark:text-rose-400 text-[11px] font-bold border border-rose-200 dark:border-rose-900 transition-colors">
                    Delete
                  </button>
                ` : ''}
              </div>
            </td>
          </tr>
        `;
      }).join('');
    }

    function openEditToolModal(toolId) {
      const tool = PRODUCTS.find(t => t.id === toolId);
      if (!tool) {
        showToast('Tool not found!');
        return;
      }

      document.getElementById('edit-tool-id').value = tool.id;
      document.getElementById('edit-tool-name').value = tool.name || '';
      document.getElementById('edit-tool-type').value = tool.tool_type || 'both';
      document.getElementById('edit-tool-category').value = tool.category || 'ai-writing';
      document.getElementById('edit-tool-warranty').value = tool.warranty || '30-Day Full Replacement';
      document.getElementById('edit-tool-price-shared').value = tool.price_shared !== undefined ? tool.price_shared : 0;
      document.getElementById('edit-tool-price-personal').value = tool.price_personal !== undefined ? tool.price_personal : 0;
      document.getElementById('edit-tool-image').value = tool.imageUrl || '';
      document.getElementById('edit-tool-tagline').value = tool.tagline || '';
      
      const inStock = tool.is_in_stock !== false;
      const stockCheckbox = document.getElementById('edit-tool-stock');
      const stockLabel = document.getElementById('edit-tool-stock-label');
      if (stockCheckbox) {
        stockCheckbox.checked = inStock;
        stockCheckbox.onchange = () => {
          if (stockLabel) {
            stockLabel.textContent = stockCheckbox.checked ? 'In Stock (Live)' : 'Out of Stock (Disabled)';
            stockLabel.className = stockCheckbox.checked ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold';
          }
        };
        stockCheckbox.onchange();
      }

      handleEditToolTypeChange();

      const modal = document.getElementById('admin-edit-tool-modal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeEditToolModal() {
      const modal = document.getElementById('admin-edit-tool-modal');
      if (modal) modal.classList.add('hidden');
    }

    function handleEditToolTypeChange() {
      const type = document.getElementById('edit-tool-type').value;
      const sharedBox = document.getElementById('box-edit-price-shared');
      const personalBox = document.getElementById('box-edit-price-personal');

      if (type === 'private') {
        if (sharedBox) sharedBox.classList.add('opacity-40');
        if (personalBox) personalBox.classList.remove('opacity-40');
      } else if (type === 'shared') {
        if (sharedBox) sharedBox.classList.remove('opacity-40');
        if (personalBox) personalBox.classList.add('opacity-40');
      } else {
        if (sharedBox) sharedBox.classList.remove('opacity-40');
        if (personalBox) personalBox.classList.remove('opacity-40');
      }
    }

    function handleSaveEditedTool(e) {
      e.preventDefault();
      const toolId = document.getElementById('edit-tool-id').value;
      const tool = PRODUCTS.find(t => t.id === toolId);
      if (!tool) {
        showToast('Error: Tool not found.');
        return;
      }

      const name = document.getElementById('edit-tool-name').value.trim();
      const type = document.getElementById('edit-tool-type').value;
      const category = document.getElementById('edit-tool-category').value;
      const warranty = document.getElementById('edit-tool-warranty').value.trim();
      const priceShared = Number(document.getElementById('edit-tool-price-shared').value) || 0;
      const pricePersonal = Number(document.getElementById('edit-tool-price-personal').value) || 0;
      const imageUrl = document.getElementById('edit-tool-image').value.trim();
      const tagline = document.getElementById('edit-tool-tagline').value.trim();
      const inStock = document.getElementById('edit-tool-stock').checked;

      tool.name = name;
      tool.tool_type = type;
      tool.category = category;
      tool.warranty = warranty;
      tool.price_shared = type === 'private' ? 0 : priceShared;
      tool.price_personal = type === 'shared' ? 0 : pricePersonal;
      tool.imageUrl = imageUrl;
      tool.tagline = tagline;
      tool.is_in_stock = inStock;

      saveProductsToStorage();

      renderProducts();
      renderAdminToolsCatalog();
      renderAdminStock();
      calculateSalesAnalytics();
      closeEditToolModal();

      showToast(`Tool "${name}" updated successfully!`);
    }

    function deleteCustomTool(toolId) {
      if (!confirm('Are you sure you want to remove this tool from the live store?')) return;
      PRODUCTS = PRODUCTS.filter(t => t.id !== toolId);
      saveProductsToStorage();

      renderProducts();
      renderAdminToolsCatalog();
      renderAdminStock();
      calculateSalesAnalytics();
      showToast('Tool deleted from store.');
    }

    function renderAdminStock() {
      const tbody = document.getElementById('admin-stock-tbody');
      if (!tbody) return;

      tbody.innerHTML = PRODUCTS.map(p => {
        const inStock = p.is_in_stock !== false;
        return `
          <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
            <td class="p-4 font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              ${p.imageUrl ? `
                <img src="${p.imageUrl}" alt="${p.name}" class="w-7 h-7 object-contain rounded-lg p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" onerror="this.onerror=null; this.outerHTML=getProductSvg({name:this.alt,category:''},'small');">
              ` : `
                ${getProductSvg(p, "small")}
              `}
              <div>
                <p class="font-bold text-slate-900 dark:text-white">${p.name}</p>
                <span class="text-[10px] font-mono ${inStock ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-rose-600 dark:text-rose-400 font-semibold'}">
                  ● ${inStock ? 'Available for Purchase' : 'Unavailable (Sold Out)'}
                </span>
              </div>
            </td>
            <td class="p-4 text-slate-600 dark:text-slate-400 font-medium">${p.category}</td>
            <td class="p-4 font-mono font-bold text-cyan-700 dark:text-cyan-400">${p.tool_type === 'private' ? 'N/A' : '৳' + p.price_shared}</td>
            <td class="p-4 font-mono font-bold text-indigo-700 dark:text-indigo-400">${p.tool_type === 'shared' ? 'N/A' : '৳' + p.price_personal}</td>
            <td class="p-4 text-slate-500 dark:text-slate-400 text-[11px]">${p.warranty}</td>
            <td class="p-4">
              <button onclick="toggleStockAdmin('${p.id}')" title="Click to toggle In/Out of Stock" class="px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 shadow-2xs ${
                inStock
                  ? 'bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                  : 'bg-rose-100 hover:bg-rose-200 dark:bg-rose-950 dark:hover:bg-rose-900 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
              }">
                <span class="w-2 h-2 rounded-full ${inStock ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}"></span>
                <span>${inStock ? 'In Stock' : 'Out of Stock'}</span>
              </button>
            </td>
            <td class="p-4 text-right">
              <button onclick="openEditToolModal('${p.id}')" class="px-3 py-1.5 rounded-xl bg-cyan-50 dark:bg-cyan-950 hover:bg-cyan-100 dark:hover:bg-cyan-900 text-cyan-700 dark:text-cyan-300 text-xs font-bold border border-cyan-200 dark:border-cyan-800 transition-colors inline-flex items-center gap-1">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                <span>Edit Tool</span>
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    function toggleStockAdmin(prodId) {
      const p = PRODUCTS.find(x => x.id === prodId);
      if (p) {
        p.is_in_stock = !(p.is_in_stock !== false);
        saveProductsToStorage();
        renderAdminStock();
        renderAdminToolsCatalog();
        renderProducts();
        const statusText = p.is_in_stock ? 'IN STOCK' : 'OUT OF STOCK';
        showToast(`${p.name} is now ${statusText}!`);
      }
    }
    window.addEventListener('DOMContentLoaded', () => {
      updateNavAuth();
      // Check if user previously saved dark theme
      const savedTheme = localStorage.getItem('toolshub_theme');
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
        updateThemeIcon();
      } else {
        document.documentElement.classList.remove('dark');
        updateThemeIcon();
      }

      renderCategories();
      renderDropdownCategories();
      renderProducts();
      updateCartBadge();
      calculateSalesAnalytics();

      // Check if Admin Panel was opened via secret URL parameter (?admin=true) or hash (#admin)
      checkAdminUrlAccess();
    });

    window.addEventListener('hashchange', () => {
      checkAdminUrlAccess();
    });
  